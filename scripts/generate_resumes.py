#!/usr/bin/env python3
"""
Auto-generates the 1-page BubbleCV Resume and 2-page BubbleCV Full CV directly
from content/config.json and content/data/*.json, compiling them with pdflatex.
"""
import os
import re
import json
import shutil
import subprocess

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT_DIR = os.path.join(ROOT_DIR, "content")
JSON_DIR = os.path.join(CONTENT_DIR, "data")
SCRIPTS_DIR = os.path.join(ROOT_DIR, "scripts")
LATEX_SRC_DIR = os.path.join(ROOT_DIR, "public", "latex_src")
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")
CONFIG_PATH = os.path.join(CONTENT_DIR, "config.json")
STY_PATH = os.path.join(SCRIPTS_DIR, "bubblecv.sty")


def load_json(path, default=None):
    if not os.path.exists(path):
        return default if default is not None else []
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def tex_escape(text):
    if not isinstance(text, str):
        return ""
    text = re.sub(r'"([^"]+)"', r"``\1''", text)
    text = text.replace("\\", r"\textbackslash{}")
    text = text.replace("&", r"\&")
    text = text.replace("%", r"\%")
    text = text.replace("$", r"\$")
    text = text.replace("#", r"\#")
    text = text.replace("_", r"\_")
    text = text.replace("{", r"\{")
    text = text.replace("}", r"\}")
    text = text.replace("~", r"\textasciitilde{}")
    text = text.replace("^", r"\textasciicircum{}")
    text = text.replace("—", "---")
    text = text.replace("–", "--")
    text = text.replace("·", r"\textperiodcentered{}")
    return text


def is_user_author(name, config):
    user_name = config.get("name", "")
    user_parts = [p.lower() for p in user_name.split()]
    name_lower = name.lower()
    if len(user_parts) >= 2 and all(p in name_lower for p in [user_parts[0], user_parts[-1]]):
        return True
    for alias in config.get("authorAliases", []):
        if alias.lower() == name_lower:
            return True
    return len(user_parts) >= 2 and user_parts[-1] in name_lower


def format_single_author(name, config):
    parts = name.strip().split()
    if len(parts) >= 2:
        last = parts[-1]
        initials = ".".join(p[0] for p in parts[:-1]) + "."
        formatted = f"{last}, {initials}"
    else:
        formatted = name.strip()
    esc = tex_escape(formatted)
    return rf"\textbf{{{esc}}}" if is_user_author(name, config) else esc


def format_authors(authors, config):
    if not authors:
        return ""
    formatted = [format_single_author(a, config) for a in authors]
    if len(authors) <= 5:
        if len(authors) == 1:
            return formatted[0]
        return ", ".join(formatted[:-1]) + r", \& " + formatted[-1]
    me_idx = next((i for i, a in enumerate(authors) if is_user_author(a, config)), None)
    if me_idx is not None and me_idx >= 3:
        return f"{formatted[0]}, {formatted[1]}, \\dots, {formatted[me_idx]}, et al."
    return ", ".join(formatted[:3]) + ", et al."


def extract_year(pub):
    bib = pub.get("bibtex", "")
    m = re.search(r"year\s*=\s*[\{\"']?(\d{4})", bib)
    if m:
        return m.group(1)
    conf = pub.get("conference", "")
    m2 = re.search(r"(20\d{2}|19\d{2})", conf)
    return m2.group(1) if m2 else ""


def short_venue(conf):
    replacements = [
        ("Advances in Neural Information Processing Systems (NeurIPS ", "NeurIPS "),
        ("International Conference on Learning Representations (ICLR ", "ICLR "),
        ("43rd International Conference on Machine Learning (ICML ", "ICML "),
        ("Transactions on Machine Learning Research (TMLR ", "TMLR "),
        ("Conference on Uncertainty in Artificial Intelligence (UAI ", "UAI "),
        ("Reinforcement Learning Conference / RLJ (RLC ", "RLC / RLJ "),
        ("European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases (ECML/PKDD ", "ECML/PKDD "),
        ("Annual Conference of the North American Chapter of the Association for Computational Linguistics (NAACL ", "NAACL "),
        ("arXiv Preprint — Submitted to Nature Machine Intelligence (2026)", "Submitted to Nature Machine Intelligence"),
        ("arXiv Preprint (2026)", "arXiv Preprint 2026"),
        ("arXiv Preprint (2025)", "arXiv Preprint 2025"),
        ("arXiv Preprint (2024)", "arXiv Preprint 2024"),
        ("IROS 2019 Workshop on Open-Ended Learning (Macau, 2019)", "IROS 2019 Workshop on Open-Ended Learning"),
    ]
    out = conf
    for old, new in replacements:
        if old in out:
            out = out.replace(old, new)
            if out.endswith(")") and "(" not in out:
                out = out[:-1]
    return out


def abs_url(url, site_url):
    if not url:
        return ""
    if url.startswith("/"):
        return site_url.rstrip("/") + url
    return url


def resolve_pub_url(pub, site_url):
    if pub.get("resume_link"):
        return abs_url(pub["resume_link"], site_url)
    links = pub.get("links", {})
    for key in ["View Publication", "arXiv", "Paper", "View Pre-Print", "GitHub"]:
        if links.get(key):
            return abs_url(links[key], site_url)
    for u in links.values():
        if u:
            return abs_url(u, site_url)
    return ""


def resolve_proj_url(proj, site_url):
    if proj.get("resume_link"):
        return abs_url(proj["resume_link"], site_url)
    links = proj.get("links", {})
    for key in ["GitHub", "GitHub (OCAtari)", "Paper", "arXiv", "Read Write-Up"]:
        if links.get(key):
            return abs_url(links[key], site_url)
    for u in links.values():
        if u:
            return abs_url(u, site_url)
    return ""


def parse_languages(langs):
    levels = {
        "native": 1.0,
        "fluent": 0.94,
        "professional": 0.74,
        "basic": 0.22,
    }
    res = []
    for item in langs:
        m = re.match(r"^(.*?)\s*\((.*?)\)$", item.strip())
        if m:
            name, lvl = m.group(1).strip(), m.group(2).strip()
            res.append((name, lvl, levels.get(lvl.lower(), 0.5)))
    return res


def project_sort_key(pr):
    end = str(pr.get("end", ""))
    start = str(pr.get("start", "0"))
    end_num = 9999 if end == "Present" else int(re.sub(r"\D", "", end) or re.sub(r"\D", "", start) or 0)
    start_num = int(re.sub(r"\D", "", start) or 0)
    return (-end_num, -start_num)


def build_tex(is_short, config, work, edu, pubs, projects, skills, avatar_filename):
    site_url = config.get("siteUrl", "https://quentindelfosse.me")
    pkg_opt = "[compact]" if is_short else ""

    lines = [
        r"\documentclass[a4paper]{article}",
        rf"\usepackage{pkg_opt}{{bubblecv}}",
        r"\begin{document}",
        "",
    ]

    # Header
    name = tex_escape(config.get("name", ""))
    subtitle = tex_escape(config.get("resume_subtitle") or config.get("title", ""))
    lines.append(rf"\cvheader{{{avatar_filename}}}{{{name}}}{{{subtitle}}}")
    lines.append("")

    # Two-column layout: Row 1 = Work Experience | Contact + Languages
    lines.append(r"\columnratio{0.70}" if is_short else r"\columnratio{0.685}")
    lines.append(r"\begin{paracol}{2}")
    lines.append("")

    # --- ROW 1 LEFT: WORK EXPERIENCE ---
    lines.append(r"\cvsection{briefcase}{Work Experience}")
    for exp in work:
        show = exp.get("show_in_resume_short", False) if is_short else exp.get("show_in_resume", True)
        if not show:
            continue
        start = tex_escape(str(exp.get("start", "")))
        end_raw = str(exp.get("end", ""))
        end = "" if (not end_raw or end_raw == exp.get("start")) else tex_escape("Now" if end_raw == "Present" else end_raw)
        role = tex_escape(exp.get("resume_title", exp.get("title", "")))
        org = tex_escape(exp.get("resume_organization", exp.get("organization", "")))
        loc = tex_escape(exp.get("location", "").split(",")[0].strip())
        org_loc = f"{org} --- {loc}" if loc else org

        if is_short and exp.get("resume_short_description"):
            bullets = exp["resume_short_description"]
        elif not is_short and exp.get("resume_description"):
            bullets = exp["resume_description"]
        else:
            bullets = [p.strip() for p in exp.get("description", "").split("\n") if p.strip()]

        lines.append(rf"\begin{{cvevent}}{{{start}}}{{{end}}}")
        lines.append(rf"  \cvname{{{role}}}")
        lines.append(rf"  \cvorg{{{org_loc}}}")
        for idx, b in enumerate(bullets):
            if idx > 0:
                lines.append(r"  \par\vspace{0.85mm}")
            lines.append(f"  {tex_escape(b)}")
        lines.append(r"\end{cvevent}")
        lines.append("")

    # --- ROW 1 RIGHT: CONTACT + LANGUAGES ---
    lines.append(r"\cvfirstsidebar")
    lines.append(r"\cvsection{address-card}{Contact}")
    rc = config.get("resume_contact", {})
    website = rc.get("website", "")
    website_url = rc.get("website_url") or (f"https://{website}" if website else "")
    email = rc.get("email") or config.get("email", "")
    github = rc.get("github", "")
    linkedin = rc.get("linkedin", "")
    scholar = config.get("footerLinks", {}).get("Google Scholar", "")
    loc = tex_escape(config.get("location", ""))

    if website:
        lines.append(rf"\cvcontact{{globe}}{{\href{{{website_url}}}{{{tex_escape(website)}}}}}")
    if scholar:
        lines.append(rf"\cvcontact{{graduation-cap}}{{\href{{{scholar}}}{{Google Scholar}}}}")
    if github:
        lines.append(rf"\cvcontact{{github}}{{\href{{https://{github}}}{{{tex_escape(github)}}}}}")
    if linkedin:
        short_li = linkedin.replace("linkedin.com/", "")
        lines.append(rf"\cvcontact{{linkedin}}{{\href{{https://{linkedin}}}{{{tex_escape(short_li)}}}}}")
    if email:
        lines.append(rf"\cvcontact{{envelope}}{{\href{{mailto:{email}}}{{{tex_escape(email)}}}}}")
    if loc:
        lines.append(rf"\cvcontact{{map-marker-alt}}{{{loc}}}")
    lines.append("")

    langs = parse_languages(skills.get("languages", []))
    if langs:
        lines.append(r"\cvsection{language}{Languages}")
        for lname, llvl, lfrac in langs:
            lines.append(rf"\cvlang{{{tex_escape(lname)}}}{{{tex_escape(llvl)}}}{{{lfrac}}}")
        lines.append("")

    # --- ROW 2 (SYNCED HORIZONTALLY): EDUCATION | SKILLS (+ Research Focus on 2p) ---
    lines.append(r"\cvnextrow")
    lines.append(r"\cvsection{graduation-cap}{Education}")
    for ed in edu:
        show = ed.get("show_in_resume_short", True) if is_short else ed.get("show_in_resume", True)
        if not show:
            continue
        if is_short and "Doctoral" in ed.get("degree", ""):
            continue
        start = tex_escape(str(ed.get("start", "")))
        end_raw = str(ed.get("end", ""))
        end = "" if (not end_raw or end_raw == ed.get("start")) else tex_escape(end_raw)
        deg = tex_escape(ed.get("degree", ""))
        major = tex_escape(ed.get("major", ""))
        uni = tex_escape(ed.get("university", ""))
        desc = tex_escape(ed.get("description", ""))

        if "Doctoral" in ed.get("degree", ""):
            heading = r"Doctoral Studies (PhD Candidate), Computer Science"
        elif "ENSIMAG" in ed.get("university", ""):
            heading = r"Dipl\^ome d'Ing\'enieur (B.Sc.\ \& M.Sc.) --- CS \& Applied Math"
        elif "MoSIG" in ed.get("degree", "") and is_short:
            heading = r"M.Sc.\ in Artificial Intelligence and the Web (MoSIG)"
        else:
            heading = f"{deg} --- {major}"

        lines.append(rf"\begin{{cvevent}}{{{start}}}{{{end}}}")
        lines.append(rf"  \cvname{{{heading}}}")
        lines.append(rf"  \cvorg{{{uni}}}")
        if not is_short:
            if "Doctoral" in ed.get("degree", ""):
                lines.append("  Doctoral research on interpretable and neurosymbolic policy design for agent alignment (Advisor: Prof. Dr. Kristian Kersting).")
            else:
                lines.append(f"  {desc}")
        else:
            if "Master Thesis" in ed.get("degree", ""):
                lines.append("  Intrinsically motivated robotic grasping in simulation, transferred to a 3D-printed Thor arm (IROS 2019 Workshop).")
            elif "MoSIG" in ed.get("degree", ""):
                lines.append("  International M.Sc. specializing in AI technologies and Web data structures.")
            elif "ENSIMAG" in ed.get("university", ""):
                lines.append("  Grande \\'Ecole of Mathematics and Computer Science (ERASMUS at TU Darmstadt).")
            else:
                lines.append(f"  {desc}")
        lines.append(r"\end{cvevent}")
        lines.append("")

    # --- ROW 2 RIGHT: SKILLS (aligned horizontally with Education!) ---
    lines.append(r"\cvsidebar")
    rskills = skills.get("resume_skills", {})
    if rskills:
        lines.append(r"\cvsection{wrench}{Skills}")
        for cat, items in rskills.items():
            if cat == "Languages" or cat.startswith("resume_skills_"):
                continue
            lines.append(rf"\cvskillgroup{{{tex_escape(cat)}}}{{{tex_escape(', '.join(items))}}}")
        lines.append("")

    focus = config.get("resume_focus", "")
    if not is_short and focus:
        lines.append(rf"\cvsidebox{{Research Focus}}{{{tex_escape(focus)}}}")
        lines.append("")

    if is_short:
        # --- ROW 3 (1-PAGE RESUME): SELECTED PUBLICATIONS | RESEARCH FOCUS (aligned!) ---
        lines.append(r"\cvnextrow")
        lines.append(r"\cvsection{book-open}{Selected Publications}")
        selected = [p for p in pubs if p.get("show_in_resume_short", False)]
        for pub in selected:
            yr = extract_year(pub)
            ptitle = tex_escape(pub.get("resume_title", pub.get("title", "")))
            purl = resolve_pub_url(pub, site_url)
            badge = tex_escape(pub.get("badge") or ("Spotlight" if pub.get("spotlight") else ""))
            pauth = format_authors(pub.get("authors", []), config)
            pven = tex_escape(short_venue(pub.get("conference", "")))
            lines.append(rf"\cvpub{{{yr}}}{{{ptitle}}}{{{purl}}}{{{badge}}}{{{pauth}}}{{{pven}}}")

        if focus:
            lines.append(r"\cvsidebar")
            # Place Research Focus cleanly within the Selected Publications section (aligned with the 1st publication, below the heading)
            lines.append(rf"\cvsidebox[\dimexpr\cvsecgap+2\cvsecradius+1.4mm+\cvsecafter\relax]{{Research Focus}}{{{tex_escape(focus)}}}")
        lines.append(r"\cvendcolumns")
    else:
        lines.append(r"\cvendcolumns")
        lines.append("")
        lines.append(r"\newpage")
        lines.append(r"\vspace*{-2.5mm}")
        lines.append(r"\cvsection{book-open}{Publications}")
        full_pubs = [p for p in pubs if p.get("show_in_resume", True)]
        for pub in full_pubs:
            yr = extract_year(pub)
            ptitle = tex_escape(pub.get("resume_title", pub.get("title", "")))
            purl = resolve_pub_url(pub, site_url)
            badge = tex_escape(pub.get("badge") or ("Spotlight" if pub.get("spotlight") else ""))
            pauth = format_authors(pub.get("authors", []), config)
            pven = tex_escape(short_venue(pub.get("conference", "")))
            lines.append(rf"\cvpub{{{yr}}}{{{ptitle}}}{{{purl}}}{{{badge}}}{{{pauth}}}{{{pven}}}")

        full_projs = sorted([p for p in projects if p.get("show_in_resume", False)], key=project_sort_key)
        if full_projs:
            lines.append("")
            lines.append(r"\cvsection{code-branch}{Open-Source \& Robotics Projects}")
            for pr in full_projs:
                start = tex_escape(str(pr.get("start", "")))
                end_raw = str(pr.get("end", ""))
                end = "" if (not end_raw or end_raw == pr.get("start")) else tex_escape("Now" if end_raw == "Present" else end_raw)
                ptitle = tex_escape(pr.get("resume_title", pr.get("title", "")))
                purl = resolve_proj_url(pr, site_url)
                ptag = tex_escape(pr.get("resume_type", pr.get("organization", "")))
                desc_list = pr.get("resume_description") or [pr.get("description", "").split("\n")[0]]
                pdesc = tex_escape(" ".join(desc_list))
                lines.append(rf"\cvproj{{{start}}}{{{end}}}{{{ptitle}}}{{{purl}}}{{{ptag}}}{{{pdesc}}}")

    lines.append("")
    lines.append(r"\end{document}")
    return "\n".join(lines) + "\n"


def compile_pdf(tex_path, output_pdf_name):
    basename = os.path.basename(tex_path)
    jobname = os.path.splitext(basename)[0]
    print(f"Compiling {basename}...")
    cmd = ["pdflatex", "-interaction=nonstopmode", basename]
    try:
        subprocess.run(cmd, cwd=LATEX_SRC_DIR, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True)
        subprocess.run(cmd, cwd=LATEX_SRC_DIR, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True)
    except (subprocess.CalledProcessError, FileNotFoundError) as e:
        print(f"Failed to compile {basename}: {e}")
        if hasattr(e, "stdout") and e.stdout:
            print(e.stdout.decode("utf-8", errors="ignore")[-2500:])
        raise SystemExit(1)

    log_path = os.path.join(LATEX_SRC_DIR, f"{jobname}.log")
    pages = "?"
    if os.path.exists(log_path):
        with open(log_path, "r", encoding="utf-8", errors="ignore") as f:
            m = re.search(r"Output written on .*?\((\d+) pages?", f.read())
            if m:
                pages = m.group(1)

    src_pdf = os.path.join(LATEX_SRC_DIR, f"{jobname}.pdf")
    dst_pdf = os.path.join(PUBLIC_DIR, output_pdf_name)
    shutil.copy2(src_pdf, dst_pdf)
    print(f"Compiled {output_pdf_name} ({pages} pages) -> {dst_pdf}")
    return True


def main():
    if not os.path.exists(STY_PATH):
        raise SystemExit(f"Missing {STY_PATH}")

    config = load_json(CONFIG_PATH, {})
    work = load_json(os.path.join(JSON_DIR, "work-experience.json"), [])
    edu = load_json(os.path.join(JSON_DIR, "education.json"), [])
    pubs = load_json(os.path.join(JSON_DIR, "publications.json"), [])
    skills = load_json(os.path.join(JSON_DIR, "skills.json"), {})
    projects = (
        load_json(os.path.join(JSON_DIR, "alignment.json"), [])
        + load_json(os.path.join(JSON_DIR, "robotics.json"), [])
        + load_json(os.path.join(JSON_DIR, "projects.json"), [])
    )

    os.makedirs(LATEX_SRC_DIR, exist_ok=True)
    shutil.copy2(STY_PATH, os.path.join(LATEX_SRC_DIR, "bubblecv.sty"))

    avatar_rel = (config.get("image") or "/images/quentin-delfosse.png").lstrip("/")
    avatar_src = os.path.join(PUBLIC_DIR, avatar_rel)
    avatar_ext = os.path.splitext(avatar_src)[1] or ".png"
    avatar_name = f"avatar{avatar_ext}"
    if os.path.exists(avatar_src):
        shutil.copy2(avatar_src, os.path.join(LATEX_SRC_DIR, avatar_name))
    else:
        raise SystemExit(f"Avatar image not found: {avatar_src}")

    short_pdf = (config.get("resume_short") or "").lstrip("/")
    long_pdf = (config.get("resume") or "").lstrip("/")

    if short_pdf:
        short_tex = os.path.join(LATEX_SRC_DIR, os.path.splitext(short_pdf)[0] + ".tex")
        with open(short_tex, "w", encoding="utf-8") as f:
            f.write(build_tex(True, config, work, edu, pubs, projects, skills, avatar_name))
        compile_pdf(short_tex, short_pdf)

    if long_pdf:
        long_tex = os.path.join(LATEX_SRC_DIR, os.path.splitext(long_pdf)[0] + ".tex")
        with open(long_tex, "w", encoding="utf-8") as f:
            f.write(build_tex(False, config, work, edu, pubs, projects, skills, avatar_name))
        compile_pdf(long_tex, long_pdf)


if __name__ == "__main__":
    main()

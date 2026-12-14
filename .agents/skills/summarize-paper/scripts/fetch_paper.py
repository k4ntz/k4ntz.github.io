#!/usr/bin/env python3
"""Download and extract structured text, sections, figures, and tables from an arXiv paper or local PDF.

Usage:
  python3 fetch_paper.py --source 2603.23607 --out /path/to/scratch/paper_slug
  python3 fetch_paper.py --source https://arxiv.org/abs/2603.23607 --out /path/to/scratch/paper_slug
  python3 fetch_paper.py --source /path/to/local.pdf --out /path/to/scratch/paper_slug
"""

import argparse
import html
import os
import re
import shutil
import subprocess
import sys
import tarfile
import urllib.request


def normalize_arxiv_id(src: str):
    m = re.search(r"(\d{4}\.\d{4,5}(?:v\d+)?)", src)
    if m and ("arxiv.org" in src or re.fullmatch(r"\d{4}\.\d{4,5}(?:v\d+)?", src.strip())):
        return m.group(1)
    return None


def download(url: str, dest: str) -> int:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            with open(dest, "wb") as f:
                shutil.copyfileobj(resp, f)
            return resp.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception as e:
        print(f"WARN download failed for {url}: {e}", file=sys.stderr)
        return 0


def strip_tags(s: str) -> str:
    s = re.sub(
        r"<math[^>]*>.*?</math>",
        lambda m: " " + re.sub(r"<[^>]+>", "", m.group(0)).strip() + " ",
        s,
        flags=re.S,
    )
    s = re.sub(r"<[^>]+>", " ", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def html_to_text(raw: str) -> str:
    m = re.search(r"<article[^>]*>(.*?)</article>", raw, re.S)
    body = m.group(1) if m else raw
    s = re.sub(
        r"<math[^>]*>.*?</math>",
        lambda mo: " " + re.sub(r"<[^>]+>", "", mo.group(0)).strip() + " ",
        body,
        flags=re.S,
    )
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"</(p|div|h[1-6]|li|tr|figcaption)>", "\n", s)
    s = re.sub(r"</(td|th)>", " | ", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    s = re.sub(r"[ \t]+", " ", s)
    return re.sub(r"\n{3,}", "\n\n", s).strip()


def summarize_html(html_path: str, out_dir: str):
    raw = open(html_path, encoding="utf-8", errors="replace").read()
    text = html_to_text(raw)
    txt_path = os.path.join(out_dir, "paper_text.txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(text)
    print(f"TEXT: {txt_path} ({len(text)} chars, {len(text.splitlines())} lines)")

    print("\n=== HEADINGS ===")
    for m in re.finditer(r"<(h[1-4])[^>]*>(.*?)</\1>", raw, re.S):
        print(f"  {m.group(1)} | {strip_tags(m.group(2))}")

    print("\n=== FIGURES & TABLES ===")
    for i, m in enumerate(re.finditer(r"<figure([^>]*)>(.*?)</figure>", raw, re.S), 1):
        attrs, inner = m.group(1), m.group(2)
        fid = re.search(r'id="([^"]+)"', attrs)
        fcls = re.search(r'class="([^"]+)"', attrs)
        imgs = re.findall(r'<img[^>]+src="([^"]+)"', inner)
        cap_m = re.search(r"<figcaption[^>]*>(.*?)</figcaption>", inner, re.S)
        cap = strip_tags(cap_m.group(1)) if cap_m else ""
        print(f"  [{i}] id={fid.group(1) if fid else ''} class={fcls.group(1) if fcls else ''} imgs={imgs}")
        if cap:
            print(f"      CAP: {cap[:420]}")


def main():
    parser = argparse.ArgumentParser(description="Fetch arXiv paper or parse local PDF for summarization.")
    parser.add_argument("--source", required=True, help="arXiv ID, arXiv URL, or local PDF path")
    parser.add_argument("--out", required=True, help="Output directory in scratch")
    parser.add_argument("--skip-src", action="store_true", help="Skip downloading LaTeX source tarball")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)
    arxiv_id = normalize_arxiv_id(args.source)

    if arxiv_id:
        print(f"Detected arXiv ID: {arxiv_id}")
        abs_path = os.path.join(args.out, "abs.html")
        pdf_path = os.path.join(args.out, "paper.pdf")
        html_path = os.path.join(args.out, "paper.html")

        st_abs = download(f"https://arxiv.org/abs/{arxiv_id}", abs_path)
        st_pdf = download(f"https://arxiv.org/pdf/{arxiv_id}", pdf_path)
        st_html = download(f"https://arxiv.org/html/{arxiv_id}", html_path)
        print(f"HTTP status -> abs={st_abs}, pdf={st_pdf}, html={st_html}")

        if st_abs == 200:
            abs_raw = open(abs_path, encoding="utf-8", errors="replace").read()
            m_date = re.search(r"Submitted on ([^<\)]+)", abs_raw)
            if m_date:
                print(f"SUBMISSION_DATE: {m_date.group(1).strip()}")

        if st_html == 200:
            summarize_html(html_path, args.out)
        else:
            print("NOTE: arXiv HTML mirror unavailable; use paper.pdf or LaTeX src/ directly.")

        if not args.skip_src:
            tar_path = os.path.join(args.out, "src.tar.gz")
            st_src = download(f"https://arxiv.org/src/{arxiv_id}", tar_path)
            print(f"LaTeX source HTTP={st_src}")
            if st_src == 200:
                src_dir = os.path.join(args.out, "src")
                os.makedirs(src_dir, exist_ok=True)
                try:
                    with tarfile.open(tar_path, "r:*") as tf:
                        tf.extractall(src_dir)
                    print("\n=== EXTRACTED TEX / PDF / DATA ASSETS IN src/ ===")
                    for root, _, files in os.walk(src_dir):
                        for fn in sorted(files):
                            if fn.lower().endswith((".tex", ".pdf", ".csv", ".tsv", ".dat", ".json")):
                                rel = os.path.relpath(os.path.join(root, fn), src_dir)
                                print(f"  src/{rel}")
                except Exception as e:
                    print(f"WARN could not untar src.tar.gz ({e}); may be single gzipped .tex")
    else:
        if not os.path.isfile(args.source):
            sys.exit(f"ERROR: Not an arXiv ID/URL and local file not found: {args.source}")
        dest_pdf = os.path.join(args.out, "paper.pdf")
        if os.path.abspath(args.source) != os.path.abspath(dest_pdf):
            shutil.copy2(args.source, dest_pdf)
        print(f"Copied local PDF to {dest_pdf}")
        pdftotext = shutil.which("pdftotext")
        if pdftotext:
            txt_path = os.path.join(args.out, "paper_text.txt")
            subprocess.run([pdftotext, dest_pdf, txt_path], check=False)
            print(f"Extracted plain text via pdftotext: {txt_path}")
        else:
            print("NOTE: pdftotext not found; inspect paper.pdf directly with read_file.")


if __name__ == "__main__":
    main()

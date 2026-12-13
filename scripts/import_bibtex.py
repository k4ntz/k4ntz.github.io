#!/usr/bin/env python3
"""
Merge/import entries from a .bib file into content/data/publications.json.

Usage:
  python3 scripts/import_bibtex.py path/to/publications.bib [--replace]

By default, merges by normalized title so custom tags, descriptions, badges,
and homepage flags in publications.json are preserved while updating BibTeX,
venues, authors, and adding any new papers.
"""
import argparse
import json
import os
import re

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBS_PATH = os.path.join(ROOT_DIR, "content", "data", "publications.json")


def clean_tex(val):
    val = re.sub(r"\s+", " ", val).strip()
    if (val.startswith("{") and val.endswith("}")) or (val.startswith('"') and val.endswith('"')):
        val = val[1:-1]
    val = re.sub(r"[{}]", "", val)
    return val.strip()


def norm_title(title):
    return re.sub(r"[^a-z0-9]+", "", title.lower())


def parse_authors(raw):
    parts = [a.strip() for a in re.split(r"\s+and\s+", clean_tex(raw)) if a.strip()]
    out = []
    for p in parts:
        if "," in p:
            last, first = [x.strip() for x in p.split(",", 1)]
            out.append(f"{first} {last}".strip())
        else:
            out.append(p)
    return out


def infer_type(entry_type, venue):
    et = entry_type.lower()
    vl = venue.lower()
    if et in ("phdthesis", "mastersthesis"):
        return "thesis"
    if "workshop" in vl:
        return "workshop"
    if "arxiv" in vl or "preprint" in vl or "corr" in vl:
        return "preprint"
    if et == "article":
        return "journal"
    if et in ("inproceedings", "proceedings"):
        return "conference"
    return "preprint"


def parse_bib(text):
    entries = []
    raw_entries = re.split(r"\n(?=@\w+\s*\{)", "\n" + text.strip())
    for raw in raw_entries:
        raw = raw.strip()
        m = re.match(r"@(\w+)\s*\{\s*([^,]+),", raw)
        if not m:
            continue
        etype, key = m.group(1), m.group(2).strip()
        fields = {}
        for fm in re.finditer(r"(\w+)\s*=\s*(\{(?:[^{}]|\{[^{}]*\})*\}|\"[^\"]*\"|\d+)", raw, re.S):
            fields[fm.group(1).lower()] = clean_tex(fm.group(2))
        title = fields.get("title")
        if not title:
            continue
        venue = fields.get("booktitle") or fields.get("journal") or fields.get("school") or "Preprint"
        year = fields.get("year", "")
        if year and year not in venue:
            venue = f"{venue} ({year})"
        links = {}
        if fields.get("url"):
            links["Paper"] = fields["url"]
        if fields.get("eprint"):
            links["arXiv"] = f"https://arxiv.org/abs/{fields['eprint']}"
        elif fields.get("doi") and "Paper" not in links:
            links["Paper"] = f"https://doi.org/{fields['doi']}"
        entries.append({
            "title": title,
            "authors": parse_authors(fields.get("author", "")),
            "type": infer_type(etype, venue),
            "conference": venue,
            "description": fields.get("abstract", ""),
            "tags": ["Agent Alignment"],
            "links": links,
            "bibtex": raw,
            "date": year,
            "show_on_homepage": False,
            "show_on_website": True,
            "show_in_resume": True,
            "show_in_resume_short": False,
        })
    return entries


def main():
    parser = argparse.ArgumentParser(description="Import/merge .bib into content/data/publications.json")
    parser.add_argument("bibfile", help="Path to .bib file")
    parser.add_argument("--replace", action="store_true", help="Replace publications.json instead of merging")
    args = parser.parse_args()

    with open(args.bibfile, "r", encoding="utf-8") as f:
        parsed = parse_bib(f.read())

    if args.replace or not os.path.exists(PUBS_PATH):
        merged = parsed
    else:
        with open(PUBS_PATH, "r", encoding="utf-8") as f:
            existing = json.load(f)
        by_title = {norm_title(p["title"]): p for p in existing}
        added, updated = 0, 0
        for item in parsed:
            nt = norm_title(item["title"])
            if nt in by_title:
                cur = by_title[nt]
                cur["bibtex"] = item["bibtex"]
                if item["authors"]:
                    cur["authors"] = item["authors"]
                for k, v in item["links"].items():
                    cur.setdefault("links", {}).setdefault(k, v)
                updated += 1
            else:
                existing.append(item)
                by_title[nt] = item
                added += 1
        merged = existing
        print(f"Merged {args.bibfile}: updated {updated}, added {added}, total {len(merged)}")

    with open(PUBS_PATH, "w", encoding="utf-8") as f:
        json.dump(merged, f, indent=4, ensure_ascii=False)
        f.write("\n")
    print(f"Wrote {PUBS_PATH}")


if __name__ == "__main__":
    main()

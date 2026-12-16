#!/usr/bin/env python3
"""Refresh _data/scholar_metrics.yml from the public OpenAlex API."""

from datetime import date
import json
import math
from pathlib import Path
import urllib.request

AUTHOR_ID = "A5018263416"
ORCID = "0000-0002-8272-3119"
START_YEAR = 2015
OUT_PATH = Path(__file__).resolve().parent.parent / "_data" / "scholar_metrics.yml"


def main() -> None:
    url = f"https://api.openalex.org/authors/{AUTHOR_ID}?mailto=optlab@zju.edu.cn"
    req = urllib.request.Request(url, headers={"User-Agent": "ZJUOptLabSite/1.0"})
    data = json.loads(urllib.request.urlopen(req, timeout=20).read().decode("utf-8"))

    by_year = sorted(
        (
            {"year": int(row["year"]), "count": int(row["cited_by_count"])}
            for row in data.get("counts_by_year", [])
            if int(row["year"]) >= START_YEAR
        ),
        key=lambda r: r["year"],
    )
    recent_5yr = sum(r["count"] for r in by_year[-5:])
    peak = max((r["count"] for r in by_year), default=100)
    axis_max = max(200, int(math.ceil(peak / 200.0) * 200))

    stats = data.get("summary_stats", {})
    today = date.today()
    updated_str = f"{today.year}年{today.month}月{today.day}日"

    lines = [
        'source: "OpenAlex"',
        f'source_note: "数据来源：OpenAlex（ORCID {ORCID}）"',
        f'updated_at: "{updated_str}"',
        f'author_id: "{AUTHOR_ID}"',
        f'orcid: "{ORCID}"',
        f'openalex_url: "https://openalex.org/authors/{AUTHOR_ID}"',
        'scholar_url: "https://scholar.google.com/citations?user=B6xWNvgAAAAJ"',
        "",
        f'total_citations: {int(data.get("cited_by_count", 0))}',
        f'h_index: {int(stats.get("h_index", 0))}',
        f'i10_index: {int(stats.get("i10_index", 0))}',
        f'works_indexed: {int(data.get("works_count", 0))}',
        'patents_count: "50+"',
        f"recent_5yr_citations: {recent_5yr}",
        f"max_annual_citations: {axis_max}",
        "",
        "citations_by_year:",
    ]
    for row in by_year:
        lines.append(f'  - year: {row["year"]}')
        lines.append(f'    count: {row["count"]}')

    OUT_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Updated {OUT_PATH} ({data.get('cited_by_count')} citations, h-index {stats.get('h_index')})")


if __name__ == "__main__":
    main()

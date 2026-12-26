"""Draw the README's calendar from the same snapshot as the Pages dashboard."""
from __future__ import annotations

from bisect import bisect_right
from datetime import date, timedelta

MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
COLORS = ("#eceae0", "#b9ccfa", "#82a3ff", "#466bea", "#1d3abc")
LEVELS = (1, 3, 8, 17)


def _window(days: list[dict]) -> list[tuple[date, int]]:
    """Keep 25 full Sunday–Saturday weeks and the latest, possibly partial week."""
    counts = {}
    for row in days:
        day, count = date.fromisoformat(row["date"]), row["count"]
        if day in counts or type(count) is not int or count < 0:
            raise ValueError(f"Invalid or duplicate contribution day: {day}")
        counts[day] = count
    if not counts:
        raise ValueError("Missing contribution calendar")
    end = max(counts)
    start = end - timedelta(days=(end.weekday() + 1) % 7, weeks=25)
    result = []
    for offset in range((end - start).days + 1):
        day = start + timedelta(days=offset)
        if day not in counts:
            raise ValueError(f"Missing contribution day: {day}")
        result.append((day, counts[day]))
    return result


def render_calendar(snapshot: dict) -> str:
    days = _window(snapshot["calendar"])
    period = f"{days[0][0]:%Y.%m.%d} – {days[-1][0]:%Y.%m.%d}"
    total = sum(count for _, count in days)
    summary = f"{total:,} contribution{'s' if total != 1 else ''}"
    merged = [pr["repo"] for pr in snapshot["prs"] if pr["state"] == "merged"]
    repos = len(set(merged))
    footer = (f"{len(merged):,} merged PR{'s' if len(merged) != 1 else ''}"
              f" in {repos:,} {'repository' if repos == 1 else 'repositories'}")

    svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="856" height="336" '
        'viewBox="0 0 856 336" role="img" aria-labelledby="summary details">',
        f'<title id="summary">{summary} · {period}</title>',
        f'<desc id="details">{footer}. Daily activity from Sunday to Saturday. '
        'Color levels: 0, 1–2, 3–7, 8–16, 17 or more contributions.</desc>',
        '<defs><path id="sheet" d="M14 16Q3 16 3 28Q4 97 3 159T3 318Q3 328 13 328'
        'Q212 327 425 328T837 328Q848 328 848 316Q847 232 848 157T848 25'
        'Q848 15 839 16Q638 15 425 16T14 16Z"/></defs>',
        '<g xmlns:xlink="http://www.w3.org/1999/xlink" stroke="#191815" stroke-width="2.3">',
        '<use xlink:href="#sheet" x="4" y="4" fill="#191815"/>',
        '<use xlink:href="#sheet" fill="#fffef9"/>',
        '</g>',
    ]
    for x in range(35, 835, 32):
        svg.append(f'<circle cx="{x}" cy="22" r="4.3" fill="#191815"/>'
                   f'<path d="M{x} 22c-3-18 10-25 10-10" fill="none" stroke="#191815" '
                   'stroke-width="3.6" stroke-linecap="round"/>')

    svg.extend([
        '<g font-family="Arial, Liberation Sans, sans-serif" font-size="17" fill="#5c5b56">',
        '<path d="M29 68Q110 63 228 66L224 73Q120 70 30 76Z" fill="#ffcf32"/>',
        f'<text x="29" y="67" fill="#191815" font-size="24" font-weight="bold">{summary}</text>',
        '<text x="821" y="66" text-anchor="end" font-size="18" '
        f'font-family="Consolas, Liberation Mono, monospace">{period}</text>',
    ])
    for row, label in ((1, "Mon"), (3, "Wed"), (5, "Fri")):
        svg.append(f'<text x="66" y="{130 + row * 23}" text-anchor="end">{label}</text>')
    for i, (day, count) in enumerate(days):
        col, row = divmod(i, 7)
        x, y = 81 + col * 29, 114 + row * 23
        if day.day == 1:
            svg.append(f'<text x="{min(x, 789)}" y="102">{MONTHS[day.month - 1]}</text>')
        color = COLORS[bisect_right(LEVELS, count)]
        svg.append(f'<rect x="{x}" y="{y}" width="24" height="19" rx="3" fill="{color}">'
                   f'<title>{day} · {count}</title></rect>')

    svg.extend([
        '<path d="M34 293v10m1-10q1 8 11 10" fill="none" stroke="#244ce9" stroke-width="2.4"/>',
        '<g fill="#fffef9" stroke="#244ce9" stroke-width="2.4">'
        '<circle cx="34" cy="291" r="3"/><circle cx="34" cy="306" r="3"/>'
        '<circle cx="47" cy="303" r="3"/></g>',
        f'<text x="62" y="305" fill="#393834">{footer}</text>',
        '<text x="651" y="305" text-anchor="end">Less</text>',
        '<text x="821" y="305" text-anchor="end">More</text>',
    ])
    for i, color in enumerate(COLORS):
        svg.append(f'<rect x="{662 + i * 22}" y="290" width="17" height="17" rx="3" '
                   f'fill="{color}" stroke="#191815" stroke-opacity=".1"/>')
    svg.append('</g></svg>')
    return "\n".join(svg) + "\n"

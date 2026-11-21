"""A minimal reference for the status-tile colour convention (COMPOSITION.md
§13a) — the one real pattern that caused repeated back-and-forth in a
consuming product because no reference covered it: a list where the row's
colour signals the item's *state*, not its identity. Contrast this directly
with `reference-dashboard`'s "Recent plans" list (§13's entity-identity
colour) — same List row recipe, opposite colour convention.

Run: python3 scripts/author-specs/reference-status-list.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from helpers import *  # noqa: F401,F403,E402
from helpers import S, text, list_row, muted, status_tile, header, canvas, page, section, write_spec  # noqa: E402


def request_row(name, status_key, status_label, meta):
    return list_row(
        status_tile(status_key, status_label),
        name,
        muted(status_label, meta),
    )


def status_list():
    rows = [
        request_row("Onboarding plan for Brightwell Ltd", "sent", "Sent", "Nov 18"),
        request_row("Onboarding plan for Harbor & Finch", "in_progress", "In progress", "Started Nov 16"),
        request_row("Onboarding plan for Lumen Works", "completed", "Completed", "Nov 12"),
    ]
    body = canvas([
        section("Requests", [stack("column", children=rows, gap="0")]),
    ])
    return {
        "id": "reference-status-list",
        "name": "Reference · Status list (§13a)",
        "frame": {"width": 1280, "height": 500},
        "root": page([header(), body]),
    }


if __name__ == "__main__":
    write_spec(status_list())

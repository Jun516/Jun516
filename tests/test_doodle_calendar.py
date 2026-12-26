from datetime import date, timedelta
import unittest
import xml.etree.ElementTree as ET

from scripts.doodle_calendar import _window, render_calendar


class DoodleCalendarTest(unittest.TestCase):
    def setUp(self):
        monday = date(2026, 1, 5)
        self.days = [{"date": (monday + timedelta(days=i)).isoformat(), "count": 1}
                     for i in range(365)]

    def test_sunday_aligned_and_incomplete_final_week(self):
        days = _window(self.days)
        self.assertEqual(days[0][0].weekday(), 6)
        self.assertEqual(len(days), 25 * 7 + 2)
        self.assertEqual(days[-1][0].isoformat(), self.days[-1]["date"])

    def test_gaps_duplicates_and_invalid_counts_fail(self):
        for bad in ([], self.days[:-2] + self.days[-1:], self.days + self.days[-1:],
                    self.days[:-1] + [{**self.days[-1], "count": -1}]):
            with self.assertRaises(ValueError):
                _window(bad)

    def test_svg_uses_daily_counts_and_unique_merged_repos(self):
        data = {"calendar": self.days, "prs": [
            {"state": "merged", "repo": "one/tool"},
            {"state": "merged", "repo": "one/tool"},
            {"state": "open", "repo": "two/library"},
        ]}
        svg = ET.fromstring(render_calendar(data))
        self.assertIn("177 contributions", svg.find("{*}title").text)
        self.assertIn("2 merged PRs in 1 repository", svg.find("{*}desc").text)
        self.assertEqual(len(svg.findall(".//{*}rect/{*}title")), 177)

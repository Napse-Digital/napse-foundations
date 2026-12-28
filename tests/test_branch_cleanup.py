"""Safety tests for branch cleanup planner invariants."""

import unittest

from tools.ci.branch_cleanup import plan_branch_deletions


def branch(name, sha, protected=False):
    return {"name": name, "commit": {"sha": sha}, "protected": protected}


def merged_pr(name, sha):
    return {
        "state": "closed",
        "merged_at": "2026-12-28T17:00:00Z",
        "base": {"ref": "main"},
        "head": {
            "ref": name,
            "sha": sha,
            "repo": {"full_name": "Napse-Digital/napse-foundations"},
        },
        "number": 7,
    }


class BranchCleanupSafetyTests(unittest.TestCase):
    def test_preserve_branch_used_as_base_by_an_open_pull_request(self):
        result = plan_branch_deletions(
            branches=[branch("feat/base", "abc")],
            pull_requests=[merged_pr("feat/base", "abc")],
            open_pull_requests=[{
                "head": {"ref": "feat/stacked"},
                "base": {"ref": "feat/base"},
                "title": "Stacked work",
                "body": "",
            }],
            open_issues=[],
            comparisons={},
            default_branch="main",
            canonical_branch="main",
            repository="Napse-Digital/napse-foundations",
        )
        self.assertEqual(result, [])


if __name__ == "__main__":
    unittest.main()

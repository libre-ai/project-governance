import importlib.util
import json
from pathlib import Path
import unittest
import subprocess
import sys
import tempfile

HERE = Path(__file__).parent
spec = importlib.util.spec_from_file_location("composition", HERE / "prepare-composition.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class CompositionTests(unittest.TestCase):
    def setUp(self):
        self.manifest = json.loads((HERE / "manifest.json").read_text())

    def test_target_revision_changes_only_target(self):
        before = module.prepare(self.manifest, "schemas-and-contracts")
        after = module.prepare(self.manifest, "schemas-and-contracts", "a" * 40)
        differences = [new["path"] for old, new in zip(before["checkouts"], after["checkouts"]) if old != new]
        self.assertEqual(differences, ["schemas-and-contracts"])

    def test_rejects_unknown_target_branch_ref_and_injected_command(self):
        for target, revision in [("../secret", None), ("unknown", None), ("project-governance", "main"), ("project-governance", "$(touch bad)")]:
            with self.assertRaises(ValueError):
                module.prepare(self.manifest, target, revision)
        self.manifest["repositories"]["project-governance"]["check"] = [["sh", "-c", "anything"]]
        with self.assertRaises(ValueError):
            module.prepare(self.manifest, "project-governance")

    def test_rejects_missing_extra_or_ambiguous_dependency(self):
        for mutation in [lambda m: m["repositories"].pop("project-governance"), lambda m: m["repositories"]["schemas-and-contracts"]["dependencies"].append("../outside"), lambda m: m["repositories"]["schemas-and-contracts"].update(ref="main")]:
            value = json.loads(json.dumps(self.manifest))
            mutation(value)
            with self.assertRaises(ValueError):
                module.prepare(value, "schemas-and-contracts")

    def test_all_targets_have_bounded_plans_and_no_recovery_paths(self):
        for target in self.manifest["repositories"]:
            plan = module.prepare(self.manifest, target)
            self.assertLessEqual(len(plan["checkouts"]), 19)
            self.assertEqual(plan["target"], target)
            self.assertNotIn("recovery", json.dumps(plan))
            self.assertTrue(plan["checks"])

    def test_no_remaining_target_asks_for_a_cargo_source_or_an_advisory_database(self):
        for target in module.ORDER:
            plan = module.prepare(self.manifest, target)
            self.assertEqual(plan["cargoSources"], [])
            self.assertIsNone(plan["advisoryDatabase"])
            self.assertEqual([step["cwd"] for step in plan["install"]], [row["path"] for row in plan["checkouts"]])
            self.assertTrue(all(step["argv"] == ["bun", "install", "--frozen-lockfile", "--ignore-scripts"] for step in plan["install"]))

    def test_advisory_database_paths_are_relative_and_confined(self):
        for target, row in module.OFFLINE_ADVISORY_DATABASES.items():
            self.assertIn(target, module.ORDER)
            self.assertEqual(set(row), {"lock", "cacheDirectory"})
            for value in row.values():
                self.assertRegex(value, r"^[A-Za-z0-9._-]+(/[A-Za-z0-9._-]+)*$")
                self.assertNotIn("..", value.split("/"))

    def test_cli_emits_argv_only_and_rejects_duplicate_json(self):
        result = subprocess.run([sys.executable, str(HERE / "prepare-composition.py"), "--target", "schemas-and-contracts"], capture_output=True, text=True, check=False)
        self.assertEqual(result.returncode, 0, result.stderr)
        plan = json.loads(result.stdout)
        self.assertEqual(plan["checks"][-1]["argv"], ["bun", "run", "check"])
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "manifest.json"
            path.write_text('{"schemaVersion":"a","schemaVersion":"b"}')
            result = subprocess.run([sys.executable, str(HERE / "prepare-composition.py"), "--target", "project-governance", "--manifest", str(path)], capture_output=True, text=True, check=False)
            self.assertEqual(result.returncode, 1)
            self.assertEqual(result.stdout, "")
            self.assertEqual(result.stderr.strip(), "Composition rejected")


if __name__ == "__main__":
    unittest.main()

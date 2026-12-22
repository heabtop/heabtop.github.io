"""Refresh the DB share manifest from the Git index. Stage DB file changes first."""
import argparse
import json
from pathlib import Path
import re
import secrets
import string
import subprocess

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--tree-json", type=Path, help="Use a complete GitHub tree in place of the local Git index")
args = parser.parse_args()
root = Path(__file__).resolve().parents[2]
manifest = root / "db" / "_share-index.json"
extensions = set("md markdown xlsx xls csv docx pdf txt epub fb2 json jpg jpeg png html htm".split())
def supported(path):
    return (path.startswith("db/") and path not in {"db/index.html", "db/_share-index.json"}
            and all(part and not part.startswith(".") for part in path.split("/"))
            and not any(ord(c) < 32 or c == chr(92) for c in path)
            and Path(path).suffix.lower().lstrip(".") in extensions)
if args.tree_json:
    data = json.loads(args.tree_json.read_text())
    if data["truncated"]:
        raise SystemExit("Incomplete repository tree")
    paths = {e["path"] for e in data["tree"] if e["type"] == "blob" and e["mode"] == "100644"}
else:
    raw = subprocess.check_output(["git", "ls-files", "-z", "--stage", "--", "db/"], cwd=root)
    paths = set()
    for entry in raw.decode().split(chr(0)):
        if not entry:
            continue
        meta, path = entry.split("\t", 1)
        mode, _, stage = meta.split()
        if stage != "0":
            raise SystemExit("Resolve merge conflicts before rebuilding the manifest")
        if mode in {"100644", "100755"}:
            paths.add(path)
old = json.loads(manifest.read_text()) if manifest.exists() else {}
if not isinstance(old, dict) or any(not re.fullmatch(r"[a-zA-Z0-9]{8}", key) or not supported(path) for key,path in old.items()):
    raise SystemExit("Invalid existing manifest")
if len(set(old.values())) != len(old):
    raise SystemExit("Duplicate existing manifest path")
used = set(old)
by_path = {path: key for key, path in old.items()}
result = {}
for path in sorted(filter(supported, paths)):
    key = by_path.get(path)
    if not key:
        while not key or key in used:
            key = "".join(secrets.choice(string.ascii_letters + string.digits) for _ in range(8))
        used.add(key)
    result[key] = path
content = json.dumps(result, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
if not manifest.exists() or manifest.read_text() != content:
    target = manifest.with_suffix(".tmp")
    target.write_text(content, encoding="utf-8")
    target.replace(manifest)
print(f"{len(result)} documents indexed")

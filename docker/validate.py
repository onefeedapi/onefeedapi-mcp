"""Offline consistency check. Requires PyYAML."""
import json
from pathlib import Path
import yaml

root = Path(__file__).resolve().parent
spec = json.loads((root.parent / "server.json").read_text())
folder = root / "servers" / "onefeedapi"
profile = yaml.safe_load((root / "onefeedapi.yaml").read_text())
proposal = yaml.safe_load((folder / "server.yaml").read_text())
for entry in (profile, proposal):
    assert entry["type"] == "remote" and entry["name"] == "onefeedapi"
    assert entry["remote"] == {"transport_type": "streamable-http", "url": "https://onefeedapi.com/mcp"}
    assert entry["remote"]["url"] == spec["remotes"][0]["url"]
    assert entry["remote"]["transport_type"] == spec["remotes"][0]["type"]
    assert "secrets" not in entry and "oauth" not in entry
assert profile["title"] == proposal["about"]["title"] == spec["title"]
assert profile["description"] and proposal["about"]["description"]
assert profile["icon"] == proposal["about"]["icon"]
assert proposal["source"]["project"] == spec["repository"]["url"]
assert json.loads((folder / "tools.json").read_text()) == []
assert (folder / "readme.md").read_text().strip() == "Docs: " + profile["readme"]
assert profile["readme"] == spec["websiteUrl"]
print("Profile, proposal and registry metadata agree")

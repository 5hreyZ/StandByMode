#!/bin/bash
set -e
cd "$(dirname "$0")"

python3 -c '
import os, json, re, time

img_dir = "images"
exts = (".jpg", ".jpeg", ".png", ".webp", ".gif")
files = sorted([
    f for f in os.listdir(img_dir)
    if os.path.isfile(os.path.join(img_dir, f)) and f.lower().endswith(exts)
])

with open(os.path.join(img_dir, "manifest.json"), "w") as out:
    json.dump(files, out, indent=2)
    out.write("\n")

with open("sw.js", "r") as sw_in:
    sw_text = sw_in.read()

new_cache = f"standby-v{int(time.time())}"
sw_text = re.sub(r"var CACHE_NAME = '\''[^'\'']+'\''", f"var CACHE_NAME = '\''{new_cache}'\''", sw_text, count=1)

with open("sw.js", "w") as sw_out:
    sw_out.write(sw_text)

print(f"Updated images/manifest.json with {len(files)} image(s): {files}")
print(f"Bumped sw.js cache to {new_cache}")
'

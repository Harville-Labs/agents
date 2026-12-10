#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

mkdir -p .duo-plugin
python3 -c '
import json

src = json.load(open(".claude-plugin/plugin.json"))
out = {k: src[k] for k in ("name", "version", "description")}
open(".duo-plugin/plugin.json", "w").write(json.dumps(out, indent=2) + "\n")
'
for pair in "skills ../skills" "agents ../agents" "rules ../rules"; do
  set -- $pair
  dest=".duo-plugin/$1"
  if [ -L "$dest" ]; then
    rm "$dest"
  elif [ -e "$dest" ]; then
    echo "error: $dest exists and is not a symlink" >&2
    exit 1
  fi
  ln -s "$2" "$dest"
done

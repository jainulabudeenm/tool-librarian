#!/usr/bin/env bash
# Rebuild skills/tool-librarian.skill from skills/tool-librarian/.
# The folder is the source of truth. The .skill zip is the artifact npx installs.
# Run this after editing anything under skills/tool-librarian/.
set -euo pipefail

cd "$(dirname "$0")/.."

rm -f skills/tool-librarian.skill
cd skills
zip -qrD tool-librarian.skill tool-librarian -x '.*' -x '*/.*'

echo "packed skills/tool-librarian.skill"
unzip -Z1 tool-librarian.skill | sed 's/^/  /'

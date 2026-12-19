#!/usr/bin/env bash
# Rebuild skills/tool-librarian.skill from skills/tool-librarian/.
# The folder is the source of truth, and npx installs the folder. The .skill zip is for upload to claude.ai.
# Run this after editing anything under skills/tool-librarian/.
set -euo pipefail

cd "$(dirname "$0")/.."

rm -f skills/tool-librarian.skill
cd skills
zip -qrD tool-librarian.skill tool-librarian -x '.*' -x '*/.*'

echo "packed skills/tool-librarian.skill"
unzip -Z1 tool-librarian.skill | sed 's/^/  /'

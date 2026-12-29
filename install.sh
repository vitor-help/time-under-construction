#!/usr/bin/env bash
set -euo pipefail
UUID=devtest-time-under-construction@vitor
SRC="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/$UUID"
DEST="${XDG_DATA_HOME:-$HOME/.local/share}/cinnamon/desklets"
TARGET="$DEST/$UUID"
[[ -f "$SRC/desklet.js" && -f "$SRC/metadata.json" ]] || exit 1
mkdir -p "$DEST"
STAGE=$(mktemp -d "$DEST/.tempo-install.XXXXXX")
trap 'rm -rf -- "$STAGE"' EXIT
cp -a -- "$SRC" "$STAGE/new"
if [[ -e "$TARGET" ]]; then
  BACKUP=$(mktemp -d "${XDG_DATA_HOME:-$HOME/.local/share}/tempo-backup.XXXXXX")
  mv -- "$TARGET" "$BACKUP/$UUID"
  if ! mv -- "$STAGE/new" "$TARGET"; then mv -- "$BACKUP/$UUID" "$TARGET"; exit 1; fi
  echo "Código anterior preservado em $BACKUP"
else
  mv -- "$STAGE/new" "$TARGET"
fi
for l in en es zh_CN; do
  d="${XDG_DATA_HOME:-$HOME/.local/share}/locale/$l/LC_MESSAGES"; mkdir -p "$d"
  cp -- "$TARGET/locale/$l/LC_MESSAGES/$UUID.mo" "$d/"
done
echo 'Tempo em Obras 3.1.0-rc.1 instalado. Reinicie o Cinnamon.'

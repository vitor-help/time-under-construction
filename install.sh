#!/usr/bin/env bash
set -euo pipefail
UUID='time-under-construction@vitor'
SRC="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/$UUID"
DEST="$HOME/.local/share/cinnamon/desklets"
TARGET="$DEST/$UUID"
[[ -f "$SRC/desklet.js" && -f "$SRC/metadata.json" && -f "$SRC/settings-schema.json" ]] || { echo 'Pacote incompleto.' >&2; exit 1; }
mkdir -p "$DEST"
STAGE=$(mktemp -d "$DEST/.tempo-install.XXXXXX")
cleanup() { rm -rf -- "$STAGE"; }
trap cleanup EXIT
cp -a -- "$SRC" "$STAGE/new"
if [[ -e "$TARGET" ]]; then mv -- "$TARGET" "$STAGE/old"; fi
if ! mv -- "$STAGE/new" "$TARGET"; then
  if [[ -e "$STAGE/old" ]]; then mv -- "$STAGE/old" "$TARGET"; fi
  exit 1
fi
for locale in en es zh_CN; do
  dst="$HOME/.local/share/locale/$locale/LC_MESSAGES"
  mkdir -p "$dst"
  cp -- "$TARGET/locale/$locale/LC_MESSAGES/$UUID.mo" "$dst/$UUID.mo"
done
OLD="$DEST/tempo-em-obras@vitor"
if [[ -d "$OLD" ]]; then
  BACKUP="$HOME/.local/share/tempo-em-obras-backups"
  mkdir -p "$BACKUP"
  mv -- "$OLD" "$BACKUP/legacy-$(date +%Y%m%d-%H%M%S)-$$"
fi
printf 'Tempo em Obras 1.0.9 instalado.\nArquivos antigos substituídos; preferências do Cinnamon não foram removidas.\nReinicie o Cinnamon (X11: Alt+F2, r) ou encerre e reabra a sessão Wayland.\n'

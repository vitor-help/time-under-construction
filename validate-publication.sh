#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
UUID=time-under-construction@vitor
REPO="${1:?Informe o caminho de um clone oficial cinnamon-spices-desklets}"
REPO="$(cd -- "$REPO" && pwd)"
[[ -f "$REPO/validate-spice" ]] || { echo 'Validador oficial não encontrado'; exit 1; }
[[ ! -e "$REPO/$UUID" ]] || { echo 'Candidata já existe no clone; não será sobrescrita.'; exit 1; }
cp -a -- "$ROOT/spices-draft/$UUID" "$REPO/$UUID"
cd -- "$REPO"
./validate-spice "$UUID"

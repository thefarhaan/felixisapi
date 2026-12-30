#!/usr/bin/env bash
# The FelixisAPI installer moved to https://felixisapi.co/install.sh
# This shim keeps old `curl ... github.io ... | bash` one-liners working.
set -euo pipefail
exec bash -c "$(curl -fsSL https://felixisapi.co/install.sh)"

#!/bin/sh
# Build Emerald on Linux with the cloud toolchain or a system ARM installation.
set -eu
cd "$(dirname "$0")/.."
if [ -r /workspace/.hoenn/activate ]; then
    . /workspace/.hoenn/activate
fi

make -j"${JOBS:-4}" -O all
test -s pokeemerald.gba
# BIOS SWI 5 is VBlankIntrWait. Stop at the first frame wait.
timeout 10 tools/mgba/mgba-rom-test -l 0 -S 5 pokeemerald.gba
sha256sum pokeemerald.gba

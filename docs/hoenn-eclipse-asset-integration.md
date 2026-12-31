# Hoenn Eclipse asset integration

Status: sources identified; assets not imported or tested.

## Sources
- https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo — review credits and permission per asset.
- https://github.com/lbsbezerra/pokeemerald-modern-oras — ORAS tiles by leob0505, reuse and modification with credit: https://www.reddit.com/r/PokemonROMhacks/comments/1de5m2z/release_leob0505_orasinspired_custom_tilesets_for/
- https://github.com/lbsbezerra/pokeemerald-pokezelda — optional backgrounds and UI; release credits El Espriteador, Bilsu Art, llshadow, vol, mudskip, leob0505; verify individual assets before import.
- https://github.com/grunt-lucas/porytiles — tileset compiler.
- https://github.com/huderlem/porymap — map editor.

## Integration policy
Keep current expansion base and existing maps, Vantyr, player design, story events and collision. Do not replace engine with Modern Emerald. Stage assets separately with source URL, pinned revision, author, permission and modifications. Import tiles, palettes, metatiles, attributes and animations together; preserve existing metatile IDs or remap every affected layout. Validate 4bpp palettes, tile and metatile budgets, animation slots, collision, layering and map transitions. Import backgrounds and sprites separately. Use a test map to preview assets before rollout. Build using the repository's existing toolchain and test in emulator; record commit, build result and screenshots. Never claim playable until verified. Do not commit copyrighted base ROM binaries. No arbitrary asset pack is guaranteed compatible without conversion.

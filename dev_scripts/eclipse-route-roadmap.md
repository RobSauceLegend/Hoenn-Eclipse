# Hoenn redesign log

Work in numerical order. These are starting ideas. Adapt each to the existing terrain, plot and access gates. Keep Route 101 free of the discarded island chain. A route can take multiple runs. Update its row with the candidate branch, evidence, remaining issues and exact next edit. Use Git history to confirm integration. Keep untested work open.

| Route | Design direction | Status | Evidence and next step |
| --- | --- | --- | --- |
| 101 | Woodland clearing within the existing footprint | Cedar graphics candidate | eclipse/nightly-20261231-cedar includes dev_scripts/cedar.js. Run node dev_scripts/cedar.js once from a clean working tree after building gbagfx, then rebuild. Verify the resulting maps and both Birch approaches before integration. Private Sunwood testing is separate. |
| 102 | Pond loop and shaded fishing bank | Queued | — |
| 103 | Tidal lookout with clear rival staging | Queued | — |
| 104 | Coastal boardwalk and forest approach | Queued | — |
| 105 | Reef channels and a sheltered landing | Queued | — |
| 106 | Sea cave approach and tide pools | Queued | — |
| 107 | Island shallows and sandbar detour | Queued | — |
| 108 | Wreck approach and salvage cove | Queued | — |
| 109 | Beach dunes and a seaside picnic nook | Queued | — |
| 110 | Cycle road underpass and wetland path | Queued | — |
| 111 | Desert dunes and a sand-sheltered ruin | Queued | — |
| 112 | Volcanic foothills and a switchback | Queued | — |
| 113 | Ash-covered grove and glassy outcrop | Queued | — |
| 114 | Waterfall overlook and meteor trail | Queued | — |
| 115 | Cliffside beach and hidden terrace | Queued | — |
| 116 | Tunnel approach and rocky clearing | Queued | — |
| 117 | Flower meadows and a garden lane | Queued | — |
| 118 | River crossing and a fishing inlet | Queued | — |
| 119 | Rainforest canopy and waterfall ledge | Queued | — |
| 120 | Reflecting pools and a mossy side path | Queued | — |
| 121 | Safari approach and marsh overlook | Queued | — |
| 122 | Memorial mountain landing and quiet shallows | Queued | — |
| 123 | Berry terraces and a downhill spur | Queued | — |
| 124 | Dive reef and coral shelf | Queued | — |
| 125 | Rocky shoals and a small cave landing | Queued | — |
| 126 | Crater rim and a diving alcove | Queued | — |
| 127 | Deep water channel and a sheltered reef | Queued | — |
| 128 | Seafloor approach and a rocky lookout | Queued | — |
| 129 | Ocean ridge and a dive pocket | Queued | — |
| 130 | Open-water shoals and a hidden sandbar | Queued | — |
| 131 | Tower approach and a tidal arch | Queued | — |
| 132 | Current puzzle and a safe rest island | Queued | — |
| 133 | Branching currents and a reward beach | Queued | — |
| 134 | Current exit and a submerged landmark | Queued | — |

## Review each route

- Draw original tiles and improve terrain, depth, paths, landmarks and environmental movement. Add an accessible optional area with a worthwhile discovery. Check other maps using shared art. Match adjoining map edges, weather and battle scenery.
- Preserve story order, character roles, required encounters, item availability, travel abilities, difficulty and return paths. Trace both sides of every connection and warp including underwater pairs. Check collisions, ledges, elevation, currents, encounter zones and escape routes.
- Inspect map scripts and callers outside the map. Change activation zones, flags, facing, spawn locations, camera cues and movement sequences together with the layout. Check all approach tiles before, during and after events. Test leaving and returning, reloading, both player variants where relevant, and attempted sequence breaks. Check for clipping, offscreen action, empty pauses, accidental repeats and softlocks.
- For Route 101 check both entry triggers at (10,19) and (11,19), the chase from (0,15) and (0,16), access to the bag at (7,14), all three exit barriers, the starter battle, lab transition and unrestricted return. These are baseline coordinates. Update them together if rerouting.
- Record actual tests, before/after renders, emulator evidence and unresolved gaps. Static renders cannot verify events. Require applicable CI and event playtests before completion.
- Once routes are finished, audit remaining settlements, interiors, caves, underwater maps, landmarks and the regional map. Run a full progression review.

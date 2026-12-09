# Fix It Wrong — Enhancement Plan (v2, place-file build)

## What was wrong with v1 (installer)
The Command Bar installer worked but chained the game to a 1,800-line paste:
map not visible/editable until run, no diff/review workflow, brittle against
Studio enum differences (hit live: nil Material halted the build).

## v2 approach: team-style project, compiled place file
- **Rojo 7.7.1 project** (`game/`): sources in `src/`, map generated into
  `default.project.json` by `tools/gen_project.js`, compiled to a genuine
  binary `FixItWrong.rbxl` (+ `.rbxlx` XML) that opens directly in Studio.
- Map is **serialized**: every bench, machine, prop visible and editable in
  Studio. No imported models/scripts (zero scrub risk, no glare metals).
- Runtime pivots are normalized by the server at startup from part
  references, so behaviour does not depend on serialized model pivots.

## Map upgrades (all native parts, mobile-budgeted)
- Exterior: sidewalk + road with dashed line, 2 streetlamps, planters,
  chalkboard sign, crates/barrels.
- Interior per bench: zoned floor mat with hazard border, pegboard with
  hanging tools, parts shelf with labelled bins, stool, status lamp.
- Shop-wide: string lights (emissive only), wall clock, posters,
  rotating ceiling fan (runtime-animated), window glow, wall sign.
- Machines: status dome (colour = state), rivets, vents, cable, nameplate,
  4 toppers; customers get hat/scarf variants.
- Budget: < ~1,200 instances, ≤9 PointLights, shadows only from sunlight.

## Animation / juice (no external assets)
- Customer idle bob/sway, happy hop on payment; machine spark-shake while
  waiting; status lamp pulses by state; bolt = grounded leg-swing + body
  roll + dust emitter; ceiling fan spin.
- Client: cash popups, low-patience red vignette pulse, shop panel slide-in,
  toast notifications, wrench tint follows owned skins.

## Systems (all server-authoritative, persisted in DataStore v2)
- Core loop unchanged: Cracked +55 / Standard +35 / Correct +30, bolt
  chase (3 taps = half pay), patience timeout.
- Tips: every 3rd consecutive Correct pays +10 tip (Big Tip Jar doubles).
- Upgrades (cash sinks, 3 levels each): Comfy Stool (+3s patience/lvl),
  Big Tip Jar (tip x2/lvl), Soft Paws (bolted machine 20% slower/lvl).
  Bought via shop panel (`ShopAction` remote, fully re-validated server-side).
- Session quests (rotate on completion): earn 250, 5 correct, recover 2
  bolted machines → cash reward + toast. Session-only by design.
- Skins: Rose Wrench free at 25 lifetime correct (unchanged); Golden
  Wrench Game Pass is the only Robux item (`GoldenWrenchPassId` in Config).

## UI (mobile-first, one thumb)
Top cash/streak bar, patience bar, status line, three 70px part buttons,
shop button opening an upgrade/skin panel, quest tracker, toasts.
Safe-area aware via UISizeConstraint; big targets; no text walls.

## Verification before delivery
Rojo build (rbxl + rbxlx), luaparse on all Luau sources, instance/class
counts from output, pivot-normalization and anti-exploit checks in code.
Not verifiable here: actual Studio Play — first Play test is the live check.

## Maintenance notes for one creator
Prices/chances/pass id/sound ids live in `ReplicatedStorage.FIW.Config`;
map tweaks = edit parts in Studio or tweak `tools/gen_project.js` and
rebuild; no backend; weekly content = new quest lines / topper swaps.

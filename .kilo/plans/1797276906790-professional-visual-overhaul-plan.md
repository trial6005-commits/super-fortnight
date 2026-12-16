# Professional Visual Overhaul — Crystal Forge Tycoon

## Goal
Transform the current flat/blocky build into a professional, human-made-looking,
top-tier-competitive Roblox tycoon visual experience — without touching the proven
gameplay loop, remotes, or save format.

## Decisions (confirmed with user)
- **Art direction:** "Bright world, neon mine" — glossy bright cartoon surface
  (spawn/refinery/market, Theme Park Tycoon 2-class readability) + darker cavern
  mine zone with emissive crystals as the hero contrast area.
- **Scope:** Visuals only as committed plan. Pets / gamepasses / social are an
  optional Phase 2 sketch (own plan later; gamepasses also can't activate until
  the place is published under the user's account).
- **Performance:** Mobile-first low-end. Hard budgets for parts/particles/lights;
  subtle post effects; every cycle verified for instance census + clean play.

## Current state (baseline)
- Clean loop, 0 Lua errors: Main 1381 lines, HUD 513 lines, Config 6 tiers,
  15 remotes. Saved `/artifacts/CrystalForgeTycoon.rbxl`.
- Screenshots (`playtest-full2.png` etc.) show: flat green slab, single colored
  block per station, overlapping billboard labels at spawn, no character-visible
  composition, default-feeling daylight despite Lighting effects existing in the
  place (Atmosphere/ColorCorrection/Bloom/SunRays per STATE.md).
- Docs are partly stale: STATE.md line counts (1131/384) and the
  COMPETITIVE_ANALYSIS gap table predate completed work. DEVLOG is authoritative.
- HUD is readable (currency pill, tutorial banner, polished leaderboard) but
  hardcodes styling despite a Theme module existing in GameShared.

## Hard constraints (do not violate)
1. **rustudio MCP only; primitives only.** No external meshes/decals/images —
   CDN asset delivery fails TLS in-sandbox and would be unverifiable. Build all
   visuals from Part/WedgePart/Cylinder(Ball)/Beam/ParticleEmitter/SurfaceGui/
   BillboardGui/UI objects. Existing sound IDs stay (they resolve on real clients).
2. **`world` folder ordering (C32 lesson):** `CrystalForgeWorld` is created before
   `createShard`; all builders run after it. Every cycle asserts shards > 0.
3. **Never move gameplay anchors:** station/pad positions, ProximityPrompt parents
   and reachability, shard spawn positions, teleport destinations, upgrade pad
   names (`UpgradePad_*`) stay byte-stable. Visuals wrap/extend anchors only.
4. **HUD `safeConnect` stays defined before all handlers.** Bytecode + clean play
   after every edit; sloppy replaces corrupt scripts — verify before saving.
5. **Sandbox renderer caveat:** weak-GPU llvmpipe disables Bloom/SunRays in
   screenshots. Verify post-effect *values* via `get_properties`, pixels only
   for composition.
6. **Cycle discipline (existing loop):** one coherent phase per cycle; stop play →
   save `/artifacts/CrystalForgeTycoon.rbxl` → update STATE/DEVLOG/BACKLOG.
   Copy the .rbxl to a cycle-tagged backup before risky cycles (32K, trivial cost).
7. **No new player state, remotes, or Config changes** in this plan → zero
   save-migration risk. Lighting effect instances stay in the place file and are
   tuned in edit mode via MCP properties (not rebuilt in Main).

## Budget gates (mobile-first)
Set exact numbers in the art bible (Cycle 0) from a live census, then enforce:
- Total world parts and ParticleEmitter count/Rate caps per emitter
- Max ~4 PointLights scene-wide (emissive materials carry the rest)
- Post effects conservative (Bloom threshold high, intensity low; SunRays low)
- No Future lighting; no per-frame client physics tricks

## Execution order (one cycle each, self-verified)

### Cycle 0 — Baseline + art bible (docs only, no code)
- Capture fixed-anchor screenshots: spawn vista, refinery front, market front,
  mine zone, zone 2 (MCP `screenshot` + scrot full-display for HUD).
- Census via `run_luau`: part count, emitter count/rates, lights.
- Write `/artifacts/ART_DIRECTION.md`: palette (surface brights + mine neons,
  reusing RARITY_COLORS), material pairings, signage spec (billboard size/
  offset/font/stroke), spacing/trim kit rules, budgets, do/don't list,
  "human-made" signals (consistent corner radius, aligned label heights,
  repeated trim language, named builder helpers).

### Cycle 1 — Lighting & ground composition
- Tune Lighting in edit mode: ClockTime/GeographicLatitude, Fog, Atmosphere
  (density/offset/glare), ColorCorrection (slight saturation/contrast),
  Bloom + SunRays conservative. Verify via `get_properties`.
- Ground system in Main: keep baseplate, add path strips (spawn→refinery,
  market, mine), plaza disc at spawn, edge trim — mostly flat boxes, same
  footprint. Screenshot spawn vista.

### Cycle 2 — Builder kit refactor (invisible, de-risks everything after)
- In Main, after `world` creation: palette/material locals + helpers
  (`makePart`, `makeSign`, `addTrim`, restyled pad maker) with human-readable
  names. Refactor station construction to use them with **identical**
  positions/prompts/names. Bytecode + play + prompt/shard assertions must
  match pre-refactor exactly.

### Cycle 3 — Hero stations: Refinery + Market
- Refinery → machine: platform, body, chimney (re-parent existing smoke
  emitter to chimney top), side pipes (cylinders), neon furnace mouth,
  framed sign board. Keep prompt + position.
- Market → stall: platform, posts, striped awning, counter, crates/barrels,
  re-parent sparkle emitter. Keep prompt + position.
- Screenshot front three-quarter views; fix label overlap via signage spec.

### Cycle 4 — Neon mine zone + upgrade shopfront + pads
- Mine: dark rock corner (large rotated dark parts), decorative neon crystal
  clusters (wedges/rotated boxes, rarity colors), redesigned geode props.
  Shard spawn positions and worker logic untouched.
- Upgrade wall → shopfront frame + header; pads restyled, names/logic intact.
- Rebirth/Daily/Teleport pads → pedestal + flat ring + cheap beacon column
  (transparent neon cylinder; no Beams unless trivially verified).

### Cycle 5 — Spawn vista + environment dressing (thumbnail shot)
- Entrance arch: two crystal pillars + "CRYSTAL FORGE TYCOON" billboard sign
  framing the spawn sightline (refinery left, market right, mine glow beyond).
- Dressing within budget: edge fences, stylized trees (cylinder trunk + ball
  foliage), rocks, lamp posts (emissive balls; lights only if budget allows),
  zone-2 crystal props. Census gate enforced.

### Cycle 6 — HUD design-system pass
- Audit HUD hardcoded colors/sizes; route through Theme tokens (extend Theme
  module if needed — HUD-only change, preserve `safeConnect` ordering and all
  handler/remote names, UIScale + isMobile behavior).
- Unify panels: corner radius, stroke, header bar, padding; polish currency
  pill, combo display, toasts (tween in/out), tutorial banner. Leaderboard
  keeps its polish, aligned to tokens.
- Screenshot full-display (HUD visible) at spawn + one mobile-viewport check
  by code inspection (window resize unavailable in sandbox).

### Cycle 7 — VFX / juice / audio cohesion
- Audit every action's feedback exists: mine burst, refine smoke, sell sparkle,
  upgrade/expand/rebirth/daily celebrations, rarity flash (all largely present);
  normalize emitter parenting (children of working parts), rates, and lifetimes
  to budget. Verify the 7 `playSound` calls cover all actions; optional tiny
  pitch/volume variation. No new external audio.

### Cycle 8 — Performance + final QA
- Full census vs budget; trim worst offenders.
- Final fixed-anchor screenshot set vs Cycle 0 baseline; thumbnail test
  (spawn vista readable at small size).
- Final clean play (0 Lua errors modulo TLS sound), save, update
  STATE/DEVLOG/BACKLOG, mark ART_DIRECTION compliance checklist.

### Optional Phase 2 sketch (explicitly deferred, own plan required)
Pets (follower + income boost), gamepass hooks (needs published place +
account-owned passes), social plot visits, weather/night cycle. Not part of
this plan's acceptance.

## Validation (every cycle)
1. `get_bytecode` ok for edited script.
2. Play → `output_errors` contains only the known TLS death-sound error.
3. `run_luau` assertions: stations/pads/prompts present, shards > 0,
   FX children present, instance census ≤ budget.
4. Fixed-anchor screenshots (MCP viewport + scrot full for HUD) compared
   against baseline; post-effect values checked via properties (llvmpipe
   hides Bloom in pixels).
5. Stop → save place → update STATE.md / DEVLOG.md / BACKLOG.md.

## Failure modes & mitigations
- Nil-`world` regression (C32): builders after folder creation + shard assert.
- Prompt unreachable after station rebuild: keep prompt parent/position;
  assert prompt exists and station block doesn't envelop the pad (screenshot).
- Label clutter: single signage spec, fixed StudsOffset heights, AlwaysOnTop
  only where intended; screenshot gate at spawn.
- Mobile perf creep: census gate per cycle, emitter rate caps, light budget,
  conservative post settings.
- HUD refactor breakage: safeConnect-first rule, handler-name freeze,
  bytecode+play+HUD-Loaded log check each edit.
- Invisible-in-sandbox effects (Bloom): tune by property values with
  conservative numbers safe for low-end real clients.

## Out of scope
New gameplay systems, monetization activation, external assets, publishing,
chat/admin/analytics; moving any gameplay anchor; save-format changes.

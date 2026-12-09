FIX IT WRONG — OPEN & PLAY
==========================
1. Open FixItWrong.rbxl in Roblox Studio (double-click, or File -> Open).
   The map is fully serialized: walk it in Edit mode, move anything.
   (FixItWrong.rbxlx is the same place in XML for diffing/review.)
2. Press Play. Expect in Output: "[FIW] Server ready: 6 benches..."
   - You spawn at your bench. Tap CRACKED / STANDARD / CORRECT.
   - Correct pays +30 and builds your streak; every 3rd in a row pays a tip.
   - Cracked (+55) may BOLT: chase it, click/tap it 3 times for half pay.
   - Shop (top-right) sells 3 upgrade tracks for cash. Quests track at top-left.
   - Solo works: NPC customers loop at all 6 benches.
3. Before publishing: Game Settings -> enable "Studio Access to API
   Services" to test DataStore saves; save/publish to your own experience.

CONFIG (ReplicatedStorage.FIW.Config in Studio, or src/shared/Config.luau)
- Parts prices/bolt chances, patience, tip values, upgrade costs, quests.
- GoldenWrenchPassId: paste your Game Pass id to enable the Robux skin
  (0 = cosmetic-only free Rose Wrench at 25 correct repairs).
- SoundIds: paste your own licensed sound ids or leave silent.

REBUILDING THE PLACE FILE (team workflow)
- Map source: tools/gen_project.js -> default.project.json (Rojo).
- Scripts: src/server, src/shared, src/client.
- Build: rojo build -o FixItWrong.rbxl   (Rojo 7.7.1:
  https://github.com/rojo-rbx/rojo/releases/download/v7.7.1/rojo-7.7.1-linux-x86_64.zip
  — pick the asset for your OS on the same release page.)
- Tweak the map in Studio directly, or edit the generator and rebuild.

NOTES
- Signs, name tags, price tags and spark/dust emitters are created by the
  server at runtime onto named anchor parts (ShopSign, Poster_1..4,
  Chalkboard, Head, Core_*). GUIs are built by the client script.
- DataStore key FixItWrong_v2. Saves write on payment/upgrade/purchase.
- MaxPlayers 6 benches; a 7th player spectates from the fallback spawn.

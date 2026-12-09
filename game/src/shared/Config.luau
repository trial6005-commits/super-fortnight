
local Config = {
	BenchCount = 6,
	PatienceSeconds = 25,
	BoltSeconds = 10,
	RoseMilestone = 25,
	-- GamePass id for the pure-gold wrench skin. 0 = not set up yet:
	-- the shop then only explains the free Rose Wrench path.
	GoldenWrenchPassId = 0,
	-- Every TipEvery-th consecutive Correct repair pays a tip on top.
	TipBase = 10,
	TipEvery = 3,
	Parts = {
		Cracked = { Pay = 55, BoltChance = 0.45 },
		Standard = { Pay = 35, BoltChance = 0.15 },
		Correct = { Pay = 30, BoltChance = 0 },
	},
	-- Cash upgrades, 3 levels each. Field = save-data key (server-owned).
	Upgrades = {
		Patience = { Field = "UpgPatience", Title = "Comfy Stool", Desc = "+3s customer patience", Costs = { 150, 400, 900 } },
		Tip = { Field = "UpgTip", Title = "Big Tip Jar", Desc = "+10 tip value", Costs = { 150, 400, 900 } },
		Paws = { Field = "UpgPaws", Title = "Soft Paws", Desc = "Bolted machines 20% slower", Costs = { 150, 400, 900 } },
	},
	-- Rotating session quests. Progress kinds: Earn (cash gained),
	-- Correct (correct repairs), Recover (bolted machines caught).
	QuestOrder = { "Earn", "Correct", "Recover" },
	QuestGoals = { Earn = 250, Correct = 5, Recover = 2 },
	QuestRewards = { Earn = 100, Correct = 120, Recover = 150 },
	-- Optional sound asset ids per cue. Empty = silent. Paste your own
	-- licensed audio ids here and the server will play them.
	SoundIds = { Clunk = "", Spark = "", Honk = "", Pay = "", Bolt = "" },
}
return Config

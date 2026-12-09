--[[
	Fix It Wrong — self-contained Roblox Studio Command Bar installer
	====================================================================
	WHERE TO RUN: Roblox Studio, Edit mode (Play must be stopped).
	HOW: open View -> Command Bar, paste this ENTIRE file, press Enter.

	BACKUP FIRST (do this before running):
	File -> Save to File a uniquely named .rbxlx copy OUTSIDE the target
	place, then open that copy once to verify it loads. Running this
	installer ERASES authored content in the target place (map, terrain,
	scripts, UI, etc.) and builds Fix It Wrong instead. It never publishes.

	WHAT IT DOES, IN ORDER:
	1. Preflight (Edit mode, not running, place check, script-source test).
	2. Refuses to run twice over a completed install unless you set
	   CONFIG.AllowWipeOfExistingInstall = true below.
	3. Clears authored content in Workspace, Lighting, ReplicatedFirst,
	   ReplicatedStorage, ServerScriptService, ServerStorage, StarterGui,
	   StarterPack, StarterPlayer, SoundService, Teams. Required services,
	   mandatory containers, Terrain and Camera are preserved.
	4. Verifies nothing old remains; stops and lists paths if it fails.
	5. Builds the shop, 6 benches, machines, customers, lighting, UI,
	   server + client scripts. No third-party models are imported, so
	   there are zero imported scripts to scrub and no glare-prone metals.

	No reset logic exists in the runtime game scripts. This clear step
	runs only when you paste this installer in Edit mode.
]]

local CONFIG = {
	-- 0 = any place (the installer prints the PlaceId so you can check it
	-- before pressing Enter). Set this to hard-lock one target place.
	ExpectedPlaceId = 0,
	-- Second-run guard. Leave false. Only set true if you deliberately
	-- want to erase a completed Fix It Wrong install and build again.
	AllowWipeOfExistingInstall = false,
	ShopName = "FixItWrongShop",
	InstallVersion = 1,
}

local function main()
	local RunService = game:GetService("RunService")
	local Workspace = game:GetService("Workspace")

	-- ============ 1. PREFLIGHT (no game content built yet) ============
	if not RunService:IsStudio() then
		warn("[FIW] STOP: run this in Roblox Studio, not in a live game.")
		return
	end
	if RunService:IsRunning() then
		warn("[FIW] STOP: Play/Run is active. Stop the playtest, then paste again.")
		return
	end
	print("[FIW] Target place:", game.Name, "| PlaceId:", game.PlaceId, "| ExperienceId (GameId):", game.GameId)
	if CONFIG.ExpectedPlaceId ~= 0 and game.PlaceId ~= CONFIG.ExpectedPlaceId then
		warn("[FIW] STOP: PlaceId mismatch. Expected", CONFIG.ExpectedPlaceId, "but this place is", game.PlaceId)
		return
	end
	local srcOk, srcErr = pcall(function()
		local t = Instance.new("ModuleScript")
		t.Source = "return 1"
		t:Destroy()
	end)
	if not srcOk then
		warn("[FIW] STOP: cannot write script Source in this session:", srcErr)
		return
	end

	-- Second-execution guard: never erase a COMPLETED install silently.
	-- A partial build (crashed mid-install, no marker) does not block a
	-- rerun: the clear step wipes it and the build starts over.
	local existingShop = Workspace:FindFirstChild(CONFIG.ShopName)
	local alreadyInstalled = (existingShop and existingShop:GetAttribute("FIW_InstalledVersion") ~= nil)
		or game:GetService("ServerScriptService"):FindFirstChild("FIWServer")
	if alreadyInstalled and not CONFIG.AllowWipeOfExistingInstall then
		warn("[FIW] STOP: Fix It Wrong is already installed in this place.")
		warn("[FIW] To erase it and rebuild, set CONFIG.AllowWipeOfExistingInstall = true at the top of this file, then paste again.")
		return
	end
	if existingShop and not alreadyInstalled then
		print("[FIW] Found a partial previous build (no completion marker); clearing it and rebuilding.")
	end

	-- ============ 2. CLEAR the previous authored world ============
	local KEEP = {
		Workspace = { Terrain = true, Camera = true },
		StarterPlayer = { StarterPlayerScripts = true, StarterCharacterScripts = true },
	}
	local CLEAR_SERVICES = {
		"Workspace", "Lighting", "ReplicatedFirst", "ReplicatedStorage",
		"ServerScriptService", "ServerStorage", "StarterGui", "StarterPack",
		"StarterPlayer", "SoundService", "Teams",
	}
	local function clearChildren(parent, keepSet)
		for _, child in ipairs(parent:GetChildren()) do
			if not (keepSet and keepSet[child.Name]) then
				-- Destroy only, pcall'd: locked template objects (Baseplate,
				-- default Sky/effects) reject Parent=nil with noisy errors,
				-- but Destroy removes them fine. The verify step below is
				-- the real gate if anything survives.
				pcall(function()
					child:Destroy()
				end)
			end
		end
	end
	for _, svcName in ipairs(CLEAR_SERVICES) do
		local svc = game:GetService(svcName)
		clearChildren(svc, KEEP[svcName])
		if svcName == "StarterPlayer" then
			for _, containerName in ipairs({ "StarterPlayerScripts", "StarterCharacterScripts" }) do
				local c = svc:FindFirstChild(containerName)
				if c then
					clearChildren(c, nil)
				end
			end
		end
	end
	pcall(function()
		Workspace.Terrain:Clear()
	end)

	-- ============ 3. VERIFY nothing authored remains ============
	local blocked = {}
	for _, svcName in ipairs(CLEAR_SERVICES) do
		local svc = game:GetService(svcName)
		for _, child in ipairs(svc:GetChildren()) do
			if not (KEEP[svcName] and KEEP[svcName][child.Name]) then
				table.insert(blocked, svcName .. "." .. child.Name)
			end
		end
		if svcName == "StarterPlayer" then
			for _, containerName in ipairs({ "StarterPlayerScripts", "StarterCharacterScripts" }) do
				local c = svc:FindFirstChild(containerName)
				if c and #c:GetChildren() > 0 then
					table.insert(blocked, svcName .. "." .. containerName .. " (non-empty)")
				end
			end
		end
	end
	if #blocked > 0 then
		warn("[FIW] STOP: clearance failed. These authored paths remain (recover from your .rbxlx backup):")
		for _, p in ipairs(blocked) do
			warn("[FIW]   " .. p)
		end
		return
	end
	print("[FIW] Clearance verified. Building Fix It Wrong...")

	-- ============ Build helpers (edit-time only) ============
	local COL = {
		Wall = Color3.fromRGB(23, 63, 60),
		WallDark = Color3.fromRGB(13, 36, 34),
		Floor = Color3.fromRGB(20, 38, 36),
		Joint = Color3.fromRGB(7, 18, 16),
		Diamond = Color3.fromRGB(43, 66, 62),
		Yellow = Color3.fromRGB(232, 195, 58),
		Timber = Color3.fromRGB(99, 66, 40),
		TimberTop = Color3.fromRGB(138, 98, 63),
		TinDark = Color3.fromRGB(79, 107, 102),
		DarkMetal = Color3.fromRGB(32, 40, 38),
		Orange = Color3.fromRGB(255, 154, 60),
		Hazard = Color3.fromRGB(255, 93, 71),
		Green = Color3.fromRGB(95, 208, 138),
		Black = Color3.fromRGB(12, 16, 15),
		White = Color3.fromRGB(240, 244, 242),
	}
	local MAT = {
		Concrete = Enum.Material.Concrete,
		Diamond = Enum.Material.DiamondPlate,
		Wood = Enum.Material.Wood,
		WoodPlanks = Enum.Material.WoodPlanks,
		Corroded = Enum.Material.CorrodedMetal,
		Smooth = Enum.Material.SmoothPlastic,
		Neon = Enum.Material.Neon,
		Glass = Enum.Material.Glass,
		Grass = Enum.Material.Grass,
	}
	-- Some Studio builds lack/rename enum members; an invalid member reads
	-- back as nil and assigning nil to Material halts the whole build.
	-- Replace any nil entry once, up front, instead of crashing mid-build.
	for matKey, matValue in pairs(MAT) do
		if matValue == nil then
			warn("[FIW] Material alias '" .. matKey .. "' is unavailable in this Studio; using SmoothPlastic instead.")
			MAT[matKey] = Enum.Material.SmoothPlastic
		end
	end

	local function part(parent, name, size, cf, mat, color, collide, transparency)
		local p = Instance.new("Part")
		p.Name = name
		p.Size = size
		p.CFrame = cf
		p.Material = mat or Enum.Material.SmoothPlastic
		p.Color = color or Color3.fromRGB(255, 255, 255)
		p.Anchored = true
		p.CanCollide = collide ~= false
		p.Transparency = transparency or 0
		p.CastShadow = true
		if mat == MAT.Corroded then
			p.Reflectance = 0
		end
		p.Parent = parent
		return p
	end
	local function cyl(parent, name, size, cf, mat, color, collide, transparency)
		local p = part(parent, name, size, cf, mat, color, collide, transparency)
		local ok = pcall(function()
			p.Shape = Enum.PartType.Cylinder
		end)
		if not ok then
			warn("[FIW] Cylinder shape unavailable for " .. name)
		end
		return p
	end
	local function ball(parent, name, size, cf, mat, color, collide, transparency)
		local p = part(parent, name, size, cf, mat, color, collide, transparency)
		pcall(function()
			p.Shape = Enum.PartType.Ball
		end)
		return p
	end
	local function conePart(parent, name, size, cf, mat, color, collide, transparency)
		local p = part(parent, name, size, cf, mat, color, collide, transparency)
		local ok = pcall(function()
			p.Shape = Enum.PartType.Cone
		end)
		if not ok then
			pcall(function()
				p.Shape = Enum.PartType.Cylinder
			end)
		end
		return p
	end
	local function billboard(parentPart, name, scaleSize, maxDist, text, textColor, bgColor)
		local g = Instance.new("BillboardGui")
		g.Name = name
		g.Size = UDim2.fromScale(scaleSize.X, scaleSize.Y)
		g.MaxDistance = maxDist
		g.AlwaysOnTop = false
		g.LightInfluence = 0
		g.StudsOffset = Vector3.new(0, 2.2, 0)
		local label = Instance.new("TextLabel")
		label.Name = "Text"
		label.Size = UDim2.fromScale(1, 1)
		label.BackgroundColor3 = bgColor
		label.BackgroundTransparency = 0.25
		label.TextColor3 = textColor
		label.Font = Enum.Font.GothamBold
		label.TextScaled = true
		label.Text = text
		label.Parent = g
		g.Parent = parentPart
		return g
	end
	local function uiCorner(parent, radius)
		local c = Instance.new("UICorner")
		c.CornerRadius = UDim.new(0, radius or 10)
		c.Parent = parent
		return c
	end

	-- ============ 4. LIGHTING ============
	local Lighting = game:GetService("Lighting")
	Lighting.ClockTime = 18.6
	Lighting.Brightness = 2
	Lighting.GlobalShadows = true
	Lighting.Ambient = Color3.fromRGB(36, 52, 48)
	Lighting.OutdoorAmbient = Color3.fromRGB(50, 62, 70)
	Lighting.EnvironmentSpecularScale = 0.35
	Lighting.FogEnd = 220

	local atmo = Instance.new("Atmosphere")
	atmo.Name = "ShopAtmosphere"
	atmo.Density = 0.12
	atmo.Offset = 0
	atmo.Color = Color3.fromRGB(120, 150, 145)
	atmo.Decay = Color3.fromRGB(40, 70, 66)
	atmo.Glare = 0
	atmo.Haze = 0.4
	pcall(function()
		atmo.Parent = Lighting
	end)

	local bloom = Instance.new("BloomEffect")
	bloom.Name = "ShopBloom"
	bloom.Intensity = 0.3
	bloom.Size = 24
	bloom.Threshold = 1.6
	pcall(function()
		bloom.Parent = Lighting
	end)

	local cc = Instance.new("ColorCorrectionEffect")
	cc.Name = "ShopGrade"
	cc.Saturation = -0.04
	cc.Contrast = 0.04
	cc.Brightness = 0
	cc.TintColor = Color3.fromRGB(255, 240, 220)
	pcall(function()
		cc.Parent = Lighting
	end)

	local rays = Instance.new("SunRaysEffect")
	rays.Name = "ShopRays"
	rays.Intensity = 0.04
	rays.Spread = 0.7
	pcall(function()
		rays.Parent = Lighting
	end)

	-- ============ 5. SHOP SHELL, FLOOR, PORCH ============
	local Shop = Instance.new("Folder")
	Shop.Name = CONFIG.ShopName
	Shop.Parent = Workspace
	local Shell = Instance.new("Folder")
	Shell.Name = "Shell"
	Shell.Parent = Shop
	local BenchesRoot = Instance.new("Folder")
	BenchesRoot.Name = "Benches"
	BenchesRoot.Parent = Shop
	local CustomersRoot = Instance.new("Folder")
	CustomersRoot.Name = "Customers"
	CustomersRoot.Parent = Shop
	local Props = Instance.new("Folder")
	Props.Name = "Props"
	Props.Parent = Shop

	-- Floor slab + exterior ground (exterior top sits 1 stud below shop floor)
	part(Shell, "FloorSlab", Vector3.new(76, 1, 48), CFrame.new(0, -0.5, 0), MAT.Concrete, COL.Floor)
	part(Shell, "ExteriorGround", Vector3.new(220, 1, 220), CFrame.new(0, -1.5, 0), MAT.Concrete, COL.WallDark, true)
	-- Porch deck south of the door plus invisible edges so the doorway stays open
	part(Shell, "PorchDeck", Vector3.new(24, 0.5, 12), CFrame.new(0, -0.25, 29), MAT.WoodPlanks, COL.Timber)
	part(Shell, "PorchBarrierBack", Vector3.new(24, 9, 1), CFrame.new(0, 4, 34.6), MAT.Smooth, COL.Black, true, 1)
	part(Shell, "PorchBarrierL", Vector3.new(1, 9, 12), CFrame.new(-11.6, 4, 29), MAT.Smooth, COL.Black, true, 1)
	part(Shell, "PorchBarrierR", Vector3.new(1, 9, 12), CFrame.new(11.6, 4, 29), MAT.Smooth, COL.Black, true, 1)
	-- Fallback spawn for a 7th+ player (benches cap at 6); assigned players are teleported to their bench
	local fallbackSpawn = Instance.new("SpawnLocation")
	fallbackSpawn.Name = "FallbackSpawn"
	fallbackSpawn.Size = Vector3.new(5, 0.4, 5)
	fallbackSpawn.CFrame = CFrame.new(0, 0.2, 18)
	fallbackSpawn.Material = MAT.Diamond
	fallbackSpawn.Color = COL.Diamond
	fallbackSpawn.Transparency = 0.35
	fallbackSpawn.Neutral = true
	fallbackSpawn.Anchored = true
	fallbackSpawn.CanCollide = true
	fallbackSpawn.Parent = Shell

	-- Walls (14 studs high: far above jump reach; roof seals the top)
	part(Shell, "WallNorth", Vector3.new(76, 14, 2), CFrame.new(0, 7, -23), MAT.Concrete, COL.Wall)
	part(Shell, "WallWest", Vector3.new(2, 14, 44), CFrame.new(-37, 7, 0), MAT.Concrete, COL.Wall)
	part(Shell, "WallEast", Vector3.new(2, 14, 44), CFrame.new(37, 7, 0), MAT.Concrete, COL.Wall)
	-- South wall in two segments leaving an 8-stud door gap (x -4..4)
	part(Shell, "WallSouthL", Vector3.new(34, 14, 2), CFrame.new(-21, 7, 23), MAT.Concrete, COL.Wall)
	part(Shell, "WallSouthR", Vector3.new(34, 14, 2), CFrame.new(21, 7, 23), MAT.Concrete, COL.Wall)
	part(Shell, "LintelAboveDoor", Vector3.new(8, 3, 2), CFrame.new(0, 12.5, 23), MAT.Concrete, COL.Wall)
	-- Door frame + open door panel
	part(Shell, "DoorPostL", Vector3.new(0.8, 11, 2.4), CFrame.new(-4.2, 5.5, 23), MAT.Timber, COL.Timber)
	part(Shell, "DoorPostR", Vector3.new(0.8, 11, 2.4), CFrame.new(4.2, 5.5, 23), MAT.Timber, COL.Timber)
	local doorPanel = part(Shell, "DoorPanel", Vector3.new(7.4, 10, 0.5),
		CFrame.new(-6.2, 5, 25.6) * CFrame.Angles(0, math.rad(-52), 0), MAT.WoodPlanks, COL.TimberTop)

	-- Roof + beams + ceiling lamps
	part(Shell, "Roof", Vector3.new(76, 1, 48), CFrame.new(0, 14.5, 0), MAT.Concrete, COL.WallDark)
	for _, bz in ipairs({ -18, -9, 0, 9, 18 }) do
		part(Shell, "RoofBeam", Vector3.new(72, 1, 1.6), CFrame.new(0, 13.7, bz), MAT.Wood, COL.Timber)
	end
	for _, lx in ipairs({ -18, 18 }) do
		cyl(Shell, "LampRod", Vector3.new(3.2, 0.3, 0.3), CFrame.new(lx, 12.4, 0) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, COL.DarkMetal, false)
		local shade = conePart(Shell, "LampShade", Vector3.new(4, 1.6, 4), CFrame.new(lx, 10.6, 0) * CFrame.Angles(math.pi, 0, 0), MAT.Corroded, COL.WallDark, false)
		shade.CastShadow = false
		local bulb = ball(Shell, "LampBulb", Vector3.new(1, 1, 1), CFrame.new(lx, 10.1, 0), MAT.Neon, COL.Orange, false)
		bulb.CastShadow = false
		local pl = Instance.new("PointLight")
		pl.Name = "CeilingLight"
		pl.Color = COL.Orange
		pl.Brightness = 1.1
		pl.Range = 22
		pl.Shadows = false
		pl.Parent = bulb
	end

	-- Wall trim: skirting + top timber strip (inner faces)
	part(Shell, "SkirtN", Vector3.new(72, 1.2, 0.4), CFrame.new(0, 0.6, -21.8), MAT.Wood, COL.Timber, false)
	part(Shell, "SkirtS", Vector3.new(72, 1.2, 0.4), CFrame.new(0, 0.6, 21.8), MAT.Wood, COL.Timber, false)
	part(Shell, "SkirtW", Vector3.new(0.4, 1.2, 44), CFrame.new(-35.8, 0.6, 0), MAT.Wood, COL.Timber, false)
	part(Shell, "SkirtE", Vector3.new(0.4, 1.2, 44), CFrame.new(35.8, 0.6, 0), MAT.Wood, COL.Timber, false)
	part(Shell, "TrimN", Vector3.new(72, 0.8, 0.4), CFrame.new(0, 12.8, -21.8), MAT.Timber, COL.Timber, false)
	part(Shell, "TrimS", Vector3.new(72, 0.8, 0.4), CFrame.new(0, 12.8, 21.8), MAT.Timber, COL.Timber, false)

	-- Windows: dark frames + dusk glass, high on the walls (non-collidable panes)
	local function window(parent, name, cf, w, h)
		part(parent, name .. "Frame", Vector3.new(w + 0.8, h + 0.8, 0.25), cf, MAT.Wood, COL.Timber, false)
		local glass = part(parent, name .. "Glass", Vector3.new(w, h, 0.3), cf, MAT.Glass, Color3.fromRGB(140, 180, 190), false, 0.45)
		glass.CastShadow = false
		return glass
	end
	window(Shell, "WinS1", CFrame.new(-22, 9.5, 22.1), 9, 3)
	window(Shell, "WinS2", CFrame.new(22, 9.5, 22.1), 9, 3)
	window(Shell, "WinS3", CFrame.new(0, 12.4, 22.1), 7, 2)
	window(Shell, "WinW1", CFrame.new(-36.1, 9.5, -10) * CFrame.Angles(0, math.rad(90), 0), 9, 3)
	window(Shell, "WinW2", CFrame.new(-36.1, 9.5, 10) * CFrame.Angles(0, math.rad(90), 0), 9, 3)
	window(Shell, "WinE1", CFrame.new(36.1, 9.5, -10) * CFrame.Angles(0, math.rad(90), 0), 9, 3)
	window(Shell, "WinE2", CFrame.new(36.1, 9.5, 10) * CFrame.Angles(0, math.rad(90), 0), 9, 3)

	-- Interior sign on the north wall (world-stud Scale billboard, never pixel offsets)
	local signBoard = part(Shell, "ShopSign", Vector3.new(13, 3, 0.4), CFrame.new(0, 10.6, -21.5), MAT.Wood, COL.WallDark, false)
	billboard(signBoard, "ShopSignGui", Vector2.new(12, 2.6), 70, "FIX IT WRONG", COL.Orange, COL.WallDark)

	-- Floor craft: slab joints, DiamondPlate aisle with yellow edges, drain run, door chevrons
	for gx = -32, 32, 8 do
		part(Shell, "FloorJointX", Vector3.new(0.35, 0.06, 44), CFrame.new(gx, 0.03, 0), MAT.Concrete, COL.Joint, false)
	end
	for gz = -16, 16, 8 do
		part(Shell, "FloorJointZ", Vector3.new(72, 0.06, 0.35), CFrame.new(0, 0.03, gz), MAT.Concrete, COL.Joint, false)
	end
	part(Shell, "AislePlate", Vector3.new(68, 0.12, 11), CFrame.new(0, 0.06, 0), MAT.Diamond, COL.Diamond, false)
	part(Shell, "AisleEdgeN", Vector3.new(68, 0.16, 0.6), CFrame.new(0, 0.08, -5.3), MAT.Smooth, COL.Yellow, false)
	part(Shell, "AisleEdgeS", Vector3.new(68, 0.16, 0.6), CFrame.new(0, 0.08, 5.3), MAT.Smooth, COL.Yellow, false)
	part(Shell, "DrainChannel", Vector3.new(70, 0.08, 0.8), CFrame.new(0, 0.04, -20.4), MAT.Concrete, COL.Joint, false)
	for gx = -32, 32, 8 do
		part(Shell, "DrainGrate", Vector3.new(2.2, 0.1, 0.6), CFrame.new(gx, 0.07, -20.4), MAT.Corroded, COL.DarkMetal, false)
	end
	for i = 1, 3 do
		local ang = (i % 2 == 0) and math.rad(45) or math.rad(-45)
		part(Shell, "DoorChevron", Vector3.new(3.2, 0.1, 0.8), CFrame.new(-2 + i * 2, 0.06, 20.6) * CFrame.Angles(0, ang, 0), MAT.Smooth, COL.Yellow, false)
	end

	-- Chase-loop cones around the central aisle
	local function makeCone(parent, x, z)
		local g = Instance.new("Folder")
		g.Name = "TrafficCone"
		g.Parent = parent
		part(g, "Base", Vector3.new(1.5, 0.25, 1.5), CFrame.new(x, 0.13, z), MAT.Hazard and MAT.Smooth or MAT.Smooth, COL.Hazard)
		conePart(g, "Cone", Vector3.new(1.3, 2.2, 1.3), CFrame.new(x, 1.35, z), MAT.Smooth, COL.Hazard)
		cyl(g, "Stripe", Vector3.new(0.45, 1.15, 1.15), CFrame.new(x, 1.45, z) * CFrame.Angles(0, 0, math.rad(90)), MAT.Smooth, COL.White, false)
	end
	for _, cpos in ipairs({ { -26, -7.6 }, { 0, -7.8 }, { 26, -7.6 }, { -26, 7.6 }, { 0, 7.8 }, { 26, 7.6 } }) do
		makeCone(Props, cpos[1], cpos[2])
	end

	-- Streetlamp + planters on the porch
	cyl(Props, "StreetPole", Vector3.new(10, 0.45, 0.45), CFrame.new(14, 4, 31) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, COL.DarkMetal)
	part(Props, "StreetArm", Vector3.new(4, 0.35, 0.35), CFrame.new(12.4, 8.9, 31), MAT.Corroded, COL.DarkMetal, false)
	local streetBulb = ball(Props, "StreetBulb", Vector3.new(1.2, 1.2, 1.2), CFrame.new(10.8, 8.6, 31), MAT.Neon, COL.Orange, false)
	local spl = Instance.new("PointLight")
	spl.Name = "StreetLight"
	spl.Color = COL.Orange
	spl.Brightness = 1.2
	spl.Range = 20
	spl.Shadows = false
	spl.Parent = streetBulb
	for _, px in ipairs({ -8, 8 }) do
		part(Props, "Planter", Vector3.new(4.4, 1, 1.3), CFrame.new(px, 0.5, 31.5), MAT.Wood, COL.Timber)
		for i = -1, 1 do
			ball(Props, "Shrub", Vector3.new(1.5, 1.5, 1.5), CFrame.new(px + i * 1.5, 1.6, 31.5), MAT.Grass, Color3.fromRGB(52, 110, 62), false)
		end
	end

	-- ============ 6. BENCHES, MACHINES, CUSTOMERS ============
	local BENCH_TOP_Y = 3.2
	local machineTints = {
		Color3.fromRGB(127, 163, 160),
		Color3.fromRGB(150, 140, 110),
		Color3.fromRGB(110, 140, 150),
		Color3.fromRGB(140, 120, 130),
	}
	local shirtColors = {
		Color3.fromRGB(180, 90, 70), Color3.fromRGB(70, 110, 170), Color3.fromRGB(90, 150, 90),
		Color3.fromRGB(170, 140, 60), Color3.fromRGB(130, 90, 160), Color3.fromRGB(80, 160, 160),
	}
	local skinColors = {
		Color3.fromRGB(240, 200, 160), Color3.fromRGB(200, 150, 105), Color3.fromRGB(150, 100, 65),
		Color3.fromRGB(110, 72, 45), Color3.fromRGB(245, 215, 180), Color3.fromRGB(170, 120, 80),
	}

	local function buildMachine(benchFolder, homeCF, tint)
		local machine = Instance.new("Model")
		machine.Name = "Machine"
		machine.Parent = benchFolder
		machine:PivotTo(homeCF)
		local function lp(name, size, localCF, mat, color, collide, trans)
			return part(machine, name, size, homeCF * localCF, mat, color, collide, trans)
		end
		local function lc(name, size, localCF, mat, color, collide, trans)
			return cyl(machine, name, size, homeCF * localCF, mat, color, collide, trans)
		end

		local body = lp("Body", Vector3.new(4.2, 3, 3.2), CFrame.new(0, 1.5, 0), MAT.Corroded, tint)
		body.Reflectance = 0
		lp("Belly", Vector3.new(3.2, 1.7, 0.18), CFrame.new(0, 1.0, 1.62), MAT.Smooth, COL.TinDark)
		for i = 1, 2 do
			local ex = (i == 1) and -0.85 or 0.85
			lc("Eye" .. i, Vector3.new(0.22, 0.72, 0.72), CFrame.new(ex, 2.3, 1.62) * CFrame.Angles(0, math.rad(90), 0), MAT.Smooth, COL.Black, false)
		end
		for i = 1, 3 do
			lp("Grille" .. i, Vector3.new(2.2, 0.16, 0.1), CFrame.new(0, 0.5 + i * 0.28, 1.74), MAT.Smooth, COL.Black, false)
		end
		-- Socket (front, centre) + glow + seat core the server colours on a fit
		lp("SocketFrame", Vector3.new(1.7, 1.7, 0.22), CFrame.new(0, 1.62, 1.7), MAT.Smooth, COL.Black, false)
		local glow = lp("SocketGlow", Vector3.new(1.25, 1.25, 0.12), CFrame.new(0, 1.62, 1.84), MAT.Neon, COL.Orange, false, 0.55)
		glow.CastShadow = false
		local seat = lp("SeatCore", Vector3.new(1.15, 1.15, 0.55), CFrame.new(0, 1.62, 2.0), MAT.Neon, Color3.fromRGB(160, 160, 160), false, 1)
		seat.CastShadow = false
		-- Neck
		lc("Neck", Vector3.new(1.0, 1.5, 1.5), CFrame.new(0, 3.35, 0) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, COL.TinDark)
		-- Legs: folded inside the body, deployed by the server when it bolts
		for i = 1, 4 do
			local lx = (i % 2 == 0) and 1.55 or -1.55
			local lz = (i <= 2) and 1.05 or -1.05
			lp("Leg" .. i, Vector3.new(0.4, 1.7, 0.4), CFrame.new(lx, 1.5, lz), MAT.Corroded, COL.DarkMetal, false, 1)
		end
		-- Interchangeable toppers (server shows exactly one per customer)
		local toppers = Instance.new("Folder")
		toppers.Name = "Toppers"
		toppers.Parent = machine
		local function tp(kindFolder, name, size, localCF, mat, color, isWedge)
			local p
			if isWedge then
				p = Instance.new("WedgePart")
				p.Name = name
				p.Size = size
				p.CFrame = homeCF * localCF
				p.Material = mat
				p.Color = color
				p.Anchored = true
				p.CastShadow = true
				p.Reflectance = 0
				p.Parent = kindFolder
			else
				p = part(kindFolder, name, size, homeCF * localCF, mat, color, true)
			end
			return p
		end
		local function tc(kindFolder, name, size, localCF, mat, color)
			local p = cyl(kindFolder, name, size, homeCF * localCF, mat, color, true)
			return p
		end

		local kToaster = Instance.new("Folder")
		kToaster.Name = "Toaster"
		kToaster.Parent = toppers
		tp(kToaster, "TopperToasterBody", Vector3.new(2.8, 0.85, 2.0), CFrame.new(0, 4.25, 0), MAT.Corroded, COL.TinDark)
		tp(kToaster, "Slot1", Vector3.new(1.9, 0.22, 0.45), CFrame.new(0, 4.72, -0.5), MAT.Smooth, COL.Black, false)
		tp(kToaster, "Slot2", Vector3.new(1.9, 0.22, 0.45), CFrame.new(0, 4.72, 0.5), MAT.Smooth, COL.Black, false)
		tp(kToaster, "Lever", Vector3.new(0.3, 0.9, 0.3), CFrame.new(1.55, 4.3, 0), MAT.Smooth, COL.Hazard, false)

		local kKettle = Instance.new("Folder")
		kKettle.Name = "Kettle"
		kKettle.Parent = toppers
		tc(kKettle, "TopperKettleBody", Vector3.new(1.3, 1.8, 1.8), CFrame.new(0, 4.4, 0) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, COL.TinDark)
		tc(kKettle, "KettleLid", Vector3.new(0.4, 0.9, 0.9), CFrame.new(0, 5.45, 0) * CFrame.Angles(0, 0, math.rad(90)), MAT.Smooth, COL.Black)
		tp(kKettle, "Spout", Vector3.new(1.5, 0.9, 0.9), CFrame.new(1.45, 4.35, 0.2) * CFrame.Angles(0, 0, math.rad(-18)), MAT.Corroded, COL.TinDark, true)
		tp(kKettle, "HandleL", Vector3.new(0.25, 1.4, 0.25), CFrame.new(-1.25, 4.6, 0), MAT.Smooth, COL.Black, false)
		tp(kKettle, "HandleTop", Vector3.new(0.25, 0.25, 0.25), CFrame.new(-1.25, 5.3, 0), MAT.Smooth, COL.Black, false)

		local kRadio = Instance.new("Folder")
		kRadio.Name = "Radio"
		kRadio.Parent = toppers
		tp(kRadio, "TopperRadioBody", Vector3.new(3.1, 1.5, 1.7), CFrame.new(0, 4.35, 0), MAT.Wood, COL.TimberTop)
		tc(kRadio, "Dial", Vector3.new(0.3, 0.95, 0.95), CFrame.new(0.9, 4.35, 0.92) * CFrame.Angles(0, math.rad(90), 0), MAT.Smooth, COL.Yellow, false)
		tc(kRadio, "Antenna", Vector3.new(2.6, 0.14, 0.14), CFrame.new(-1.5, 5.9, -0.4) * CFrame.Angles(0, 0, math.rad(38)), MAT.Corroded, COL.DarkMetal, false)
		ball(kRadio, "AntennaTip", Vector3.new(0.4, 0.4, 0.4), homeCF * CFrame.new(-2.35, 6.85, -0.4), MAT.Smooth, COL.Hazard, false)

		local kFan = Instance.new("Folder")
		kFan.Name = "Fan"
		kFan.Parent = toppers
		tc(kFan, "FanPost", Vector3.new(1.1, 0.5, 0.5), CFrame.new(0, 4.1, -0.4) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, COL.TinDark)
		tc(kFan, "FanHub", Vector3.new(0.5, 1.0, 1.0), CFrame.new(0, 5.1, 0.5) * CFrame.Angles(0, math.rad(90), 0), MAT.Smooth, COL.Hazard, false)
		for i = 1, 3 do
			local a = (i - 1) * (math.pi * 2 / 3)
			local off = Vector3.new(math.sin(a) * 0.75, math.cos(a) * 0.75, 0)
			tp(kFan, "Blade" .. i, Vector3.new(0.55, 1.5, 0.1), CFrame.new(off.X, 5.1 + off.Y, 0.62) * CFrame.Angles(0, 0, -a), MAT.Smooth, COL.White, false)
		end
		tp(kFan, "GuardTop", Vector3.new(2.6, 0.18, 0.12), CFrame.new(0, 6.35, 0.62), MAT.Corroded, COL.DarkMetal, false)
		tp(kFan, "GuardBottom", Vector3.new(2.6, 0.18, 0.12), CFrame.new(0, 3.85, 0.62), MAT.Corroded, COL.DarkMetal, false)

		-- Sparks while waiting, one reusable sound slot, tap target for the chase
		local emitter = Instance.new("ParticleEmitter")
		emitter.Name = "SparkEmitter"
		emitter.Rate = 22
		emitter.Lifetime = NumberRange.new(0.3, 0.7)
		emitter.Speed = NumberRange.new(2, 6)
		emitter.SpreadAngle = Vector2.new(45, 45)
		emitter.Acceleration = Vector3.new(0, -12, 0)
		emitter.Color = ColorSequence.new(COL.Orange)
		emitter.Size = NumberSequence.new(0.22)
		emitter.LightEmission = 0.6
		emitter.Parent = body

		local sfx = Instance.new("Sound")
		sfx.Name = "Sfx"
		sfx.Volume = 0.6
		sfx.Parent = body

		local tap = Instance.new("ClickDetector")
		tap.Name = "MachineTap"
		tap.MaxActivationDistance = 20
		tap.Parent = body

		return machine
	end

	local function buildCustomer(parent, spotCF, shirt, skin, withBrim)
		local cust = Instance.new("Model")
		cust.Name = "Customer"
		cust.Parent = parent
		cust:PivotTo(spotCF)
		local function cp(name, size, localCF, mat, color)
			local p = part(cust, name, size, spotCF * localCF, mat, color, false)
			return p
		end
		cp("ShoeL", Vector3.new(0.55, 0.35, 0.95), CFrame.new(-0.35, 0.18, 0.12), MAT.Smooth, COL.Black)
		cp("ShoeR", Vector3.new(0.55, 0.35, 0.95), CFrame.new(0.35, 0.18, 0.12), MAT.Smooth, COL.Black)
		cp("LegL", Vector3.new(0.6, 1.15, 0.62), CFrame.new(-0.35, 0.95, 0), MAT.Smooth, Color3.fromRGB(45, 52, 62))
		cp("LegR", Vector3.new(0.6, 1.15, 0.62), CFrame.new(0.35, 0.95, 0), MAT.Smooth, Color3.fromRGB(45, 52, 62))
		cp("Torso", Vector3.new(1.75, 1.55, 0.9), CFrame.new(0, 2.3, 0), MAT.Smooth, shirt)
		cp("ArmL", Vector3.new(0.45, 1.5, 0.45), CFrame.new(-1.18, 2.15, 0) * CFrame.Angles(0, 0, math.rad(10)), MAT.Smooth, shirt)
		cp("ArmR", Vector3.new(0.45, 1.5, 0.45), CFrame.new(1.18, 2.15, 0) * CFrame.Angles(0, 0, math.rad(-10)), MAT.Smooth, shirt)
		cp("HandL", Vector3.new(0.42, 0.4, 0.42), CFrame.new(-1.32, 1.32, 0), MAT.Smooth, skin)
		cp("HandR", Vector3.new(0.42, 0.4, 0.42), CFrame.new(1.32, 1.32, 0), MAT.Smooth, skin)
		local head = cp("Head", Vector3.new(1.12, 1.05, 1.0), CFrame.new(0, 3.62, 0), MAT.Smooth, skin)
		cp("Hair", Vector3.new(1.28, 0.38, 1.16), CFrame.new(0, 4.22, -0.04), MAT.Smooth, Color3.fromRGB(52, 38, 28))
		if withBrim then
			cp("CapBrim", Vector3.new(1.28, 0.14, 0.75), CFrame.new(0, 4.08, 0.68), MAT.Smooth, COL.Hazard)
		end
		cp("EyeL", Vector3.new(0.17, 0.24, 0.06), CFrame.new(-0.28, 3.68, 0.52), MAT.Smooth, COL.Black)
		cp("EyeR", Vector3.new(0.17, 0.24, 0.06), CFrame.new(0.28, 3.68, 0.52), MAT.Smooth, COL.Black)
		cp("Mouth", Vector3.new(0.42, 0.09, 0.06), CFrame.new(0, 3.28, 0.52), MAT.Smooth, COL.Black)
		local tag = Instance.new("BillboardGui")
		tag.Name = "NameTag"
		tag.Size = UDim2.fromScale(4.6, 1.1)
		tag.MaxDistance = 35
		tag.AlwaysOnTop = false
		tag.LightInfluence = 0
		tag.StudsOffset = Vector3.new(0, 1.7, 0)
		tag.Parent = head
		local tl = Instance.new("TextLabel")
		tl.Name = "Text"
		tl.Size = UDim2.fromScale(1, 1)
		tl.BackgroundColor3 = COL.WallDark
		tl.BackgroundTransparency = 0.3
		tl.TextColor3 = COL.White
		tl.Font = Enum.Font.GothamBold
		tl.TextScaled = true
		tl.Text = "..."
		tl.Parent = tag
		return cust
	end

	local CORE_DEFS = {
		{ Name = "Cracked", Pay = 55, Color = COL.Hazard, XOff = -3.6 },
		{ Name = "Standard", Pay = 35, Color = COL.Yellow, XOff = 0 },
		{ Name = "Correct", Pay = 30, Color = COL.Green, XOff = 3.6 },
	}

	local benchXs = { -24, 0, 24 }
	local benchIndex = 0
	-- North row (index 1-3): player stands between bench and north wall, facing south (+Z world)
	-- South row (index 4-6): player stands between bench and south wall, facing north (-Z world)
	for row = 1, 2 do
		local isNorth = (row == 1)
		local benchZ = isNorth and -16 or 16
		local playerSideSign = isNorth and -1 or 1 -- direction from bench centre toward the player
		local playerZ = benchZ + playerSideSign * 3.6
		local customerZ = benchZ - playerSideSign * 4.5
		local machineYaw = isNorth and math.pi or 0
		for ci = 1, 3 do
			benchIndex += 1
			local bx = benchXs[ci]
			local bf = Instance.new("Folder")
			bf.Name = "Bench" .. benchIndex
			bf:SetAttribute("BenchIndex", benchIndex)
			bf.Parent = BenchesRoot

			-- Timber duckboards under the bench
			for pi = 1, 4 do
				local pz = benchZ + (pi - 2.5) * 1.5
				part(Props, "Duckboard", Vector3.new(13, 0.18, 1.1), CFrame.new(bx, 0.09, pz), MAT.WoodPlanks, COL.Timber, false)
			end

			-- Bench: body, top slab, drawer strips, front sign facing the customer
			part(bf, "BenchBody", Vector3.new(12, 2.8, 5), CFrame.new(bx, 1.4, benchZ), MAT.Wood, COL.Timber)
			part(bf, "BenchTop", Vector3.new(12.6, 0.4, 5.6), CFrame.new(bx, BENCH_TOP_Y - 0.2, benchZ), MAT.WoodPlanks, COL.TimberTop)
			part(bf, "DrawerLine1", Vector3.new(10.5, 0.18, 0.12), CFrame.new(bx, 2.0, benchZ - playerSideSign * 2.56), MAT.Smooth, COL.WallDark, false)
			part(bf, "DrawerLine2", Vector3.new(10.5, 0.18, 0.12), CFrame.new(bx, 1.0, benchZ - playerSideSign * 2.56), MAT.Smooth, COL.WallDark, false)
			local signPlate = part(bf, "BenchSign", Vector3.new(6, 1.2, 0.2), CFrame.new(bx, 1.9, benchZ - playerSideSign * 2.62), MAT.Smooth, COL.WallDark, false)
			local sg = Instance.new("SurfaceGui")
			sg.Name = "BenchSignGui"
			sg.Face = isNorth and Enum.NormalId.Front or Enum.NormalId.Back
			sg.PixelsPerStud = 60
			sg.Parent = signPlate
			local sl = Instance.new("TextLabel")
			sl.Name = "Text"
			sl.Size = UDim2.fromScale(1, 1)
			sl.BackgroundTransparency = 1
			sl.TextColor3 = COL.Yellow
			sl.Font = Enum.Font.GothamBlack
			sl.TextScaled = true
			sl.Text = "BENCH " .. benchIndex
			sl.Parent = sg

			-- Spawn pad behind the bench on the player side
			part(bf, "PadBase", Vector3.new(4.9, 0.15, 4.9), CFrame.new(bx, 0.08, playerZ), MAT.Smooth, COL.Yellow, false)
			part(bf, "SpawnPad", Vector3.new(4.2, 0.35, 4.2), CFrame.new(bx, 0.32, playerZ), MAT.Diamond, COL.Diamond, true)

			-- Machine on the bench top, front facing the player
			local homeCF = CFrame.new(bx, BENCH_TOP_Y, benchZ) * CFrame.Angles(0, machineYaw, 0)
			local machineModel = buildMachine(bf, homeCF, machineTints[((benchIndex - 1) % 4) + 1])
			-- Edit-mode tidy: show only the Toaster topper in Studio (the
			-- server picks a topper per customer at runtime).
			local toppersNow = machineModel:FindFirstChild("Toppers")
			if toppersNow then
				for _, kindFolder in ipairs(toppersNow:GetChildren()) do
					if kindFolder.Name ~= "Toaster" then
						for _, d in ipairs(kindFolder:GetDescendants()) do
							if d:IsA("BasePart") then
								d.Transparency = 1
							end
						end
					end
				end
			end

			-- The three cores on the player edge of the bench
			local coresFolder = Instance.new("Folder")
			coresFolder.Name = "Cores"
			coresFolder.Parent = bf
			local coreZ = benchZ + playerSideSign * 1.8
			for _, cdef in ipairs(CORE_DEFS) do
				local corePos = Vector3.new(bx + cdef.XOff, BENCH_TOP_Y + 0.72, coreZ)
				local core = part(coresFolder, "Core_" .. cdef.Name, Vector3.new(1.35, 1.35, 1.35), CFrame.new(corePos), MAT.Neon, cdef.Color, false)
				core.CastShadow = false
				cyl(coresFolder, "CoreCap_" .. cdef.Name, Vector3.new(0.35, 0.8, 0.8), CFrame.new(corePos + Vector3.new(0, 0.82, 0)) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, COL.DarkMetal, false)
				if cdef.Name == "Cracked" then
					for ci2 = 1, 2 do
						part(coresFolder, "CrackStripe" .. ci2, Vector3.new(1.42, 0.16, 0.3), CFrame.new(corePos + Vector3.new(0, (ci2 - 1.5) * 0.5, 0)) * CFrame.Angles(0, 0, math.rad(ci2 * 24)), MAT.Smooth, COL.Black, false)
					end
				end
				local cd = Instance.new("ClickDetector")
				cd.Name = "CoreTap"
				cd.MaxActivationDistance = 18
				cd.Parent = core
				billboard(core, "CoreTag", Vector2.new(2.8, 0.85), 26, "+" .. cdef.Pay, COL.White, cdef.Color)
			end

			-- Bench lamp (warm practical light, shadows on inside this small enclosure)
			local lampX = bx + 5.1
			local lampZ = benchZ + playerSideSign * 1.9
			cyl(bf, "LampBase", Vector3.new(0.35, 1.0, 1.0), CFrame.new(lampX, BENCH_TOP_Y + 0.18, lampZ) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, COL.DarkMetal, false)
			part(bf, "LampArm", Vector3.new(0.25, 2.5, 0.25), CFrame.new(lampX - 0.35, BENCH_TOP_Y + 1.45, lampZ) * CFrame.Angles(0, 0, math.rad(16)), MAT.Corroded, COL.DarkMetal, false)
			local shadePos = Vector3.new(lampX - 0.85, BENCH_TOP_Y + 2.55, lampZ)
			conePart(bf, "LampShade", Vector3.new(1.9, 1.1, 1.9), CFrame.new(shadePos) * CFrame.Angles(math.pi, 0, 0), MAT.Corroded, COL.WallDark, false)
			local bulb = ball(bf, "LampBulb", Vector3.new(0.55, 0.55, 0.55), CFrame.new(shadePos + Vector3.new(0, -0.45, 0)), MAT.Neon, COL.Orange, false)
			bulb.CastShadow = false
			local pl2 = Instance.new("PointLight")
			pl2.Name = "BenchLight"
			pl2.Color = COL.Orange
			pl2.Brightness = 0.9
			pl2.Range = 11
			pl2.Shadows = true
			pl2.Parent = bulb

			-- Spare wrench prop on the bench (tinted by skin unlocks at runtime)
			local wrenchCF = CFrame.new(bx - 4.9, BENCH_TOP_Y + 0.12, coreZ) * CFrame.Angles(0, math.rad(28), 0)
			part(bf, "WrenchPropHandle", Vector3.new(1.9, 0.16, 0.42), wrenchCF, MAT.Corroded, Color3.fromRGB(150, 155, 158), false)
			cyl(bf, "WrenchPropHead", Vector3.new(0.18, 0.85, 0.85), wrenchCF * CFrame.new(1.1, 0, 0) * CFrame.Angles(0, 0, math.rad(90)), MAT.Corroded, Color3.fromRGB(150, 155, 158), false)

			-- Customer standing on the aisle side, facing the bench
			local custSpot = Vector3.new(bx, 0, customerZ)
			local custCF = CFrame.lookAt(custSpot, Vector3.new(bx, 0, benchZ))
			local cust = buildCustomer(CustomersRoot, custCF, shirtColors[benchIndex], skinColors[benchIndex], (benchIndex % 2 == 0))
			cust.Name = "Customer" .. benchIndex
		end
	end

	-- ============ 7. REPLICATED CONFIG + REMOTES ============
	local RS = game:GetService("ReplicatedStorage")
	local fiwFolder = Instance.new("Folder")
	fiwFolder.Name = "FIW"
	fiwFolder.Parent = RS

	local configModule = Instance.new("ModuleScript")
	configModule.Name = "Config"
	configModule.Source = [[
local Config = {
	BenchCount = 6,
	PatienceSeconds = 25,
	BoltSeconds = 10,
	RoseMilestone = 25,
	-- GamePass id for the pure-gold wrench skin. 0 = not set up yet:
	-- the shop button then only explains the free Rose Wrench path.
	GoldenWrenchPassId = 0,
	Parts = {
		Cracked = { Pay = 55, BoltChance = 0.45 },
		Standard = { Pay = 35, BoltChance = 0.15 },
		Correct = { Pay = 30, BoltChance = 0 },
	},
	-- Optional sound asset ids per cue. Empty = silent. Paste your own
	-- licensed/audio ids here and the server will play them.
	SoundIds = { Clunk = "", Spark = "", Honk = "", Pay = "", Bolt = "" },
}
return Config
]]
	configModule.Parent = fiwFolder

	for _, remoteName in ipairs({ "FitPart", "StateSync", "ShopRequest" }) do
		local r = Instance.new("RemoteEvent")
		r.Name = remoteName
		r.Parent = fiwFolder
	end

	-- ============ 8. SERVER SCRIPT ============
	local SERVER_SOURCE = [[
-- Fix It Wrong server: customer loop, part fitting, bolt chase, payouts,
-- streaks, skins, DataStore saves, bounds recovery. Server-authoritative:
-- every payout and bolt roll is decided here, never by the client.
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local DSS = game:GetService("DataStoreService")
local MPS = game:GetService("MarketplaceService")

local FIW = RS:WaitForChild("FIW")
local Config = require(FIW:WaitForChild("Config"))
local FitPart = FIW:WaitForChild("FitPart")
local StateSync = FIW:WaitForChild("StateSync")
local ShopRequest = FIW:WaitForChild("ShopRequest")
local Shop = workspace:WaitForChild("FixItWrongShop")
local benchRoot = Shop:WaitForChild("Benches")
local custRoot = Shop:WaitForChild("Customers")

local rng = Random.new()
local CUSTOMER_NAMES = { "Ms. Rivera", "Old Tomas", "Kid Bea", "Captain Oz", "Nurse Pip", "Mr. Hatch", "Aunt Vera", "Junebug", "Prof. Wren", "Sam the Postman" }
local MACHINE_KINDS = { "Toaster", "Kettle", "Radio", "Fan" }
local MACHINE_TINTS = {
	Color3.fromRGB(127, 163, 160), Color3.fromRGB(150, 140, 110),
	Color3.fromRGB(110, 140, 150), Color3.fromRGB(140, 120, 130),
}
local PART_COLORS = {
	Cracked = Color3.fromRGB(255, 93, 71),
	Standard = Color3.fromRGB(232, 195, 58),
	Correct = Color3.fromRGB(95, 208, 138),
}
local CHASE_HALF_X = 26
local CHASE_HALF_Z = 7
local CHASE_SPEED = 14

local store = nil
local okStore, storeVal = pcall(function()
	return DSS:GetDataStore("FixItWrong_v1")
end)
if okStore then
	store = storeVal
else
	warn("[FIW] DataStore unavailable (turn on Studio API access to test saves):", storeVal)
end

local datas = {}
local benches = {}

local function clamp01(x)
	if x < 0 then return 0 end
	if x > 1 then return 1 end
	return x
end

local function getData(player)
	return datas[player.UserId]
end

local function savePlayer(player)
	local d = getData(player)
	if not d or not store then return end
	local ok, err = pcall(function()
		store:SetAsync("p_" .. player.UserId, {
			Cash = d.Cash,
			LifetimeCorrect = d.LifetimeCorrect,
			BestStreak = d.BestStreak,
			Rose = d.Rose,
			GoldPass = d.GoldPass,
		})
	end)
	if not ok then
		warn("[FIW] Save failed for", player.Name, err)
	end
end

local function refreshPlayer(player, d)
	local ls = player:FindFirstChild("leaderstats")
	if ls then
		local cash = ls:FindFirstChild("Cash")
		if cash then cash.Value = d.Cash end
	end
	player:SetAttribute("Streak", d.Streak)
	player:SetAttribute("Cash", d.Cash)
	player:SetAttribute("HasGoldWrench", d.GoldPass == true)
	player:SetAttribute("HasRoseWrench", d.Rose == true)
	-- Tint this player's bench wrench prop to match the skin
	local idx = player:GetAttribute("BenchIndex")
	if idx then
		local b = benches[idx]
		if b then
			local col = Color3.fromRGB(150, 155, 158)
			if d.GoldPass then
				col = Color3.fromRGB(255, 190, 60)
			elseif d.Rose then
				col = Color3.fromRGB(230, 150, 130)
			end
			for _, p in ipairs({ b.WrenchHandle, b.WrenchHead }) do
				if p then p.Color = col end
			end
		end
	end
end

local function checkPass(player, d)
	if Config.GoldenWrenchPassId and Config.GoldenWrenchPassId > 0 then
		local ok, owns = pcall(function()
			return MPS:UserOwnsGamePassAsync(player, Config.GoldenWrenchPassId)
		end)
		if ok and owns and not d.GoldPass then
			d.GoldPass = true
			refreshPlayer(player, d)
			savePlayer(player)
		end
	end
end

local function setLabel(b, text, color)
	if b.NameLabel then
		b.NameLabel.Text = text
		if color then b.NameLabel.TextColor3 = color end
	end
end

local function playSfx(b, cue)
	if not b.Sfx then return end
	local ids = Config.SoundIds
	local id = ids and ids[cue]
	if id and id ~= "" then
		b.Sfx.SoundId = id
		b.Sfx.PlaybackSpeed = rng:NextNumber(0.95, 1.05)
		b.Sfx:Play()
	end
end

local function syncClient(b)
	local pl = b.Player
	if not pl then return end
	local frac = 0
	if b.State == "Waiting" then
		frac = clamp01(b.Patience / Config.PatienceSeconds)
	end
	StateSync:FireClient(pl, b.Index, b.State, frac)
end

local function setTopper(b, kind)
	for folderName, partsList in pairs(b.Toppers) do
		local trans = (folderName == kind) and 0 or 1
		for _, p in ipairs(partsList) do
			p.Transparency = trans
		end
	end
end

local function resetMachine(b)
	b.Machine:PivotTo(b.HomeCF)
	for _, p in ipairs(b.MachineParts) do
		if not b.LegSet[p] and not b.TopperSet[p] and p ~= b.SeatCore then
			p.Transparency = b.DefaultTrans[p] or p.Transparency
		end
	end
	for _, leg in ipairs(b.Legs) do
		leg.Part.Transparency = 1
		leg.Part.CFrame = b.HomeCF * leg.Folded
		leg.Part.CanCollide = false
	end
	if b.SeatCore then b.SeatCore.Transparency = 1 end
	if b.SocketGlow then b.SocketGlow.Transparency = 0.55 end
	if b.SparkEmitter then b.SparkEmitter.Enabled = true end
end

local function setCustomerVisible(b, visible)
	for p, defTrans in pairs(b.CustDefault) do
		p.Transparency = visible and defTrans or 1
	end
end

local function startCustomer(b)
	resetMachine(b)
	b.Kind = MACHINE_KINDS[rng:NextInteger(1, #MACHINE_KINDS)]
	setTopper(b, b.Kind)
	if b.BodyPart then
		b.BodyPart.Color = MACHINE_TINTS[rng:NextInteger(1, #MACHINE_TINTS)]
	end
	b.CustomerName = CUSTOMER_NAMES[rng:NextInteger(1, #CUSTOMER_NAMES)]
	setCustomerVisible(b, true)
	local aisleCF = CFrame.lookAt(b.AisleSpot, b.CustSpot)
	b.Customer:PivotTo(aisleCF)
	setLabel(b, b.CustomerName, Color3.fromRGB(240, 244, 242))
	b.State = "Arriving"
	b.Patience = Config.PatienceSeconds
	b.LastSync = 0
	syncClient(b)
end

local function moveCustomerToward(b, targetPos, speed, dt)
	local cf = b.Customer:GetPivot()
	local pos = cf.Position
	local delta = targetPos - pos
	delta = Vector3.new(delta.X, 0, delta.Z)
	local dist = delta.Magnitude
	if dist < 0.05 then
		b.Customer:PivotTo(CFrame.lookAt(cf.Position, cf.Position + cf.LookVector))
		return true
	end
	local step = math.min(dist, speed * dt)
	local newPos = pos + delta.Unit * step
	b.Customer:PivotTo(CFrame.lookAt(newPos, newPos + delta.Unit))
	return step >= dist
end

local function finishPaid(b, amount, partType)
	local pl = b.Player
	if pl then
		local d = getData(pl)
		if d then
			d.Cash += amount
			if partType == "Correct" then
				d.LifetimeCorrect += 1
				d.Streak += 1
				if d.Streak > d.BestStreak then d.BestStreak = d.Streak end
				if not d.Rose and d.LifetimeCorrect >= Config.RoseMilestone then
					d.Rose = true
				end
			end
			refreshPlayer(pl, d)
			savePlayer(pl)
		end
	end
	playSfx(b, "Pay")
	if b.SparkEmitter then b.SparkEmitter.Enabled = false end
	b.State = "Paid"
	b.StateT = os.clock()
	b.Returning = false
	setLabel(b, "+" .. amount, Color3.fromRGB(95, 220, 150))
	syncClient(b)
end

local function breakStreak(b)
	local pl = b.Player
	if pl then
		local d = getData(pl)
		if d and d.Streak ~= 0 then
			d.Streak = 0
			refreshPlayer(pl, d)
		end
	end
end

local function attemptFit(player, benchIndex, partType)
	if type(benchIndex) ~= "number" or type(partType) ~= "string" then return end
	local b = benches[benchIndex]
	if not b or b.Player ~= player then return end
	if b.State ~= "Waiting" then return end
	local def = Config.Parts[partType]
	if not def then return end
	local char = player.Character
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	if not hrp then return end
	local mpos = b.Machine:GetPivot().Position
	if (hrp.Position - mpos).Magnitude > 18 then return end
	local now = os.clock()
	if b.LastFit and now - b.LastFit < 0.35 then return end
	b.LastFit = now

	if b.SeatCore then
		b.SeatCore.Color = PART_COLORS[partType]
		b.SeatCore.Transparency = 0.05
	end
	playSfx(b, "Clunk")

	if rng:NextNumber() < (def.BoltChance or 0) then
		breakStreak(b)
		b.State = "Bolt"
		b.StateT = now
		b.BoltT = now
		b.Taps = 0
		b.Pay = def.Pay
		b.PartType = partType
		b.FromCF = b.HomeCF
		local signZ = b.CustSpot.Z < 0 and -1 or 1
		local boltStart = Vector3.new(b.HomeCF.Position.X, 0.1, signZ * CHASE_HALF_Z)
		b.ToCF = CFrame.lookAt(boltStart, boltStart + Vector3.new(0, 0, -signZ))
		b.PathDist = 0
		b.TapCooldowns = {}
		for _, leg in ipairs(b.Legs) do
			leg.Part.Transparency = 0
			leg.Part.CanCollide = false
		end
		if b.SparkEmitter then b.SparkEmitter.Enabled = false end
		playSfx(b, "Honk")
		playSfx(b, "Bolt")
		setLabel(b, "BOLTED!", Color3.fromRGB(255, 154, 60))
		syncClient(b)
	else
		finishPaid(b, def.Pay, partType)
	end
end

local function tapMachine(player, b)
	if b.State ~= "Bolt" then return end
	local char = player.Character
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	if not hrp then return end
	if (hrp.Position - b.Machine:GetPivot().Position).Magnitude > 16 then return end
	local now = os.clock()
	b.TapCooldowns = b.TapCooldowns or {}
	local last = b.TapCooldowns[player.UserId]
	if last and now - last < 0.25 then return end
	b.TapCooldowns[player.UserId] = now
	b.Taps += 1
	b.JumpStart = now
	playSfx(b, "Honk")
	if b.Taps >= 3 then
		local amount = math.floor(b.Pay * 0.5)
		local pl = b.Player
		if pl then
			local d = getData(pl)
			if d then
				d.Cash += amount
				refreshPlayer(pl, d)
				savePlayer(pl)
			end
		end
		playSfx(b, "Pay")
		for _, leg in ipairs(b.Legs) do
			leg.Part.Transparency = 1
		end
		b.State = "Paid"
		b.StateT = now
		b.Returning = true
		b.ReturnFromCF = b.Machine:GetPivot()
		setLabel(b, "+" .. amount .. " recovered!", Color3.fromRGB(95, 220, 150))
		syncClient(b)
	end
end

local function chasePoint(dist)
	-- Rectangle perimeter, starting at (-HX,-HZ) going +X. Returns pos, dir.
	local hx = CHASE_HALF_X
	local hz = CHASE_HALF_Z
	local segLens = { 2 * hx, 2 * hz, 2 * hx, 2 * hz }
	local total = 0
	for _, l in ipairs(segLens) do total += l end
	local d = dist % total
	local corners = {
		Vector3.new(-hx, 0.1, -hz), Vector3.new(hx, 0.1, -hz),
		Vector3.new(hx, 0.1, hz), Vector3.new(-hx, 0.1, hz),
	}
	for s = 1, 4 do
		local len = segLens[s]
		if d <= len then
			local a = corners[s]
			local bb = corners[s % 4 + 1]
			local pos = a:Lerp(bb, len > 0 and (d / len) or 0)
			return pos, (bb - a).Unit
		end
		d -= len
	end
	return corners[1], Vector3.new(1, 0, 0)
end

local function animateLegs(b, now)
	local mcf = b.Machine:GetPivot()
	for _, leg in ipairs(b.Legs) do
		local swing = math.sin(now * 11 + leg.Phase) * 0.7
		local deployed = CFrame.new(leg.X, 0.8, leg.Z) * CFrame.Angles(swing, 0, 0)
		leg.Part.CFrame = mcf * deployed
	end
end

local function stepBench(b, dt)
	local now = os.clock()
	if b.State == "Arriving" then
		if moveCustomerToward(b, b.CustSpot, 6, dt) then
			b.State = "Waiting"
			b.Patience = Config.PatienceSeconds
			syncClient(b)
		end
	elseif b.State == "Waiting" then
		b.Patience -= dt
		if b.SocketGlow then
			b.SocketGlow.Transparency = 0.45 + 0.35 * math.sin(now * 7)
		end
		-- gentle idle bob at the spot
		local bob = CFrame.new(b.CustSpot.X, math.abs(math.sin(now * 2.2)) * 0.09, b.CustSpot.Z)
		local faceCF = CFrame.lookAt(b.CustSpot, Vector3.new(b.CustSpot.X, 0, b.HomeCF.Position.Z))
		b.Customer:PivotTo(bob * CFrame.new(0, 0, 0) * (faceCF - faceCF.Position))
		b.LastSync += dt
		if b.LastSync >= 0.1 then
			b.LastSync = 0
			syncClient(b)
		end
		if b.Patience <= 0 then
			breakStreak(b)
			playSfx(b, "Spark")
			if b.SparkEmitter then b.SparkEmitter.Enabled = false end
			setLabel(b, "Too slow...", Color3.fromRGB(255, 120, 100))
			b.State = "Leaving"
			b.StateT = now
			syncClient(b)
		end
	elseif b.State == "Bolt" then
		local elapsed = now - b.BoltT
		-- Bolt entry: nearest point on the south/north chase edge,
		-- starting at (benchX, signZ*HZ) then following the rectangle.
		local signZ = b.CustSpot.Z < 0 and -1 or 1
		local entryPos = Vector3.new(b.HomeCF.Position.X, 0.1, signZ * CHASE_HALF_Z)
		local entryCF = CFrame.lookAt(entryPos, entryPos + Vector3.new(0, 0, -signZ))
		if elapsed < 0.4 then
			b.Machine:PivotTo(b.FromCF:Lerp(entryCF, elapsed / 0.4))
			animateLegs(b, now)
		else
			if not b.BoltEntered then
				b.BoltEntered = true
				-- Map entry point to a distance along the top edge (signZ=-1)
				-- or bottom edge (signZ=+1), heading toward the far corner.
				if signZ < 0 then
					b.PathDist = b.HomeCF.Position.X + CHASE_HALF_X
					b.PathDir = 1
				else
					b.PathDist = CHASE_HALF_X + 2 * CHASE_HALF_Z + (CHASE_HALF_X - b.HomeCF.Position.X)
					b.PathDir = -1
				end
			end
			b.PathDist += CHASE_SPEED * dt * b.PathDir
			local pos, dir = chasePoint(b.PathDist)
			local aheadPos, aheadDir = chasePoint(b.PathDist + 2 * b.PathDir)
			local yOff = 0
			if b.JumpStart and now - b.JumpStart < 0.25 then
				yOff = math.sin((now - b.JumpStart) / 0.25 * math.pi) * 0.7
			end
			local eyePos = pos + Vector3.new(0, yOff, 0)
			b.Machine:PivotTo(CFrame.lookAt(eyePos, eyePos + aheadDir))
			animateLegs(b, now)
		end
		b.LastSync += dt
		if b.LastSync >= 0.15 then
			b.LastSync = 0
			syncClient(b)
		end
		if elapsed >= Config.BoltSeconds then
			b.State = "Escaping"
			b.StateT = now
			setLabel(b, "It got away!", Color3.fromRGB(255, 120, 100))
			syncClient(b)
		end
	elseif b.State == "Escaping" then
		local doorPos = Vector3.new(0, 0.1, 30)
		local cf = b.Machine:GetPivot()
		local delta = doorPos - cf.Position
		delta = Vector3.new(delta.X, 0, delta.Z)
		if delta.Magnitude < 1.2 then
			for _, p in ipairs(b.MachineParts) do
				p.Transparency = 1
			end
			b.State = "Leaving"
			b.StateT = now
			b.BoltEntered = nil
			syncClient(b)
		else
			local stepPos = cf.Position + delta.Unit * math.min(delta.Magnitude, 20 * dt)
			stepPos = Vector3.new(stepPos.X, 0.1, stepPos.Z)
			b.Machine:PivotTo(CFrame.lookAt(stepPos, stepPos + delta.Unit))
			animateLegs(b, now)
		end
	elseif b.State == "Paid" then
		local elapsed = now - b.StateT
		if b.Returning and elapsed < 0.5 and b.ReturnFromCF then
			for _, p in ipairs(b.MachineParts) do
				if p.Transparency == 1 and not b.LegSet[p] and not b.TopperSet[p] then
					p.Transparency = b.DefaultTrans[p] or 0
				end
			end
			b.Machine:PivotTo(b.ReturnFromCF:Lerp(b.HomeCF, elapsed / 0.5))
		elseif b.Returning then
			b.Returning = false
			b.BoltEntered = nil
			resetMachine(b)
		end
		if elapsed >= 1.4 then
			b.State = "Leaving"
			b.StateT = now
			syncClient(b)
		end
	elseif b.State == "Leaving" then
		if moveCustomerToward(b, b.AisleSpot, 7, dt) then
			setCustomerVisible(b, false)
			b.State = "Cooldown"
			b.StateT = now
			b.BoltEntered = nil
			syncClient(b)
		end
	elseif b.State == "Cooldown" then
		if now - b.StateT >= 1.2 then
			startCustomer(b)
		end
	end
end

-- Discover benches built by the installer
for i = 1, Config.BenchCount do
	local bf = benchRoot:WaitForChild("Bench" .. i)
	local machine = bf:WaitForChild("Machine")
	local customer = custRoot:WaitForChild("Customer" .. i)
	local homeCF = machine:GetPivot()
	local custSpotCF = customer:GetPivot()
	local custSpot = Vector3.new(custSpotCF.Position.X, 0, custSpotCF.Position.Z)
	local aisleSpot = Vector3.new(custSpot.X, 0, custSpot.Z * 0.3)

	local b = {
		Index = i,
		Folder = bf,
		Machine = machine,
		Customer = customer,
		HomeCF = homeCF,
		CustSpot = custSpot,
		AisleSpot = aisleSpot,
		Player = nil,
		State = "Cooldown",
		StateT = os.clock(),
		Patience = Config.PatienceSeconds,
		LastSync = 0,
		Pay = 0,
		Taps = 0,
		MachineParts = {},
		DefaultTrans = {},
		CustDefault = {},
		Legs = {},
		LegSet = {},
		TopperSet = {},
		Toppers = {},
	}

	for _, d in ipairs(machine:GetDescendants()) do
		if d:IsA("BasePart") then
			table.insert(b.MachineParts, d)
			if d.Name == "SeatCore" then
				b.SeatCore = d
			elseif d.Name == "SocketGlow" then
				b.SocketGlow = d
			elseif d.Name == "Body" then
				b.BodyPart = d
				b.SparkEmitter = d:FindFirstChild("SparkEmitter")
				b.Sfx = d:FindFirstChild("Sfx")
				local tap = d:FindFirstChild("MachineTap")
				if tap and tap:IsA("ClickDetector") then
					tap.MouseClick:Connect(function(player)
						tapMachine(player, b)
					end)
				end
			end
			if string.sub(d.Name, 1, 3) == "Leg" then
				local localCF = homeCF:ToObjectSpace(d.CFrame)
				b.LegSet[d] = true
				table.insert(b.Legs, {
					Part = d,
					Folded = localCF,
					X = localCF.Position.X,
					Z = localCF.Position.Z,
					Phase = (#b.Legs) * 1.7,
				})
			end
		end
	end
	-- Default transparency for main machine parts (toppers/legs/seat handled by rules)
	for _, p in ipairs(b.MachineParts) do
		if p ~= b.SeatCore and not b.LegSet[p] then
			b.DefaultTrans[p] = p.Transparency
		end
	end
	local toppersFolder = machine:FindFirstChild("Toppers")
	if toppersFolder then
		for _, kindFolder in ipairs(toppersFolder:GetChildren()) do
			local list = {}
			for _, d in ipairs(kindFolder:GetDescendants()) do
				if d:IsA("BasePart") then
					table.insert(list, d)
					b.TopperSet[d] = true
				end
			end
			b.Toppers[kindFolder.Name] = list
		end
	end
	for _, d in ipairs(customer:GetDescendants()) do
		if d:IsA("BasePart") then
			b.CustDefault[d] = d.Transparency
		end
	end
	local nameTag = customer:FindFirstChild("NameTag", true)
	if nameTag then
		b.NameLabel = nameTag:FindFirstChild("Text")
	end
	local pad = bf:FindFirstChild("SpawnPad")
	if pad then
		local spawnPos = pad.Position + Vector3.new(0, 3, 0)
		local machinePos = Vector3.new(homeCF.Position.X, spawnPos.Y, homeCF.Position.Z)
		b.SpawnCF = CFrame.lookAt(spawnPos, machinePos)
	end
	b.WrenchHandle = bf:FindFirstChild("WrenchPropHandle")
	b.WrenchHead = bf:FindFirstChild("WrenchPropHead")

	local coresFolder = bf:FindFirstChild("Cores")
	if coresFolder then
		for _, core in ipairs(coresFolder:GetChildren()) do
			if string.sub(core.Name, 1, 5) == "Core_" then
				local partType = string.sub(core.Name, 6)
				local det = core:FindFirstChild("CoreTap")
				if det and det:IsA("ClickDetector") then
					det.MouseClick:Connect(function(player)
						attemptFit(player, i, partType)
					end)
				end
			end
		end
	end

	setCustomerVisible(b, false)
	resetMachine(b)
	table.insert(benches, b)
end

for _, b in ipairs(benches) do
	startCustomer(b)
	task.spawn(function()
		local last = os.clock()
		while true do
			local now = os.clock()
			local dt = math.min(now - last, 0.1)
			last = now
			stepBench(b, dt)
			task.wait()
		end
	end)
end

FitPart.OnServerEvent:Connect(function(player, benchIndex, partType)
	attemptFit(player, benchIndex, partType)
end)

ShopRequest.OnServerEvent:Connect(function(player)
	if Config.GoldenWrenchPassId and Config.GoldenWrenchPassId > 0 then
		MPS:PromptGamePassPurchase(player, Config.GoldenWrenchPassId)
	end
end)

MPS.PromptGamePassPurchaseFinished:Connect(function(player, passId, purchased)
	if purchased and passId == Config.GoldenWrenchPassId then
		local d = getData(player)
		if d then
			d.GoldPass = true
			refreshPlayer(player, d)
			savePlayer(player)
		end
	end
end)

local function onPlayerAdded(player)
	if datas[player.UserId] then return end
	local d = {
		Cash = 0,
		LifetimeCorrect = 0,
		BestStreak = 0,
		Streak = 0,
		Rose = false,
		GoldPass = false,
	}
	if store then
		for attempt = 1, 3 do
			local ok, saved = pcall(function()
				return store:GetAsync("p_" .. player.UserId)
			end)
			if ok and type(saved) == "table" then
				if type(saved.Cash) == "number" then d.Cash = saved.Cash end
				if type(saved.LifetimeCorrect) == "number" then d.LifetimeCorrect = saved.LifetimeCorrect end
				if type(saved.BestStreak) == "number" then d.BestStreak = saved.BestStreak end
				d.Rose = saved.Rose == true
				d.GoldPass = saved.GoldPass == true
				break
			end
			task.wait(0.5 * attempt)
		end
	end
	datas[player.UserId] = d

	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	local cashVal = Instance.new("IntValue")
	cashVal.Name = "Cash"
	cashVal.Value = d.Cash
	cashVal.Parent = ls
	ls.Parent = player

	for _, bb in ipairs(benches) do
		if not bb.Player then
			bb.Player = player
			player:SetAttribute("BenchIndex", bb.Index)
			break
		end
	end
	refreshPlayer(player, d)
	task.spawn(function()
		checkPass(player, d)
	end)

	player.CharacterAdded:Connect(function(char)
		local hrp = char:WaitForChild("HumanoidRootPart", 10)
		if not hrp then return end
		local idx = player:GetAttribute("BenchIndex")
		local bb = idx and benches[idx]
		if bb and bb.SpawnCF then
			char:PivotTo(bb.SpawnCF)
		end
	end)
end

Players.PlayerAdded:Connect(onPlayerAdded)
for _, p in ipairs(Players:GetPlayers()) do
	task.spawn(onPlayerAdded, p)
end

Players.PlayerRemoving:Connect(function(player)
	savePlayer(player)
	for _, bb in ipairs(benches) do
		if bb.Player == player then
			bb.Player = nil
		end
	end
	datas[player.UserId] = nil
end)

game:BindToClose(function()
	for _, p in ipairs(Players:GetPlayers()) do
		savePlayer(p)
	end
end)

-- Bounds recovery: shop + porch only, far-out margins, never blocks the door
task.spawn(function()
	while true do
		task.wait(1)
		for _, p in ipairs(Players:GetPlayers()) do
			local char = p.Character
			local hrp = char and char:FindFirstChild("HumanoidRootPart")
			if hrp then
				local pos = hrp.Position
				local outside = pos.X < -40 or pos.X > 40 or pos.Z < -24 or pos.Z > 36 or pos.Y < -3 or pos.Y > 18
				if outside then
					local idx = p:GetAttribute("BenchIndex")
					local bb = idx and benches[idx]
					if bb and bb.SpawnCF then
						char:PivotTo(bb.SpawnCF)
					end
				end
			end
		end
	end
end)

print("[FIW] Server ready: 6 benches, customers looping.")
]]
	local serverScript = Instance.new("Script")
	serverScript.Name = "FIWServer"
	serverScript.Source = SERVER_SOURCE
	serverScript.Parent = game:GetService("ServerScriptService")

	-- ============ 9. STARTER GUI (mobile-first) + CLIENT ============
	local StarterGui = game:GetService("StarterGui")
	local gui = Instance.new("ScreenGui")
	gui.Name = "FIWGui"
	gui.ResetOnSpawn = false
	gui.DisplayOrder = 5
	gui.Parent = StarterGui

	local function guiObj(className, parent, name, props)
		local o = Instance.new(className)
		o.Name = name
		for k, v in pairs(props) do
			o[k] = v
		end
		o.Parent = parent
		return o
	end

	local topBar = guiObj("Frame", gui, "TopBar", {
		AnchorPoint = Vector2.new(0, 0),
		Position = UDim2.new(0, 12, 0, 8),
		Size = UDim2.new(1, -24, 0, 48),
		BackgroundTransparency = 1,
	})
	guiObj("TextLabel", topBar, "CashLabel", {
		Position = UDim2.new(0, 0, 0, 0),
		Size = UDim2.new(0, 150, 1, 0),
		BackgroundTransparency = 1,
		Text = "Cash 0",
		Font = Enum.Font.GothamBlack,
		TextScaled = true,
		TextColor3 = Color3.fromRGB(255, 255, 255),
		TextXAlignment = Enum.TextXAlignment.Left,
	})
	guiObj("TextLabel", topBar, "StreakLabel", {
		Position = UDim2.new(0, 160, 0, 0),
		Size = UDim2.new(0, 170, 1, 0),
		BackgroundTransparency = 1,
		Text = "Streak 0",
		Font = Enum.Font.GothamBlack,
		TextScaled = true,
		TextColor3 = COL.Yellow,
		TextXAlignment = Enum.TextXAlignment.Left,
	})
	local shopBtn = guiObj("TextButton", topBar, "ShopButton", {
		AnchorPoint = Vector2.new(1, 0),
		Position = UDim2.new(1, 0, 0, 0),
		Size = UDim2.new(0, 200, 1, 0),
		BackgroundColor3 = Color3.fromRGB(120, 90, 25),
		TextColor3 = Color3.fromRGB(255, 246, 214),
		Font = Enum.Font.GothamBlack,
		TextScaled = true,
		Text = "Golden Wrench",
		AutoButtonColor = true,
	})
	uiCorner(shopBtn, 12)

	local patienceBack = guiObj("Frame", gui, "PatienceBar", {
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.new(0.5, 0, 0, 62),
		Size = UDim2.new(0.7, 0, 0, 16),
		BackgroundColor3 = Color3.fromRGB(24, 44, 40),
	})
	uiCorner(patienceBack, 8)
	local patienceFill = guiObj("Frame", patienceBack, "Fill", {
		Size = UDim2.fromScale(1, 1),
		BackgroundColor3 = COL.Orange,
	})
	uiCorner(patienceFill, 8)

	guiObj("TextLabel", gui, "StatusLabel", {
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.new(0.5, 0, 0, 86),
		Size = UDim2.new(0.92, 0, 0, 32),
		BackgroundTransparency = 1,
		Text = "Tap a part into the machine!",
		Font = Enum.Font.GothamBlack,
		TextScaled = true,
		TextColor3 = Color3.fromRGB(255, 255, 255),
	})

	local bottomBar = guiObj("Frame", gui, "BottomBar", {
		AnchorPoint = Vector2.new(0.5, 1),
		Position = UDim2.new(0.5, 0, 1, -10),
		Size = UDim2.new(0.96, 0, 0, 78),
		BackgroundTransparency = 1,
	})
	local function partButton(name, xScale, bgColor, text)
		local btn = guiObj("TextButton", bottomBar, name, {
			Position = UDim2.new(xScale, 0, 0, 0),
			Size = UDim2.new(0.323, -4, 1, 0),
			BackgroundColor3 = bgColor,
			TextColor3 = Color3.fromRGB(18, 20, 18),
			Font = Enum.Font.GothamBlack,
			TextScaled = true,
			Text = text,
			AutoButtonColor = true,
		})
		uiCorner(btn, 14)
		return btn
	end
	partButton("BtnCracked", 0, COL.Hazard, "CRACKED +55")
	partButton("BtnStandard", 0.338, COL.Yellow, "STANDARD +35")
	partButton("BtnCorrect", 0.676, COL.Green, "CORRECT +30")

	local CLIENT_SOURCE = [[
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local player = Players.LocalPlayer
local FIW = RS:WaitForChild("FIW")
local Config = require(FIW:WaitForChild("Config"))
local FitPart = FIW:WaitForChild("FitPart")
local StateSync = FIW:WaitForChild("StateSync")
local ShopRequest = FIW:WaitForChild("ShopRequest")

local gui = script.Parent
local topBar = gui:WaitForChild("TopBar")
local cashLabel = topBar:WaitForChild("CashLabel")
local streakLabel = topBar:WaitForChild("StreakLabel")
local shopButton = topBar:WaitForChild("ShopButton")
local patienceFill = gui:WaitForChild("PatienceBar"):WaitForChild("Fill")
local statusLabel = gui:WaitForChild("StatusLabel")
local bottomBar = gui:WaitForChild("BottomBar")
local buttons = {
	Cracked = bottomBar:WaitForChild("BtnCracked"),
	Standard = bottomBar:WaitForChild("BtnStandard"),
	Correct = bottomBar:WaitForChild("BtnCorrect"),
}

local function benchIndex()
	local v = player:GetAttribute("BenchIndex")
	if type(v) == "number" then return v end
	return 0
end

local function updateShopButton()
	if player:GetAttribute("HasGoldWrench") then
		shopButton.Text = "Golden Wrench (owned)"
	elseif player:GetAttribute("HasRoseWrench") then
		shopButton.Text = "Rose Wrench (free)"
	else
		shopButton.Text = "Golden Wrench"
	end
end

local function updateStreak()
	streakLabel.Text = "Streak " .. tostring(player:GetAttribute("Streak") or 0)
end

local function press(partName)
	local idx = benchIndex()
	if idx > 0 then
		FitPart:FireServer(idx, partName)
	end
end

buttons.Cracked.Activated:Connect(function() press("Cracked") end)
buttons.Standard.Activated:Connect(function() press("Standard") end)
buttons.Correct.Activated:Connect(function() press("Correct") end)

shopButton.Activated:Connect(function()
	if Config.GoldenWrenchPassId and Config.GoldenWrenchPassId > 0 then
		ShopRequest:FireServer()
	else
		statusLabel.Text = "Rose Wrench free at " .. Config.RoseMilestone .. " correct repairs!"
		task.delay(2.5, function()
			statusLabel.Text = "Tap a part into the machine!"
		end)
	end
end)

local leaderstats = player:WaitForChild("leaderstats")
local cashVal = leaderstats:WaitForChild("Cash")
cashLabel.Text = "Cash " .. cashVal.Value
cashVal.Changed:Connect(function(v)
	cashLabel.Text = "Cash " .. v
end)

player:GetAttributeChangedSignal("Streak"):Connect(updateStreak)
player:GetAttributeChangedSignal("HasGoldWrench"):Connect(updateShopButton)
player:GetAttributeChangedSignal("HasRoseWrench"):Connect(updateShopButton)
updateStreak()
updateShopButton()

local STATUS_TEXT = {
	Arriving = "Customer incoming...",
	Waiting = "Tap a part into the machine!",
	Bolt = "BOLTED! Tap the machine 3 times!",
	Escaping = "It's getting away...",
	Paid = "Paid!",
	Leaving = "Bye!",
	Cooldown = "Next customer...",
}
StateSync.OnClientEvent:Connect(function(idx, state, patienceFrac)
	if idx ~= benchIndex() then return end
	if type(patienceFrac) == "number" then
		local f = patienceFrac
		if f < 0 then f = 0 end
		if f > 1 then f = 1 end
		patienceFill.Size = UDim2.fromScale(f, 1)
		if f < 0.3 then
			patienceFill.BackgroundColor3 = Color3.fromRGB(255, 93, 71)
		else
			patienceFill.BackgroundColor3 = Color3.fromRGB(255, 154, 60)
		end
	end
	local text = STATUS_TEXT[state]
	if text then
		statusLabel.Text = text
	end
	local waiting = (state == "Waiting")
	for _, btn in pairs(buttons) do
		btn.Active = waiting
		btn.BackgroundTransparency = waiting and 0 or 0.45
	end
end)
]]
	local clientScript = Instance.new("LocalScript")
	clientScript.Name = "FIWClient"
	clientScript.Source = CLIENT_SOURCE
	clientScript.Parent = gui

	-- ============ 10. STARTER WRENCH TOOL ============
	local StarterPack = game:GetService("StarterPack")
	local tool = Instance.new("Tool")
	tool.Name = "Wrench"
	tool.CanBeDropped = false
	tool.RequiresHandle = true
	local handle = Instance.new("Part")
	handle.Name = "Handle"
	handle.Size = Vector3.new(0.4, 1.7, 0.4)
	handle.CFrame = CFrame.new(2, 2, 2)
	handle.Material = MAT.Corroded
	handle.Color = Color3.fromRGB(150, 155, 158)
	handle.Reflectance = 0
	handle.CanCollide = false
	handle.Parent = tool
	local head = Instance.new("Part")
	head.Name = "Head"
	head.Size = Vector3.new(0.9, 0.22, 0.9)
	head.CFrame = handle.CFrame * CFrame.new(0, 1.0, 0) * CFrame.Angles(0, 0, math.rad(90))
	head.Material = MAT.Corroded
	head.Color = handle.Color
	head.Reflectance = 0
	head.CanCollide = false
	head.Parent = tool
	local weld = Instance.new("WeldConstraint")
	weld.Part0 = handle
	weld.Part1 = head
	weld.Parent = handle
	tool.Parent = StarterPack

	-- Installed marker (second-run guard target; never used by runtime scripts)
	Shop:SetAttribute("FIW_InstalledVersion", CONFIG.InstallVersion)
	Shop:SetAttribute("FIW_InstalledAtPlaceId", game.PlaceId)

	-- ============ 11. SUMMARY ============
	local count = 0
	for _ in ipairs(Shop:GetDescendants()) do
		count += 1
	end
	print("[FIW] BUILD COMPLETE: FixItWrongShop descendants:", count)
	print("[FIW] Next: File -> Save (or Save to File a backup), then press Play and tap a part.")
	print("[FIW] Config lives in ReplicatedStorage.FIW.Config (prices, pass id, sound ids).")
end

main()

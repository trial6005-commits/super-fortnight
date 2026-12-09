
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
local Notify = FIW:WaitForChild("Notify")
local ShopAction = FIW:WaitForChild("ShopAction")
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
	return DSS:GetDataStore("FixItWrong_v2")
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
			UpgPatience = d.UpgPatience,
			UpgTip = d.UpgTip,
			UpgPaws = d.UpgPaws,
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
	player:SetAttribute("UpgPatience", d.UpgPatience or 0)
	player:SetAttribute("UpgTip", d.UpgTip or 0)
	player:SetAttribute("UpgPaws", d.UpgPaws or 0)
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

-- ===== v2 helpers: quests, patience scale, FX builders =====
local function sendQuest(player, d)
	if not d.Quest then return end
	local kind = Config.QuestOrder[d.Quest.Index]
	local goal = Config.QuestGoals[kind]
	if kind and goal then
		Notify:FireClient(player, "Quest", kind .. " " .. math.min(d.Quest.Progress, goal) .. "/" .. goal)
	end
end

local function questProgress(player, d, kind, amount)
	if not d.Quest or Config.QuestOrder[d.Quest.Index] ~= kind then return end
	d.Quest.Progress += amount
	local goal = Config.QuestGoals[kind]
	if d.Quest.Progress >= goal then
		local reward = Config.QuestRewards[kind]
		d.Cash += reward
		d.Quest.Index = d.Quest.Index % #Config.QuestOrder + 1
		d.Quest.Progress = 0
		refreshPlayer(player, d)
		savePlayer(player)
		Notify:FireClient(player, "QuestDone", "Quest done! +" .. reward)
	end
	sendQuest(player, d)
end

local function patienceFor(b)
	local lvl = 0
	if b.Player then
		local d = getData(b.Player)
		if d then
			lvl = d.UpgPatience or 0
		end
	end
	return Config.PatienceSeconds + 3 * lvl
end

local function setLamp(b, color)
	if b.StatusLamp then
		b.StatusLamp.Color = color
	end
end

local function makeEmitter(parent, name, rate, lifeMin, lifeMax, speedMin, speedMax, color, size, accel, emission, enabled)
	local e = Instance.new("ParticleEmitter")
	e.Name = name
	e.Rate = rate
	e.Lifetime = NumberRange.new(lifeMin, lifeMax)
	e.Speed = NumberRange.new(speedMin, speedMax)
	e.SpreadAngle = Vector2.new(45, 45)
	e.Acceleration = accel
	e.Color = ColorSequence.new(color)
	e.Size = NumberSequence.new(size)
	e.LightEmission = emission
	e.Enabled = enabled
	e.Parent = parent
	return e
end

local function makeBillboard(parent, name, w, h, maxDist, text, textColor, bgColor, studsY)
	local g = Instance.new("BillboardGui")
	g.Name = name
	g.Size = UDim2.fromScale(w, h)
	g.MaxDistance = maxDist
	g.AlwaysOnTop = false
	g.LightInfluence = 0
	g.StudsOffset = Vector3.new(0, studsY or 0, 0)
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
	g.Parent = parent
	return label
end

local function makeSurfaceSign(plate, face, text, color)
	local sg = Instance.new("SurfaceGui")
	sg.Name = "SignGui"
	sg.Face = face
	sg.PixelsPerStud = 60
	local label = Instance.new("TextLabel")
	label.Name = "Text"
	label.Size = UDim2.fromScale(1, 1)
	label.BackgroundTransparency = 1
	label.TextColor3 = color
	label.Font = Enum.Font.GothamBlack
	label.TextScaled = true
	label.Text = text
	label.Parent = sg
	sg.Parent = plate
	return label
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
		frac = clamp01(b.Patience / (b.PatienceMax or Config.PatienceSeconds))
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
	if b.DustEmitter then b.DustEmitter.Enabled = false end
	setLamp(b, Color3.fromRGB(120, 110, 60))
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
	b.PatienceMax = patienceFor(b)
	b.Patience = b.PatienceMax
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
	local total = amount
	local pl = b.Player
	if pl then
		local d = getData(pl)
		if d then
			d.Cash += amount
			questProgress(pl, d, "Earn", amount)
			if partType == "Correct" then
				d.LifetimeCorrect += 1
				d.Streak += 1
				if d.Streak > d.BestStreak then d.BestStreak = d.Streak end
				questProgress(pl, d, "Correct", 1)
				if d.Streak % Config.TipEvery == 0 then
					local tip = Config.TipBase * (1 + (d.UpgTip or 0))
					d.Cash += tip
					total += tip
					questProgress(pl, d, "Earn", tip)
					Notify:FireClient(pl, "Toast", "Tip +" .. tip .. "!")
				end
				if not d.Rose and d.LifetimeCorrect >= Config.RoseMilestone then
					d.Rose = true
					Notify:FireClient(pl, "Toast", "Rose Wrench unlocked!")
				end
			end
			refreshPlayer(pl, d)
			savePlayer(pl)
		end
	end
	playSfx(b, "Pay")
	if b.SparkEmitter then b.SparkEmitter.Enabled = false end
	if b.DustEmitter then b.DustEmitter.Enabled = false end
	setLamp(b, Color3.fromRGB(95, 220, 150))
	b.State = "Paid"
	b.StateT = os.clock()
	b.Returning = false
	setLabel(b, "+" .. total, Color3.fromRGB(95, 220, 150))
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
		local boltSpeed = CHASE_SPEED
		local od = b.Player and getData(b.Player)
		if od then
			boltSpeed = CHASE_SPEED * (1 - 0.2 * (od.UpgPaws or 0))
		end
		b.BoltSpeed = boltSpeed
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
		if b.DustEmitter then b.DustEmitter.Enabled = true end
		setLamp(b, Color3.fromRGB(255, 93, 71))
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
				questProgress(pl, d, "Earn", amount)
				questProgress(pl, d, "Recover", 1)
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
			b.PatienceMax = patienceFor(b)
			b.Patience = b.PatienceMax
			syncClient(b)
		end
	elseif b.State == "Waiting" then
		b.Patience -= dt
		if b.SocketGlow then
			b.SocketGlow.Transparency = 0.45 + 0.35 * math.sin(now * 7)
		end
		-- gentle idle bob at the spot, machine spark-shake, lamp pulse
		local bob = CFrame.new(b.CustSpot.X, math.abs(math.sin(now * 2.2)) * 0.09, b.CustSpot.Z)
		local faceCF = CFrame.lookAt(b.CustSpot, Vector3.new(b.CustSpot.X, 0, b.HomeCF.Position.Z))
		b.Customer:PivotTo(bob * CFrame.new(0, 0, 0) * (faceCF - faceCF.Position))
		local jx = (rng:NextNumber() - 0.5) * 0.06
		local jz = (rng:NextNumber() - 0.5) * 0.06
		b.Machine:PivotTo(b.HomeCF * CFrame.new(jx, 0, jz))
		setLamp(b, Color3.fromRGB(255, 130 + math.floor(60 * (0.5 + 0.5 * math.sin(now * 7))), 60))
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
			b.PathDist += (b.BoltSpeed or CHASE_SPEED) * dt * b.PathDir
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
		-- customer happy hop (pivot normalized to feet at discovery)
		if elapsed < 0.5 and b.CustSpotCF then
			local hopY = math.sin(elapsed / 0.5 * math.pi) * 0.8
			b.Customer:PivotTo(b.CustSpotCF * CFrame.new(0, hopY, 0))
		end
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
	-- Normalize pivots from serialized parts: a Rojo-built place has
	-- arbitrary model pivots, so derive home/spot CFrames from part
	-- references (Body bottom on the bench top; Torso XZ at floor level)
	-- and PivotTo once. All animation math then matches the v1 installer.
	local benchTop = bf:FindFirstChild("BenchTop")
	local benchTopY = benchTop and (benchTop.Position.Y + benchTop.Size.Y / 2) or 3.2
	local body0 = machine:FindFirstChild("Body", true)
	local machineYaw = (i <= 3) and math.pi or 0
	local homeCF
	if body0 then
		local originPos = Vector3.new(body0.Position.X, benchTopY, body0.Position.Z)
		homeCF = CFrame.new(originPos) * CFrame.Angles(0, machineYaw, 0)
		machine:PivotTo(homeCF)
	else
		homeCF = machine:GetPivot()
	end
	local torso0 = customer:FindFirstChild("Torso", true)
	local custSpot = torso0 and Vector3.new(torso0.Position.X, 0, torso0.Position.Z) or Vector3.new(0, 0, 0)
	local faceTarget = benchTop and Vector3.new(benchTop.Position.X, 0, benchTop.Position.Z) or (custSpot + Vector3.new(0, 0, 1))
	local custSpotCF = CFrame.lookAt(custSpot, faceTarget)
	customer:PivotTo(custSpotCF)
	local aisleSpot = Vector3.new(custSpot.X, 0, custSpot.Z * 0.3)

	local b = {
		Index = i,
		Folder = bf,
		Machine = machine,
		Customer = customer,
		HomeCF = homeCF,
		CustSpot = custSpot,
		CustSpotCF = custSpotCF,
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
			elseif d.Name == "StatusLamp" then
				b.StatusLamp = d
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
	-- Runtime FX (created here: emitter sequences are unreliable via JSON)
	if b.BodyPart then
		if not b.SparkEmitter then
			b.SparkEmitter = makeEmitter(b.BodyPart, "SparkEmitter", 22, 0.3, 0.7, 2, 6, Color3.fromRGB(255, 154, 60), 0.22, Vector3.new(0, -12, 0), 0.6, true)
		end
		if not b.DustEmitter then
			b.DustEmitter = makeEmitter(b.BodyPart, "DustEmitter", 30, 0.5, 1.0, 3, 7, Color3.fromRGB(190, 170, 140), 0.5, Vector3.new(0, 2, 0), 0, false)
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
	local headPart = customer:FindFirstChild("Head", true)
	if headPart then
		b.NameLabel = makeBillboard(headPart, "NameTag", 4.6, 1.1, 35, "...", Color3.fromRGB(240, 244, 242), Color3.fromRGB(13, 36, 34), 1.7)
	end
	local pad = bf:FindFirstChild("SpawnPad")
	if pad then
		local spawnPos = pad.Position + Vector3.new(0, 3, 0)
		local machinePos = Vector3.new(homeCF.Position.X, spawnPos.Y, homeCF.Position.Z)
		b.SpawnCF = CFrame.lookAt(spawnPos, machinePos)
	end
	b.WrenchHandle = bf:FindFirstChild("WrenchPropHandle")
	b.WrenchHead = bf:FindFirstChild("WrenchPropHead")

	local signPlate = bf:FindFirstChild("BenchSign")
	if signPlate then
		makeSurfaceSign(signPlate, (i <= 3) and Enum.NormalId.Front or Enum.NormalId.Back, "BENCH " .. i, Color3.fromRGB(232, 195, 58))
	end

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
				local cdef = Config.Parts[partType]
				makeBillboard(core, "CoreTag", 2.8, 0.85, 26, "+" .. (cdef and cdef.Pay or 0), Color3.fromRGB(255, 255, 255), PART_COLORS[partType] or Color3.fromRGB(60, 60, 60), 1.6)
			end
		end
	end

	setCustomerVisible(b, false)
	resetMachine(b)
	table.insert(benches, b)
end

-- ===== Runtime decorations on serialized anchors =====
pcall(function()
	local shopSign = Shop:FindFirstChild("ShopSign", true)
	if shopSign then
		makeBillboard(shopSign, "ShopSignGui", 12, 2.6, 70, "FIX IT WRONG", Color3.fromRGB(255, 154, 60), Color3.fromRGB(13, 36, 34), 0)
	end
	local SIGN_TEXTS = {
		Poster_1 = "WE FIX IT WRONG",
		Poster_2 = "TIP YOUR FIXER",
		Poster_3 = "NO REFUNDS*",
		Poster_4 = "*mostly",
		Chalkboard = "FIX IT WRONG - TODAY: LEGS!",
	}
	for _, d in ipairs(Shop:GetDescendants()) do
		if d:IsA("BasePart") and SIGN_TEXTS[d.Name] then
			-- Plates are authored facing +Z (into the shop / toward street)
			makeSurfaceSign(d, Enum.NormalId.Back, SIGN_TEXTS[d.Name], Color3.fromRGB(240, 244, 242))
		end
	end
end)

-- Ceiling fan: normalize pivot to hub, then spin the whole model
local fanModel = Shop:FindFirstChild("CeilingFan", true)
if fanModel then
	local hubPart = fanModel:FindFirstChild("FanHub", true)
	if hubPart then
		local hubPos = hubPart.Position
		fanModel:PivotTo(CFrame.new(hubPos))
		task.spawn(function()
			local angle = 0
			local lastF = os.clock()
			while true do
				local nowF = os.clock()
				local dtF = math.min(nowF - lastF, 0.1)
				lastF = nowF
				angle += dtF * 2.4
				fanModel:PivotTo(CFrame.new(hubPos) * CFrame.Angles(0, angle, 0))
				task.wait()
			end
		end)
	end
end

-- Weld the starter wrench (handle/head ship un-welded in the place file)
pcall(function()
	local tool = game:GetService("StarterPack"):FindFirstChild("Wrench")
	if tool then
		local h = tool:FindFirstChild("Handle")
		local hd = tool:FindFirstChild("Head")
		if h and hd and not h:FindFirstChildOfClass("WeldConstraint") then
			local w = Instance.new("WeldConstraint")
			w.Part0 = h
			w.Part1 = hd
			w.Parent = h
		end
	end
end)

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

-- Shop purchases + quest resync. Everything re-validated server-side:
-- track must exist in Config, level < max, cash checked here only.
ShopAction.OnServerEvent:Connect(function(player, track)
	if type(track) ~= "string" then return end
	local d = getData(player)
	if not d then return end
	if track == "QuestQuery" then
		sendQuest(player, d)
		return
	end
	local def = Config.Upgrades[track]
	if not def then return end
	local lvl = d[def.Field] or 0
	if lvl >= #def.Costs then return end
	local cost = def.Costs[lvl + 1]
	if d.Cash < cost then
		Notify:FireClient(player, "Toast", "Not enough cash")
		return
	end
	d.Cash -= cost
	d[def.Field] = lvl + 1
	refreshPlayer(player, d)
	savePlayer(player)
	Notify:FireClient(player, "Toast", def.Title .. " Lv " .. (lvl + 1) .. "!")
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
		UpgPatience = 0,
		UpgTip = 0,
		UpgPaws = 0,
		Quest = { Index = 1, Progress = 0 },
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
				for _, field in ipairs({ "UpgPatience", "UpgTip", "UpgPaws" }) do
					local v = saved[field]
					if type(v) == "number" then
						d[field] = math.clamp(math.floor(v), 0, 3)
					end
				end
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
	sendQuest(player, d)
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

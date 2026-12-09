-- Fix It Wrong client: builds the mobile UI in PlayerGui, presses parts,
-- shows patience/status/quests/toasts, runs the upgrade shop panel.
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")
local FIW = RS:WaitForChild("FIW")
local Config = require(FIW:WaitForChild("Config"))
local FitPart = FIW:WaitForChild("FitPart")
local StateSync = FIW:WaitForChild("StateSync")
local ShopRequest = FIW:WaitForChild("ShopRequest")
local Notify = FIW:WaitForChild("Notify")
local ShopAction = FIW:WaitForChild("ShopAction")

local COL = {
	Orange = Color3.fromRGB(255, 154, 60),
	Yellow = Color3.fromRGB(232, 195, 58),
	Green = Color3.fromRGB(95, 208, 138),
	Hazard = Color3.fromRGB(255, 93, 71),
	Panel = Color3.fromRGB(18, 46, 43),
	PanelDark = Color3.fromRGB(10, 30, 28),
	White = Color3.fromRGB(255, 255, 255),
	Gold = Color3.fromRGB(255, 190, 60),
	Rose = Color3.fromRGB(230, 150, 130),
	Steel = Color3.fromRGB(150, 155, 158),
}

local function corner(parent, r)
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(0, r or 10)
	c.Parent = parent
	return c
end

local function label(parent, name, props)
	local o = Instance.new("TextLabel")
	o.Name = name
	o.BackgroundTransparency = 1
	o.Font = Enum.Font.GothamBlack
	o.TextScaled = true
	o.TextColor3 = COL.White
	for k, v in pairs(props) do
		o[k] = v
	end
	o.Parent = parent
	return o
end

local function button(parent, name, props)
	local o = Instance.new("TextButton")
	o.Name = name
	o.Font = Enum.Font.GothamBlack
	o.TextScaled = true
	o.TextColor3 = Color3.fromRGB(18, 20, 18)
	o.AutoButtonColor = true
	for k, v in pairs(props) do
		o[k] = v
	end
	corner(o, 12)
	o.Parent = parent
	return o
end

local gui = Instance.new("ScreenGui")
gui.Name = "FIWGui"
gui.ResetOnSpawn = false
gui.DisplayOrder = 5
gui.Parent = playerGui

-- Low-patience vignette (full-screen red wash, pulsed by the loop below)
local vignette = Instance.new("Frame")
vignette.Name = "Vignette"
vignette.Size = UDim2.fromScale(1, 1)
vignette.BackgroundColor3 = Color3.fromRGB(255, 60, 40)
vignette.BackgroundTransparency = 1
vignette.BorderSizePixel = 0
vignette.Active = false
vignette.ZIndex = 1
vignette.Parent = gui

local popupLayer = Instance.new("Frame")
popupLayer.Name = "PopupLayer"
popupLayer.Size = UDim2.fromScale(1, 1)
popupLayer.BackgroundTransparency = 1
popupLayer.BorderSizePixel = 0
popupLayer.Active = false
popupLayer.Parent = gui

local function spawnPopup(text, color)
	local pop = label(popupLayer, "CashPop", {
		AnchorPoint = Vector2.new(0.5, 0),
		Position = UDim2.new(0.5, 0, 0.12, 0),
		Size = UDim2.new(0, 220, 0, 40),
		Text = text,
		TextColor3 = color or COL.Green,
		ZIndex = 10,
	})
	local tween = TweenService:Create(pop, TweenInfo.new(0.9, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
		Position = UDim2.new(0.5, 0, 0.12, -46),
		TextTransparency = 1,
	})
	tween:Play()
	tween.Completed:Connect(function()
		pop:Destroy()
	end)
end

-- Top bar: cash (left), streak, shop button (right)
local topBar = Instance.new("Frame")
topBar.Name = "TopBar"
topBar.Position = UDim2.new(0, 12, 0, 8)
topBar.Size = UDim2.new(1, -24, 0, 48)
topBar.BackgroundTransparency = 1
topBar.Parent = gui

local cashLabel = label(topBar, "CashLabel", {
	Position = UDim2.new(0, 0, 0, 0),
	Size = UDim2.new(0, 150, 1, 0),
	Text = "Cash 0",
	TextXAlignment = Enum.TextXAlignment.Left,
})
local streakLabel = label(topBar, "StreakLabel", {
	Position = UDim2.new(0, 160, 0, 0),
	Size = UDim2.new(0, 170, 1, 0),
	Text = "Streak 0",
	TextColor3 = COL.Yellow,
	TextXAlignment = Enum.TextXAlignment.Left,
})
local shopButton = button(topBar, "ShopButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, 0, 0, 0),
	Size = UDim2.new(0, 200, 1, 0),
	BackgroundColor3 = Color3.fromRGB(120, 90, 25),
	TextColor3 = Color3.fromRGB(255, 246, 214),
	Text = "Shop",
})

local questLabel = label(gui, "QuestLabel", {
	Position = UDim2.new(0, 12, 0, 60),
	Size = UDim2.new(0, 320, 0, 24),
	Text = "Quest: Earn 0/250",
	TextColor3 = Color3.fromRGB(170, 220, 200),
	TextXAlignment = Enum.TextXAlignment.Left,
})

-- Patience bar
local patienceBack = Instance.new("Frame")
patienceBack.Name = "PatienceBar"
patienceBack.AnchorPoint = Vector2.new(0.5, 0)
patienceBack.Position = UDim2.new(0.5, 0, 0, 62)
patienceBack.Size = UDim2.new(0.7, 0, 0, 16)
patienceBack.BackgroundColor3 = Color3.fromRGB(24, 44, 40)
patienceBack.BorderSizePixel = 0
patienceBack.Parent = gui
corner(patienceBack, 8)
local patienceFill = Instance.new("Frame")
patienceFill.Name = "Fill"
patienceFill.Size = UDim2.fromScale(1, 1)
patienceFill.BackgroundColor3 = COL.Orange
patienceFill.BorderSizePixel = 0
patienceFill.Parent = patienceBack
corner(patienceFill, 8)

local statusLabel = label(gui, "StatusLabel", {
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 86),
	Size = UDim2.new(0.92, 0, 0, 32),
	Text = "Tap a part into the machine!",
})

local toastLabel = label(gui, "ToastLabel", {
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.new(0.5, 0, 0, 124),
	Size = UDim2.new(0.9, 0, 0, 36),
	Text = "",
	TextColor3 = COL.Green,
	Visible = false,
})

local toastToken = 0
local function showToast(text)
	toastToken += 1
	local token = toastToken
	toastLabel.Text = text
	toastLabel.Visible = true
	task.delay(2.6, function()
		if toastToken == token then
			toastLabel.Visible = false
		end
	end)
end

-- Bottom part buttons (thumb reach, mobile-first)
local bottomBar = Instance.new("Frame")
bottomBar.Name = "BottomBar"
bottomBar.AnchorPoint = Vector2.new(0.5, 1)
bottomBar.Position = UDim2.new(0.5, 0, 1, -10)
bottomBar.Size = UDim2.new(0.96, 0, 0, 78)
bottomBar.BackgroundTransparency = 1
bottomBar.Parent = gui

local btnCracked = button(bottomBar, "BtnCracked", {
	Position = UDim2.new(0, 0, 0, 0),
	Size = UDim2.new(0.323, -4, 1, 0),
	BackgroundColor3 = COL.Hazard,
	Text = "CRACKED +55",
})
local btnStandard = button(bottomBar, "BtnStandard", {
	Position = UDim2.new(0.338, 0, 0, 0),
	Size = UDim2.new(0.323, -4, 1, 0),
	BackgroundColor3 = COL.Yellow,
	Text = "STANDARD +35",
})
local btnCorrect = button(bottomBar, "BtnCorrect", {
	Position = UDim2.new(0.676, 0, 0, 0),
	Size = UDim2.new(0.323, -4, 1, 0),
	BackgroundColor3 = COL.Green,
	Text = "CORRECT +30",
})
local partButtons = { Cracked = btnCracked, Standard = btnStandard, Correct = btnCorrect }

local function benchIndex()
	local v = player:GetAttribute("BenchIndex")
	if type(v) == "number" then
		return v
	end
	return 0
end

local function press(partName)
	local idx = benchIndex()
	if idx > 0 then
		FitPart:FireServer(idx, partName)
	end
end
btnCracked.Activated:Connect(function() press("Cracked") end)
btnStandard.Activated:Connect(function() press("Standard") end)
btnCorrect.Activated:Connect(function() press("Correct") end)

-- ===== Shop panel: upgrades + skins =====
local shopPanel = Instance.new("Frame")
shopPanel.Name = "ShopPanel"
shopPanel.AnchorPoint = Vector2.new(0.5, 0.5)
shopPanel.Position = UDim2.new(0.5, 0, 0.5, 0)
shopPanel.Size = UDim2.new(0, 360, 0, 440)
shopPanel.BackgroundColor3 = COL.Panel
shopPanel.BorderSizePixel = 0
shopPanel.Visible = false
shopPanel.ZIndex = 20
shopPanel.Parent = gui
corner(shopPanel, 16)
local shopConstraint = Instance.new("UISizeConstraint")
shopConstraint.MaxSize = Vector2.new(360, 440)
shopConstraint.MinSize = Vector2.new(280, 340)
shopConstraint.Parent = shopPanel
local shopPad = Instance.new("UIPadding")
shopPad.PaddingTop = UDim.new(0, 12)
shopPad.PaddingBottom = UDim.new(0, 12)
shopPad.PaddingLeft = UDim.new(0, 14)
shopPad.PaddingRight = UDim.new(0, 14)
shopPad.Parent = shopPanel

label(shopPanel, "ShopTitle", {
	Position = UDim2.new(0, 0, 0, 0),
	Size = UDim2.new(1, -40, 0, 36),
	Text = "SHOP",
	TextColor3 = COL.Yellow,
	TextXAlignment = Enum.TextXAlignment.Left,
	ZIndex = 21,
})
local closeButton = button(shopPanel, "CloseButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, 0, 0, 0),
	Size = UDim2.new(0, 36, 0, 36),
	BackgroundColor3 = COL.Hazard,
	Text = "X",
	ZIndex = 21,
})

local upgradeRows = {}
local trackOrder = { "Patience", "Tip", "Paws" }
local rowY = 52
for _, track in ipairs(trackOrder) do
	local def = Config.Upgrades[track]
	local row = Instance.new("Frame")
	row.Name = "Row_" .. track
	row.Position = UDim2.new(0, 0, 0, rowY)
	row.Size = UDim2.new(1, 0, 0, 72)
	row.BackgroundColor3 = COL.PanelDark
	row.BorderSizePixel = 0
	row.ZIndex = 21
	row.Parent = shopPanel
	corner(row, 12)
	local title = label(row, "Title", {
		Position = UDim2.new(0, 12, 0, 6),
		Size = UDim2.new(1, -140, 0, 26),
		Text = def.Title .. " Lv 0",
		TextXAlignment = Enum.TextXAlignment.Left,
		ZIndex = 22,
	})
	label(row, "Desc", {
		Position = UDim2.new(0, 12, 0, 34),
		Size = UDim2.new(1, -140, 0, 24),
		Text = def.Desc,
		TextColor3 = Color3.fromRGB(170, 200, 190),
		TextXAlignment = Enum.TextXAlignment.Left,
		ZIndex = 22,
	})
	local buy = button(row, "Buy", {
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, -10, 0.5, 0),
		Size = UDim2.new(0, 118, 0, 44),
		BackgroundColor3 = COL.Green,
		Text = "Buy",
		ZIndex = 22,
	})
	upgradeRows[track] = { Title = title, Buy = buy, Def = def }
	rowY += 82
end

label(shopPanel, "SkinTitle", {
	Position = UDim2.new(0, 0, 0, rowY),
	Size = UDim2.new(1, 0, 0, 26),
	Text = "WRENCH SKINS",
	TextColor3 = COL.Yellow,
	TextXAlignment = Enum.TextXAlignment.Left,
	ZIndex = 21,
})
local skinLabel = label(shopPanel, "SkinLabel", {
	Position = UDim2.new(0, 0, 0, rowY + 30),
	Size = UDim2.new(1, 0, 0, 52),
	Text = "Rose Wrench: free at 25 correct repairs.",
	TextColor3 = Color3.fromRGB(200, 225, 215),
	TextXAlignment = Enum.TextXAlignment.Left,
	ZIndex = 21,
})
local goldButton = button(shopPanel, "GoldButton", {
	Position = UDim2.new(0, 0, 0, rowY + 88),
	Size = UDim2.new(0, 220, 0, 48),
	BackgroundColor3 = Color3.fromRGB(200, 160, 40),
	Text = "Golden Wrench",
	ZIndex = 21,
})

local function refreshShop()
	for track, row in pairs(upgradeRows) do
		local def = row.Def
		local lvl = player:GetAttribute(def.Field) or 0
		row.Title.Text = def.Title .. " Lv " .. lvl
		if lvl >= #def.Costs then
			row.Buy.Text = "MAX"
			row.Buy.BackgroundColor3 = Color3.fromRGB(110, 120, 115)
		else
			row.Buy.Text = "Buy " .. def.Costs[lvl + 1]
			row.Buy.BackgroundColor3 = COL.Green
		end
	end
	if player:GetAttribute("HasGoldWrench") then
		skinLabel.Text = "Golden Wrench equipped (owned)."
		goldButton.Text = "Golden Wrench (owned)"
	elseif player:GetAttribute("HasRoseWrench") then
		skinLabel.Text = "Rose Wrench equipped (free reward)."
		goldButton.Text = "Golden Wrench"
	else
		skinLabel.Text = "Rose Wrench: free at 25 correct repairs."
		goldButton.Text = "Golden Wrench"
	end
	for _, track in ipairs(trackOrder) do
		local row = upgradeRows[track]
		if row then
			row.Buy.Activated:DisconnectAll()
			row.Buy.Activated:Connect(function()
				ShopAction:FireServer(track)
			end)
		end
	end
end

shopButton.Activated:Connect(function()
	refreshShop()
	shopPanel.Visible = true
	shopPanel.Position = UDim2.new(0.5, 0, 0.5, 36)
	TweenService:Create(shopPanel, TweenInfo.new(0.22, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
		Position = UDim2.new(0.5, 0, 0.5, 0),
	}):Play()
end)
closeButton.Activated:Connect(function()
	shopPanel.Visible = false
end)
goldButton.Activated:Connect(function()
	if Config.GoldenWrenchPassId and Config.GoldenWrenchPassId > 0 then
		if not player:GetAttribute("HasGoldWrench") then
			ShopRequest:FireServer()
		end
	else
		showToast("Golden Wrench not on sale yet - Rose is free!")
	end
end)

-- ===== Live data wiring =====
local function updateStreak()
	streakLabel.Text = "Streak " .. tostring(player:GetAttribute("Streak") or 0)
end

local function applyToolTint()
	local char = player.Character
	local tool = char and char:FindFirstChild("Wrench")
	if not tool then return end
	local col = COL.Steel
	if player:GetAttribute("HasGoldWrench") then
		col = COL.Gold
	elseif player:GetAttribute("HasRoseWrench") then
		col = COL.Rose
	end
	for _, partName in ipairs({ "Handle", "Head" }) do
		local p = tool:FindFirstChild(partName)
		if p and p:IsA("BasePart") then
			p.Color = col
		end
	end
end

local leaderstats = player:WaitForChild("leaderstats")
local cashVal = leaderstats:WaitForChild("Cash")
local lastCash = cashVal.Value
cashLabel.Text = "Cash " .. lastCash
cashVal.Changed:Connect(function(v)
	cashLabel.Text = "Cash " .. v
	if v > lastCash then
		spawnPopup("+" .. (v - lastCash), COL.Green)
	end
	lastCash = v
end)

player:GetAttributeChangedSignal("Streak"):Connect(updateStreak)
player:GetAttributeChangedSignal("Cash"):Connect(refreshShop)
player:GetAttributeChangedSignal("UpgPatience"):Connect(refreshShop)
player:GetAttributeChangedSignal("UpgTip"):Connect(refreshShop)
player:GetAttributeChangedSignal("UpgPaws"):Connect(refreshShop)
player:GetAttributeChangedSignal("HasGoldWrench"):Connect(function()
	refreshShop()
	applyToolTint()
end)
player:GetAttributeChangedSignal("HasRoseWrench"):Connect(function()
	refreshShop()
	applyToolTint()
end)
player.CharacterAdded:Connect(function()
	task.defer(applyToolTint)
end)
updateStreak()
refreshShop()

local QUEST_NAMES = { Earn = "Earn", Correct = "Correct fixes", Recover = "Recoveries" }
Notify.OnClientEvent:Connect(function(kind, text)
	if kind == "Toast" or kind == "QuestDone" then
		showToast(text)
	elseif kind == "Quest" then
		local word, rest = string.match(text, "^(%a+)%s+(.*)$")
		local name = QUEST_NAMES[word] or word or "Quest"
		questLabel.Text = "Quest: " .. name .. " " .. (rest or text)
	end
end)
ShopAction:FireServer("QuestQuery")

local STATUS_TEXT = {
	Arriving = "Customer incoming...",
	Waiting = "Tap a part into the machine!",
	Bolt = "BOLTED! Tap the machine 3 times!",
	Escaping = "It's getting away...",
	Paid = "Paid!",
	Leaving = "Bye!",
	Cooldown = "Next customer...",
}
local patienceLow = false
StateSync.OnClientEvent:Connect(function(idx, state, patienceFrac)
	if idx ~= benchIndex() then return end
	if type(patienceFrac) == "number" then
		local f = patienceFrac
		if f < 0 then f = 0 end
		if f > 1 then f = 1 end
		patienceFill.Size = UDim2.fromScale(f, 1)
		if f < 0.3 then
			patienceFill.BackgroundColor3 = COL.Hazard
		else
			patienceFill.BackgroundColor3 = COL.Orange
		end
		patienceLow = (state == "Waiting" and f < 0.3)
	end
	local text = STATUS_TEXT[state]
	if text then
		statusLabel.Text = text
	end
	local waiting = (state == "Waiting")
	for _, btn in pairs(partButtons) do
		btn.Active = waiting
		btn.BackgroundTransparency = waiting and 0 or 0.45
	end
end)

task.spawn(function()
	local t = 0
	while true do
		task.wait(0.05)
		t += 0.05
		if patienceLow then
			vignette.BackgroundTransparency = 0.88 + 0.08 * math.sin(t * 6)
		elseif vignette.BackgroundTransparency ~= 1 then
			vignette.BackgroundTransparency = 1
		end
	end
end)

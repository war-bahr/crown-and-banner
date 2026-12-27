(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cc={brave:{id:`brave`,name:`Brave`,icon:`⚔`,desc:`+3 Martial, +3 Prowess, +10% battle morale`,mods:{martial:3,prowess:3},stressMod:.9},ambitious:{id:`ambitious`,name:`Ambitious`,icon:`♛`,desc:`+2 all stats, +15% stress gain`,mods:{diplomacy:2,martial:2,stewardship:2,intrigue:2,prowess:2},stressMod:1.15},just:{id:`just`,name:`Just`,icon:`⚖`,desc:`+3 Stewardship, +2 Diplomacy, +10 vassal opinion`,mods:{stewardship:3,diplomacy:2},stressMod:1},deceitful:{id:`deceitful`,name:`Deceitful`,icon:`🗡`,desc:`+4 Intrigue, +15% scheme success`,mods:{intrigue:4},stressMod:.95},diligent:{id:`diligent`,name:`Diligent`,icon:`⚒`,desc:`+3 Stewardship, +2 Martial, faster building`,mods:{stewardship:3,martial:2},stressMod:1.1},wrathful:{id:`wrathful`,name:`Wrathful`,icon:`🔥`,desc:`+3 Martial, +4 Prowess, -2 Diplomacy`,mods:{martial:3,prowess:4,diplomacy:-2},stressMod:1.05},zealous:{id:`zealous`,name:`Zealous`,icon:`✦`,desc:`+2 Martial, +25% Piety gain`,mods:{martial:2},stressMod:.95},gregarious:{id:`gregarious`,name:`Gregarious`,icon:`🍷`,desc:`+4 Diplomacy, -15% stress gain`,mods:{diplomacy:4},stressMod:.85},temperate:{id:`temperate`,name:`Temperate`,icon:`🌿`,desc:`+2 Stewardship, +15 health longevity`,mods:{stewardship:2},stressMod:.9},cynical:{id:`cynical`,name:`Cynical`,icon:`👁`,desc:`+3 Intrigue, -15% Piety gain`,mods:{intrigue:3},stressMod:.95},patient:{id:`patient`,name:`Patient`,icon:`⏳`,desc:`+2 Diplomacy, +2 Intrigue, -10% stress gain`,mods:{diplomacy:2,intrigue:2},stressMod:.9},generous:{id:`generous`,name:`Generous`,icon:`🪙`,desc:`+3 Diplomacy, +10 gift opinion`,mods:{diplomacy:3},stressMod:.9},master_strategist:{id:`master_strategist`,name:`Master Strategist`,icon:`⚔`,desc:`+3 Martial · +3 soldiers in every starting squad`,mods:{martial:3},stressMod:1},golden_steward:{id:`golden_steward`,name:`Golden Steward`,icon:`🪙`,desc:`+3 Stewardship · +120 starting Gold · +1 tax in your cities`,mods:{stewardship:3},stressMod:1},silver_tongue:{id:`silver_tongue`,name:`Silver Tongue`,icon:`🕊`,desc:`+3 Diplomacy · +80 Prestige · +15 opinion with every realm`,mods:{diplomacy:3},stressMod:1},shadow_schemer:{id:`shadow_schemer`,name:`Shadow Schemer`,icon:`🗡`,desc:`+4 Intrigue · +3 Prowess`,mods:{intrigue:4,prowess:3},stressMod:1},master_builder:{id:`master_builder`,name:`Master Builder`,icon:`⚒`,desc:`Capital Keep +1 · 20% off roads & buildings`,mods:{stewardship:1},stressMod:1},iron_defender:{id:`iron_defender`,name:`Iron Defender`,icon:`🛡`,desc:`+40 Garrison in each of your cities · sturdier walls`,mods:{martial:1},stressMod:1}},dc={keep:{id:`keep`,name:`Keep & Walls`,icon:`🏰`,maxLv:4,baseCost:120,desc:`+45 Garrison, stronger Siege walls & +10% tax`},barracks:{id:`barracks`,name:`Barracks`,icon:`⚔`,maxLv:4,baseCost:95,desc:`+60 Max Levies & unlocks Tier 2-3 infantry`},stables:{id:`stables`,name:`Stables`,icon:`🐎`,maxLv:4,baseCost:110,desc:`+35 Cavalry levies & +10% march speed`},market:{id:`market`,name:`Market Square`,icon:`⚖`,maxLv:4,baseCost:90,desc:`+6 Gold/month income per level`},farmstead:{id:`farmstead`,name:`Farmstead`,icon:`🌾`,maxLv:4,baseCost:80,desc:`+4 Gold/month & +35 Levies per level`}},I={ruler_guard:{id:`ruler_guard`,name:`Royal Retinue`,culture:`any`,role:`hero`,tier:3,cost:0,upkeep:0,hp:155,atk:24,def:20,rangedAtk:0,range:0,move:21,charge:16,soldiers:8,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`fearless`,weapon:`sword`,mount:`armored_horse`,armor:`plate`,shield:`kite`,helmet:`royal_plume`,desc:`Your Ruler & sworn household knights. Can Rally allies & Champion Charge.`},feudal_levy:{id:`feudal_levy`,name:`Feudal Levy`,culture:`feudal`,role:`spear`,tier:1,cost:35,upkeep:2,hp:72,atk:10,def:10,rangedAtk:0,range:0,move:16,charge:4,soldiers:20,xpToUpgrade:50,upgradesTo:[`men_at_arms`,`longbowmen`],mounted:!1,antiCav:!0,trait:`anti_cav`,weapon:`spear`,mount:`none`,armor:`light`,shield:`round`,helmet:`hood`,desc:`Spear-and-shield militia. Braces well against cavalry.`},men_at_arms:{id:`men_at_arms`,name:`Men-at-Arms`,culture:`feudal`,role:`infantry`,tier:2,cost:75,upkeep:4,hp:105,atk:16,def:16,rangedAtk:0,range:0,move:15,charge:6,soldiers:18,xpToUpgrade:90,upgradesTo:[`heavy_knight`],mounted:!1,antiCav:!1,trait:`shield_wall`,weapon:`sword`,mount:`none`,armor:`mail`,shield:`kite`,helmet:`great_helm`,desc:`Mail-clad heavy footmen excelling in Shield Wall.`},heavy_knight:{id:`heavy_knight`,name:`Heavy Knights`,culture:`feudal`,role:`cavalry`,tier:3,cost:145,upkeep:8,hp:140,atk:23,def:20,rangedAtk:0,range:0,move:26,charge:24,soldiers:12,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`devastating_charge`,weapon:`lance`,mount:`armored_horse`,armor:`plate`,shield:`kite`,helmet:`great_helm`,desc:`Armored feudal lancers with devastating Wedge charge.`},longbowmen:{id:`longbowmen`,name:`Yeoman Archers`,culture:`feudal`,role:`ranged`,tier:2,cost:65,upkeep:3,hp:62,atk:7,def:7,rangedAtk:17,range:44,move:16,charge:2,soldiers:18,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`skirmish_volley`,weapon:`bow`,mount:`none`,armor:`light`,shield:`none`,helmet:`hood`,desc:`Long-range volleys that punish unshielded formations.`},feudal_lancer:{id:`feudal_lancer`,name:`Mounted Squires`,culture:`feudal`,role:`cavalry`,tier:2,cost:95,upkeep:5,hp:102,atk:16,def:13,rangedAtk:0,range:0,move:28,charge:17,soldiers:14,xpToUpgrade:95,upgradesTo:[`heavy_knight`],mounted:!0,antiCav:!1,trait:`devastating_charge`,weapon:`lance`,mount:`horse`,armor:`mail`,shield:`kite`,helmet:`viking`,desc:`Swift feudal horsemen ideal for flanking maneuvers.`},bondi_levy:{id:`bondi_levy`,name:`Bondi Levy`,culture:`norse`,role:`infantry`,tier:1,cost:38,upkeep:2,hp:78,atk:12,def:10,rangedAtk:0,range:0,move:17,charge:6,soldiers:20,xpToUpgrade:50,upgradesTo:[`huscarl`,`norse_archer`],mounted:!1,antiCav:!1,trait:`shield_wall`,weapon:`axe`,mount:`none`,armor:`light`,shield:`round`,helmet:`viking`,desc:`Round-shield freemen wielding axes and spears.`},huscarl:{id:`huscarl`,name:`Varangian Huscarls`,culture:`norse`,role:`infantry`,tier:3,cost:120,upkeep:6,hp:132,atk:22,def:19,rangedAtk:0,range:0,move:16,charge:10,soldiers:16,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!0,trait:`shield_wall`,weapon:`axe`,mount:`none`,armor:`mail`,shield:`round`,helmet:`viking`,desc:`Elite Dane-axe veterans of unbreakable Shield Wall.`},norse_archer:{id:`norse_archer`,name:`Skirmisher Bowmen`,culture:`norse`,role:`ranged`,tier:2,cost:62,upkeep:3,hp:68,atk:9,def:8,rangedAtk:15,range:39,move:17,charge:3,soldiers:18,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`skirmish_volley`,weapon:`bow`,mount:`none`,armor:`light`,shield:`none`,helmet:`viking`,desc:`Hardy northern bowmen who hold their own in melee.`},skutatoi:{id:`skutatoi`,name:`Skutatoi Spearmen`,culture:`byzantine`,role:`spear`,tier:2,cost:70,upkeep:4,hp:104,atk:14,def:18,rangedAtk:0,range:0,move:15,charge:5,soldiers:20,xpToUpgrade:85,upgradesTo:[`varangian_guard`],mounted:!1,antiCav:!0,trait:`anti_cav`,weapon:`spear`,mount:`none`,armor:`mail`,shield:`tower`,helmet:`viking`,desc:`Disciplined imperial spear-wall infantry.`},varangian_guard:{id:`varangian_guard`,name:`Varangian Guard`,culture:`byzantine`,role:`infantry`,tier:3,cost:135,upkeep:7,hp:138,atk:24,def:19,rangedAtk:0,range:0,move:16,charge:11,soldiers:16,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`fearless`,weapon:`axe`,mount:`none`,armor:`plate`,shield:`round`,helmet:`royal_plume`,desc:`Emperor Basil II’s feared Norse-Rus heavy axemen.`},cataphract:{id:`cataphract`,name:`Byzantine Cataphracts`,culture:`byzantine`,role:`cavalry`,tier:3,cost:150,upkeep:8,hp:148,atk:23,def:22,rangedAtk:0,range:0,move:24,charge:23,soldiers:12,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`fearless`,weapon:`lance`,mount:`armored_horse`,armor:`plate`,shield:`round`,helmet:`royal_plume`,desc:`Scale-armored heavy shock cavalry on barded warhorses.`},byz_archer:{id:`byz_archer`,name:`Toxotai Archers`,culture:`byzantine`,role:`ranged`,tier:2,cost:68,upkeep:3,hp:66,atk:8,def:9,rangedAtk:17,range:42,move:16,charge:2,soldiers:18,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`skirmish_volley`,weapon:`bow`,mount:`none`,armor:`mail`,shield:`none`,helmet:`viking`,desc:`Imperial recurve bowmen trained in volley fire.`},desert_spear:{id:`desert_spear`,name:`Jund Spearmen`,culture:`islamic`,role:`spear`,tier:1,cost:40,upkeep:2,hp:78,atk:11,def:12,rangedAtk:0,range:0,move:17,charge:5,soldiers:20,xpToUpgrade:55,upgradesTo:[`ghulam_guard`],mounted:!1,antiCav:!0,trait:`anti_cav`,weapon:`spear`,mount:`none`,armor:`light`,shield:`round`,helmet:`turban`,desc:`Steady regional spearmen suited for arid plains.`},ghulam_guard:{id:`ghulam_guard`,name:`Ghulam Guard`,culture:`islamic`,role:`infantry`,tier:2,cost:88,upkeep:5,hp:112,atk:18,def:17,rangedAtk:0,range:0,move:16,charge:7,soldiers:18,xpToUpgrade:95,upgradesTo:[`mamluk`],mounted:!1,antiCav:!1,trait:`fearless`,weapon:`mace`,mount:`none`,armor:`plate`,shield:`round`,helmet:`turban`,desc:`Professional household infantry in lamellar mail.`},desert_lancer:{id:`desert_lancer`,name:`Desert Lancers`,culture:`islamic`,role:`cavalry`,tier:2,cost:92,upkeep:5,hp:96,atk:17,def:12,rangedAtk:0,range:0,move:30,charge:19,soldiers:14,xpToUpgrade:90,upgradesTo:[`mamluk`],mounted:!0,antiCav:!1,trait:`devastating_charge`,weapon:`lance`,mount:`camel`,armor:`light`,shield:`round`,helmet:`turban`,desc:`Blisteringly fast cavalry for wide flanking sweeps.`},mamluk:{id:`mamluk`,name:`Mamluk Heavy Horse`,culture:`islamic`,role:`cavalry`,tier:3,cost:145,upkeep:8,hp:138,atk:22,def:20,rangedAtk:10,range:26,move:27,charge:22,soldiers:12,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`devastating_charge`,weapon:`lance`,mount:`armored_horse`,armor:`plate`,shield:`round`,helmet:`turban`,desc:`Elite armored horsemen deadly in both charge and melee.`},composite_archer:{id:`composite_archer`,name:`Composite Archers`,culture:`islamic`,role:`ranged`,tier:2,cost:68,upkeep:3,hp:64,atk:8,def:8,rangedAtk:18,range:43,move:17,charge:2,soldiers:18,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`skirmish_volley`,weapon:`bow`,mount:`none`,armor:`light`,shield:`none`,helmet:`turban`,desc:`High-velocity composite bows with strong armor pierce.`},sahel_levy:{id:`sahel_levy`,name:`Sahel Spearmen`,culture:`african`,role:`spear`,tier:1,cost:36,upkeep:2,hp:76,atk:11,def:11,rangedAtk:0,range:0,move:18,charge:5,soldiers:20,xpToUpgrade:50,upgradesTo:[`sofa_veteran`,`nubian_bowmen`],mounted:!1,antiCav:!0,trait:`anti_cav`,weapon:`spear`,mount:`none`,armor:`light`,shield:`round`,helmet:`turban`,desc:`Swift spear infantry with hides and broad shields.`},sofa_veteran:{id:`sofa_veteran`,name:`Sofa Veterans`,culture:`african`,role:`infantry`,tier:2,cost:80,upkeep:4,hp:108,atk:17,def:15,rangedAtk:0,range:0,move:18,charge:8,soldiers:18,xpToUpgrade:90,upgradesTo:[`mandekalu`],mounted:!1,antiCav:!1,trait:`shield_wall`,weapon:`sword`,mount:`none`,armor:`mail`,shield:`kite`,helmet:`turban`,desc:`Disciplined royal foot soldiers of West & East Africa.`},mandekalu:{id:`mandekalu`,name:`Mandekalu Cavalry`,culture:`african`,role:`cavalry`,tier:3,cost:130,upkeep:7,hp:128,atk:21,def:17,rangedAtk:0,range:0,move:29,charge:22,soldiers:14,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`devastating_charge`,weapon:`lance`,mount:`horse`,armor:`mail`,shield:`round`,helmet:`turban`,desc:`Fearless savannah lancers renowned for flank strikes.`},nubian_bowmen:{id:`nubian_bowmen`,name:`Nubian Master Archers`,culture:`african`,role:`ranged`,tier:2,cost:72,upkeep:4,hp:66,atk:8,def:8,rangedAtk:20,range:46,move:17,charge:2,soldiers:18,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`skirmish_volley`,weapon:`bow`,mount:`none`,armor:`light`,shield:`none`,helmet:`hood`,desc:`Legendary "pupil-smiters" of Makuria with lethal accuracy.`},steppe_rider:{id:`steppe_rider`,name:`Steppe Horse Archers`,culture:`steppe`,role:`horse_archer`,tier:2,cost:85,upkeep:4,hp:82,atk:11,def:9,rangedAtk:16,range:36,move:31,charge:10,soldiers:15,xpToUpgrade:85,upgradesTo:[`tarkhan`],mounted:!0,antiCav:!1,trait:`skirmish_volley`,weapon:`horse_bow`,mount:`horse`,armor:`light`,shield:`none`,helmet:`turban`,desc:`Move AND fire in the same turn! Masters of mobile warfare.`},tarkhan:{id:`tarkhan`,name:`Tarkhan Heavy Riders`,culture:`steppe`,role:`horse_archer`,tier:3,cost:140,upkeep:7,hp:118,atk:18,def:16,rangedAtk:19,range:38,move:29,charge:17,soldiers:14,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`skirmish_volley`,weapon:`horse_bow`,mount:`armored_horse`,armor:`mail`,shield:`round`,helmet:`turban`,desc:`Armored steppe nobility: move-and-fire bows plus heavy charge.`},steppe_lancer:{id:`steppe_lancer`,name:`Steppe Lancers`,culture:`steppe`,role:`cavalry`,tier:2,cost:90,upkeep:5,hp:98,atk:17,def:12,rangedAtk:0,range:0,move:30,charge:20,soldiers:14,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`devastating_charge`,weapon:`lance`,mount:`horse`,armor:`mail`,shield:`round`,helmet:`turban`,desc:`Swift shock riders built to shatter routed infantry.`},chola_pike:{id:`chola_pike`,name:`Velaikkarar Pikemen`,culture:`indian`,role:`spear`,tier:2,cost:68,upkeep:3,hp:102,atk:15,def:16,rangedAtk:0,range:0,move:16,charge:6,soldiers:20,xpToUpgrade:85,upgradesTo:[`war_elephant`],mounted:!1,antiCav:!0,trait:`anti_cav`,weapon:`halberd`,mount:`none`,armor:`mail`,shield:`round`,helmet:`royal_plume`,desc:`Sworn Chola guard infantry with iron resolve.`},indian_archer:{id:`indian_archer`,name:`Bamboo Longbowmen`,culture:`indian`,role:`ranged`,tier:2,cost:64,upkeep:3,hp:64,atk:8,def:8,rangedAtk:18,range:44,move:16,charge:2,soldiers:18,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`skirmish_volley`,weapon:`bow`,mount:`none`,armor:`light`,shield:`none`,helmet:`turban`,desc:`Tall bamboo bows launching heavy iron-tipped arrows.`},war_elephant:{id:`war_elephant`,name:`Chola War Elephants`,culture:`indian`,role:`elephant`,tier:3,cost:165,upkeep:9,hp:230,atk:30,def:21,rangedAtk:12,range:28,move:19,charge:30,soldiers:5,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`siege_breacher`,weapon:`spear`,mount:`elephant`,armor:`plate`,shield:`none`,helmet:`royal_plume`,desc:`Towering armored elephants causing massive morale terror.`},east_spear:{id:`east_spear`,name:`Imperial Halberdiers`,culture:`east_asian`,role:`spear`,tier:1,cost:44,upkeep:2,hp:82,atk:12,def:13,rangedAtk:0,range:0,move:16,charge:5,soldiers:20,xpToUpgrade:55,upgradesTo:[`samurai_guard`,`song_crossbow`],mounted:!1,antiCav:!0,trait:`anti_cav`,weapon:`halberd`,mount:`none`,armor:`mail`,shield:`none`,helmet:`kabuto`,desc:`Polearm ranks guarding imperial banners.`},song_crossbow:{id:`song_crossbow`,name:`Song Crossbowmen`,culture:`east_asian`,role:`ranged`,tier:2,cost:76,upkeep:4,hp:70,atk:8,def:10,rangedAtk:21,range:45,move:15,charge:2,soldiers:18,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`skirmish_volley`,weapon:`crossbow`,mount:`none`,armor:`mail`,shield:`tower`,helmet:`kabuto`,desc:`Armor-piercing repeating crossbows of the Song Empire.`},samurai_guard:{id:`samurai_guard`,name:`Imperial Samurai`,culture:`east_asian`,role:`infantry`,tier:3,cost:132,upkeep:7,hp:130,atk:23,def:19,rangedAtk:0,range:0,move:17,charge:12,soldiers:16,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,trait:`fearless`,weapon:`sword`,mount:`none`,armor:`plate`,shield:`none`,helmet:`kabuto`,desc:`Lacquer-armored elite warriors with supreme melee discipline.`},mounted_samurai:{id:`mounted_samurai`,name:`Mounted Bushi`,culture:`east_asian`,role:`horse_archer`,tier:3,cost:142,upkeep:7,hp:120,atk:18,def:17,rangedAtk:18,range:37,move:28,charge:18,soldiers:13,xpToUpgrade:9999,upgradesTo:[],mounted:!0,antiCav:!1,trait:`skirmish_volley`,weapon:`horse_bow`,mount:`armored_horse`,armor:`plate`,shield:`none`,helmet:`kabuto`,desc:`Heian horse-archers who loose yumi arrows at full gallop.`},battering_ram:{id:`battering_ram`,name:`Battering Ram`,culture:`any`,role:`siege_ram`,tier:2,cost:0,upkeep:0,hp:220,atk:20,def:22,rangedAtk:0,range:0,move:15,charge:12,soldiers:6,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,isSiegeEngine:!0,siegeDmg:55,trait:`siege_breacher`,weapon:`mace`,mount:`none`,armor:`mail`,shield:`tower`,helmet:`great_helm`,desc:`Timber-roofed wheeled ram. Rolls to the castle gate and smashes it open.`},trebuchet:{id:`trebuchet`,name:`Trebuchet`,culture:`any`,role:`siege_artillery`,tier:3,cost:0,upkeep:0,hp:160,atk:6,def:12,rangedAtk:30,range:74,move:6,charge:0,soldiers:4,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,isSiegeEngine:!0,siegeDmg:42,trait:`siege_breacher`,weapon:`mace`,mount:`none`,armor:`light`,shield:`none`,helmet:`hood`,desc:`Counterweight stone-thrower. Hurls boulders at castle gates or defenders behind walls.`},siege_ladders:{id:`siege_ladders`,name:`Ladder Stormers`,culture:`any`,role:`siege_ladders`,tier:2,cost:0,upkeep:0,hp:95,atk:16,def:14,rangedAtk:0,range:0,move:16,charge:6,soldiers:12,xpToUpgrade:9999,upgradesTo:[],mounted:!1,antiCav:!1,isSiegeEngine:!0,siegeDmg:15,trait:`siege_breacher`,weapon:`sword`,mount:`none`,armor:`mail`,shield:`kite`,helmet:`viking`,desc:`Assault infantry carrying timber ladders able to scale castle walls before a breach.`}},fc={feudal:[`feudal_levy`,`men_at_arms`,`longbowmen`,`feudal_lancer`,`heavy_knight`],norse:[`bondi_levy`,`norse_archer`,`huscarl`,`feudal_lancer`],byzantine:[`skutatoi`,`byz_archer`,`varangian_guard`,`cataphract`],islamic:[`desert_spear`,`composite_archer`,`ghulam_guard`,`desert_lancer`,`mamluk`],african:[`sahel_levy`,`nubian_bowmen`,`sofa_veteran`,`mandekalu`],steppe:[`steppe_rider`,`steppe_lancer`,`tarkhan`],indian:[`chola_pike`,`indian_archer`,`war_elephant`],east_asian:[`east_spear`,`song_crossbow`,`samurai_guard`,`mounted_samurai`]},i=[{id:`hre`,name:`Holy Roman Empire`,short:`H.R.E.`,region:`Europe`,culture:`feudal`,faith:`Catholic`,color:`#d4a638`,accent:`#1d1a16`,emblem:`🦅`,suggested:!0,ruler:{name:`Otto III`,house:`Liudolfing`,age:20,traits:[`ambitious`,`zealous`,`diligent`],stats:{diplomacy:12,martial:13,stewardship:14,intrigue:10,prowess:13}},gold:320,prestige:420,piety:260,desc:`Young Emperor Otto III dreams of restoring imperial Rome across Germany and northern Italy.`},{id:`france`,name:`Kingdom of France`,short:`France`,region:`Europe`,culture:`feudal`,faith:`Catholic`,color:`#2e5da8`,accent:`#f0cc5c`,emblem:`⚜`,suggested:!0,ruler:{name:`Robert II`,house:`Capet`,age:28,traits:[`just`,`gregarious`,`temperate`],stats:{diplomacy:15,martial:11,stewardship:12,intrigue:10,prowess:11}},gold:260,prestige:310,piety:280,desc:`The Capetian crown holds Paris while proud dukes test royal authority.`},{id:`england`,name:`Kingdom of England`,short:`England`,region:`Europe`,culture:`feudal`,faith:`Catholic`,color:`#b83232`,accent:`#f5d26b`,emblem:`🦁`,suggested:!1,ruler:{name:`Æthelred II`,house:`Wessex`,age:32,traits:[`patient`,`cynical`,`generous`],stats:{diplomacy:11,martial:9,stewardship:13,intrigue:12,prowess:9}},gold:290,prestige:270,piety:210,desc:`Wealthy Anglo-Saxon shires brace against Norse raiders from the North Sea.`},{id:`norway`,name:`Kingdom of Norway`,short:`Norway`,region:`Europe`,culture:`norse`,faith:`Norse-Christian`,color:`#3f7b9c`,accent:`#e7e2d5`,emblem:`🪓`,suggested:!0,ruler:{name:`Olaf Tryggvason`,house:`Fairhair`,age:36,traits:[`brave`,`wrathful`,`zealous`],stats:{diplomacy:10,martial:16,stewardship:9,intrigue:9,prowess:17}},gold:220,prestige:390,piety:170,desc:`Longships and fearsome Huscarls dominate the icy North Sea lanes.`},{id:`rus`,name:`Kievan Rus'`,short:`Kievan Rus'`,region:`Europe`,culture:`norse`,faith:`Orthodox`,color:`#3b8c52`,accent:`#f2cd5c`,emblem:`🔱`,suggested:!1,ruler:{name:`Vladimir the Great`,house:`Rurikid`,age:42,traits:[`ambitious`,`brave`,`just`],stats:{diplomacy:14,martial:15,stewardship:13,intrigue:11,prowess:15}},gold:270,prestige:380,piety:310,desc:`River trade routes bind Novgorod and Kyiv to Constantinople and the Steppe.`},{id:`byzantium`,name:`Byzantine Empire`,short:`Byzantium`,region:`Europe`,culture:`byzantine`,faith:`Orthodox`,color:`#7e2d72`,accent:`#f2cb57`,emblem:`☦`,suggested:!0,ruler:{name:`Basil II`,house:`Macedonian`,age:42,traits:[`diligent`,`wrathful`,`temperate`],stats:{diplomacy:11,martial:17,stewardship:15,intrigue:14,prowess:15}},gold:420,prestige:520,piety:340,desc:`The Roman Empire of the East stands at its medieval zenith under Basil II.`},{id:`cordoba`,name:`Caliphate of Córdoba`,short:`Córdoba`,region:`Africa`,culture:`islamic`,faith:`Sunni`,color:`#c98f2b`,accent:`#1e4028`,emblem:`☪`,suggested:!0,ruler:{name:`Al-Mansur`,house:`Amirid`,age:60,traits:[`ambitious`,`deceitful`,`brave`],stats:{diplomacy:13,martial:17,stewardship:14,intrigue:16,prowess:14}},gold:380,prestige:460,piety:290,desc:`Al-Andalus is the jewel of western learning and undefeated in fifty campaigns.`},{id:`fatimid`,name:`Fatimid Caliphate`,short:`Fatimids`,region:`Africa`,culture:`islamic`,faith:`Ismaili`,color:`#2e8a57`,accent:`#f6df8c`,emblem:`🌙`,suggested:!0,ruler:{name:`Al-Hakim`,house:`Fatimid`,age:15,traits:[`zealous`,`ambitious`,`cynical`],stats:{diplomacy:10,martial:12,stewardship:14,intrigue:15,prowess:11}},gold:410,prestige:410,piety:320,desc:`Ruling Cairo, the Nile, and the Levant, the Fatimids command Mediterranean trade.`},{id:`ghana`,name:`Ghana Empire`,short:`Ghana`,region:`Africa`,culture:`african`,faith:`West African`,color:`#b86e22`,accent:`#f5dc78`,emblem:`☀`,suggested:!0,ruler:{name:`Bassi of Wagadou`,house:`Cisse`,age:38,traits:[`generous`,`just`,`gregarious`],stats:{diplomacy:15,martial:13,stewardship:17,intrigue:11,prowess:13}},gold:460,prestige:350,piety:220,desc:`Lord of the Gold: trans-Saharan caravans enrich Koumbi Saleh and its Mandekalu horse.`},{id:`makuria`,name:`Kingdom of Makuria`,short:`Makuria`,region:`Africa`,culture:`african`,faith:`Coptic`,color:`#c95a38`,accent:`#f3e1b0`,emblem:`🏹`,suggested:!1,ruler:{name:`Raphael`,house:`Dongola`,age:34,traits:[`patient`,`brave`,`zealous`],stats:{diplomacy:13,martial:14,stewardship:12,intrigue:11,prowess:14}},gold:240,prestige:260,piety:290,desc:`Christian Nubia guards the Upper Nile with legendary master archers.`},{id:`abyssinia`,name:`Kingdom of Abyssinia`,short:`Abyssinia`,region:`Africa`,culture:`african`,faith:`Tewahedo`,color:`#8f3a4e`,accent:`#f2ca52`,emblem:`🦁`,suggested:!1,ruler:{name:`Mara Takla Haymanot`,house:`Zagwe`,age:35,traits:[`zealous`,`diligent`,`brave`],stats:{diplomacy:12,martial:14,stewardship:13,intrigue:10,prowess:14}},gold:230,prestige:280,piety:330,desc:`Highland fortresses and Red Sea trade sustain the ancient Ethiopian crown.`},{id:`buyid`,name:`Buyid Persia`,short:`Buyids`,region:`Asia`,culture:`islamic`,faith:`Shia`,color:`#2c7d78`,accent:`#f2cf66`,emblem:`❖`,suggested:!1,ruler:{name:`Baha al-Dawla`,house:`Buyid`,age:29,traits:[`deceitful`,`ambitious`,`gregarious`],stats:{diplomacy:13,martial:13,stewardship:14,intrigue:15,prowess:12}},gold:350,prestige:360,piety:250,desc:`Protectors of Baghdad and Shiraz, straddling the Silk Road and Persian Gulf.`},{id:`ghaznavid`,name:`Ghaznavid Empire`,short:`Ghaznavids`,region:`Asia`,culture:`islamic`,faith:`Sunni`,color:`#52468f`,accent:`#f0c954`,emblem:`⚔`,suggested:!0,ruler:{name:`Mahmud of Ghazni`,house:`Ghaznavid`,age:29,traits:[`brave`,`ambitious`,`wrathful`],stats:{diplomacy:11,martial:18,stewardship:13,intrigue:12,prowess:17}},gold:340,prestige:430,piety:280,desc:`Mahmud’s veteran Ghulams and horsemen eye the rich plains of Khorasan and India.`},{id:`kipchak`,name:`Kipchak Khanate`,short:`Kipchaks`,region:`Asia`,culture:`steppe`,faith:`Tengri`,color:`#a36b2c`,accent:`#f5e6c4`,emblem:`🐎`,suggested:!0,ruler:{name:`Khan Koten`,house:`Terteroba`,age:33,traits:[`brave`,`wrathful`,`patient`],stats:{diplomacy:10,martial:16,stewardship:9,intrigue:12,prowess:16}},gold:210,prestige:370,piety:190,desc:`Unmatched horse-archer hordes sweeping the vast Eurasian Steppe.`},{id:`chola`,name:`Chola Empire`,short:`Chola`,region:`Asia`,culture:`indian`,faith:`Hindu`,color:`#cc5826`,accent:`#fae078`,emblem:`🐯`,suggested:!0,ruler:{name:`Rajaraja I`,house:`Chola`,age:53,traits:[`diligent`,`ambitious`,`just`],stats:{diplomacy:15,martial:16,stewardship:16,intrigue:12,prowess:14}},gold:430,prestige:480,piety:350,desc:`Rajaraja the Great commands war elephants, grand temples, and Indian Ocean fleets.`},{id:`song`,name:`Song Dynasty China`,short:`Song China`,region:`Asia`,culture:`east_asian`,faith:`Confucian`,color:`#b53838`,accent:`#f7db77`,emblem:`🐉`,suggested:!0,ruler:{name:`Emperor Zhenzong`,house:`Zhao`,age:32,traits:[`temperate`,`diligent`,`gregarious`],stats:{diplomacy:15,martial:12,stewardship:18,intrigue:13,prowess:10}},gold:540,prestige:550,piety:320,desc:`The wealthiest empire on Earth: printing, steel, and disciplined Song Crossbowmen.`},{id:`heian`,name:`Heian Japan`,short:`Heian Japan`,region:`Asia`,culture:`east_asian`,faith:`Shinto-Buddhist`,color:`#a83c5c`,accent:`#f8e6b0`,emblem:`🌸`,suggested:!0,ruler:{name:`Fujiwara no Michinaga`,house:`Fujiwara`,age:34,traits:[`deceitful`,`gregarious`,`ambitious`],stats:{diplomacy:17,martial:13,stewardship:15,intrigue:17,prowess:13}},gold:330,prestige:440,piety:300,desc:`Courtly intrigue in Kyoto backed by rising provincial Bushi and Mounted Samurai.`}],a=[{id:`winchester`,name:`Winchester`,owner:`england`,x:438,y:236,biome:`temperate`,kind:`capital`,tax:17,levy:250,capital:!0,neighbors:[`bristol`,`edinburgh`,`london`,`rouen`,`york`]},{id:`london`,name:`London`,owner:`england`,x:452,y:220,biome:`temperate`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`bristol`,`edinburgh`,`rouen`,`winchester`,`york`]},{id:`york`,name:`York`,owner:`england`,x:444,y:203,biome:`temperate`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`bristol`,`edinburgh`,`london`,`oslo`,`winchester`]},{id:`bristol`,name:`Bristol`,owner:`england`,x:422,y:243,biome:`temperate`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aquitaine`,`london`,`winchester`,`york`]},{id:`edinburgh`,name:`Edinburgh`,owner:`england`,x:434,y:181,biome:`temperate`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`london`,`nidaros`,`winchester`,`york`]},{id:`nidaros`,name:`Nidaros`,owner:`norway`,x:565,y:125,biome:`temperate`,kind:`capital`,tax:18,levy:250,capital:!0,neighbors:[`edinburgh`,`oslo`,`roskilde`]},{id:`oslo`,name:`Oslo`,owner:`norway`,x:580,y:168,biome:`temperate`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`magdeburg`,`nidaros`,`roskilde`,`sigtuna`,`york`]},{id:`roskilde`,name:`Roskilde`,owner:`norway`,x:592,y:188,biome:`temperate`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aachen`,`nidaros`,`oslo`,`sigtuna`]},{id:`sigtuna`,name:`Sigtuna`,owner:`norway`,x:674,y:158,biome:`temperate`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`novgorod`,`oslo`,`roskilde`]},{id:`paris`,name:`Paris`,owner:`france`,x:490,y:288,biome:`temperate`,kind:`capital`,tax:17,levy:250,capital:!0,neighbors:[`aachen`,`aquitaine`,`reims`,`rouen`]},{id:`rouen`,name:`Rouen`,owner:`france`,x:472,y:278,biome:`temperate`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aquitaine`,`london`,`paris`,`reims`,`winchester`]},{id:`reims`,name:`Reims`,owner:`france`,x:517,y:282,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`aachen`,`lyon`,`paris`,`rouen`]},{id:`aquitaine`,name:`Bordeaux`,owner:`france`,x:452,y:345,biome:`temperate`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`barcelona`,`bristol`,`paris`,`rouen`,`toulouse`,`valencia`]},{id:`toulouse`,name:`Toulouse`,owner:`france`,x:481,y:362,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`aquitaine`,`barcelona`,`lyon`,`marseille`,`valencia`]},{id:`lyon`,name:`Lyon`,owner:`france`,x:539,y:340,biome:`temperate`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`lombardy`,`marseille`,`reims`,`toulouse`]},{id:`marseille`,name:`Marseille`,owner:`france`,x:531,y:369,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`barcelona`,`lyon`,`toulouse`,`tunis`]},{id:`aachen`,name:`Aachen`,owner:`hre`,x:560,y:258,biome:`temperate`,kind:`capital`,tax:17,levy:250,capital:!0,neighbors:[`frankfurt`,`magdeburg`,`paris`,`reims`,`roskilde`]},{id:`frankfurt`,name:`Frankfurt`,owner:`hre`,x:592,y:272,biome:`temperate`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`aachen`,`magdeburg`,`regensburg`]},{id:`regensburg`,name:`Regensburg`,owner:`hre`,x:635,y:292,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`frankfurt`,`lombardy`,`magdeburg`,`prague`,`vienna`]},{id:`magdeburg`,name:`Magdeburg`,owner:`hre`,x:625,y:247,biome:`temperate`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`aachen`,`frankfurt`,`oslo`,`prague`,`regensburg`]},{id:`prague`,name:`Prague`,owner:`hre`,x:664,y:278,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`gniezno`,`magdeburg`,`regensburg`,`vienna`]},{id:`vienna`,name:`Vienna`,owner:`hre`,x:693,y:306,biome:`temperate`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`belgrade`,`esztergom`,`gniezno`,`krakow`,`prague`,`regensburg`,`venice`]},{id:`lombardy`,name:`Milan`,owner:`hre`,x:615,y:360,biome:`mediterranean`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`lyon`,`naples`,`regensburg`,`rome`,`venice`]},{id:`venice`,name:`Venice`,owner:`hre`,x:652,y:356,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`lombardy`,`naples`,`rome`,`thessalonica`,`vienna`]},{id:`krakow`,name:`Kraków`,owner:`hre`,x:732,y:278,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`esztergom`,`gniezno`,`halych`,`vienna`]},{id:`gniezno`,name:`Gniezno`,owner:`hre`,x:698,y:244,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`krakow`,`prague`,`vienna`]},{id:`esztergom`,name:`Esztergom`,owner:`hre`,x:722,y:313,biome:`temperate`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`belgrade`,`halych`,`krakow`,`vienna`]},{id:`constantinople`,name:`Constantinople`,owner:`byzantium`,x:850,y:405,biome:`mediterranean`,kind:`capital`,tax:20,levy:250,capital:!0,neighbors:[`athens`,`iconium`,`kyiv`,`nicaea`,`thessalonica`,`trebizond`]},{id:`thessalonica`,name:`Thessalonica`,owner:`byzantium`,x:785,y:415,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`athens`,`belgrade`,`constantinople`,`venice`]},{id:`athens`,name:`Athens`,owner:`byzantium`,x:790,y:432,biome:`mediterranean`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`constantinople`,`nicaea`,`thessalonica`]},{id:`nicaea`,name:`Nicaea`,owner:`byzantium`,x:874,y:420,biome:`mediterranean`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`athens`,`constantinople`,`iconium`]},{id:`trebizond`,name:`Trebizond`,owner:`byzantium`,x:991,y:396,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`antioch`,`constantinople`,`iconium`,`mosul`]},{id:`antioch`,name:`Antioch`,owner:`byzantium`,x:965,y:465,biome:`mediterranean`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`damascus`,`iconium`,`jerusalem`,`mosul`,`trebizond`]},{id:`iconium`,name:`Iconium`,owner:`byzantium`,x:910,y:445,biome:`mediterranean`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`antioch`,`constantinople`,`damascus`,`jerusalem`,`nicaea`,`trebizond`]},{id:`belgrade`,name:`Belgrade`,owner:`byzantium`,x:747,y:357,biome:`temperate`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`esztergom`,`thessalonica`,`vienna`]},{id:`rome`,name:`Rome`,owner:`byzantium`,x:655,y:410,biome:`mediterranean`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`lombardy`,`naples`,`tunis`,`venice`]},{id:`naples`,name:`Naples`,owner:`byzantium`,x:676,y:416,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`lombardy`,`rome`,`tunis`,`venice`]},{id:`kyiv`,name:`Kyiv`,owner:`rus`,x:855,y:255,biome:`steppe`,kind:`capital`,tax:17,levy:250,capital:!0,neighbors:[`constantinople`,`halych`,`novgorod`,`polotsk`,`sarkel`]},{id:`novgorod`,name:`Novgorod`,owner:`rus`,x:840,y:158,biome:`temperate`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`kyiv`,`polotsk`,`rostov`,`sigtuna`]},{id:`halych`,name:`Halych`,owner:`rus`,x:789,y:282,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`esztergom`,`krakow`,`kyiv`,`polotsk`]},{id:`polotsk`,name:`Polotsk`,owner:`rus`,x:820,y:197,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`halych`,`kyiv`,`novgorod`]},{id:`rostov`,name:`Rostov`,owner:`rus`,x:936,y:173,biome:`temperate`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`bulgar`,`novgorod`,`sarkel`]},{id:`cordoba`,name:`Córdoba`,owner:`cordoba`,x:365,y:432,biome:`mediterranean`,kind:`capital`,tax:20,levy:250,capital:!0,neighbors:[`fez`,`leon`,`leoncity`,`lisbon`,`seville`]},{id:`leon`,name:`Toledo`,owner:`cordoba`,x:375,y:382,biome:`mediterranean`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`cordoba`,`leoncity`,`lisbon`,`seville`,`valencia`]},{id:`seville`,name:`Seville`,owner:`cordoba`,x:347,y:438,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`cordoba`,`leon`,`lisbon`,`tangier`]},{id:`leoncity`,name:`León`,owner:`cordoba`,x:361,y:356,biome:`temperate`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`cordoba`,`leon`,`lisbon`]},{id:`barcelona`,name:`Barcelona`,owner:`cordoba`,x:488,y:390,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aquitaine`,`marseille`,`toulouse`,`valencia`]},{id:`valencia`,name:`Valencia`,owner:`cordoba`,x:434,y:400,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aquitaine`,`barcelona`,`leon`,`toulouse`]},{id:`lisbon`,name:`Lisbon`,owner:`cordoba`,x:343,y:404,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`cordoba`,`leon`,`leoncity`,`seville`,`tangier`]},{id:`cairo`,name:`Cairo`,owner:`fatimid`,x:890,y:565,biome:`desert`,kind:`capital`,tax:20,levy:250,capital:!0,neighbors:[`alexandria`,`aswan`,`jerusalem`]},{id:`alexandria`,name:`Alexandria`,owner:`fatimid`,x:866,y:554,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`cairo`,`jerusalem`,`tripoli`]},{id:`aswan`,name:`Aswan`,owner:`fatimid`,x:928,y:641,biome:`desert`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`cairo`,`dongola`,`faras`]},{id:`tunis`,name:`Tunis`,owner:`fatimid`,x:605,y:490,biome:`desert`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`fez`,`marseille`,`naples`,`rome`,`tripoli`]},{id:`tripoli`,name:`Tripoli`,owner:`fatimid`,x:653,y:534,biome:`desert`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`alexandria`,`tunis`]},{id:`jerusalem`,name:`Jerusalem`,owner:`fatimid`,x:948,y:515,biome:`desert`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`alexandria`,`antioch`,`cairo`,`damascus`,`iconium`]},{id:`damascus`,name:`Damascus`,owner:`fatimid`,x:962,y:495,biome:`desert`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`antioch`,`iconium`,`jerusalem`]},{id:`fez`,name:`Fez`,owner:`fatimid`,x:380,y:506,biome:`mediterranean`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`cordoba`,`tangier`,`timbuktu`,`tunis`]},{id:`tangier`,name:`Tangier`,owner:`fatimid`,x:346,y:494,biome:`mediterranean`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`fez`,`lisbon`,`seville`]},{id:`koumbi`,name:`Koumbi Saleh`,owner:`ghana`,x:335,y:735,biome:`savanna`,kind:`capital`,tax:18,levy:250,capital:!0,neighbors:[`jenne`,`timbuktu`]},{id:`timbuktu`,name:`Timbuktu`,owner:`ghana`,x:418,y:725,biome:`savanna`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`fez`,`gao`,`jenne`,`koumbi`]},{id:`gao`,name:`Gao`,owner:`ghana`,x:465,y:731,biome:`savanna`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`jenne`,`timbuktu`]},{id:`jenne`,name:`Jenné`,owner:`ghana`,x:389,y:762,biome:`savanna`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`gao`,`koumbi`,`timbuktu`]},{id:`dongola`,name:`Dongola`,owner:`makuria`,x:902,y:715,biome:`desert`,kind:`capital`,tax:18,levy:250,capital:!0,neighbors:[`aswan`,`faras`,`soba`,`suakin`]},{id:`faras`,name:`Faras`,owner:`makuria`,x:912,y:673,biome:`desert`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`aswan`,`dongola`,`suakin`]},{id:`soba`,name:`Soba`,owner:`makuria`,x:929,y:765,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`aksum`,`dongola`,`suakin`]},{id:`suakin`,name:`Suakin`,owner:`makuria`,x:988,y:715,biome:`desert`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aksum`,`dongola`,`faras`,`soba`]},{id:`aksum`,name:`Aksum`,owner:`abyssinia`,x:1002,y:790,biome:`savanna`,kind:`capital`,tax:18,levy:250,capital:!0,neighbors:[`lalibela`,`mogadishu`,`soba`,`suakin`,`zeila`]},{id:`lalibela`,name:`Lalibela`,owner:`abyssinia`,x:1009,y:816,biome:`savanna`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`aksum`,`mogadishu`,`zeila`]},{id:`zeila`,name:`Zeila`,owner:`abyssinia`,x:1071,y:819,biome:`desert`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aksum`,`lalibela`,`mogadishu`,`thanjavur`]},{id:`mogadishu`,name:`Mogadishu`,owner:`abyssinia`,x:1012,y:858,biome:`savanna`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`aksum`,`lalibela`,`zeila`]},{id:`baghdad`,name:`Baghdad`,owner:`buyid`,x:1072,y:508,biome:`desert`,kind:`capital`,tax:20,levy:250,capital:!0,neighbors:[`basra`,`isfahan`,`mosul`]},{id:`shiraz`,name:`Shiraz`,owner:`buyid`,x:1172,y:565,biome:`desert`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`basra`,`isfahan`,`thanjavur`]},{id:`basra`,name:`Basra`,owner:`buyid`,x:1115,y:548,biome:`desert`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`baghdad`,`isfahan`,`shiraz`]},{id:`mosul`,name:`Mosul`,owner:`buyid`,x:1048,y:466,biome:`desert`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`antioch`,`baghdad`,`trebizond`]},{id:`isfahan`,name:`Isfahan`,owner:`buyid`,x:1154,y:522,biome:`desert`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`baghdad`,`basra`,`nishapur`,`shiraz`]},{id:`ghazni`,name:`Ghazni`,owner:`ghaznavid`,x:1335,y:478,biome:`desert`,kind:`capital`,tax:18,levy:250,capital:!0,neighbors:[`kashgar`,`lahore`,`multan`]},{id:`lahore`,name:`Lahore`,owner:`ghaznavid`,x:1408,y:518,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`anhilwara`,`ghazni`,`multan`]},{id:`nishapur`,name:`Nishapur`,owner:`ghaznavid`,x:1215,y:453,biome:`desert`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`bukhara`,`isfahan`,`merv`,`samarkand`]},{id:`merv`,name:`Merv`,owner:`ghaznavid`,x:1236,y:424,biome:`desert`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`bukhara`,`nishapur`,`samarkand`]},{id:`multan`,name:`Multan`,owner:`ghaznavid`,x:1383,y:533,biome:`desert`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`anhilwara`,`ghazni`,`lahore`]},{id:`sarai`,name:`Sarai`,owner:`kipchak`,x:1058,y:262,biome:`steppe`,kind:`capital`,tax:18,levy:250,capital:!0,neighbors:[`bulgar`,`sarkel`]},{id:`samarkand`,name:`Samarkand`,owner:`kipchak`,x:1268,y:392,biome:`steppe`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`bukhara`,`kashgar`,`merv`,`nishapur`]},{id:`sarkel`,name:`Sarkel`,owner:`kipchak`,x:998,y:265,biome:`steppe`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`bulgar`,`kyiv`,`rostov`,`sarai`]},{id:`bulgar`,name:`Bulgar`,owner:`kipchak`,x:1047,y:184,biome:`steppe`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`rostov`,`sarai`,`sarkel`]},{id:`bukhara`,name:`Bukhara`,owner:`kipchak`,x:1236,y:404,biome:`steppe`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`merv`,`nishapur`,`samarkand`]},{id:`kashgar`,name:`Kashgar`,owner:`kipchak`,x:1375,y:402,biome:`steppe`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`ghazni`,`samarkand`]},{id:`ordubaliq`,name:`Ordu-Baliq`,owner:`kipchak`,x:1545,y:303,biome:`steppe`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`dunhuang`,`yanjing`]},{id:`thanjavur`,name:`Thanjavur`,owner:`chola`,x:1512,y:752,biome:`savanna`,kind:`capital`,tax:17,levy:250,capital:!0,neighbors:[`kanchi`,`madurai`,`shiraz`,`zeila`]},{id:`kanchi`,name:`Kanchipuram`,owner:`chola`,x:1538,y:695,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`kalyani`,`madurai`,`thanjavur`]},{id:`kannauj`,name:`Kannauj`,owner:`chola`,x:1495,y:572,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`anhilwara`,`gaur`,`ujjain`,`varanasi`]},{id:`madurai`,name:`Madurai`,owner:`chola`,x:1496,y:770,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`kanchi`,`thanjavur`]},{id:`kalyani`,name:`Kalyani`,owner:`chola`,x:1484,y:654,biome:`savanna`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`kanchi`,`ujjain`,`varanasi`]},{id:`ujjain`,name:`Ujjain`,owner:`chola`,x:1461,y:617,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`anhilwara`,`kalyani`,`kannauj`,`varanasi`]},{id:`varanasi`,name:`Varanasi`,owner:`chola`,x:1531,y:591,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`gaur`,`kalyani`,`kannauj`,`ujjain`]},{id:`gaur`,name:`Gaur`,owner:`chola`,x:1576,y:588,biome:`savanna`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`kannauj`,`pagan`,`varanasi`]},{id:`anhilwara`,name:`Anhilwara`,owner:`chola`,x:1426,y:598,biome:`savanna`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`kannauj`,`lahore`,`multan`,`ujjain`]},{id:`kaifeng`,name:`Kaifeng`,owner:`song`,x:1718,y:448,biome:`asian`,kind:`capital`,tax:20,levy:250,capital:!0,neighbors:[`changan`,`hangzhou`,`kamakura`,`luoyang`,`nanjing`,`yanjing`]},{id:`changan`,name:`Chang'an`,owner:`song`,x:1638,y:462,biome:`asian`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`chengdu`,`dunhuang`,`kaifeng`,`luoyang`,`yanjing`]},{id:`hangzhou`,name:`Hangzhou`,owner:`song`,x:1782,y:518,biome:`asian`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`guangzhou`,`kaifeng`,`kyoto`,`nanjing`]},{id:`luoyang`,name:`Luoyang`,owner:`song`,x:1693,y:434,biome:`asian`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`changan`,`kaifeng`,`nanjing`,`yanjing`]},{id:`guangzhou`,name:`Guangzhou`,owner:`song`,x:1772,y:597,biome:`asian`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`hangzhou`,`thanglong`]},{id:`chengdu`,name:`Chengdu`,owner:`song`,x:1634,y:509,biome:`asian`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`changan`,`chengdu`,`pagan`]},{id:`nanjing`,name:`Nanjing`,owner:`song`,x:1761,y:496,biome:`asian`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`dazaifu`,`hangzhou`,`kaifeng`,`luoyang`]},{id:`yanjing`,name:`Yanjing`,owner:`song`,x:1692,y:389,biome:`asian`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`changan`,`kaifeng`,`luoyang`,`ordubaliq`]},{id:`dunhuang`,name:`Dunhuang`,owner:`song`,x:1528,y:396,biome:`desert`,kind:`trade`,tax:7,levy:150,capital:!1,neighbors:[`changan`,`ordubaliq`]},{id:`thanglong`,name:`Thăng Long`,owner:`song`,x:1726,y:621,biome:`asian`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`guangzhou`,`pagan`]},{id:`kyoto`,name:`Heian-kyō`,owner:`heian`,x:1904,y:438,biome:`asian`,kind:`capital`,tax:18,levy:250,capital:!0,neighbors:[`dazaifu`,`hangzhou`,`kamakura`]},{id:`dazaifu`,name:`Dazaifu`,owner:`heian`,x:1881,y:482,biome:`asian`,kind:`port`,tax:6,levy:160,capital:!1,neighbors:[`kamakura`,`kyoto`,`nanjing`]},{id:`kamakura`,name:`Kamakura`,owner:`heian`,x:1932,y:404,biome:`asian`,kind:`fortress`,tax:4,levy:180,capital:!1,neighbors:[`dazaifu`,`kaifeng`,`kyoto`]},{id:`pagan`,name:`Pagan`,owner:`chola`,x:1642,y:620,biome:`asian`,kind:`city`,tax:5,levy:150,capital:!1,neighbors:[`chengdu`,`gaur`,`thanglong`]}],o=[{id:`border_skirmish`,title:`Border Barons Demand Aid`,icon:`⚔`,text:`Frontier lords report raids along your border marches and petition the throne for coin and levies.`,choices:[{label:`Fund the Frontier (-60 Gold, +40 Prestige, +15 Levies)`,effect:{gold:-60,prestige:40,stress:-5}},{label:`Ride Out Personally (+65 Prestige, +12 Stress)`,effect:{prestige:65,stress:12}},{label:`Let Them Handle It (+25 Gold, -20 Prestige)`,effect:{gold:25,prestige:-20,stress:5}}]},{id:`silk_caravan`,title:`Caravan from the Silk Road`,icon:`🐪`,text:`Merchants bearing spices, steel, and gilded manuscripts seek royal patronage in your capital.`,choices:[{label:`Tax the Caravan (+95 Gold, +10 Prestige)`,effect:{gold:95,prestige:10}},{label:`Host a Grand Feast (-50 Gold, +70 Prestige, -18 Stress)`,effect:{gold:-50,prestige:70,stress:-18}},{label:`Buy Military Treatises (-40 Gold, +2 Martial XP / +35 Renown)`,effect:{gold:-40,renown:35,prestige:25}}]},{id:`monastic_patronage`,title:`Scholars & Holy Men`,icon:`📜`,text:`Chroniclers and clerics offer to compose a grand history of your dynasty if you endow their abbey.`,choices:[{label:`Endow the Chroniclers (-55 Gold, +75 Piety, +30 Renown)`,effect:{gold:-55,piety:75,renown:30,stress:-8}},{label:`Seize Idle Tithes (+85 Gold, -35 Piety, +10 Stress)`,effect:{gold:85,piety:-35,stress:10}}]},{id:`knightly_tournament`,title:`Grand Martial Tournament`,icon:`🛡`,text:`Warriors and knights gather beneath your banners to test lance and blade.`,choices:[{label:`Sponsor the Lists (-70 Gold, +80 Prestige, +40 Warband XP)`,effect:{gold:-70,prestige:80,armyXp:40,stress:-12}},{label:`Enter the Melee Yourself (+100 Prestige, +25 Warband XP, +8 Stress)`,effect:{prestige:100,armyXp:25,stress:8}}]},{id:`court_whisper`,title:`Whispers in the Corridor`,icon:`🗡`,text:`Your Spymaster brings word of a scheming courtier selling secrets to rival realms.`,choices:[{label:`Quietly Blackmail Them (+75 Gold, +25 Prestige, +8 Stress)`,effect:{gold:75,prestige:25,stress:8}},{label:`Exile Them Publicly (+50 Prestige, +25 Piety, -6 Stress)`,effect:{prestige:50,piety:25,stress:-6}}]},{id:`heir_tutelage`,title:`Education of the Heir`,icon:`♛`,text:`Your primary heir comes of age for martial or statecraft tutelage.`,choices:[{label:`Train in Strategy & Arms (+35 Prestige, +20 Renown, -5 Stress)`,effect:{prestige:35,renown:20,stress:-5}},{label:`Instruct in Treasury & Law (+65 Gold, +20 Renown)`,effect:{gold:65,renown:20}}]}],s=[{id:`hastings_preview`,name:`Fields of Europe (HRE vs France)`,biome:`temperate`,siege:!1,playerRealm:`hre`,enemyRealm:`france`,playerSquads:[`ruler_guard`,`men_at_arms`,`feudal_levy`,`longbowmen`,`heavy_knight`],enemySquads:[`ruler_guard`,`men_at_arms`,`feudal_levy`,`longbowmen`,`feudal_lancer`]},{id:`med_clash`,name:`Anatolian Frontier (Byzantium vs Fatimids)`,biome:`mediterranean`,siege:!1,playerRealm:`byzantium`,enemyRealm:`fatimid`,playerSquads:[`ruler_guard`,`skutatoi`,`varangian_guard`,`byz_archer`,`cataphract`],enemySquads:[`ruler_guard`,`ghulam_guard`,`desert_spear`,`composite_archer`,`mamluk`]},{id:`sahel_gold`,name:`Sahel Savannah (Ghana vs Córdoba)`,biome:`savanna`,siege:!1,playerRealm:`ghana`,enemyRealm:`cordoba`,playerSquads:[`ruler_guard`,`sofa_veteran`,`sahel_levy`,`nubian_bowmen`,`mandekalu`],enemySquads:[`ruler_guard`,`ghulam_guard`,`desert_spear`,`composite_archer`,`desert_lancer`]},{id:`silk_siege`,name:`Siege of Kaifeng (Song China vs Kipchaks)`,biome:`asian`,siege:!0,playerRealm:`song`,enemyRealm:`kipchak`,playerSquads:[`ruler_guard`,`east_spear`,`samurai_guard`,`song_crossbow`,`mounted_samurai`],enemySquads:[`ruler_guard`,`steppe_rider`,`steppe_lancer`,`tarkhan`,`steppe_rider`]},{id:`chola_elephants`,name:`Deccan Plains (Chola vs Ghaznavids)`,biome:`desert`,siege:!1,playerRealm:`chola`,enemyRealm:`ghaznavid`,playerSquads:[`ruler_guard`,`chola_pike`,`chola_pike`,`indian_archer`,`war_elephant`],enemySquads:[`ruler_guard`,`ghulam_guard`,`desert_spear`,`composite_archer`,`mamluk`]},{id:`levant_siege`,name:`Siege of Levant (Byzantium vs Fatimids)`,biome:`desert`,siege:!0,playerRealm:`byzantium`,enemyRealm:`fatimid`,playerSquads:[`ruler_guard`,`skutatoi`,`varangian_guard`,`byz_archer`,`cataphract`],enemySquads:[`ghulam_guard`,`desert_spear`,`composite_archer`,`composite_archer`]}],c=[`Aldric`,`Baldwin`,`Sigurd`,`Rostislav`,`Nikephoros`,`Tariq`,`Zayd`,`Kofi`,`Gideon`,`Farhad`,`Subutai`,`Rajendra`,`Wei`,`Minamoto`,`Beatrice`,`Amina`,`Theodora`,`Astrid`,`Salma`,`Yuki`,`Cyrus`,`Gunnar`,`Odo`,`Lothair`],l={shield_wall:{id:`shield_wall`,name:`Shield Wall`,icon:`🛡`,short:`-25% ranged dmg taken`,desc:`Interlocking shields reduce incoming arrow & bolt damage by 25%.`,costMod:8},anti_cav:{id:`anti_cav`,name:`Anti-Cavalry Brace`,icon:`🔱`,short:`+35% vs mounted · halves charge`,desc:`+35% melee damage against mounted enemies & cuts enemy cavalry charge bonus by 50%.`,costMod:8},devastating_charge:{id:`devastating_charge`,name:`Devastating Charge`,icon:`⚡`,short:`+28% melee on charge`,desc:`+28% melee attack when closing in or charging (> 2.5m moved this turn).`,costMod:12},skirmish_volley:{id:`skirmish_volley`,name:`Skirmish Volley`,icon:`🏹`,short:`+20% ranged ATK · +15% move`,desc:`+20% ranged attack damage and +15% move speed to kite & reposition.`,costMod:10},siege_breacher:{id:`siege_breacher`,name:`Siege Breacher`,icon:`🔨`,short:`+35% gate dmg · +15% siege ATK`,desc:`+35% damage to castle gates & siege structures and +15% attack during siege battles.`,costMod:10},fearless:{id:`fearless`,name:`Fearless`,icon:`👑`,short:`-25% morale loss · holds line`,desc:`25% morale loss resistance and refuses to rout on the first morale break.`,costMod:12}},u=Object.values(l),d={sword:{id:`sword`,name:`Arming Sword`,icon:`⚔`,kind:`melee`,atk:15,rangedAtk:0,range:0,charge:6,moveMod:0,cost:14,antiCav:!1,twoHanded:!1},axe:{id:`axe`,name:`Dane Battleaxe`,icon:`🪓`,kind:`melee`,atk:19,rangedAtk:0,range:0,charge:9,moveMod:-1,cost:22,antiCav:!1,twoHanded:!1},halberd:{id:`halberd`,name:`Polearm / Halberd`,icon:`🔱`,kind:`melee`,atk:17,rangedAtk:0,range:0,charge:7,moveMod:-1,cost:20,antiCav:!0,twoHanded:!0},mace:{id:`mace`,name:`Warhammer / Mace`,icon:`🔨`,kind:`melee`,atk:18,rangedAtk:0,range:0,charge:8,moveMod:-1,cost:20,antiCav:!1,twoHanded:!1},spear:{id:`spear`,name:`Long Spear / Pike`,icon:`🗡`,kind:`melee`,atk:13,rangedAtk:0,range:0,charge:5,moveMod:0,cost:10,antiCav:!0,twoHanded:!1},lance:{id:`lance`,name:`Heavy Cavalry Lance`,icon:`🏇`,kind:`melee`,atk:18,rangedAtk:0,range:0,charge:18,moveMod:0,cost:26,antiCav:!1,twoHanded:!1},bow:{id:`bow`,name:`War Longbow`,icon:`🏹`,kind:`ranged`,atk:7,rangedAtk:17,range:44,charge:2,moveMod:0,cost:22,antiCav:!1,twoHanded:!0},crossbow:{id:`crossbow`,name:`Heavy Crossbow`,icon:`🎯`,kind:`ranged`,atk:8,rangedAtk:20,range:42,charge:2,moveMod:-1,cost:28,antiCav:!1,twoHanded:!0},horse_bow:{id:`horse_bow`,name:`Composite Horse Bow`,icon:`🏹`,kind:`ranged`,atk:9,rangedAtk:16,range:38,charge:4,moveMod:1,cost:24,antiCav:!1,twoHanded:!0},javelin:{id:`javelin`,name:`Throwing Javelins`,icon:`⚡`,kind:`ranged`,atk:12,rangedAtk:14,range:28,charge:5,moveMod:1,cost:16,antiCav:!1,twoHanded:!1}},f=Object.values(d),p={none:{id:`none`,name:`On Foot`,icon:`🥾`,mounted:!1,move:16,atkMod:0,defMod:0,hpMod:0,chargeMod:0,sizeMul:1,cost:0},horse:{id:`horse`,name:`Courser Warhorse`,icon:`🐎`,mounted:!0,move:27,atkMod:2,defMod:1,hpMod:22,chargeMod:10,sizeMul:.78,cost:34},armored_horse:{id:`armored_horse`,name:`Barded Destrier`,icon:`🐴`,mounted:!0,move:24,atkMod:4,defMod:4,hpMod:42,chargeMod:14,sizeMul:.68,cost:58},camel:{id:`camel`,name:`War Camel`,icon:`🐪`,mounted:!0,move:25,atkMod:2,defMod:2,hpMod:32,chargeMod:9,sizeMul:.74,cost:40},elephant:{id:`elephant`,name:`War Elephant`,icon:`🐘`,mounted:!0,move:17,atkMod:9,defMod:7,hpMod:155,chargeMod:16,sizeMul:.34,cost:92}},m=Object.values(p),h={light:{id:`light`,name:`Light Leather`,icon:`🧥`,def:7,hp:68,moveMod:2,sizeMul:1.15,cost:10},mail:{id:`mail`,name:`Chainmail`,icon:`⛓`,def:13,hp:96,moveMod:0,sizeMul:.96,cost:26},plate:{id:`plate`,name:`Heavy Plate`,icon:`🛡`,def:18,hp:122,moveMod:-2,sizeMul:.82,cost:46}},g=Object.values(h),_={none:{id:`none`,name:`No Shield`,icon:`—`,def:0,hp:0,moveMod:1,cost:0},round:{id:`round`,name:`Round Shield`,icon:`⭕`,def:3,hp:8,moveMod:0,cost:8},kite:{id:`kite`,name:`Kite Shield`,icon:`🛡`,def:5,hp:14,moveMod:-1,cost:14},tower:{id:`tower`,name:`Tower Pavise`,icon:`🏰`,def:7,hp:20,moveMod:-2,cost:20}},v=Object.values(_),y={great_helm:{id:`great_helm`,name:`Great Helm`,icon:`⛑`},viking:{id:`viking`,name:`Spangenhelm`,icon:`🪖`},turban:{id:`turban`,name:`Eastern Turban`,icon:`👳`},kabuto:{id:`kabuto`,name:`Samurai Kabuto`,icon:`⛩`},hood:{id:`hood`,name:`Ranger Hood`,icon:`🧥`},royal_plume:{id:`royal_plume`,name:`Royal Plume`,icon:`👑`}},b=Object.values(y),x={feudal:[`Aurelian Wardens`,`Sunfire Marksmen`,`Ironhorn Lancers`,`Royal Paladins`],norse:[`Frostfang Huscarls`,`Skald Bowmen`,`Stormrider Jarls`,`Valkyrie Chosen`],byzantine:[`Imperial Phalanx`,`Golden Toxotai`,`Basileus Cataphracts`,`Palatine Immortals`],islamic:[`Crescent Guard`,`Desert Marksmen`,`Sandstorm Lancers`,`Sultanate Mamluks`],steppe:[`Steppe Oathsworn`,`Windrider Archers`,`Tengri Lancers`,`Khanate Noyans`],african:[`Savanna Shieldmen`,`Sunbow Hunters`,`Sahel Horsemen`,`Golden Sovereign Guard`],indian:[`Temple Pikemen`,`Monsoon Bowmen`,`Deccan Riders`,`Maharaja Warbeasts`],east_asian:[`Jade Halberdiers`,`Dragon Crossbows`,`Crimson Bushi`,`Celestial Shogunate`]},S={feudal:`great_helm`,norse:`viking`,byzantine:`royal_plume`,islamic:`turban`,steppe:`turban`,african:`turban`,indian:`royal_plume`,east_asian:`kabuto`};function C(e=0,t=`feudal`){let n=x[t]||x.feudal,r=S[t]||`great_helm`;return e===0?{name:n[0],weapon:`halberd`,mount:`none`,armor:`mail`,shield:`kite`,helmet:r,trait:`shield_wall`}:e===1?{name:n[1],weapon:t===`east_asian`?`crossbow`:t===`steppe`?`horse_bow`:`bow`,mount:t===`steppe`?`horse`:`none`,armor:`light`,shield:`none`,helmet:`hood`,trait:`skirmish_volley`}:e===2?{name:n[2],weapon:`lance`,mount:t===`islamic`||t===`african`?`camel`:`horse`,armor:`mail`,shield:`kite`,helmet:r,trait:`devastating_charge`}:{name:n[3],weapon:t===`indian`?`spear`:`axe`,mount:t===`indian`?`elephant`:`armored_horse`,armor:`plate`,shield:t===`indian`?`none`:`kite`,helmet:`royal_plume`,trait:`fearless`}}function w(e={},t=0,n=`feudal`){let r=C(t,n),i=String(e?.name??``).replace(/[<>]/g,``).replace(/\s+/g,` `).trim().slice(0,26),a=d[e?.weapon]?e.weapon:r.weapon,o=p[e?.mount]?e.mount:r.mount,s=h[e?.armor]?e.armor:r.armor,c=_[e?.shield]?e.shield:r.shield,u=y[e?.helmet]?e.helmet:r.helmet,f=l[e?.trait]?e.trait:r.trait;return{name:i||r.name,weapon:a,mount:o,armor:s,shield:c,helmet:u,trait:f}}function T(e,t=0,n=`feudal`){let r=w(e,t,n),i=d[r.weapon],a=p[r.mount],o=h[r.armor],s=_[r.shield],c=l[r.trait],u=t===3,f=u?3:2,m=u?3:0,g=u?2:0,v=u?18:0,y=u?18:0,b=i.kind===`ranged`,x=a.id===`elephant`,S=a.mounted,C=i.twoHanded&&b?Math.ceil(s.def*.6):s.def,T=i.twoHanded&&b?Math.ceil(s.hp*.6):s.hp,E=Math.max(6,Math.round(i.atk+a.atkMod+m)),D=Math.max(5,Math.round(o.def+C+a.defMod+g)),O=b?Math.max(10,Math.round(i.rangedAtk+(u?3:0))):0,ee=b?i.range+(x?2:0):0,k=Math.max(55,Math.round(o.hp+T+a.hpMod+v)),A=Math.max(12,Math.min(31,Math.round(a.move+i.moveMod+o.moveMod+s.moveMod))),te=Math.max(2,Math.round(i.charge+a.chargeMod+(u?2:0))),j=Math.round(20*o.sizeMul*a.sizeMul*(u?.9:1)),ne=x?Math.max(4,Math.min(8,j)):Math.max(10,Math.min(28,j)),re=Math.max(38,Math.min(220,Math.round(20+i.cost+a.cost+o.cost+s.cost+c.costMod+y))),ie=Math.max(2,Math.round(re/18)),ae=`infantry`;return x?ae=`elephant`:b&&S?ae=`horse_archer`:b?ae=`ranged`:S?ae=`cavalry`:i.antiCav&&(ae=`spear`),{id:`custom_troop_${t}`,name:r.name,culture:n,role:ae,tier:f,cost:re,upkeep:ie,hp:k,atk:E,def:D,rangedAtk:O,range:ee,move:A,charge:te,soldiers:ne,xpToUpgrade:9999,upgradesTo:[],mounted:S,antiCav:!!(i.antiCav||r.trait===`anti_cav`),trait:r.trait,weapon:r.weapon,mount:r.mount,armor:r.armor,shield:r.shield,helmet:r.helmet,isCustomTroop:!0,slotIdx:t,desc:`Custom ${o.name} ${i.name}${S?` on `+a.name:``} · ${c.icon} ${c.name}.`}}function E(e,t){if(!e)return;for(let t of Object.keys(e))t.startsWith(`custom_troop_`)&&delete e[t];if(!t||typeof t!=`object`)return;let n=Array.isArray(t)?t:Object.values(t);for(let t of n)t&&t.id&&t.id.startsWith(`custom_troop_`)&&(e[t.id]={...t})}function D(e,t=!1){let n=l[e];return n?t?`<span class="cb-trait-pill compact" title="${n.name}: ${n.desc}">${n.icon} ${n.name}</span>`:`<span class="cb-trait-pill" title="${n.desc}">${n.icon} <b>${n.name}</b> <small>${n.short}</small></span>`:``}var O=[[`naples`,`thessalonica`,`sea`],[`merv`,`ghazni`,`land`],[`sarai`,`bukhara`,`land`],[`kashgar`,`ordubaliq`,`land`]],ee=new Set([`rouen|winchester`,`london|rouen`,`oslo|york`,`aquitaine|bristol`,`edinburgh|nidaros`,`magdeburg|oslo`,`aachen|roskilde`,`novgorod|sigtuna`,`marseille|tunis`,`rome|tunis`,`naples|tunis`,`cordoba|fez`,`seville|tangier`,`lisbon|tangier`,`thanjavur|zeila`,`shiraz|thanjavur`,`kaifeng|kamakura`,`hangzhou|kyoto`,`dazaifu|nanjing`,`naples|thessalonica`]),k=(e,t)=>e<t?e+`|`+t:t+`|`+e,A=new Map(a.map(e=>[e.id,e]));function te(e,t,n=null){let r=n&&n.provinces&&n.provinces[e]||A.get(e),i=n&&n.provinces&&n.provinces[t]||A.get(t);return!r||!i?1/0:Math.hypot(r.x-i.x,r.y-i.y)}function j(e,t){return ee.has(k(e,t))?`sea`:`land`}var ne=(()=>{let e=new Map(a.map(e=>[e.id,new Set]));for(let t of a)for(let n of t.neighbors||[])n!==t.id&&e.has(n)&&(e.get(t.id).add(n),e.get(n).add(t.id));for(let[t,n]of O)e.has(t)&&e.has(n)&&(e.get(t).add(n),e.get(n).add(t));let t=new Map;for(let[n,r]of e)t.set(n,[...r].sort());return t})();function re(){let e=[];for(let[t,n]of ne)for(let r of n)t<r&&e.push([t,r]);return e}function ie(e,t){let n=new Map,r=0;for(let i of e){if(n.has(i))continue;let e=[i];for(n.set(i,r);e.length;){let i=e.shift();for(let a of t.get(i)||[])n.has(a)||(n.set(a,r),e.push(a))}r++}return{comp:n,n:r}}var ae=function(e=null){let t=t=>e?e(t):A.get(t).owner,n=new Set,r=new Map;for(let[e,i]of re()){let a=t(e),o=t(i);if(a===o){n.add(k(e,i));continue}let s=a<o?a+`~`+o:o+`~`+a;r.has(s)||r.set(s,[]),r.get(s).push([e,i])}let i=[];for(let e of[...r.keys()].sort()){let t=r.get(e).slice().sort((e,t)=>te(e[0],e[1])-te(t[0],t[1])||k(...e).localeCompare(k(...t))),[a,o]=t[0];n.add(k(a,o)),i.push({realms:e,a,b:o,alternatives:t.length})}let a=e?function(e,t){let n=[],r=[...A.keys()],i=t=>{let n=new Map(r.map(e=>[e,[]]));for(let r of e){let[e,i]=r.split(`|`);(!t||t(e,i))&&(n.get(e).push(i),n.get(i).push(e))}return n},a=re();for(let o=0;o<200;o++){let o=i((e,n)=>t(e)===t(n)),s=!1,c=new Map;for(let e of r){let n=t(e);c.has(n)||c.set(n,[]),c.get(n).push(e)}for(let[r,i]of c){let{comp:c,n:l}=ie(i,new Map(i.map(e=>[e,(o.get(e)||[]).filter(e=>t(e)===r)])));if(l<=1)continue;let u=null;for(let[e,n]of a){if(t(e)!==r||t(n)!==r||c.get(e)===c.get(n))continue;let i=te(e,n);(!u||i<u.d)&&(u={a:e,b:n,d:i})}u&&(e.add(k(u.a,u.b)),n.push(k(u.a,u.b)),s=!0)}if(!s)break}for(let t=0;t<200;t++){let{comp:t,n:o}=ie(r,i(null));if(o<=1)break;let s=null;for(let[e,n]of a){if(t.get(e)===t.get(n))continue;let r=te(e,n);(!s||r<s.d)&&(s={a:e,b:n,d:r})}if(!s)break;e.add(k(s.a,s.b)),n.push(k(s.a,s.b))}return n}(n,t):[];return{edges:[...n].sort(),borders:i,repairs:a}}();function oe(e,t,n){let r=e.provinces[t],i=e.provinces[n];r&&i&&(r.neighbors.includes(n)||r.neighbors.push(n),i.neighbors.includes(t)||i.neighbors.push(t))}function se(e,t,n){return!!(e&&Array.isArray(e.wars)&&e.wars.some(e=>e.attacker===t&&e.defender===n||e.attacker===n&&e.defender===t))}function ce(e,t,n){let r=e.provinces[t],i=e.provinces[n];r&&i&&t!==n&&(r.potentialAdj.includes(n)||r.potentialAdj.push(n),i.potentialAdj.includes(t)||i.potentialAdj.push(t))}function le(e){for(let t of Object.values(e.provinces))t.neighbors=[],t.potentialAdj=(ne.get(t.id)||[]).slice(),Number.isFinite(t.taxBonus)||(t.taxBonus=0);let t=Array.isArray(e.destroyedRoads)?e.destroyedRoads:[],n=new Set;for(let r of t){if(typeof r!=`string`)continue;let t=r.split(`|`);if(t.length!==2)continue;let[i,a]=t;if(!e.provinces[i]||!e.provinces[a]||i===a)continue;let o=k(i,a);n.add(o),ce(e,i,a)}e.destroyedRoads=[...n].sort();for(let t of Array.isArray(e.customPotentialEdges)?e.customPotentialEdges:[]){if(typeof t!=`string`)continue;let[n,r]=t.split(`|`);ce(e,n,r)}let r=Array.isArray(e.startingRoads)&&e.startingRoads.length?e.startingRoads.filter(t=>typeof t==`string`&&t.split(`|`).length===2&&t.split(`|`).every(t=>e.provinces[t])):ae.edges;for(let t of r){let[r,i]=t.split(`|`);ce(e,r,i),n.has(k(r,i))||oe(e,r,i)}e.builtRoads=(Array.isArray(e.builtRoads)?e.builtRoads:[]).filter(t=>t&&e.provinces[t.a]&&e.provinces[t.b]&&t.a!==t.b&&!n.has(k(t.a,t.b)));for(let t of Object.values(e.provinces))t.taxBonus=0;let i={};for(let t of e.builtRoads)oe(e,t.a,t.b),t.type=t.type===`sea`?`sea`:t.type===`land`?`land`:j(t.a,t.b),t.built=!0,i[k(t.a,t.b)]={type:t.type,built:!0,by:t.by||null},e.provinces[t.a].taxBonus+=2,e.provinces[t.b].taxBonus+=2;for(let t of Array.isArray(e.customTaxBonus)?e.customTaxBonus:[])e.provinces[t]&&(e.provinces[t].taxBonus+=1);for(let t of Object.values(e.provinces))t.neighbors.sort(),t.potentialAdj.sort();e.roadMeta=i,e.roadVersion=1}function ue(e,t,n){let r=e.provinces[t];return!!(r&&r.neighbors.includes(n))}function de(e,t,n){return!!(e.roadMeta&&e.roadMeta[k(t,n)])}function fe(e,t,n,r=null){let i=te(t,n,e),a=j(t,n)===`sea`,o=a?90+i*.3:60+i*.6,s=Math.round(o/5)*5,c=a?Math.max(90,Math.min(160,s)):Math.max(60,Math.min(140,s)),l=e&&e.realms?e.realms[r||e.playerRealmId]:null;return l&&l.buildDiscount?Math.max(5,Math.round(c*(1-l.buildDiscount)/5)*5):c}function pe(e,t,n=e.playerRealmId){let r=e.provinces[t];if(!r||r.owner!==n)return[];let i=[];for(let a of Object.values(e.provinces)){if(a.id===t||r.neighbors.includes(a.id))continue;let o=te(t,a.id,e),s=(r.potentialAdj||ne.get(t)||[]).includes(a.id);!s&&o>170||i.push({id:a.id,name:a.name,owner:a.owner,dist:o,type:j(t,a.id),cost:fe(e,t,a.id,n),potential:s})}return i.sort((e,t)=>e.cost-t.cost||e.dist-t.dist||e.id.localeCompare(t.id)),i}function me(e,t,n,r){let i=e.realms[t],a=e.provinces[n],o=e.provinces[r];if(!i||!a||!o||n===r)return{ok:!1,msg:`Invalid road`};if(a.owner!==t)return{ok:!1,msg:`You can only build roads from a city you own`};let s=pe(e,n,t).find(e=>e.id===r);if(!s)return{ok:!1,msg:ue(e,n,r)?`A road already links these cities`:`That city is out of road-building range`};if(i.gold<s.cost)return{ok:!1,msg:`Not enough gold: needs ${s.cost}g`};i.gold-=s.cost;let c=k(n,r);Array.isArray(e.destroyedRoads)&&(e.destroyedRoads=e.destroyedRoads.filter(e=>e!==c)),Array.isArray(e.builtRoads)||(e.builtRoads=[]),e.builtRoads.push({a:n,b:r,type:s.type,built:!0,by:t}),le(e);let l=s.type===`sea`?`sea lane`:`road`;return{ok:!0,cost:s.cost,type:s.type,msg:`Built a ${l} from ${a.name} to ${o.name} (-${s.cost}g, +2 trade tax each)`}}function he(e,t,n,r=null){let i=te(t,n,e),a=j(t,n)===`sea`,o=a?55+i*.25:35+i*.45,s=Math.round(o/5)*5;return a?Math.max(65,Math.min(115,s)):Math.max(45,Math.min(100,s))}function ge(e,t,n=e.playerRealmId){let r=e.provinces[t];if(!r||r.owner!==n)return[];let i=[];for(let a of r.neighbors||[]){let r=e.provinces[a];if(!r||r.id===t)continue;let o=r.owner===n,s=!o&&se(e,n,r.owner),c=!o&&!s?10:0,l=de(e,t,r.id),u=te(t,r.id,e);i.push({id:r.id,name:r.name,owner:r.owner,dist:u,type:j(t,r.id),cost:he(e,t,r.id,n),opinionPenalty:c,engineered:l,losesTradeBonus:l,isEnemy:s,isOwn:o})}return i.sort((e,t)=>e.cost-t.cost||e.dist-t.dist||e.id.localeCompare(t.id)),i}function _e(e,t,n,r){let i=e.realms[t],a=e.provinces[n],o=e.provinces[r];if(!i||!a||!o||n===r)return{ok:!1,msg:`Invalid road`};if(a.owner!==t&&o.owner!==t)return{ok:!1,msg:`You can only destroy roads connected to a city you own`};if(!ue(e,n,r))return{ok:!1,msg:`No active road links these cities`};let s=he(e,n,r,t);if(i.gold<s)return{ok:!1,msg:`Not enough gold: needs ${s}g`};let c=j(n,r),l=de(e,n,r),u=k(n,r),d=a.owner===t?o.owner===t?null:o.owner:a.owner,f=!!(d&&se(e,t,d)),p=d&&!f?10:0;if(i.gold-=s,Array.isArray(e.builtRoads)&&(e.builtRoads=e.builtRoads.filter(e=>!(e&&k(e.a,e.b)===u))),Array.isArray(e.destroyedRoads)||(e.destroyedRoads=[]),e.destroyedRoads.includes(u)||e.destroyedRoads.push(u),p>0&&d&&e.realms[d]){let n=e.realms[d];n.relations||(n.relations={}),i.relations||(i.relations={}),n.relations[t]=Math.max(-100,(n.relations[t]||0)-p),i.relations[d]=Math.max(-100,(i.relations[d]||0)-p)}le(e),Array.isArray(e.caravans)&&(e.caravans=e.caravans.filter(e=>!(e&&k(e.fromId,e.toId)===u)));let m=c===`sea`?`sea lane`:`road`,h=[];l&&h.push(`-2 trade tax each`),p>0&&d&&e.realms[d]&&h.push(`-${p} opinion with ${e.realms[d].short}`);let g=h.length?`, `+h.join(`, `):``;return{ok:!0,cost:s,type:c,engineered:l,losesTradeBonus:l,opinionPenalty:p,otherOwner:d,msg:`Destroyed the ${m} between ${a.name} and ${o.name} (-${s}g${g})`}}var ve=2e3,ye=1e3,be=[[[340,445],[330,390],[345,345],[405,330],[435,310],[450,275],[510,245],[530,210],[565,225],[610,215],[670,200],[720,175],[760,130],[820,105],[910,90],[1040,85],[1220,95],[1420,110],[1640,135],[1790,185],[1845,250],[1820,310],[1795,365],[1830,430],[1818,520],[1775,595],[1710,645],[1660,695],[1620,650],[1585,625],[1560,685],[1525,785],[1490,775],[1455,665],[1415,595],[1340,565],[1250,585],[1180,605],[1125,575],[1110,610],[1145,660],[1075,700],[1010,680],[955,590],[935,540],[955,495],[925,460],[840,445],[805,415],[780,455],[740,440],[710,390],[675,430],[635,410],[600,375],[545,375],[495,395],[440,435],[380,460]],[[335,485],[420,470],[520,468],[610,475],[640,515],[710,535],[810,540],[915,545],[950,595],[995,685],[1055,755],[1080,815],[1010,895],[940,965],[820,985],[715,965],[660,870],[610,800],[520,785],[420,795],[320,765],[275,695],[275,600],[300,530]],[[525,190],[520,125],[570,65],[645,45],[705,85],[690,155],[640,195],[590,205],[555,185]],[[412,260],[418,210],[435,170],[462,182],[468,232],[452,266]],[[380,238],[392,212],[408,224],[398,250]],[[1860,495],[1885,450],[1915,415],[1945,370],[1962,390],[1938,445],[1900,485],[1875,510]],[[1545,790],[1560,782],[1564,805],[1548,812]],[[645,445],[670,442],[662,458]],[[785,472],[820,472],[815,482],[785,480]]],xe=[[445,365],[465,368],[585,338],[610,332],[635,338],[660,342],[980,368],[1010,376],[1125,485],[1155,515],[1190,540],[1315,445],[1365,455],[1420,468],[1475,485],[1530,505],[1580,515],[1045,165],[1050,205],[1052,240],[395,505],[440,500],[495,498]],Se=[[[905,548],[898,610],[906,685],[918,765],[945,845]],[[620,305],[690,335],[765,355],[835,350]],[[940,160],[1010,210],[1055,265],[1050,330]],[[980,455],[1045,495],[1105,545],[1135,578]],[[1370,470],[1385,535],[1355,585]],[[1445,530],[1510,575],[1580,615]],[[1595,435],[1685,430],[1765,435]],[[1610,515],[1705,515],[1785,512]]],Ce=[{text:`ATLANTIC OCEAN`,x:185,y:420},{text:`NORTH SEA`,x:495,y:175},{text:`MEDITERRANEAN SEA`,x:705,y:472},{text:`RED SEA`,x:965,y:650},{text:`ARABIAN SEA`,x:1290,y:715},{text:`INDIAN OCEAN`,x:1380,y:880},{text:`EAST CHINA SEA`,x:1875,y:585}];function we(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i][0],s=n[i][1],c=n[a][0],l=n[a][1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s||1e-9)+o&&(r=!r)}return r}function Te(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<0||e>2e3||t<0||t>1e3)return!1;for(let n of be)if(we(e,t,n))return!0;return!1}var Ee=`custom`,M=[{id:`crimson`,name:`Crimson`,color:`#b3262e`,accent:`#f6d77a`},{id:`royal`,name:`Royal Blue`,color:`#2451b0`,accent:`#f2d16b`},{id:`gold`,name:`Imperial Gold`,color:`#d9a521`,accent:`#2a1d0c`},{id:`emerald`,name:`Emerald`,color:`#1f8f4e`,accent:`#f4e3a1`},{id:`purple`,name:`Tyrian Purple`,color:`#7a2a8c`,accent:`#f3cf6a`},{id:`obsidian`,name:`Obsidian Steel`,color:`#3a3f4a`,accent:`#d9dde6`},{id:`orange`,name:`Burnt Orange`,color:`#d2621f`,accent:`#fbe0a0`},{id:`teal`,name:`Teal`,color:`#178a8a`,accent:`#f5e6b8`},{id:`burgundy`,name:`Burgundy`,color:`#6e1f3a`,accent:`#f0cf86`},{id:`ivory`,name:`Ivory Bronze`,color:`#cdbb8e`,accent:`#6b4a1e`},{id:`forest`,name:`Forest`,color:`#2f5d2a`,accent:`#e8d48a`},{id:`cobalt`,name:`Cobalt`,color:`#1d6fd1`,accent:`#ffffff`}],et=[{id:`crown`,name:`Crown`,glyph:`♛`},{id:`eagle`,name:`Eagle`,glyph:`🦅`},{id:`lion`,name:`Lion`,glyph:`🦁`},{id:`cross`,name:`Cross`,glyph:`✚`},{id:`crescent`,name:`Crescent`,glyph:`☾`},{id:`fleur`,name:`Fleur-de-lis`,glyph:`⚜`},{id:`dragon`,name:`Dragon`,glyph:`🐉`},{id:`sun`,name:`Sunburst`,glyph:`☀`},{id:`laurel`,name:`Laurel`,glyph:`🌿`},{id:`sword`,name:`Sword`,glyph:`⚔`},{id:`wolf`,name:`Wolf`,glyph:`🐺`},{id:`shield`,name:`Shield`,glyph:`🛡`}],tt=[{id:`feudal`,name:`Western Feudal`,desc:`Chivalric castles & armored knights`,bonus:{label:`+10% Cavalry ATK`,cavalryAtkPct:.1},defaultTroops:[`men_at_arms`,`longbowmen`,`feudal_lancer`,`heavy_knight`],cityNames:[`Aurelia`,`Highcrest`,`Valmont`,`Silverkeep`,`Ironford`,`Oakhaven`,`Brightwall`,`Ravenshold`]},{id:`norse`,name:`Norse / Rus`,desc:`Shieldwalls, raiders & river trade`,bonus:{label:`+12% Infantry ATK · +20 Garrison`,infantryAtkPct:.12,garrisonFlat:20},defaultTroops:[`bondi_levy`,`norse_archer`,`feudal_lancer`,`huscarl`],cityNames:[`Skaldfjord`,`Hrafnsborg`,`Vinterhavn`,`Ulfheim`,`Sigtunberg`,`Koldvik`,`Rurikgrad`,`Nordmark`]},{id:`byzantine`,name:`Imperial Byzantine`,desc:`Cataphracts, stone walls & imperial court`,bonus:{label:`+2 All-Unit DEF · +25 Garrison`,defBonus:2,garrisonFlat:25},defaultTroops:[`skutatoi`,`byz_archer`,`cataphract`,`varangian_guard`],cityNames:[`Aureliopolis`,`Chrysopolis`,`Thessalika`,`Nikephoria`,`Basileion`,`Kallipolis`,`Helioport`,`Stratiopolis`]},{id:`islamic`,name:`Islamic Caliphate`,desc:`Scholarly trade hubs & desert horse`,bonus:{label:`+2 Tax per City · +10% Trade Gold`,taxFlat:2,tradePct:.1},defaultTroops:[`desert_spear`,`composite_archer`,`desert_lancer`,`mamluk`],cityNames:[`Al-Zahra`,`Qasr al-Nur`,`Madinat al-Bahr`,`Al-Mansura`,`Dar al-Salam`,`Qalat al-Shams`,`Al-Qantara`,`Bab al-Dhahab`]},{id:`steppe`,name:`Steppe Nomad`,desc:`Swift horse archers & open-plain mastery`,bonus:{label:`+15% Cavalry Speed & Charge`,cavalryMovePct:.15},defaultTroops:[`desert_spear`,`steppe_rider`,`steppe_lancer`,`tarkhan`],cityNames:[`Ordu-Balyk`,`Kyzyl-Orda`,`Altai-Yurt`,`Tengri-Kala`,`Kara-Korum`,`Sary-Su`,`Boz-Steppe`,`Altyn-Camp`]},{id:`african`,name:`African Kingdoms`,desc:`Gold caravans & master bowmen`,bonus:{label:`+15% Ranged Reach · +1 Tax/City`,rangedRangePct:.15,taxFlat:1},defaultTroops:[`sahel_levy`,`nubian_bowmen`,`mandekalu`,`sofa_veteran`],cityNames:[`Koumbi-Nuru`,`Zaria-Kano`,`Gao-Sol`,`Niani-Kora`,`Aksum-Dara`,`Djenne-Or`,`Meroe-Gate`,`Sankore`]},{id:`indian`,name:`Indian / Chola`,desc:`Temple cities, pikemen & war elephants`,bonus:{label:`+12% Elite & Siege Power`,eliteAtkPct:.12},defaultTroops:[`chola_pike`,`indian_archer`,`desert_lancer`,`war_elephant`],cityNames:[`Vijayanagara`,`Chola-Pura`,`Surya-Garh`,`Kanchipuram`,`Indraprastha`,`Deva-Kotta`,`Naga-Pattam`,`Raja-Griha`]},{id:`east_asian`,name:`Song / Samurai`,desc:`Disciplined crossbows, halberds & steel`,bonus:{label:`+15% Ranged ATK · 10% Off Builds`,rangedAtkPct:.15,buildDiscount:.1},defaultTroops:[`east_spear`,`song_crossbow`,`mounted_samurai`,`samurai_guard`],cityNames:[`Longcheng`,`Jinling`,`Tianshan`,`Chang-An`,`Feng-Huang`,`Kyokuto`,`Bai-He`,`Qing-Hai`]}],nt=[{key:`infantry`,label:`Infantry`,icon:`🛡`,hint:`Frontline spearmen & foot`,troops:[`feudal_levy`,`men_at_arms`,`bondi_levy`,`huscarl`,`skutatoi`,`varangian_guard`,`desert_spear`,`ghulam_guard`,`sahel_levy`,`sofa_veteran`,`chola_pike`,`east_spear`,`samurai_guard`]},{key:`ranged`,label:`Ranged`,icon:`🏹`,hint:`Archers, crossbows & horse bows`,troops:[`longbowmen`,`norse_archer`,`byz_archer`,`composite_archer`,`nubian_bowmen`,`indian_archer`,`song_crossbow`,`steppe_rider`,`tarkhan`,`mounted_samurai`]},{key:`cavalry`,label:`Cavalry`,icon:`🐎`,hint:`Lancers, knights & mounted riders`,troops:[`feudal_lancer`,`heavy_knight`,`cataphract`,`desert_lancer`,`mamluk`,`mandekalu`,`steppe_rider`,`steppe_lancer`,`tarkhan`,`mounted_samurai`,`war_elephant`]},{key:`elite`,label:`Elite Guard`,icon:`♛`,hint:`Royal guard & heavy shock troops`,troops:[`heavy_knight`,`huscarl`,`varangian_guard`,`cataphract`,`ghulam_guard`,`mamluk`,`sofa_veteran`,`mandekalu`,`tarkhan`,`war_elephant`,`samurai_guard`,`mounted_samurai`,`nubian_bowmen`,`song_crossbow`]}],N=[...new Set(i.map(e=>e.faith))],rt=[`King`,`Queen`,`Emperor`,`Empress`,`Sultan`,`Khan`,`Duke`,`Grand Prince`],P={master_strategist:{id:`master_strategist`,name:`Master Strategist`,icon:`⚔`,desc:`+3 Martial · +3 soldiers in every starting squad`,mods:{martial:3}},golden_steward:{id:`golden_steward`,name:`Golden Steward`,icon:`🪙`,desc:`+3 Stewardship · +120 starting Gold · +1 tax in your cities`,mods:{stewardship:3}},silver_tongue:{id:`silver_tongue`,name:`Silver Tongue`,icon:`🕊`,desc:`+3 Diplomacy · +80 Prestige · +15 opinion with every realm`,mods:{diplomacy:3}},shadow_schemer:{id:`shadow_schemer`,name:`Shadow Schemer`,icon:`🗡`,desc:`+4 Intrigue · +3 Prowess`,mods:{intrigue:4,prowess:3}},master_builder:{id:`master_builder`,name:`Master Builder`,icon:`⚒`,desc:`Capital Keep +1 · 20% off roads & buildings`,mods:{stewardship:1}},iron_defender:{id:`iron_defender`,name:`Iron Defender`,icon:`🛡`,desc:`+40 Garrison in each of your cities · sturdier walls`,mods:{martial:1}}},F={1:{size:1,name:`1-City Upstart`,bonusGold:220,extraLevies:!0,desc:`1 founded capital · +220 Gold & extra levies`},2:{size:2,name:`2-City Duchy`,bonusGold:100,extraLevies:!1,desc:`Capital + 1 founded town · +100 Gold`},3:{size:3,name:`3-City Kingdom`,bonusGold:0,extraLevies:!1,desc:`Capital + 2 founded towns`},4:{size:4,name:`4-City Empire`,bonusGold:0,extraLevies:!1,desc:`Capital + 3 founded towns`}},it=Object.fromEntries(i.map(e=>[e.id,e.region])),at=new Set([`buyid`,`ghaznavid`,`kipchak`]);function ot(e){return tt.find(t=>t.id===e)||tt[0]}function st(e){return ot(e).defaultTroops.slice()}function ct(e=`feudal`){return nt.map((t,n)=>({mode:`prebuilt`,spec:C(n,e)}))}function lt(e){let t={},n=Array.isArray(e?.customSlots)?e.customSlots:[],r=e?.culture||`feudal`;for(let e=0;e<nt.length;e++){let i=n[e];if(i&&i.mode===`forge`){let n=T(i.spec,e,r);t[n.id]=n}}return t}function ut(e,t=0){let n=ot(e).cityNames;return n[t%n.length]||`New City ${t+1}`}function dt(e){if(e&&Array.isArray(e.customTroops)&&e.customTroops.length){let t=[...new Set(e.customTroops.filter(e=>I[e]&&!I[e].isSiegeEngine&&e!==`ruler_guard`))];if(t.length)return t}return fc[e?.culture||`feudal`]||fc.feudal}function ft(e,t){let n=a[0],r=1/0;for(let i of a){let a=Math.hypot(i.x-e,i.y-t);a<r&&(r=a,n=i)}return{biome:n.biome||`temperate`,region:function(e){if(!e)return`Europe`;if(e.owner&&at.has(e.owner))return`Middle East & Steppe`;if(e.owner&&it[e.owner]){let t=it[e.owner];return t===`Europe`?`Europe`:t===`Africa`?`Africa`:`Asia`}return ft(e.x,e.y).region}(n),nearestProvinceId:n.id,nearestProvinceName:n.name,nearestOwner:n.owner,nearestDist:r}}function pt(e,t,n=[],r=-1){let i=Math.round(e),o=Math.round(t);if(!Number.isFinite(i)||!Number.isFinite(o)||i<20||i>1980||o<20||o>980)return{ok:!1,reason:`bounds`,msg:`Tap inside the landmass to found a city.`};if(!Te(i,o))return{ok:!1,reason:`ocean`,msg:`Tap on land to found a city (cannot found on water).`};for(let e of a)if(Math.hypot(e.x-i,e.y-o)<26)return{ok:!1,reason:`historical`,near:e.name,msg:`Too close to ${e.name}. Pick an open spot on land.`};for(let e=0;e<n.length;e++){if(e===r)continue;let t=n[e];if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&Math.hypot(t.x-i,t.y-o)<26)return{ok:!1,reason:`custom`,near:t.name||`City ${e+1}`,msg:`Too close to ${t.name||`City `+(e+1)}. Space cities apart.`}}return{ok:!0,x:i,y:o}}function mt(e,t,n=[],r=-1){let i=pt(e,t,n,r);if(i.ok)return{x:i.x,y:i.y};for(let i=10;i<=260;i+=10){let a=Math.max(12,Math.round(2*Math.PI*i/14));for(let o=0;o<a;o++){let s=o/a*Math.PI*2,c=pt(Math.round(e+Math.cos(s)*i),Math.round(t+Math.sin(s)*i),n,r);if(c.ok)return{x:c.x,y:c.y}}}return null}function ht(e,t,n=3,r=`feudal`,i=[]){let a=Math.max(1,Math.min(4,Math.round(n)||1)),o=[],s=[[0,0],[42,-22],[-38,28],[46,36]],c=[[560,300],[720,260],[1160,300],[600,620],[1500,360]];for(let n=0;n<a;n++){let a=mt((o[0]?.x??e)+s[n][0],(o[0]?.y??t)+s[n][1],o,-1);if(!a){for(let[e,t]of c)if(a=mt(e,t,o,-1))break}let l=String(i[n]||``).replace(/[<>]/g,``).replace(/\s+/g,` `).trim().slice(0,24);o.push({id:`custom_city_${n+1}`,x:a?a.x:Math.round(e+n*32),y:a?a.y:Math.round(t),name:l||ut(r,n),capital:n===0})}return o}function gt(e){let t=String(e||``).trim();return t=t.replace(/^(the\s+)?(kingdom|empire|duchy|grand duchy|principality|sultanate|khanate|caliphate|republic|realm|lands)\s+of\s+/i,``),t=t.replace(/\s+(kingdom|empire|duchy|sultanate|khanate|caliphate|republic)$/i,``),(t=t.trim()||String(e||``).trim()||`Custom`).length>16?t.slice(0,15).trim()+`…`:t}var _t=(e,t,n)=>String(e??``).replace(/[<>]/g,``).replace(/\s+/g,` `).trim().slice(0,t)||n,vt=new Map(a.map(e=>[e.id,e]));function yt(e={}){let t=_t(e.name,32,`Kingdom of Aurelia`),n=_t(e.short,16,``)||gt(t),r=_t(e.dynasty,24,`Valen`).replace(/^house\s+/i,``)||`Valen`,i=rt.includes(e.title)?e.title:`King`,a=_t(e.rulerName,24,`Aldric`),o=Math.round(Number(e.age));Number.isFinite(o)||(o=28),o=Math.max(18,Math.min(55,o));let s=M.find(t=>t.id===e.colorId)||M.find(t=>t.color===e.color)||M[0],c=et.find(t=>t.id===e.emblemId)||et.find(t=>t.glyph===e.emblem)||et[0],l=tt.some(t=>t.id===e.culture)?e.culture:`feudal`,u=ot(l),d=_t(e.cultureName,26,u.name),f=N.includes(e.faith)?e.faith:`Catholic`,p=[...new Set((Array.isArray(e.focuses)?e.focuses:[]).filter(e=>P[e]))].slice(0,2),m=F[e.size]?Number(e.size):3,h=st(l),g=Array.isArray(e.troops)?e.troops:[],_=Array.isArray(e.customSlots)?e.customSlots:[],v=nt.map((e,t)=>{let n=_[t];return{mode:n?.mode===`forge`?`forge`:`prebuilt`,spec:w(n?.spec,t,l)}}),y={},b=nt.map((e,t)=>{if(v[t].mode===`forge`){let e=T(v[t].spec,t,l);return y[e.id]=e,e.id}let n=g[t];return n&&!String(n).startsWith(`custom_troop_`)&&I[n]&&!I[n].isSiegeEngine&&n!==`ruler_guard`?n:h[t]}),x=Array.isArray(e.cities)?e.cities:[],S=e.capitalId&&vt.get(e.capitalId),C=S?S.x+28:562,E=S?S.y+12:296,D=[];for(let e=0;e<m;e++){let t=x[e],n=_t(t?.name,24,ut(l,e));if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y)){let r=pt(t.x,t.y,D,-1);if(r.ok){D.push({id:`custom_city_${e+1}`,x:r.x,y:r.y,name:n,capital:e===0});continue}let i=mt(t.x,t.y,D,-1);if(i){D.push({id:`custom_city_${e+1}`,x:i.x,y:i.y,name:n,capital:e===0});continue}}let r=D[0]||{x:C,y:E},i=[[0,0],[42,-20],[-36,26],[46,32]][e]||[30,30],a=mt(r.x+i[0],r.y+i[1],D,-1)||{x:Math.round(r.x+i[0]),y:Math.round(r.y+i[1])};D.push({id:`custom_city_${e+1}`,x:a.x,y:a.y,name:n,capital:e===0})}return{name:t,short:n,dynasty:r,title:i,rulerName:a,age:o,colorId:s.id,color:s.color,accent:s.accent,emblemId:c.id,emblem:c.glyph,culture:l,cultureName:d,troops:b,customSlots:v,customTroopDefs:y,faith:f,focuses:p,size:m,cities:D}}var bt=e=>e[Math.floor(Math.random()*e.length)],xt=[`Aurelia`,`Valoria`,`Eldoria`,`Caelmar`,`Thornwall`,`Ravengard`,`Solenne`,`Drakmoor`,`Asterion`,`Highcrest`,`Maravelle`,`Ostmark`,`Zephyra`,`Lorien`,`Kestrel`],St=[`Valen`,`Aurelian`,`Draven`,`Montclair`,`Ravenscar`,`Aldmoor`,`Castellan`,`Virelai`,`Thorne`,`Sable`],Ct=[`Aldric`,`Cedric`,`Lucan`,`Rowan`,`Theron`,`Edric`,`Cassian`,`Leoric`,`Darian`,`Osric`],wt=[`Isolde`,`Elara`,`Maelis`,`Seraphine`,`Rowena`,`Lyanna`,`Thessaly`,`Brienne`,`Aveline`,`Odette`],Tt=[[562,296],[690,255],[470,370],[820,230],[990,250],[575,595],[820,620],[1160,310],[1480,560],[1660,380]];function Et(e,t=null){return(Array.isArray(e)?e:fc[e]||fc.feudal).map(e=>t&&t[e]?`⚒ ${t[e].name}`:I[e]?I[e].isCustomTroop?`⚒ ${I[e].name}`:I[e].name:null).filter(Boolean)}var en=.75,tn=1,nn=e=>`${e}_${Date.now().toString(36)}_${(tn++).toString(36)}_${Math.floor(Math.random()*9999)}`,rn=(e,t)=>Object.values(e.provinces).filter(e=>e.owner===t),an=(e,t,n)=>t!==n&&(e.wars||[]).some(e=>e.attacker===t&&e.defender===n||e.attacker===n&&e.defender===t);function on(e,t){Array.isArray(e.chronicle)||(e.chronicle=[]);let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],r=e.date||{year:1e3,month:1,day:1};e.chronicle.unshift({date:`${n[(r.month-1)%12]} ${r.day}, ${r.year} AD`,text:t}),e.chronicle.length>40&&(e.chronicle.length=40)}function sn(e,t){let n=rn(e,t),r=e.realms[t];return r&&r.capitalId&&e.provinces[r.capitalId]&&e.provinces[r.capitalId].owner===t&&e.provinces[r.capitalId]||n.find(e=>e.capital)||n[0]||null}function cn(e,t){return Object.values(e.armies||{}).filter(e=>e&&e.realmId===t&&!e.isVassal)}function ln(e,t){let n=rn(e,t).length,r=1+Math.floor(n/3);return t===e.playerRealmId?Math.min(4,r):Math.min(3,r)}function un(e){if(!e||!e.armies)return null;let t=e.selectedArmyId&&e.armies[e.selectedArmyId];if(t&&t.realmId===e.playerRealmId&&!t.isVassal)return t;let n=cn(e,e.playerRealmId),r=n.find(e=>e.royal)||n[0]||null;return r&&(e.selectedArmyId=r.id),r}function dn(e,t){let n=e.armies[t];return!n||n.realmId!==e.playerRealmId||n.isVassal?{ok:!1,msg:`Not one of your personal armies`}:(e.selectedArmyId=t,{ok:!0,army:n})}function fn(e,t=1){let n=cn(e,e.playerRealmId).sort((e,t)=>(e.order||0)-(t.order||0));if(!n.length)return null;let r=un(e),i=n[(Math.max(0,n.findIndex(e=>e.id===r?.id))+t+n.length)%n.length];return e.selectedArmyId=i.id,i}function pn(e,t){let n=e.realms[t];if(!n)return[];let r=[],i=n.ruler.stats||{};r.push({key:`ruler`,name:n.ruler.name,role:`Ruler`,martial:i.martial||10});let a=(n.ruler.heirs||[])[0];a&&r.push({key:`heir`,name:a.name,role:`Heir`,martial:a.stats&&a.stats.martial||10}),n.ruler.spouse&&r.push({key:`spouse`,name:n.ruler.spouse,role:`Spouse`,martial:9});let o={marshal:`Marshal`,chancellor:`Chancellor`,steward:`Steward`,spymaster:`Spymaster`},s=n.courtiers||[],c=n.council&&n.council.marshal?n.council.marshal.courtierId:null,l=s.slice().sort((e,t)=>e.id===c?-1:+(t.id===c));for(let e of l){let t=e.id===c?`Marshal`:e.tournamentTrait?`🏆 ${e.tournamentTrait}`:e.councilRole&&o[e.councilRole]?o[e.councilRole]:`Vassal Lord`;r.push({key:`ct:`+e.id,name:e.name,role:t,martial:e.stats&&e.stats.martial||8})}return r}function mn(e){return`+${Math.max(0,Math.round(e))}% morale & attack`}function hn(e){let t=Math.max(1,Math.round(e.martial||8));return{key:e.key,name:e.name,role:e.role,martial:t,bonusLabel:mn(t)}}function gn(e,t){let n=new Set(cn(e,t).map(e=>e.commander&&e.commander.key).filter(Boolean));return pn(e,t).filter(e=>!n.has(e.key))}var _n=[`Royal Host`,`2nd Banner`,`Northern Levy`,`Southern Levy`];function vn(e,t,n,r={}){let i=e.realms[t];if(!i)return{ok:!1,msg:`Invalid realm`};let a=cn(e,t).filter(e=>!e.isMercenary),o=ln(e,t);if(a.length>=o)return{ok:!1,msg:`Army limit reached (${a.length}/${o}). Conquer more cities to field more armies.`};let s=n?e.provinces[n]:null;if(!s||s.owner!==t){let n=e.provinces[e.selectedProvinceId];s=n&&n.owner===t?n:sn(e,t)}if(!s)return{ok:!1,msg:`No city to raise an army in`};if(i.gold<120)return{ok:!1,msg:`Need 120 Gold to raise a new army`};let c=gn(e,t),l=r.commanderKey?c.find(e=>e.key===r.commanderKey):null;if(!l){let n=t===e.playerRealmId?[`heir`,`marshal`,`spouse`]:[];for(let e of n)if(l=c.find(t=>t.key===e||t.role===`Marshal`&&e===`marshal`))break;l||(l=c.find(e=>e.role===`Vassal Lord`)||c[0])}l||(l={key:`vassal:`+nn(`v`),name:`Lord of ${s.name}`,role:`Vassal Lord`,martial:8+Math.floor(Math.random()*6)}),i.gold-=120;let u=nn(`army`),d=2+ +(Math.random()<.5),f={id:u,realmId:t,name:function(e,t){let n=e.realms[t],r=new Set(cn(e,t).map(e=>e.name));for(let e of _n){let t=`${n.short} ${e}`;if(!r.has(t))return t}return`${n.short} ${cn(e,t).length+1}th Banner`}(e,t),royal:!1,order:a.length,provinceId:s.id,x:s.x,y:s.y,path:[],targetProvId:null,moveProgress:0,squads:function(e,t){let n=typeof e==`object`?dt(e):fc[e]||fc.feudal,r=[];for(let e=0;e<t;e++){let t=n[e%Math.min(2,n.length)]||n[0],i=I[t];r.push({id:nn(`sq`),typeId:t,soldiers:i.soldiers,maxSoldiers:i.soldiers,xp:5})}return r}(i,d),commander:hn(l),blockading:!1};return e.armies[u]=f,t===e.playerRealmId&&(e.selectedArmyId=u,on(e,`Raised ${f.name} at ${s.name} under ${f.commander.name} (${f.commander.role}) (−120g).`)),{ok:!0,army:f,msg:`${f.name} raised at ${s.name}, led by ${f.commander.name}`}}function yn(e,t){return e&&t&&e.provinceId===t.provinceId&&!e.targetProvId&&!t.targetProvId}function bn(e){let t=e&&e.commander?Number(e.commander.martial):0;return 1+Math.max(0,Number.isFinite(t)?t:0)/100}function xn(e,t){let n=new Set,r=new Set;for(let i of Object.values(e.armies||{})){if(!i||i.realmId===t||!an(e,i.realmId,t))continue;let a=e.provinces[i.provinceId];if(a&&(a.owner===t&&(n.add(a.id),r.add(a.id)),i.blockading&&!i.targetProvId))for(let r of a.neighbors||[])e.provinces[r]&&e.provinces[r].owner===t&&n.add(r)}return{blocked:n,occupied:r}}function Sn(e){var t;let n={},r={};for(let n of Object.values(e.provinces))(r[t=n.owner]||(r[t]=[])).push(n);for(let[t,i]of Object.entries(r)){if(!e.realms[t])continue;let r=sn(e,t),{blocked:a,occupied:o}=xn(e,t),s=new Set;if(r&&!a.has(r.id)){let n=[r.id];for(s.add(r.id);n.length;){let r=n.shift();for(let i of e.provinces[r].neighbors||[]){let r=e.provinces[i];!r||r.owner!==t||s.has(i)||a.has(i)||(s.add(i),n.push(i))}}}for(let e of i){let t=s.has(e.id),i=``;t||(i=o.has(e.id)?`occupied by a hostile army`:a.has(e.id)?`blockaded by a hostile army`:r&&a.has(r.id)?`capital cut off`:`road to capital severed`),e.supply=t?`supplied`:`cutOff`,e.supplyReason=i,e.besieged=o.has(e.id),n[e.id]=e.supply}}return n}function Cn(e,t){if(!t||t.targetProvId)return!1;let n=e.provinces[t.provinceId];return n?n.owner!==t.realmId&&an(e,t.realmId,n.owner)?!0:(n.neighbors||[]).some(n=>{let r=e.provinces[n];return r&&r.owner!==t.realmId&&an(e,t.realmId,r.owner)}):!1}function wn(e,t){let n=[];for(let r of Object.values(e.provinces))for(let i of r.neighbors||[]){if(r.id>=i)continue;let a=e.provinces[i];if(!a)continue;let o=n=>n===t||!an(e,t,n);o(r.owner)&&o(a.owner)&&(r.owner===t||a.owner===t)&&n.push([r.id,i])}return n}function Tn(e,t){let n=t.toId,r=e.provinces[n];if(!r)return null;let i=(r.neighbors||[]).filter(n=>{let i=e.provinces[n];if(!i)return!1;let a=n=>n===t.realmId||!an(e,t.realmId,n);return a(r.owner)&&a(i.owner)&&(r.owner===t.realmId||i.owner===t.realmId)});if(!i.length)return null;let a=[];for(let r of i){let i=1;de(e,n,r)&&(i+=4),r===t.fromId&&(i*=.35),e.provinces[r].owner===t.realmId&&(i+=1),a.push([r,i])}let o=a.reduce((e,[,t])=>e+t,0),s=Math.random()*o;for(let[e,t]of a)if((s-=t)<=0)return e;return a[a.length-1][0]}function En(e,t){let n=rn(e,t).length;return t===e.playerRealmId?Math.max(2,Math.min(7,Math.ceil(n/2))):Math.max(1,Math.min(2,Math.floor(n/4)))}function er(e){Array.isArray(e.caravans)||(e.caravans=[]);for(let t of Object.values(e.realms)){if(t.eliminated||rn(e,t.id).length<1)continue;let n=e.caravans.filter(e=>e.realmId===t.id),r=En(e,t.id);if(n.length>=r)continue;let i=wn(e,t.id);if(!i.length)continue;let a=i.filter(([t,n])=>de(e,t,n));for(let o=n.length;o<r;o++){let n=a.length&&Math.random()<.7?a:i,[r,o]=n[Math.floor(Math.random()*n.length)],s=e.provinces[r].owner===t.id?r:o,c=s===r?o:r;e.caravans.push({id:nn(`car`),realmId:t.id,fromId:s,toId:c,progress:Math.random()*.6,halted:!1,haltedBy:null,trips:0,earned:0})}}e.caravans=e.caravans.filter(t=>t&&e.realms[t.realmId]&&!e.realms[t.realmId].eliminated&&e.provinces[t.fromId]&&e.provinces[t.toId])}function tr(e,t,n){return Object.values(e.armies||{}).find(r=>r&&r.realmId!==t&&r.provinceId===n&&!r.targetProvId&&an(e,r.realmId,t))||null}function nr(e,t){let n=e.provinces[t.toId],r=(n.tax||0)+(n.taxBonus||0),i=de(e,t.fromId,t.toId),a=n.owner===t.realmId?0:2,o=Math.max(6,Math.min(18,Math.round(6+r*.45+(i?4:0)+a))),s=e?.worldModifiers?.silkRoadUntilYear>=(e?.date?.year||1e3)?1.35:1;return Math.round(o*s)}function rr(e,t,n,r){Array.isArray(e.mapFloats)||(e.mapFloats=[]);let i=e.provinces[t];i&&(e.mapFloats.push({x:i.x,y:i.y,text:n,color:r,age:0,life:2.2}),e.mapFloats.length>12&&e.mapFloats.shift())}function ir(e,t){let n=e.provinces[t.fromId],r=e.provinces[t.toId];if(!n||!r)return null;let i=Math.max(0,Math.min(1,t.progress||0));return{x:n.x+(r.x-n.x)*i,y:n.y+(r.y-n.y)*i}}function ar(e,t){let n=e.realms[t];if(!n||n.isPlayer||n.eliminated)return;let r=rn(e,t),i=cn(e,t);if(r.length>=5&&n.gold>=360&&i.length<ln(e,t)&&i.length<3){let n=r.filter(n=>(n.neighbors||[]).some(n=>e.provinces[n]&&e.provinces[n].owner!==t));vn(e,t,(n[Math.floor(Math.random()*n.length)]||sn(e,t)).id)}let a=cn(e,t),o=(e.wars||[]).find(e=>e.attacker===t||e.defender===t);if(!o){for(let e of a)e.blockading&&(e.blockading=!1);return}let s=o.attacker===t?o.defender:o.attacker;if(a.length>=2){let t=a.find(e=>e.royal)||a[0];!t.targetProvId&&!t.blockading&&Cn(e,t)&&(t.blockading=!0);let n=rn(e,s);for(let r of a){if(r===t||r.targetProvId||!n.length)continue;let i=e.provinces[r.provinceId];r._aiTarget=n.slice().sort((e,t)=>Math.hypot(e.x-i.x,e.y-i.y)-Math.hypot(t.x-i.x,t.y-i.y))[0].id}}}function or(e){return e&&e.armies&&e.provinces&&(function(e){let t={};for(let r of Object.values(e.armies||{})){var n;r&&!r.isVassal&&e.realms[r.realmId]&&(t[n=r.realmId]||(t[n]=[])).push(r)}for(let[n,r]of Object.entries(t)){let t=e.realms[n];r.forEach((i,a)=>{typeof i.order!=`number`&&(i.order=a),a===0&&!r.some(e=>e.royal)&&(i.royal=!0),i.name||(i.name=`${t.short} ${a===0?n===e.playerRealmId?`Royal Host`:`Host`:_n[a]||`Banner`}`),Array.isArray(i.path)||(i.path=[]),Array.isArray(i.squads)||(i.squads=[]),typeof i.blockading!=`boolean`&&(i.blockading=!1)});let i=new Set(r.map(e=>e.commander&&e.commander.key).filter(Boolean));for(let a of r){if(a.commander&&a.commander.name&&Number.isFinite(a.commander.martial)){a.commander.bonusLabel=mn(a.commander.martial);continue}let r=pn(e,n),o=(a.royal?r.find(e=>e.key===`ruler`):null)||r.find(e=>!i.has(e.key)&&e.key!==`ruler`)||{key:`vassal:`+a.id,name:`Lord of ${e.provinces[a.provinceId]?.name||t.short}`,role:`Vassal Lord`,martial:9};i.add(o.key),a.commander=hn(o)}}let r=e.selectedArmyId&&e.armies[e.selectedArmyId];if(!r||r.realmId!==e.playerRealmId){let t=cn(e,e.playerRealmId);e.selectedArmyId=(t.find(e=>e.royal)||t[0])?.id||null}}(e),Array.isArray(e.caravans)||(e.caravans=[]),e.caravans=e.caravans.filter(t=>t&&e.provinces[t.fromId]&&e.provinces[t.toId]&&e.realms[t.realmId]),e.realmTrade&&typeof e.realmTrade==`object`||(e.realmTrade={}),Array.isArray(e.mapFloats)||(e.mapFloats=[]),er(e),Sn(e),e.phase1Version=1),e}var sr={born_in_purple:{id:`born_in_purple`,name:`Born in the Purple`,icon:`🟣`,badgeClass:`purple`,desc:`+10% Realm Tax & +10% Prestige gain`,mods:{taxMul:.1,prestigeMul:.1}},lionhearted:{id:`lionhearted`,name:`Lionhearted Blood`,icon:`🦁`,badgeClass:`gold`,desc:`+2 Martial & +10% Army Morale in 3D battles`,mods:{martial:2,moraleResist:.1}},scholarly_lineage:{id:`scholarly_lineage`,name:`Scholarly Lineage`,icon:`📜`,badgeClass:`purple`,desc:`+2 Stewardship & +1 Direct Fiefs Demesne Limit`,mods:{stewardship:2,demesne:1}},seafarer_blood:{id:`seafarer_blood`,name:`Seafarer Blood`,icon:`⚓`,badgeClass:`gold`,desc:`-20% Fleet Build Cost & +15% Coastal Raid Loot`,mods:{fleetCostMul:.8,raidLootMul:1.15}},golden_tongue:{id:`golden_tongue`,name:`Golden Tongue`,icon:`👑`,badgeClass:`gold`,desc:`+15 Diplomatic Opinion & -20% Mercenary Hire Cost`,mods:{opinion:15,mercHireMul:.8}},iron_will:{id:`iron_will`,name:`Iron Will`,icon:`🛡`,badgeClass:`purple`,desc:`+10 Vassal Loyalty across all vassal lords`,mods:{vassalLoyalty:10}}},cr={byzantium:`born_in_purple`,song:`born_in_purple`,ghaznavids:`born_in_purple`,france:`lionhearted`,england:`lionhearted`,leon:`lionhearted`,poland:`lionhearted`,hungary:`lionhearted`,fatimid:`scholarly_lineage`,abbasid:`scholarly_lineage`,cordoba:`scholarly_lineage`,ghana:`scholarly_lineage`,denmark:`seafarer_blood`,norway:`seafarer_blood`,chola:`seafarer_blood`,srivijaya:`seafarer_blood`,kievan_rus:`golden_tongue`,venice:`golden_tongue`,hre:`iron_will`,seljuk:`iron_will`,japan:`iron_will`,ethiopia:`iron_will`,liao:`iron_will`},lr={byzantine:`born_in_purple`,east_asian:`born_in_purple`,feudal:`lionhearted`,nordic:`seafarer_blood`,islamic:`scholarly_lineage`,african:`scholarly_lineage`,steppe:`iron_will`,indian:`seafarer_blood`},ur=[`Eleanor`,`Matilda`,`Theodora`,`Zoe`,`Constance`,`Beatrice`,`Astrid`,`Ingrid`,`Aisha`,`Zaynab`,`Fatima`,`Sita`,`Mei-Ling`,`Aiko`,`Olga`,`Yaroslavna`,`Baldwin`,`Conrad`,`Alexios`,`Knut`,`Tariq`,`Rajendra`,`Sviatoslav`,`Alfonso`],dr=1;function fr(e){return`${e}_${dr++}_${Math.floor(Math.random()*9999)}`}function pr(e){return e?cr[e.id]?cr[e.id]:lr[e.culture]||`lionhearted`:`lionhearted`}function mr(e){if(e&&typeof e==`object`){Array.isArray(e.marriages)||(e.marriages=[]),Array.isArray(e.claims)||(e.claims=[]),e.bloodlines&&typeof e.bloodlines==`object`||(e.bloodlines={});for(let t of Object.values(e.realms||{}))if(t){if(Array.isArray(e.bloodlines[t.id])&&e.bloodlines[t.id].length!==0||(e.bloodlines[t.id]=[pr(t)]),e.bloodlines[t.id]=[...new Set(e.bloodlines[t.id].filter(e=>sr[e]))],t.ruler){if(!Array.isArray(t.ruler.bloodlines)||!t.ruler.bloodlines.length)t.ruler.bloodlines=[...e.bloodlines[t.id]];else for(let n of e.bloodlines[t.id])t.ruler.bloodlines.includes(n)||t.ruler.bloodlines.push(n);Array.isArray(t.ruler.heirs)||(t.ruler.heirs=[]);for(let n of t.ruler.heirs)Array.isArray(n.bloodlines)||(n.bloodlines=[e.bloodlines[t.id][0]].filter(Boolean))}Array.isArray(t.claims)||(t.claims=[]);for(let n of t.claims){let r=e.provinces?.[n];r&&r.owner!==t.id&&(e.claims.some(e=>e.realmId===t.id&&e.provinceId===n)||e.claims.push({id:fr(`clm`),realmId:t.id,provinceId:n,targetRealmId:r.owner,source:`Fabricated Claim`,year:e.date?.year||1e3}))}}e.claims=e.claims.filter(t=>{let n=e.provinces?.[t.provinceId];if(!n||!e.realms?.[t.realmId]||n.owner===t.realmId)return!1;t.targetRealmId=n.owner;let r=e.realms[t.realmId];return r.claims.includes(t.provinceId)||r.claims.push(t.provinceId),!0}),e.marriages=e.marriages.filter(t=>t&&e.realms?.[t.realmA]&&e.realms?.[t.realmB])}}function hr(e,t=e?.playerRealmId){if(!e||!t)return[];let n=new Set(e.bloodlines?.[t]||[]),r=e.realms?.[t];for(let e of r?.ruler?.bloodlines||[])n.add(e);return[...n].filter(e=>sr[e])}function gr(e,t=e?.playerRealmId){let n=hr(e,t),r={taxMul:0,prestigeMul:0,martial:0,moraleResist:0,stewardship:0,demesne:0,fleetCostMul:1,raidLootMul:1,opinion:0,mercHireMul:1,vassalLoyalty:0};for(let e of n){let t=sr[e];t?.mods&&(t.mods.taxMul&&(r.taxMul+=t.mods.taxMul),t.mods.prestigeMul&&(r.prestigeMul+=t.mods.prestigeMul),t.mods.martial&&(r.martial+=t.mods.martial),t.mods.moraleResist&&(r.moraleResist+=t.mods.moraleResist),t.mods.stewardship&&(r.stewardship+=t.mods.stewardship),t.mods.demesne&&(r.demesne+=t.mods.demesne),t.mods.fleetCostMul&&(r.fleetCostMul=Math.min(r.fleetCostMul,t.mods.fleetCostMul)),t.mods.raidLootMul&&(r.raidLootMul=Math.max(r.raidLootMul,t.mods.raidLootMul)),t.mods.opinion&&(r.opinion+=t.mods.opinion),t.mods.mercHireMul&&(r.mercHireMul=Math.min(r.mercHireMul,t.mods.mercHireMul)),t.mods.vassalLoyalty&&(r.vassalLoyalty+=t.mods.vassalLoyalty))}return r}function _r(e,t=e?.playerRealmId){mr(e);let n=e.realms?.[t];if(!n||!n.ruler)return[];let r=new Set(e.marriages.filter(e=>e.realmA===t).map(e=>e.memberKey)),i=[];r.has(`ruler`)||i.push({key:`ruler`,name:n.ruler.name,role:`Ruler`,age:n.ruler.age||30}),(n.ruler.heirs||[]).forEach((e,t)=>{let n=t===0?`heir`:`child:${e.id||t}`;r.has(n)||i.push({key:n,name:e.name,role:t===0?`Primary Heir`:`Adult Child`,age:e.age||18})});for(let e of n.children||[]){if(!e||(e.age||0)<16)continue;let t=`child:${e.id||e.name}`;!r.has(t)&&!i.some(e=>e.key===t)&&i.push({key:t,name:e.name,role:`Adult Child`,age:e.age})}return i}function vr(e,t,n,r=null,i=null){mr(e);let a=e.realms?.[t],o=e.realms?.[n];if(!a||!o||t===n)return{ok:!1,msg:`Invalid target realm`};if(i?i(e,t,n):(e.wars||[]).some(e=>e.attacker===t&&e.defender===n||e.attacker===n&&e.defender===t))return{ok:!1,msg:`Cannot arrange a Royal Marriage while at war`};if(e.marriages.some(e=>e.realmA===t&&e.realmB===n||e.realmA===n&&e.realmB===t))return{ok:!1,msg:`Already bound by Royal Marriage with ${o.short}`};let s=gr(e,t),c=(o.relations?.[t]||0)+s.opinion,l=0;if(c<-15){if(c>=-35){if(l=45,a.gold<l)return{ok:!1,msg:`${o.short} demands a ${l}g dowry (Opinion ${c} < -15)`}}else return{ok:!1,msg:`${o.short} refused (Opinion ${c} too low — Send Gift or Sway first)`}}let u=_r(e,t),d=r?u.find(e=>e.key===r):u[0];if(!d){if(l=Math.max(l,45),a.gold<l)return{ok:!1,msg:`Need ${l}g dowry for a Royal Kinsman marriage`};d={key:`kin:${n}`,name:`Prince of ${a.ruler.house}`,role:`Royal Kinsman`,age:21}}l>0&&(a.gold=Math.max(0,a.gold-l)),(e.alliances||[]).some(([e,r])=>e===t&&r===n||e===n&&r===t)||(e.alliances.push([t,n]),function(e,t,n){Ci(e),e.allianceMeta[_i(t,n)]={realms:[t,n],formedYear:e.date?.year||1e3,allied:!0}}(e,t,n)),a.relations[n]=Math.min(100,(a.relations[n]||0)+30),o.relations[t]=Math.min(100,(o.relations[t]||0)+30);let f=pr(o);e.bloodlines[t].includes(f)||e.bloodlines[t].push(f),a.ruler.bloodlines.includes(f)||a.ruler.bloodlines.push(f);for(let e of a.ruler.heirs||[])Array.isArray(e.bloodlines)||(e.bloodlines=[]),e.bloodlines.includes(f)||e.bloodlines.push(f);let p=function(e,t,n){let r=Object.values(e.provinces).filter(e=>e.owner===t),i=new Set(r.map(e=>e.id)),a=Object.values(e.provinces).filter(e=>e.owner===n);if(!a.length)return null;let o=new Set((e.claims||[]).filter(e=>e.realmId===t).map(e=>e.provinceId)),s=a.filter(e=>!o.has(e.id)),c=s.length?s:a,l=c.filter(e=>(e.neighbors||[]).some(e=>i.has(e)));return l.length?l.find(e=>!e.capital)||l[0]:c.find(e=>!e.capital)||c[0]}(e,t,n),m=null;p&&(a.claims.includes(p.id)||a.claims.push(p.id),e.claims.some(e=>e.realmId===t&&e.provinceId===p.id)||(m={id:fr(`clm`),realmId:t,provinceId:p.id,targetRealmId:n,source:`Royal Marriage (${o.ruler.house})`,year:e.date?.year||1e3},e.claims.push(m)));let h=`${ur[(e.marriages.length+n.length*3)%ur.length]} of ${o.ruler.house}`;d.key===`ruler`&&(a.ruler.spouse=h);let g={id:fr(`mar`),realmA:t,realmB:n,memberKey:d.key,memberName:d.name,memberRole:d.role,foreignRoyalName:h,foreignHouse:o.ruler.house,bloodlineId:f,claimProvId:p?p.id:null,year:e.date?.year||1e3};e.marriages.push(g);let _=Math.round(35*(1+gr(e,t).prestigeMul));a.prestige+=_,a.renown+=25;let v=sr[f],y=p?` & Claim on ${p.name}`:``;return function(e,t){if(!e?.chronicle)return;let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],r=e.date||{year:1e3,month:1,day:1};e.chronicle.unshift({date:`${n[(r.month-1)%12]} ${r.day}, ${r.year} AD`,text:t}),e.chronicle.length>40&&(e.chronicle.length=40)}(e,`💍 Royal Marriage: ${d.name} wed ${h} (${o.short}) — Alliance formed, gained ${v?.name||f}${y}!`),{ok:!0,marriage:g,claim:m,bloodline:v,msg:`Royal Marriage with ${o.short}! +30 Opinion, ${v?.icon||``} ${v?.name||``}${y}`}}function yr(e,t=e?.playerRealmId){return mr(e),e.claims.filter(n=>n.realmId===t&&e.provinces?.[n.provinceId]?.owner!==t)}function br(e,t,n){return mr(e),e.claims.find(r=>r.realmId===t&&e.provinces?.[r.provinceId]?.owner===n)||null}function xr(e,t,n){e&&(e.realms?.[t]?.claims&&(e.realms[t].claims=e.realms[t].claims.filter(e=>e!==n)),Array.isArray(e.claims)&&(e.claims=e.claims.filter(e=>e.realmId!==t||e.provinceId!==n)))}var Sr={taxation:`balanced`,levies:`standard`,authority:`royal`,religion:`traditional`,lastChangedYear:{}},Cr=[{key:`taxation`,name:`Feudal Taxation`,icon:`🪙`,tiers:[{id:`low`,name:`Low`,taxShare:.25,loyaltyMod:8,desc:`25% vassal tax · +8 vassal loyalty`},{id:`balanced`,name:`Balanced`,taxShare:.45,loyaltyMod:0,desc:`45% vassal tax · Neutral loyalty`},{id:`high`,name:`High`,taxShare:.65,loyaltyMod:-10,desc:`65% vassal tax · -10 vassal loyalty`}]},{key:`levies`,name:`Levy Obligation`,icon:`⚔`,tiers:[{id:`light`,name:`Light`,maxSquads:2,reinforceRate:.14,loyaltyMod:6,desc:`Up to 2 squads/vassal · +6 loyalty`},{id:`standard`,name:`Standard`,maxSquads:3,reinforceRate:.24,loyaltyMod:0,desc:`Up to 3 squads/vassal · Neutral`},{id:`heavy`,name:`Heavy`,maxSquads:4,reinforceRate:.36,loyaltyMod:-8,desc:`Up to 4 squads/vassal · -8 loyalty`}]},{key:`authority`,name:`Crown Authority`,icon:`♛`,tiers:[{id:`autonomous`,name:`Autonomous`,demesneBonus:0,factionDelta:2,canRevokeFree:!1,loyaltyMod:8,desc:`+0 Demesne · +2% Factions · +8 loyalty`},{id:`royal`,name:`Royal`,demesneBonus:1,factionDelta:0,canRevokeFree:!0,loyaltyMod:0,desc:`+1 Demesne · Free Revoke · Neutral`},{id:`absolute`,name:`Absolute`,demesneBonus:3,factionDelta:-3,canRevokeFree:!0,loyaltyMod:-10,desc:`+3 Demesne · -3% Factions · -10 loyalty`}]},{key:`religion`,name:`Religious Policy`,icon:`✦`,tiers:[{id:`tolerant`,name:`Tolerant`,nonFaithTaxMod:.15,monthlyPiety:0,holyWarMorale:0,desc:`+15% non-faith tax · +0 Piety/mo`},{id:`traditional`,name:`Traditional`,nonFaithTaxMod:0,monthlyPiety:2,holyWarMorale:.05,desc:`+2 Piety/mo · +5% morale vs other faiths`},{id:`zealous`,name:`Zealous`,nonFaithTaxMod:-.1,monthlyPiety:5,holyWarMorale:.12,desc:`-10% non-faith tax · +5 Piety/mo · +12% morale`}]}],wr={feudal:[`Godfrey`,`Baldwin`,`Roland`,`Geoffrey`,`Alaric`,`Lothar`,`Bertrand`,`Hugh`],norse:[`Sigurd`,`Bjorn`,`Harald`,`Leif`,`Ragnar`,`Hakon`,`Torstein`,`Eirik`],byzantine:[`Nikephoros`,`Alexios`,`Ioannes`,`Bardas`,`Theodoros`,`Konstantinos`,`Manuel`],islamic:[`Tariq`,`Salah`,`Mansur`,`Rashid`,`Kamil`,`Zayd`,`Nasir`,`Farid`],steppe:[`Temur`,`Batu`,`Subutai`,`Arslan`,`Togrul`,`Alp`,`Bayan`,`Chagatai`],indian:[`Rajendra`,`Vikrama`,`Devapala`,`Harsha`,`Mahendra`,`Chandra`,`Kirtivarman`],east_asian:[`Zhao`,`Li`,`Wei`,`Chen`,`Takeda`,`Minamoto`,`Fujiwara`,`Han`],african:[`Mansa`,`Sundiata`,`Kaya`,`Dawit`,`Yekuno`,`Idris`,`Bassi`,`Tunka`]},Tr={feudal:[`Valois`,`Hohenstaufen`,`Montfort`,`Wessex`,`Plantagenet`,`Flanders`,`Bavaria`],norse:[`Fairhair`,`Yngling`,`Jelling`,`Ironside`,`Sigurdsson`,`Skjoldung`],byzantine:[`Komnenos`,`Doukas`,`Phokas`,`Palaiologos`,`Skleros`,`Angelos`],islamic:[`Umayyad`,`Fatimid`,`Abbasid`,`Ghaznavi`,`Ayyubid`,`Hamdanid`],steppe:[`Seljuk`,`Borjigin`,`Pecheneg`,`Kipchak`,`Qarakhan`,`Oghuz`],indian:[`Chola`,`Pala`,`Chalukya`,`Pratihara`,`Rashtrakuta`,`Pandya`],east_asian:[`Song`,`Fujiwara`,`Minamoto`,`Taira`,`Goryeo`,`Liao`],african:[`Wagadou`,`Zagwe`,`Kanem`,`Keita`,`Solomonic`,`Zirid`]};function Er(e){return e+`_`+Math.random().toString(36).slice(2,8)}function ei(e,t){let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],r=e.date||{year:1e3,month:1,day:1},i=`${n[(r.month||1)-1]||`Jan`} ${r.day||1}, ${r.year||1e3} AD`;e.chronicle=e.chronicle||[],e.chronicle.unshift({date:i,text:t}),e.chronicle.length>40&&(e.chronicle.length=40)}function ti(e,t){let n=function(e){return Cr.find(t=>t.key===e)||Cr[0]}(t),r=e?.laws?.[t]||Sr[t];return n.tiers.find(e=>e.id===r)||n.tiers[1]||n.tiers[0]}function ni(e){if(e){e.vassals&&typeof e.vassals==`object`||(e.vassals={}),!e.laws||typeof e.laws!=`object`?e.laws={...Sr,lastChangedYear:{}}:(e.laws.taxation=e.laws.taxation||Sr.taxation,e.laws.levies=e.laws.levies||Sr.levies,e.laws.authority=e.laws.authority||Sr.authority,e.laws.religion=e.laws.religion||Sr.religion,e.laws.lastChangedYear&&typeof e.laws.lastChangedYear==`object`||(e.laws.lastChangedYear={}));for(let t of Object.values(e.provinces||{}))t.vassalId===void 0&&(t.vassalId=null),t.vassalId&&(!e.vassals[t.vassalId]||t.owner!==e.vassals[t.vassalId].realmId)&&(t.vassalId=null);for(let t of Object.values(e.vassals))Array.isArray(t.fiefIds)||(t.fiefIds=[]),t.fiefIds=t.fiefIds.filter(n=>{let r=e.provinces[n];return r&&r.owner===t.realmId&&r.vassalId===t.id}),Number.isFinite(t.loyalty)||(t.loyalty=70),Number.isFinite(t.martial)||(t.martial=11),Number.isFinite(t.stewardship)||(t.stewardship=10)}}function ri(e,t=e?.playerRealmId){return Object.values(e?.vassals||{}).filter(e=>e&&e.realmId===t)}function ii(e,t=e?.playerRealmId){return Object.values(e?.provinces||{}).filter(e=>e.owner===t&&!e.vassalId)}function ai(e,t=e?.playerRealmId){let n=e?.realms?.[t];if(!n)return 6;let r=gr(e,t),i=(n.ruler?.stats?.stewardship||10)+(r.stewardship||0),a=t===e.playerRealmId?ti(e,`authority`).demesneBonus||0:1;return 4+Math.floor(i/4)+a+(r.demesne||0)}function oi(e,t=e?.playerRealmId){if(t!==e?.playerRealmId)return 0;let n=ii(e,t).length,r=ai(e,t),i=Math.max(0,n-r);return Math.min(.4,i*.1)}function si(e,t){if(!t)return 50;let n=ti(e,`taxation`).loyaltyMod||0,r=ti(e,`levies`).loyaltyMod||0,i=ti(e,`authority`).loyaltyMod||0,a=gr(e,t.realmId).vassalLoyalty||0,o=(t.loyalty||60)+(t.relationBonus||0)+n+r+i+a;return Math.max(0,Math.min(100,Math.round(o)))}function ci(e,t){let n=ti(e,`taxation`);return si(e,t)<35?n.taxShare*.5:n.taxShare}function li(e,t){let n=dt(e),r=[];for(let e=0;e<t;e++){let t=I[n[e%n.length]||`feudal_levy`]||I.feudal_levy;r.push({id:Er(`vsq`),typeId:t.id,soldiers:Math.max(8,Math.round(t.soldiers*.85)),maxSoldiers:t.soldiers,xp:0})}return r}function ui(e,t){if(!e||!t)return null;let n=e.realms[t.realmId];if(!n)return null;if(t.fiefIds=(t.fiefIds||[]).filter(n=>e.provinces[n]?.owner===t.realmId&&e.provinces[n]?.vassalId===t.id),t.fiefIds.length===0)return t.armyId&&e.armies[t.armyId]&&delete e.armies[t.armyId],t.armyId=null,null;let r=si(e,t),i=ti(e,`levies`),a=Math.max(1,Math.min(i.maxSquads||3,1+t.fiefIds.length)),o=e.provinces[t.fiefIds[0]];if(!o)return null;let s=t.armyId?e.armies[t.armyId]:null;if(!s&&r>=35){let r=`varmy_`+t.id;s={id:r,realmId:t.realmId,isVassal:!0,vassalId:t.id,name:`${t.name}'s Banner`,commander:{name:t.name,role:t.role||`Vassal Lord`,martial:t.martial,key:`vassal:`+t.id},provinceId:o.id,x:o.x,y:o.y,path:[],targetProvId:null,moveProgress:0,squads:li(n,a),blockading:!1,order:99},e.armies[r]=s,t.armyId=r}else if(s){for(;s.squads.length<a;)s.squads.push(...li(n,1));s.squads.length>a&&(s.squads.length=a),r<35&&(s.path=[],s.targetProvId=null)}return s}function di(e,t,n=`new_noble`){ni(e);let r=e.realms[e.playerRealmId],i=e.provinces[t];if(!r||!i)return{ok:!1,msg:`Province not found`};if(i.owner!==r.id)return{ok:!1,msg:`You do not own this city`};if(i.capital)return{ok:!1,msg:`Cannot grant your royal capital`};if(i.vassalId&&e.vassals[i.vassalId]){if(i.vassalId===n)return{ok:!1,msg:`Already held by this vassal`};let r=e.vassals[i.vassalId];r.fiefIds=r.fiefIds.filter(e=>e!==t),ui(e,r)}let a=null;if(n&&e.vassals[n]&&e.vassals[n].realmId===r.id)a=e.vassals[n],a.loyalty=Math.min(100,(a.loyalty||65)+15);else if(n===`heir`&&r.heir){let t=Er(`vas`);a={id:t,realmId:r.id,name:r.heir.name,house:r.ruler.house,role:`Heir & Duke`,loyalty:80,martial:Math.max(9,(r.ruler.stats?.martial||10)+1),stewardship:Math.max(8,r.ruler.stats?.stewardship||10),fiefIds:[],armyId:null,relationBonus:0},e.vassals[t]=a}else if(n===`spouse`&&r.spouse){let t=Er(`vas`);a={id:t,realmId:r.id,name:r.spouse.name,house:r.spouse.house||r.ruler.house,role:`Consort Regent`,loyalty:82,martial:9,stewardship:Math.max(10,r.ruler.stats?.stewardship||10),fiefIds:[],armyId:null,relationBonus:0},e.vassals[t]=a}else if(typeof n==`string`&&n.startsWith(`child:`)){let t=n.slice(6),i=Er(`vas`);a={id:i,realmId:r.id,name:t,house:r.ruler.house,role:`Royal Prince`,loyalty:78,martial:11,stewardship:10,fiefIds:[],armyId:null,relationBonus:0},e.vassals[i]=a}else if(typeof n==`string`&&n.startsWith(`champ:`)){let t=n.slice(6),i=(e.tournamentChampions||[]).find(e=>e.id===t),o=Er(`vas`);a={id:o,realmId:r.id,name:i?i.name:`Tournament Champion`,house:`Tourney Banner`,role:i?`🏆 ${i.traitName}`:`Tournament Champion`,loyalty:i?.trait===`tourney_legend`?90:85,martial:i?i.martial:15,stewardship:10,fiefIds:[],armyId:null,relationBonus:0},i&&(i.availableAsVassal=!1),e.vassals[o]=a}else{let t=r.culture||`feudal`,n=wr[t]||c,i=Tr[t]||[`Noble`],o=new Set(ri(e,r.id).map(e=>e.name)),s=n.find(e=>!o.has(e))||n[Math.floor(Math.random()*n.length)]+` II`,l=i[Math.floor(Math.random()*i.length)],u=Er(`vas`);a={id:u,realmId:r.id,name:s,house:l,role:`Vassal Lord`,loyalty:72,martial:9+Math.floor(Math.random()*6),stewardship:8+Math.floor(Math.random()*6),fiefIds:[],armyId:null,relationBonus:0},e.vassals[u]=a}i.vassalId=a.id,a.fiefIds.includes(i.id)||a.fiefIds.push(i.id);let o=ui(e,a),s=`Granted ${i.name} to ${a.name} of House ${a.house}!`;return ei(e,`👑 ${s}`+(o?` ${a.name} raised a vassal banner army!`:``)),{ok:!0,vassal:a,prov:i,army:o,msg:s}}function fi(e,t){ni(e);let n=e.realms[e.playerRealmId],r=e.provinces[t];if(!n||!r)return{ok:!1,msg:`Province not found`};if(r.owner!==n.id||!r.vassalId)return{ok:!1,msg:`City is not held by a vassal`};let i=e.vassals[r.vassalId];if(ti(e,`authority`).canRevokeFree)i&&(i.loyalty=Math.max(0,i.loyalty-15));else{if(n.prestige<40)return{ok:!1,msg:`Needs Royal Crown Authority or 40 Prestige to revoke`};n.prestige-=40,i&&(i.loyalty=Math.max(0,i.loyalty-25));for(let t of ri(e,n.id))t.id!==i?.id&&(t.loyalty=Math.max(0,t.loyalty-8))}r.vassalId=null,i&&(i.fiefIds=i.fiefIds.filter(e=>e!==t),ui(e,i));let a=`Revoked ${r.name} back into the royal demesne`;return ei(e,`⚖ ${a}.`),{ok:!0,prov:r,vassal:i,msg:a}}function pi(e,t){ni(e);let n=e.realms[e.playerRealmId],r=e.vassals[t];if(!n||!r||r.realmId!==n.id)return{ok:!1,msg:`Vassal not found`};if(n.gold<50)return{ok:!1,msg:`Need 50g to send a feudal gift`};n.gold-=50,r.loyalty=Math.min(100,(r.loyalty||50)+18),ui(e,r);let i=`Sent 50g gift to ${r.name} (+18 loyalty)`;return ei(e,`🎁 ${i}.`),{ok:!0,vassal:r,msg:i}}function mi(e,t,n){ni(e);let r=e.realms[e.playerRealmId],i=Cr.find(e=>e.key===t);if(!r||!i)return{ok:!1,msg:`Unknown crown law`};let a=i.tiers.find(e=>e.id===n);if(!a)return{ok:!1,msg:`Invalid law tier`};if(e.laws[t]===n)return{ok:!1,msg:`Law already enacted`};let o=e.date?.year||1e3,s=e.laws.lastChangedYear?.[t];if(s!==void 0&&o-s<2){let e=2-(o-s);return{ok:!1,msg:`Cooldown: wait ${e} more year${e>1?`s`:``} to change ${i.name}`}}if(r.prestige<35)return{ok:!1,msg:`Need 35 Prestige to enact ${i.name}`};r.prestige-=35,e.laws[t]=n,e.laws.lastChangedYear[t]=o;for(let t of ri(e,r.id))ui(e,t);let c=`Enacted ${i.name}: ${a.name}`;return ei(e,`📜 ${c} (-35 Prestige).`),{ok:!0,lawKey:t,tier:a,msg:c}}var hi=1,gi=(e=`p3`)=>`${e}_${hi++}_${Math.floor(Math.random()*9999)}`;function _i(e,t){return e<t?`${e}|${t}`:`${t}|${e}`}function vi(e,t){let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],r=e.date||{year:1e3,month:1,day:1},i=`${n[(r.month-1)%12]} ${r.day}, ${r.year} AD`;e.chronicle=e.chronicle||[],e.chronicle.unshift({date:i,text:t}),e.chronicle.length>50&&(e.chronicle.length=50)}function yi(e,t,n){if(t===n)return[];let r=[[t]],i=new Set([t]);for(;r.length;){let t=r.shift(),a=t[t.length-1],o=e.provinces[a];if(o)for(let e of o.neighbors||[]){if(e===n)return[...t.slice(1),e];i.has(e)||(i.add(e),r.push([...t,e]))}}return[]}function bi(e,t,n){return(e.wars||[]).some(e=>e.attacker===t&&e.defender===n||e.attacker===n&&e.defender===t)}function xi(e,t,n){return(e.alliances||[]).some(([e,r])=>e===t&&r===n||e===n&&r===t)}var Si=[{id:`viking_surge`,minYear:1002,maxYear:1005,era:`1002–1005 AD`,icon:`⛵`,kind:`world_event`,title:`The Viking North Sea Surge`,text:`Longships crowd the northern mists as Norse sea-kings raid coasts from England to the Baltic. Norse realms swell with fresh levies, while coastal lords debate whether to pay Danegeld, fortify their harbors, or rally the fyrd.`,onFire(e){for(let t of[`norway`,`denmark`,`sweden`]){let n=e.realms[t];if(n&&!n.eliminated){n.prestige+=60,n.gold+=50;for(let n of Object.values(e.provinces))n.owner===t&&(n.garrison=Math.min(n.maxGarrison+30,n.garrison+25))}}},choices:[{label:`Pay Danegeld (−70g, +25 Prestige, calm coastal lords)`,effect:{gold:-70,prestige:25,factionDelta:-10}},{label:`Fortify Ports & Keeps (−45g, +20 Garrison to all cities, +30 Prestige)`,effect:{gold:-45,prestige:30,garrisonBoost:20}},{label:`Rally the Fyrd & Fight (+50 Prestige, +30 Warband XP, −10 Stress)`,effect:{prestige:50,armyXp:30,stress:-10}}]},{id:`silk_road_boom`,minYear:1015,maxYear:1025,era:`1015–1025 AD`,icon:`🐪`,kind:`world_event`,title:`The Silk Road Boom`,text:`Peace along the caravan oases from Song China through Persia to Constantinople triggers a golden age of overland trade. Merchant caravans across Afro-Eurasia earn +35% gold for the next 5 years!`,onFire(e){e.worldModifiers=e.worldModifiers||{},e.worldModifiers.silkRoadUntilYear=(e.date?.year||1015)+5},choices:[{label:`Invest in Caravanserais (−60g, +2 Capital Tax, +40 Prestige, +35% Caravan Gold)`,effect:{gold:-60,prestige:40,capitalTaxBoost:2}},{label:`Tax Foreign Merchants (+110g, +10 Dread, +35% Caravan Gold)`,effect:{gold:110,dread:10}},{label:`Escort Silk Convoys (+45g, +35 Prestige, +25 Warband XP)`,effect:{gold:45,prestige:35,armyXp:25}}]},{id:`seljuk_rise`,minYear:1035,maxYear:1045,era:`1035–1045 AD`,icon:`🏹`,kind:`world_event`,title:`Rise of the Seljuk Turks`,text:`Swift Turkic horse-archers ride out of the Eurasian steppe into Persia and Anatolia, reshaping the balance of power in the East. Eastern empires must fortify their marches, hire steppe riders, or call upon distant allies.`,onFire(e){for(let t of[`ghaznavids`,`buyids`,`pechenegs`,`kiev`]){let n=e.realms[t];if(!n||n.eliminated)continue;n.prestige+=75;let r=Object.values(e.armies||{}).find(e=>e.realmId===t);if(r&&r.squads.length<8&&I.horse_archers){let e=I.horse_archers;r.squads.push({id:gi(`sq`),typeId:`horse_archers`,soldiers:e.soldiers,maxSoldiers:e.soldiers,xp:35})}}},choices:[{label:`Fortify Eastern Keeps (−60g, +25 Garrison to all cities, +45 Prestige)`,effect:{gold:-60,prestige:45,garrisonBoost:25}},{label:`Hire Steppe Horse Archers (−85g, +1 Horse Archers squad, +30 Prestige)`,effect:{gold:-85,prestige:30,recruitSquad:`horse_archers`}},{label:`Seek Papal & Allied Aid (+60 Prestige, +40 Piety, +15 Same-Faith Opinion)`,effect:{prestige:60,piety:40,sameFaithOpinion:15}}]},{id:`norman_expansion`,minYear:1060,maxYear:1070,era:`1060–1070 AD`,icon:`🛡`,kind:`world_event`,title:`The Norman Expansion`,text:`Ambitious Norman knights sail from northern France toward England, Sicily, and the Mediterranean, carving principalities with lance and mailed destrier. Recruit their lances into your warband or drive back their claims!`,onFire(e){for(let t of[`france`,`england`]){let n=e.realms[t];n&&!n.eliminated&&(n.prestige+=50)}},choices:[{label:`Recruit Norman Heavy Knights (−90g, +1 Heavy Knights squad, +40 Prestige)`,effect:{gold:-90,prestige:40,recruitSquad:`heavy_knights`}},{label:`Repel Norman Claims (+75 Prestige, +35 Warband XP, −10 Stress)`,effect:{prestige:75,armyXp:35,stress:-10}},{label:`Grant Frontier Fiefs (+60g, +25 Renown, −15% Faction Discontent)`,effect:{gold:60,renown:25,factionDelta:-15}}]},{id:`call_to_crusade`,minYear:1090,maxYear:1100,era:`1090–1100 AD`,icon:`✝`,kind:`world_event`,title:`The Call to Crusade & Jihad`,text:`Banners of faith rise across Europe and the Levant as monarchs, pilgrims, and ghazis answer the great call to arms. Pledge your banner for eternal glory and elite zealot squads, or stay home and profit from wartime trade!`,onFire(e){for(let t of Object.values(e.realms||{}))t.eliminated||(t.piety+=40)},choices:[{label:`Pledge Your Banner! (+120 Piety, +120 Prestige, +40 Renown, +1 Elite Squad)`,effect:{piety:120,prestige:120,renown:40,recruitElite:!0}},{label:`Fund Holy Orders (−80g, +90 Piety, +50 Prestige)`,effect:{gold:-80,piety:90,prestige:50}},{label:`Stay Home & Profit from Trade (+160g, −20 Piety, +1 Capital Tax)`,effect:{gold:160,piety:-20,capitalTaxBoost:1}}]}];function Ci(e){if(!e||!e.realms)return e;Array.isArray(e.alliances)||(e.alliances=[]),e.truces&&typeof e.truces==`object`||(e.truces={}),e.allianceMeta&&typeof e.allianceMeta==`object`||(e.allianceMeta={}),Array.isArray(e.firedWorldEvents)||(e.firedWorldEvents=[]),e.worldModifiers&&typeof e.worldModifiers==`object`||(e.worldModifiers={}),Number.isFinite(e.warExhaustion)||(e.warExhaustion=0),Number.isFinite(e.newReignUntilYear)||(e.newReignUntilYear=0),Number.isFinite(e.factionSuppressionUntil)||(e.factionSuppressionUntil=0);for(let t of Object.values(e.realms))t&&t.ruler&&(Number.isFinite(t.ruler.dread)||(t.ruler.dread=15),Number.isFinite(t.ruler.reignStart)||(t.ruler.reignStart=e.date?.year||1e3),Array.isArray(t.lineage)||(t.lineage=[]));let t=e.realms[e.playerRealmId];if(!Array.isArray(e.factions)||!e.factions.length)e.factions=function(e){let t=e?.ruler?.house||`the Crown`;return[{id:`liberty`,icon:`⚖`,name:`Liberty Faction`,leader:`Barons of ${e?.short||`the Realm`}`,desc:`Great vassals demanding lower feudal levies and wider council autonomy.`,power:18},{id:`claimant`,icon:`♛`,name:`Claimant Faction`,leader:`Pretender of House ${t}`,desc:`Ambitious kinsmen and disaffected lords backing a rival claimant to the throne.`,power:14},{id:`peasant`,icon:`🔥`,name:`Peasant & Tax Revolt`,leader:`Village Headmen & Burghers`,desc:`Commoners angered by prolonged wars, harsh dread, and heavy taxation.`,power:10}]}(t);else for(let t of e.factions)Number.isFinite(t.power)||(t.power=15),t.power=Math.max(0,Math.min(100,Math.round(t.power)));return e}function wi(e,t,n,r=3){Ci(e);let i=(e.date?.year||1e3)+r;return e.truces[_i(t,n)]=i,i}function Ti(e,t,n){if(!e?.truces)return 0;let r=e.truces[_i(t,n)]||0;return r>(e.date?.year||1e3)?r:0}function Ei(e,t=e.playerRealmId){let n=[];for(let r of e.wars||[])r.attacker===t&&e.realms[r.defender]&&!e.realms[r.defender].eliminated?n.includes(r.defender)||n.push(r.defender):r.defender===t&&e.realms[r.attacker]&&!e.realms[r.attacker].eliminated&&(n.includes(r.attacker)||n.push(r.attacker));return n}function ea(e,t,n=e.playerRealmId){return xi(e,n,t)?Ei(e,n).some(n=>bi(e,t,n)):!1}function ta(e,t,n=e.playerRealmId){return(e.realms[t]?.relations?.[n]||0)>=50?0:40}function na(e,t,n,r=null){Ci(e);let i=e.realms[t],a=e.realms[n];if(!i||!a||a.eliminated)return{ok:!1,msg:`Ally realm unavailable`};if(!xi(e,t,n))return{ok:!1,msg:`You are not allied with ${a.short}`};let o=Ei(e,t);if(!o.length)return{ok:!1,msg:`You are not currently at war`};let s=r&&o.includes(r)?r:o.find(t=>!bi(e,n,t)&&!Ti(e,n,t));if(!s)return o.some(t=>bi(e,n,t))?{ok:!1,msg:`${a.short} is already fighting alongside you!`}:{ok:!1,msg:`${a.short} is bound by a truce with your enemies`};let c=Ti(e,n,s);if(c)return{ok:!1,msg:`${a.short} respects a truce with ${e.realms[s]?.short} until ${c} AD`};let l=ta(e,n,t);if(i.isPlayer&&i.prestige<l)return{ok:!1,msg:`Need ${l} Prestige to call ${a.short} to war (free at +50 opinion)`};i.isPlayer&&l>0&&(i.prestige=Math.max(0,i.prestige-l));let u=e.realms[s];e.alliances=e.alliances.filter(([e,t])=>!(e===n&&t===s||e===s&&t===n)),a.relations[s]=Math.max(-100,(a.relations[s]||0)-50),u.relations[n]=Math.max(-100,(u.relations[n]||0)-60);let d={id:gi(`war`),attacker:n,defender:s,cb:`Call to Arms`,startYear:e.date.year,warscore:0,alliedWith:t};e.wars.push(d);let f=Object.values(e.armies||{}).filter(e=>e&&e.realmId===n),p=null,m=null;if(f.length&&(p=f[0],m=function(e,t,n){let r=e.provinces[t],i=Object.values(e.provinces).filter(e=>e.owner===n);if(!i.length)return null;if(!r)return i[0];let a=i[0],o=1/0;for(let n of i){let i=yi(e,t,n.id),s=i.length?i.length:Math.hypot(n.x-r.x,n.y-r.y);s<o&&(o=s,a=n)}return a}(e,p.provinceId,s))){let n=yi(e,p.provinceId,m.id);n.length&&(p.path=n,p.targetProvId=n[0],p.moveProgress=0,p.blockading=!1,p._aiTarget=m.id,p.alliedSupportFor=t)}return vi(e,`🎺 ${a.name} answers your Call to Arms against ${u.name}!${m?` Their host marches on ${m.name}.`:``}`),{ok:!0,war:d,allyId:n,enemyId:s,dispatchedArmyId:p?.id||null,targetProvId:m?.id||null,msg:`${a.short} joined your war against ${u.short}!`}}function ra(e,t,n){if(!t||!n||t.realmId===e.playerRealmId||n.owner===e.playerRealmId||!bi(e,t.realmId,n.owner))return;let r=e.realms[t.realmId],i=e.realms[n.owner];if(!r||!i)return;let a=(t.squads||[]).reduce((e,t)=>e+(t.soldiers||0),0),o=Object.values(e.armies||{}).find(e=>e&&e.realmId===n.owner&&e.provinceId===n.id&&e.id!==t.id);if(a>=((n.garrison||60)+(o?o.squads.reduce((e,t)=>e+(t.soldiers||0),0):0))*.72){if(n.garrison=Math.max(0,(n.garrison||60)-Math.round(a*.45)),o)for(let e of o.squads)e.soldiers=Math.max(4,Math.round(e.soldiers*.65));if(n.garrison<=25){let a=i.short;n.owner=t.realmId,n.garrison=Math.max(40,Math.round((n.maxGarrison||80)*.45)),r.prestige+=25,vi(e,`⚔ ${r.short} captured ${n.name} from ${a}!`)}}else{n.garrison=Math.max(20,(n.garrison||60)-Math.round(a*.25));for(let e of t.squads||[])e.soldiers=Math.max(5,Math.round(e.soldiers*.85))}}function ia(e,t,n){Ci(e);let r=e.realms[e.playerRealmId];if(!r)return{ok:!1,msg:`No player realm`};if(n===`coronation`){if((e.newReignUntilYear||0)<=(e.date?.year||1e3))return{ok:!1,msg:`Your reign is already established`};if(r.gold<80)return{ok:!1,msg:`Need 80 Gold to hold a Coronation Feast`};r.gold-=80,r.prestige+=50,r.ruler.stress=Math.max(0,r.ruler.stress-12),e.newReignUntilYear=0;let t=e.factions.find(e=>e.id===`claimant`);return t&&(t.power=Math.max(0,t.power-30)),vi(e,`♛ Held a grand Coronation Feast for ${r.ruler.name} (+50 Prestige, −30% Claimant Faction).`),{ok:!0,msg:`Coronation Feast held! (−30% Claimant Faction, +50 Prestige)`}}let i=e.factions.find(e=>e.id===t);if(!i)return{ok:!1,msg:`Faction not found`};if(n===`concession`)return r.gold<30||r.prestige<25?{ok:!1,msg:`Need 30 Gold & 25 Prestige to grant concessions`}:(r.gold-=30,r.prestige-=25,i.power=Math.max(0,i.power-30),vi(e,`Granted concessions to the ${i.name} (−30% discontent).`),{ok:!0,faction:i,msg:`${i.name} appeased (−30% power)`});if(n===`bribe`)return r.gold<65?{ok:!1,msg:`Need 65 Gold to host a Bribe & Feast`}:(r.gold-=65,i.power=Math.max(0,i.power-35),r.ruler.stress=Math.max(0,r.ruler.stress-5),vi(e,`Hosted a royal feast & bribed leaders of the ${i.name} (−35% discontent).`),{ok:!0,faction:i,msg:`${i.name} calmed by feast & gold (−35% power)`});if(n===`intimidate`){if(r.prestige<20)return{ok:!1,msg:`Need 20 Prestige to intimidate faction leaders`};r.prestige-=20;let t=r.ruler.stats||{martial:10,intrigue:10},n=r.ruler.dread||15,a=Math.min(42,26+Math.floor((t.martial+t.intrigue)*.4+n*.1));return i.power=Math.max(0,i.power-a),r.ruler.dread=Math.min(100,n+12),r.ruler.stress=Math.min(100,(r.ruler.stress||0)+8),vi(e,`Crushed conspirators in the ${i.name} (−${a}% power, +12 Dread).`),{ok:!0,faction:i,msg:`Intimidated ${i.name} (−${a}% power, +12 Dread)`}}return{ok:!1,msg:`Unknown faction action`}}function aa(e,t=`claimant`,n=null){Ci(e);let r=e.factions.find(e=>e.id===t)||e.factions[0];if(!r)return null;r.power=100;let i=e.realms[e.playerRealmId],a=r.id===`claimant`,o={id:`crisis_${r.id}_${e.date.year}`,kind:`crisis`,factionId:r.id,era:a?`SUCCESSION & CLAIMANT CRISIS`:`VASSAL FACTION ULTIMATUM`,icon:a?`♛`:`🔥`,title:a?`Claimant Crisis: ${r.leader}`:`${r.name} Ultimatum!`,text:n||(a?`${r.leader} has rallied rebel banners across ${i.short}, challenging ${i.ruler.name}'s right to rule! Yield costly concessions or crush the pretender's army on the 3D battlefield to cement your reign.`:`The ${r.name} has reached 100% discontent and marched on your royal estates! Buy off their demands or meet the rebel host in 3D battle to restore order.`),choices:[{label:`Negotiate Concession (−90g, −40 Prestige, Faction drops to 25%)`,effect:{gold:-90,prestige:-40,resetFactionId:r.id,resetFactionTo:25}},{label:`⚔ Defeat the Rebel Army in 3D Battle! (Win: +150 Prestige & −50% all factions)`,effect:{launchCrisisBattle:r.id}}]};return e.pendingEvent=o,vi(e,`🔥 ${o.title} erupted in ${i.name}!`),o}function oa(e,t){Ci(e);let n=Si.find(e=>e.id===t);if(!n||e.firedWorldEvents.includes(n.id))return null;e.firedWorldEvents.push(n.id),typeof n.onFire==`function`&&n.onFire(e);let r={id:n.id,kind:`world_event`,era:n.era,icon:n.icon,title:n.title,text:n.text,choices:n.choices.map(e=>({label:e.label,effect:{...e.effect||{}}}))};return e.pendingEvent=r,vi(e,`🌍 [${n.era}] ${n.title}`),r}function sa(e){if(Ci(e),e.pendingEvent||e.pendingBattle)return null;let t=e.date?.year||1e3;for(let n of Si)if(t>=n.minYear&&!e.firedWorldEvents.includes(n.id))return oa(e,n.id);return null}var ca=.6,la={longship:{id:`longship`,name:`Viking Longships`,short:`Longships`,icon:`⛵`,cost:90,ships:3,maxShips:3,speed:1.35,hp:90,raidBonus:1.25,desc:`Fast coastal raiders (+25% raid loot)`},galley:{id:`galley`,name:`War Galleys`,short:`Galleys`,icon:`⛵`,cost:110,ships:4,maxShips:4,speed:1.05,hp:120,raidBonus:1,desc:`Balanced boarding warships`},dromon:{id:`dromon`,name:`Heavy Dromons`,short:`Dromons`,icon:`⛵`,cost:150,ships:5,maxShips:5,speed:.85,hp:165,raidBonus:1.1,desc:`Armored imperial warships (5 ships)`}},ua=new Set(`constantinople.venice.naples.marseille.barcelona.lisbon.london.bristol.rouen.nidaros.oslo.roskilde.sigtuna.alexandria.tunis.tangier.basra.canton.guangzhou.tanjavur.kyoto.aquitaine.valencia.palermo.thessaloniki.antioch.tripoli.aden.hormuz.calicut.fuzhou.hangzhou.hakata`.split(`.`)),da=[{realmId:`byzantium`,shipType:`dromon`,name:`Imperial Dromon Fleet`},{realmId:`norway`,shipType:`longship`,name:`North Sea Longships`},{realmId:`england`,shipType:`galley`,name:`Channel Squadron`},{realmId:`fatimid`,shipType:`galley`,name:`Alexandrian Fleet`},{realmId:`chola`,shipType:`dromon`,name:`Chola Armada`},{realmId:`song`,shipType:`galley`,name:`Grand Imperial Fleet`}];function fa(e){return e+`_`+Math.random().toString(36).slice(2,8)}function pa(e,t){let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],r=e.date||{year:1e3,month:1,day:1},i=`${n[(r.month||1)-1]||`Jan`} ${r.day||1}, ${r.year||1e3} AD`;e.chronicle=e.chronicle||[],e.chronicle.unshift({date:i,text:t}),e.chronicle.length>40&&(e.chronicle.length=40)}function ma(e,t){for(let n of[24,34,46])for(let r=0;r<16;r++){let i=r/16*Math.PI*2,a=e+Math.cos(i)*n,o=t+Math.sin(i)*n;if(!Te(a,o))return{nearWater:!0,waterX:Math.round(a),waterY:Math.round(o)}}return{nearWater:!1,waterX:e,waterY:t+18}}function ha(e){if(e?.provinces)for(let t of Object.values(e.provinces)){let e=ma(t.x,t.y);t.isPort=t.kind===`port`||ua.has(t.id)||e.nearWater,t.waterX=e.waterX,t.waterY=e.waterY,t.blockaded===void 0&&(t.blockaded=!1)}}function ga(e){let t=[];return e.x<=720&&e.y<=430&&t.push(`atlantic_north`),e.x>=350&&e.x<=980&&e.y>=340&&e.y<=575&&t.push(`mediterranean`),e.x>=870&&e.x<=1650&&e.y>=510&&t.push(`indian_ocean`),e.x>=1480&&e.y>=260&&t.push(`east_china`),t.length||t.push(`mediterranean`),t}function _a(e,t=e?.playerRealmId){return Object.values(e?.fleets||{}).filter(e=>e&&e.realmId===t)}function va(e,t){if(!t)return e.selectedFleetId=null,{ok:!0};let n=e.fleets?.[t];return!n||n.realmId!==e.playerRealmId?{ok:!1,msg:`Not one of your fleets`}:(e.selectedFleetId=t,{ok:!0,fleet:n})}function ya(e){if(e?.provinces){for(let t of Object.values(e.provinces))t.blockaded=!1;for(let t of Object.values(e.fleets||{})){if(!t||!t.blockading||t.movingTo)continue;let n=e.provinces[t.provId];n&&n.isPort&&n.owner!==t.realmId?n.blockaded=!0:t.blockading=!1}}}function ba(e){if(e){if(ha(e),e.fleets&&typeof e.fleets==`object`||(e.fleets={}),e.raidCooldowns&&typeof e.raidCooldowns==`object`||(e.raidCooldowns={}),e.selectedFleetId===void 0&&(e.selectedFleetId=null),!e._navalSeeded){e._navalSeeded=!0;for(let t of da){if(t.realmId===e.playerRealmId)continue;let n=e.realms[t.realmId];if(!n||n.eliminated||_a(e,t.realmId).length)continue;let r=Object.values(e.provinces).find(e=>e.owner===t.realmId&&e.isPort);if(!r)continue;let i=la[t.shipType]||la.galley,a=fa(`flt`);e.fleets[a]={id:a,realmId:t.realmId,name:t.name,shipType:i.id,ships:i.ships,maxShips:i.maxShips,provId:r.id,movingTo:null,seaPath:[],progress:0,x:r.waterX,y:r.waterY,embarkedArmyId:null,blockading:!1,hp:i.hp,maxHp:i.hp}}}for(let t of Object.values(e.fleets)){let n=e.provinces[t.provId];n?(Number.isFinite(t.x)&&Number.isFinite(t.y)||(t.x=n.waterX??n.x,t.y=n.waterY??n.y),Array.isArray(t.seaPath)||(t.seaPath=[]),t.embarkedArmyId&&!e.armies[t.embarkedArmyId]&&(t.embarkedArmyId=null)):delete e.fleets[t.id]}ya(e)}}function xa(e,t,n,r=`galley`){ba(e);let i=e.realms[t],a=e.provinces[n],o=la[r]||la.galley;if(!i||!a)return{ok:!1,msg:`Invalid realm or port`};if(a.owner!==t)return{ok:!1,msg:`You must own this coastal port`};if(!a.isPort)return{ok:!1,msg:`${a.name} is not a coastal port`};let s=_a(e,t),c=t===e.playerRealmId?3:2;if(s.length>=c)return{ok:!1,msg:`Fleet limit reached (${c}/${c})`};let l=Math.round(o.cost*(gr(e,t).fleetCostMul||1));if(i.gold<l)return{ok:!1,msg:`Need ${l}g to build ${o.name}`};i.gold-=l;let u=fa(`flt`),d={id:u,realmId:t,name:`${a.name} ${o.short}`,shipType:o.id,ships:o.ships,maxShips:o.maxShips,provId:a.id,movingTo:null,seaPath:[],progress:0,x:a.waterX??a.x,y:a.waterY??a.y,embarkedArmyId:null,blockading:!1,hp:o.hp,maxHp:o.hp};e.fleets[u]=d,t===e.playerRealmId&&(e.selectedFleetId=u);let f=`Launched ${d.name} (${o.ships} ships) at ${a.name}!`;return pa(e,`⚓ ${f}`),{ok:!0,fleet:d,msg:f}}function Sa(e,t,n){ba(e);let r=e.fleets[t],i=e.provinces[n];if(!r||!i)return{ok:!1,msg:`Invalid fleet or destination`};if(!i.isPort)return{ok:!1,msg:`${i.name} is not a coastal port`};if(r.provId===n&&!r.movingTo)return{ok:!1,msg:`Fleet is already at this port`};let a=function(e,t,n){if(t===n)return[];let r=e.provinces[t],i=e.provinces[n];if(!r?.isPort||!i?.isPort)return[];let a=function(e){ha(e);let t=Object.values(e.provinces).filter(e=>e.isPort),n={};for(let e of t)n[e.id]=new Set;for(let e of t){let r=ga(e),i=[];for(let n of t){if(e.id===n.id)continue;let t=ga(n);if(!r.some(e=>t.includes(e)))continue;let a=Math.hypot(e.x-n.x,e.y-n.y);a<=440&&i.push({id:n.id,d:a})}i.sort((e,t)=>e.d-t.d);for(let t of i.slice(0,6))n[e.id].add(t.id),n[t.id].add(e.id)}for(let[e,t]of[[`lisbon`,`tangier`],[`tangier`,`barcelona`],[`barcelona`,`marseille`],[`marseille`,`naples`],[`naples`,`venice`],[`naples`,`tunis`],[`venice`,`constantinople`],[`constantinople`,`alexandria`],[`alexandria`,`basra`],[`basra`,`tanjavur`],[`tanjavur`,`canton`],[`canton`,`kyoto`],[`london`,`rouen`],[`london`,`oslo`],[`oslo`,`nidaros`],[`bristol`,`aquitaine`],[`aquitaine`,`lisbon`]])n[e]&&n[t]&&(n[e].add(t),n[t].add(e));let r={};for(let[e,t]of Object.entries(n))r[e]=[...t];return r}(e),o=[[t]],s=new Set([t]);for(;o.length;){let e=o.shift(),t=e[e.length-1];for(let r of a[t]||[]){if(r===n)return[...e.slice(1),r];s.has(r)||(s.add(r),o.push([...e,r]))}}return[n]}(e,r.provId,n);return a.length?(r.blockading=!1,r.seaPath=a,r.movingTo=a[0],r.progress=0,ya(e),{ok:!0,path:a,msg:`${r.name} setting sail for ${i.name}`}):{ok:!1,msg:`No sea route available`}}function Ca(e,t,n){ba(e);let r=e.fleets[t],i=e.armies[n];if(!r||!i)return{ok:!1,msg:`Fleet or army not found`};if(r.realmId!==i.realmId)return{ok:!1,msg:`Cannot embark foreign army`};if(i.isVassal)return{ok:!1,msg:`Cannot embark vassal banner armies`};if(r.embarkedArmyId)return{ok:!1,msg:`Fleet already carries an embarked army`};if(r.movingTo)return{ok:!1,msg:`Fleet must be docked at port to embark`};if(r.provId!==i.provinceId)return{ok:!1,msg:`Army must be stationed at the same port`};let a=e.provinces[r.provId];if(!a||a.owner!==r.realmId)return{ok:!1,msg:`Must embark at a friendly port`};r.embarkedArmyId=i.id,i.embarkedFleetId=r.id,i.path=[],i.targetProvId=null,i.blockading=!1;let o=`${i.name} embarked aboard ${r.name} at ${a.name}!`;return pa(e,`⛵ ${o}`),{ok:!0,fleet:r,army:i,msg:o}}function wa(e,t){ba(e);let n=e.fleets[t];if(!n||!n.embarkedArmyId)return{ok:!1,msg:`No army embarked on this fleet`};let r=e.armies[n.embarkedArmyId],i=e.provinces[n.provId];return!i||i.owner!==n.realmId?{ok:!1,msg:`Use Amphibious Invasion for enemy ports`}:(n.embarkedArmyId=null,r&&(r.embarkedFleetId=null,r.provinceId=i.id,r.x=i.x,r.y=i.y),{ok:!0,fleet:n,army:r,msg:`Disembarked ${r?.name||`army`} at ${i.name}`})}function Ta(e,t,n,r){ba(e);let i=e.fleets[t];if(!i)return{ok:!1,msg:`Fleet not found`};let a=n||i.provId,o=e.provinces[a];if(!o||!o.isPort)return{ok:!1,msg:`Target must be a coastal port`};if(i.provId!==a||i.movingTo)return{ok:!1,msg:`Fleet must be at the target port to raid`};if(o.owner===i.realmId)return{ok:!1,msg:`Cannot raid your own port`};if(r&&!r(e,i.realmId,o.owner))return{ok:!1,msg:`Must be at war with this realm to conduct a coastal raid`};if((e.raidCooldowns?.[a]||0)>0)return{ok:!1,msg:`${o.name} was recently raided (cooldown active)`};let s=la[i.shipType]||la.galley,c=gr(e,i.realmId).raidLootMul||1,l=(35+(o.tax||6)*4+i.ships*8)*(s.raidBonus||1)*c,u=Math.round(Math.max(45,Math.min(140,l))),d=10+i.ships*3,f=e.realms[i.realmId];f&&(f.gold+=u),o.garrison=Math.max(20,(o.garrison||60)-d),e.raidCooldowns[a]=1;let p=`Coastal Raid on ${o.name}! Plundered +${u}g (-${d} garrison)`;return pa(e,`🔥 ${p}.`),{ok:!0,loot:u,garDmg:d,msg:p}}function Ea(e,t,n){ba(e);let r=e.fleets[t];if(!r)return{ok:!1,msg:`Fleet not found`};let i=e.provinces[r.provId];if(!i||!i.isPort)return{ok:!1,msg:`Must be at a coastal port`};if(r.movingTo)return{ok:!1,msg:`Fleet must stop sailing to blockade`};if(i.owner===r.realmId)return{ok:!1,msg:`Cannot blockade your own port`};if(n&&!n(e,r.realmId,i.owner))return{ok:!1,msg:`Must be at war to blockade an enemy port`};r.blockading=!r.blockading,ya(e);let a=r.blockading?`${r.name} is blockading ${i.name} (-60% tax, -15 garrison/mo)!`:`${r.name} lifted the blockade of ${i.name}.`;return pa(e,`⚓ ${a}`),{ok:!0,blockading:r.blockading,msg:a}}function eo(e,t,n,r){ba(e);let i=e.fleets[t];if(!i||!i.embarkedArmyId)return{ok:!1,msg:`Fleet has no embarked army`};let a=e.armies[i.embarkedArmyId],o=n||i.provId,s=e.provinces[o];if(!a||!s||!s.isPort)return{ok:!1,msg:`Invalid amphibious target`};if(i.provId!==o||i.movingTo)return{ok:!1,msg:`Sail the fleet to the enemy port first`};if(s.owner===i.realmId)return{ok:!1,msg:`Cannot invade your own port`};if(r&&!r(e,i.realmId,s.owner))return{ok:!1,msg:`Declare war before launching an amphibious invasion`};i.embarkedArmyId=null,a.embarkedFleetId=null,a.provinceId=s.id,a.x=s.x,a.y=s.y,a.path=[],a.targetProvId=null;let c=Object.values(e.armies).find(e=>e.realmId===s.owner&&e.provinceId===s.id&&!e.embarkedFleetId);return e.pendingBattle={playerArmyId:a.id,provinceId:s.id,biome:s.biome||`mediterranean`,siege:!0,amphibious:!0,playerRealmId:e.playerRealmId,enemyRealmId:s.owner,enemyArmyId:c?c.id:null},pa(e,`⚔ Amphibious Assault! ${a.name} stormed the beaches of ${s.name}!`),{ok:!0,battle:e.pendingBattle,msg:`Amphibious assault launched on ${s.name}!`}}function to(e,t){if(!t)return[];if(t.embarkedArmyId&&e.armies[t.embarkedArmyId])return e.armies[t.embarkedArmyId].squads.map(e=>({campaignSquadId:e.id,typeId:e.typeId,soldiers:e.soldiers,maxSoldiers:e.maxSoldiers}));let n=dt(e.realms[t.realmId]),r=n.find(e=>!I[e]?.mounted&&I[e]?.role!==`ranged`)||`feudal_levy`,i=n.find(e=>(I[e]?.range||0)>0)||`longbowmen`,a=[...n].reverse().find(e=>!I[e]?.mounted)||r,o=Math.max(2,Math.min(4,Math.round((t.ships||3)*.85)));return(o>=4?[a,r,i,r]:o===3?[a,r,i]:[r,i]).map(e=>{let t=I[e]||I.feudal_levy,n=Math.max(8,Math.round(t.soldiers*.8));return{typeId:t.id,soldiers:n,maxSoldiers:t.soldiers}})}function no(e,t,n){let r=e.fleets[t],i=e.fleets[n];return!r||!i?null:(r.movingTo=null,r.seaPath=[],i.movingTo=null,i.seaPath=[],e.pendingBattle={naval:!0,playerFleetId:r.id,enemyFleetId:i.id,playerArmyId:r.embarkedArmyId||null,provinceId:r.provId,biome:`sea`,playerRealmId:e.playerRealmId,enemyRealmId:i.realmId,playerShips:r.ships,enemyShips:i.ships},e.pendingBattle)}var ro=[{id:`joust`,title:`Event I — The Grand Joust`,icon:`🏇`,desc:`Lances splinter down the tilt-yard before cheering lords and foreign envoys. Choose your riding tactic:`,choices:[{id:`couch_lance`,label:`⚡ Couch Lance Full Charge`,hint:`High glory & gold prize (Martial-weighted)`,goldWin:55,prestigeWin:55,loyaltyWin:4,baseOdds:58,martialWeight:2.2},{id:`shield_counter`,label:`🛡 Steady Shield Counter`,hint:`Reliable defense & steady prestige`,goldWin:40,prestigeWin:42,loyaltyWin:5,baseOdds:74,martialWeight:1.4},{id:`feint_unhorse`,label:`🎯 Feint & Unhorse`,hint:`Cunning strike (Martial + Prowess)`,goldWin:48,prestigeWin:50,loyaltyWin:4,baseOdds:64,martialWeight:1.8}]},{id:`melee`,title:`Event II — The Grand Melee`,icon:`⚔`,desc:`Forty armored knights clash in the tourney lists with blunted steel. How do you command the field?`,choices:[{id:`lead_vanguard`,label:`🔥 Lead the Vanguard`,hint:`Massive prestige & renown on victory`,goldWin:50,prestigeWin:60,loyaltyWin:5,baseOdds:56,martialWeight:2.1},{id:`hold_flank`,label:`🛡 Hold the Flank`,hint:`Disciplined win & strong vassal respect`,goldWin:35,prestigeWin:45,loyaltyWin:7,baseOdds:72,martialWeight:1.5},{id:`command_rear`,label:`👑 Command from the Rear`,hint:`Safe tactical victory & -10 Stress`,goldWin:25,prestigeWin:35,loyaltyWin:6,baseOdds:82,martialWeight:1,stressRelief:10}]},{id:`archery_court`,title:`Event III — Archery & Courtly Games`,icon:`🏹`,desc:`The final day celebrates marksmanship, heraldry, and royal patronage across the pavilion grounds:`,choices:[{id:`marksman_bout`,label:`🏹 Enter the Marksman's Bout`,hint:`Richest gold purse & personal glory`,goldWin:65,prestigeWin:55,loyaltyWin:3,baseOdds:66,martialWeight:1.6},{id:`sponsor_vassal`,label:`⚜ Sponsor a Vassal Champion`,hint:`Huge Vassal Loyalty & Liberty Faction drop`,goldWin:25,prestigeWin:40,loyaltyWin:9,baseOdds:84,martialWeight:.8,factionDrop:10},{id:`courtly_banquet`,label:`🍷 Hold Courtly Banquet`,hint:`Guaranteed Prestige, Vassal Loyalty & -12 Stress`,goldWin:15,prestigeWin:48,loyaltyWin:7,baseOdds:92,martialWeight:.5,stressRelief:12}]}],io=[{id:`jousting_victor`,name:`Jousting Victor`,icon:`🏇`,desc:`+15% Cavalry charge & tourney renown`},{id:`tourney_legend`,name:`Tourney Legend`,icon:`🏆`,desc:`Beloved by vassals (+15 starting vassal loyalty)`},{id:`blade_master`,name:`Blade Master`,icon:`⚔`,desc:`Deadly duel & vanguard commander`}],ao=[`Roland`,`Geoffrey`,`Sigurd`,`Nikephoros`,`Tariq`,`Rodrigo`,`Lancelot`,`Kieran`,`Wulfgar`,`Bela`,`Arjun`,`Takeshi`],oo=[`the Unbroken`,`Ironlance`,`of the Silver Shield`,`the Lion-Crested`,`Blackblade`,`the Valiant`,`Goldspur`,`Stormbreaker`],so=1;function co(e){return`${e}_${so++}_${Math.floor(Math.random()*9999)}`}function lo(e,t){if(!e?.chronicle)return;let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],r=e.date||{year:1e3,month:1,day:1};e.chronicle.unshift({date:`${n[(r.month-1)%12]} ${r.day}, ${r.year} AD`,text:t}),e.chronicle.length>40&&(e.chronicle.length=40)}function uo(e){e&&typeof e==`object`&&(Number.isFinite(e.tournamentsWon)||(e.tournamentsWon=0),Array.isArray(e.tournamentChampions)||(e.tournamentChampions=[]),e.lastTournamentYear===void 0&&(e.lastTournamentYear=null),e.activeTournament===void 0&&(e.activeTournament=null))}function fo(e){uo(e);let t=e.realms?.[e.playerRealmId];if(!t)return{ok:!1,reason:`No player realm`};if((e.wars||[]).some(e=>e.attacker===t.id||e.defender===t.id))return{ok:!1,reason:`Cannot host a Grand Tournament while at war`};let n=e.date?.year||1e3;return e.lastTournamentYear!==null&&n-e.lastTournamentYear<3?{ok:!1,reason:`Tournament cooldown (${3-(n-e.lastTournamentYear)}y remaining)`}:t.gold<140?{ok:!1,reason:`Need 140 Gold to host a Grand Tournament`}:e.activeTournament?{ok:!1,reason:`A Grand Tournament is already underway`}:{ok:!0}}function po(e){let t=fo(e);if(!t.ok)return{ok:!1,msg:t.reason};let n=e.realms[e.playerRealmId];return n.gold-=140,e.lastTournamentYear=e.date?.year||1e3,e.activeTournament={id:co(`tourn`),year:e.date?.year||1e3,roundIndex:0,roundsWon:0,goldPrize:0,prestigeGain:0,vassalLoyaltyGain:0,stressRelief:0,extraFactionDrop:0,log:[],champion:function(e){let t=(e.tournamentChampions.length+(e.date?.year||1e3))%ao.length,n=(e.tournamentChampions.length*3+(e.date?.month||1))%oo.length,r=io[e.tournamentChampions.length%io.length],i=14+(e.tournamentChampions.length*2+(e.date?.day||1))%5;return{id:co(`champ`),name:`Sir ${ao[t]} ${oo[n]}`,martial:i,prowess:Math.min(20,i+2),trait:r.id,traitName:r.name,traitIcon:r.icon,traitDesc:r.desc,year:e.date?.year||1e3,recruited:!1,assignedAs:null,availableAsVassal:!1}}(e),completed:!1},lo(e,`🏆 Proclaimed a Grand Tournament at the royal court (-140g)!`),{ok:!0,tournament:e.activeTournament}}function mo(e,t){uo(e);let n=e.activeTournament;if(!n||n.completed)return{ok:!1,msg:`No active tournament round`};let r=ro[n.roundIndex];if(!r)return{ok:!1,msg:`Tournament rounds finished`};let i=r.choices.find(e=>e.id===t)||r.choices[0],a=e.realms[e.playerRealmId],o=gr(e,a.id),s=(a.ruler?.stats?.martial||10)+o.martial,c=Math.max(0,...(a.courtiers||[]).map(e=>e.stats?.martial||0)),l=Math.max(s,Math.round((s+c)*.55)),u=Math.min(95,Math.max(35,Math.round(i.baseOdds+(l-10)*i.martialWeight))),d=Math.random()*100<u,f=d?i.goldWin:Math.round(i.goldWin*.35),p=Math.round((d?i.prestigeWin:Math.round(i.prestigeWin*.55))*(1+o.prestigeMul)),m=d?i.loyaltyWin:Math.max(3,Math.round(i.loyaltyWin*.65));d&&(n.roundsWon+=1),n.goldPrize+=f,n.prestigeGain+=p,n.vassalLoyaltyGain+=m,i.stressRelief&&(n.stressRelief+=i.stressRelief),i.factionDrop&&(n.extraFactionDrop+=i.factionDrop);let h=d?`Victory in ${r.title}! (${i.label}) — +${f}g, +${p} Prestige, +${m} Vassal Loyalty.`:`Hard-fought runner-up in ${r.title} (${i.label}) — +${f}g, +${p} Prestige, +${m} Vassal Loyalty.`;return n.log.push({eventId:r.id,title:r.title,choice:i.label,won:d,odds:u,gold:f,prestige:p,loyalty:m,text:h}),n.roundIndex+=1,n.roundIndex>=ro.length&&(n.prestigeGain=Math.max(80,Math.min(180,n.prestigeGain)),n.vassalLoyaltyGain=Math.max(12,Math.min(20,n.vassalLoyaltyGain)),n.completed=!0),{ok:!0,won:d,entry:n.log[n.log.length-1],tournament:n}}function ho(e,t=`commander`){uo(e);let n=e.activeTournament;if(!n||!n.completed)return{ok:!1,msg:`Finish all 3 tournament events first`};let r=e.realms[e.playerRealmId];r.gold+=n.goldPrize,r.prestige+=n.prestigeGain,r.renown+=30+n.roundsWon*10,r.ruler.stress=Math.max(0,(r.ruler.stress||0)-(8+n.stressRelief));for(let t of Object.values(e.vassals||{}))t&&t.realmId===r.id&&(t.loyalty=Math.min(100,(t.loyalty||65)+n.vassalLoyaltyGain));let i=(e.factions||[]).find(e=>e.id===`liberty`);i&&(i.power=Math.max(0,(i.power||0)-(16+n.extraFactionDrop))),n.roundsWon>=2&&(e.tournamentsWon+=1);let a=``,o=n.champion;o&&(t===`commander`||t===`vassal`)?(o.recruited=!0,o.assignedAs=t,o.availableAsVassal=t===`vassal`,e.tournamentChampions.unshift(o),r.courtiers.push({id:o.id,name:o.name,age:26,culture:r.culture,stats:{diplomacy:10,martial:o.martial,stewardship:10,intrigue:9,prowess:o.prowess},isKnight:!0,councilRole:null,tournamentTrait:o.traitName}),a=t===`vassal`?` ${o.name} (Martial ${o.martial}, ${o.traitName}) joined as a Loyal Vassal candidate!`:` ${o.name} (Martial ${o.martial}, ${o.traitName}) joined as an Elite Army Commander!`):(r.prestige+=25,a=` Awarded an extra +25 Prestige.`);let s=`🏆 Grand Tournament concluded! Won ${n.roundsWon}/3 events: +${n.goldPrize}g, +${n.prestigeGain} Prestige, +${n.vassalLoyaltyGain} Vassal Loyalty.${a}`;return lo(e,s),e.activeTournament=null,{ok:!0,roundsWon:n.roundsWon,goldPrize:n.goldPrize,prestigeGain:n.prestigeGain,vassalLoyaltyGain:n.vassalLoyaltyGain,champion:o,msg:s}}var go=[{id:`varangian_free`,name:`Varangian Free Company`,captain:`Harald Iron-Axe`,martial:16,color:`#2c5aa0`,region:`Byzantium & Baltic`,homeProvId:`constantinople`,hireCost:190,upkeep:32,contractMonths:12,desc:`Nordic heavy axe elite forged in imperial guard service.`,roster:[`varangian_guard`,`varangian_guard`,`huscarl`,`norse_archer`]},{id:`catalan_company`,name:`Great Catalan Company`,captain:`Roger de Flor`,martial:17,color:`#c43e2b`,region:`Iberia & Mediterranean`,homeProvId:`barcelona`,hireCost:200,upkeep:34,contractMonths:12,desc:`Hardened Almogavar foot, heavy crossbows, and shock lancers.`,roster:[`men_at_arms`,`men_at_arms`,`song_crossbow`,`feudal_lancer`]},{id:`white_company`,name:`White Company of Lombardy`,captain:`Sir John Hawkwood`,martial:16,color:`#d8d4c5`,region:`Italy & Alps`,homeProvId:`milan`,hireCost:215,upkeep:36,contractMonths:12,desc:`Disciplined Italian free lances combining heavy knights & longbows.`,roster:[`heavy_knight`,`feudal_lancer`,`men_at_arms`,`longbowmen`]},{id:`golden_steppe`,name:`Golden Steppe Riders`,captain:`Subutai the Swift`,martial:15,color:`#d99b26`,region:`Pontic Steppe`,homeProvId:`itil`,hireCost:150,upkeep:24,contractMonths:12,desc:`Fast horse archers and armored steppe lancers.`,roster:[`steppe_rider`,`steppe_rider`,`tarkhan`,`steppe_lancer`]},{id:`ghazi_raiders`,name:`Ghazi Desert Raiders`,captain:`Tariq al-Asad`,martial:15,color:`#2f8c5a`,region:`Levant & Arabia`,homeProvId:`damascus`,hireCost:140,upkeep:22,contractMonths:12,desc:`Swift desert lancers, Mamluk heavy horse, and composite archers.`,roster:[`mamluk`,`desert_lancer`,`desert_lancer`,`composite_archer`]},{id:`swiss_pikemen`,name:`Swiss Alpine Pikemen`,captain:`Ulrich von Bern`,martial:15,color:`#b52b3a`,region:`Alps & Rhineland`,homeProvId:`aachen`,hireCost:160,upkeep:26,contractMonths:12,desc:`Unbreakable anti-cavalry pike squares & heavy foot.`,roster:[`chola_pike`,`chola_pike`,`men_at_arms`,`longbowmen`]},{id:`maghreb_corsairs`,name:`Maghreb Corsair Band`,captain:`Yusuf al-Bahri`,martial:14,color:`#7d3f98`,region:`Maghreb Coast`,homeProvId:`tunis`,hireCost:115,upkeep:18,contractMonths:12,desc:`Affordable coastal raiders, skirmishers, and light horse.`,roster:[`desert_spear`,`desert_spear`,`composite_archer`,`desert_lancer`]}],_o=1;function vo(e){return`${e}_${_o++}_${Math.floor(Math.random()*9999)}`}function yo(e,t){if(!e?.chronicle)return;let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],r=e.date||{year:1e3,month:1,day:1};e.chronicle.unshift({date:`${n[(r.month-1)%12]} ${r.day}, ${r.year} AD`,text:t}),e.chronicle.length>40&&(e.chronicle.length=40)}function bo(e){return go.find(t=>t.id===e)||null}function xo(e){if(e&&typeof e==`object`){e.mercenaries&&typeof e.mercenaries==`object`||(e.mercenaries={});for(let t of go)if(!e.mercenaries[t.id])e.mercenaries[t.id]={id:t.id,hiredBy:null,armyId:null,monthsLeft:0,unpaidMonths:0,awaitingRenewal:!1,mutinied:!1};else{let n=e.mercenaries[t.id];n.hiredBy&&(!e.realms?.[n.hiredBy]||n.armyId&&!e.armies?.[n.armyId])&&(n.hiredBy=null,n.armyId=null,n.monthsLeft=0,n.unpaidMonths=0,n.awaitingRenewal=!1)}}}function So(e,t,n=e?.playerRealmId){let r=bo(t);if(!r)return 999;let i=gr(e,n);return Math.round(r.hireCost*(i.mercHireMul||1))}function Co(e,t=e?.playerRealmId){return xo(e),Object.values(e.mercenaries).filter(n=>n.hiredBy===t&&n.armyId&&e.armies?.[n.armyId])}function wo(e,t,n=e?.playerRealmId){xo(e);let r=bo(t),i=e.mercenaries[t],a=e.realms?.[n];if(!r||!i||!a)return{ok:!1,msg:`Mercenary company not found`};if(i.hiredBy){let t=e.realms?.[i.hiredBy];return{ok:!1,msg:`${r.name} is currently contracted to ${t?.short||i.hiredBy}`}}let o=So(e,t,n);if(a.gold<o)return{ok:!1,msg:`Need ${o} Gold to hire ${r.name}`};let s=function(e,t){let n=Object.values(e.provinces||{}).filter(e=>e.owner===t);return n.find(e=>e.capital)||n[0]||null}(e,n);if(!s)return{ok:!1,msg:`No friendly city to muster mercenaries`};a.gold-=o;let c=vo(`merc_army`),l={id:c,realmId:n,name:r.name,provinceId:s.id,x:s.x,y:s.y,targetProvId:null,path:[],moveProgress:0,royal:!1,order:50+go.findIndex(e=>e.id===t),isMercenary:!0,mercCompanyId:r.id,mercBanner:r.color,commander:{key:`merc:${r.id}`,name:r.captain,role:`Mercenary Captain`,martial:r.martial,bonusLabel:`+${r.martial}% morale & attack`},squads:r.roster.map(e=>{let t=I[e]||I.men_at_arms;return{id:vo(`msq`),typeId:t.id,soldiers:t.soldiers,maxSoldiers:t.soldiers,xp:35}})};return e.armies[c]=l,i.hiredBy=n,i.armyId=c,i.monthsLeft=r.contractMonths,i.unpaidMonths=0,i.awaitingRenewal=!1,i.mutinied=!1,n===e.playerRealmId&&(e.selectedArmyId=c),yo(e,`💰 ${a.short} hired ${r.name} under ${r.captain} (-${o}g, ${r.upkeep}g/mo for ${r.contractMonths} mo)!`),{ok:!0,army:l,company:i,cost:o,msg:`Hired ${r.name} at ${s.name}!`}}function To(e,t,n=e?.playerRealmId){xo(e);let r=bo(t),i=e.mercenaries[t],a=e.realms?.[n];if(!r||!i||!a||i.hiredBy!==n)return{ok:!1,msg:`Company is not in your employ`};let o=Math.round(So(e,t,n)*.5);return a.gold<o?{ok:!1,msg:`Need ${o} Gold to renew ${r.name}`}:(a.gold-=o,i.monthsLeft+=r.contractMonths,i.unpaidMonths=0,i.awaitingRenewal=!1,yo(e,`💰 Renewed contract with ${r.name} for +${r.contractMonths} months (-${o}g).`),{ok:!0,renewCost:o,monthsLeft:i.monthsLeft,msg:`Renewed ${r.name} (+${r.contractMonths} mo)`})}function Eo(e,t,n=e?.playerRealmId){xo(e);let r=bo(t),i=e.mercenaries[t];if(!r||!i||i.hiredBy!==n)return{ok:!1,msg:`Company is not in your employ`};if(i.armyId&&e.armies?.[i.armyId]){let t=e.selectedArmyId===i.armyId;if(delete e.armies[i.armyId],t){let t=Object.values(e.armies).find(e=>e.realmId===n&&!e.isVassal);e.selectedArmyId=t?t.id:null}}return i.hiredBy=null,i.armyId=null,i.monthsLeft=0,i.unpaidMonths=0,i.awaitingRenewal=!1,yo(e,`Dismissed ${r.name} cleanly from service.`),{ok:!0,msg:`Dismissed ${r.name}`}}function es(e,t,n,r=new Set){xo(e);let i=[];for(let t of Object.values(e.mercenaries)){if(!t.hiredBy)continue;let a=bo(t.id),o=e.realms?.[t.hiredBy],s=t.armyId?e.armies?.[t.armyId]:null;if(!a||!o||!s)t.hiredBy=null,t.armyId=null,t.monthsLeft=0,t.unpaidMonths=0,t.awaitingRenewal=!1;else{if(r.has(o.id)||o.gold<0){if(t.unpaidMonths+=1,t.unpaidMonths===1){let t=`⚠️ ${a.name} went unpaid! Restore your treasury or they will MUTINY next month!`;yo(e,t),o.id===e.playerRealmId&&i.push(t)}else if(t.unpaidMonths>=2){let r=(e.wars||[]).find(e=>e.attacker===o.id||e.defender===o.id),c=r?r.attacker===o.id?r.defender:r.attacker:null,l=c?e.realms?.[c]:null;if(t.mutinied=!0,l&&!l.eliminated){if(s.realmId=c,s.path=[],s.targetProvId=null,t.hiredBy=c,t.monthsLeft=6,t.unpaidMonths=0,t.awaitingRenewal=!1,e.selectedArmyId===s.id&&o.id===e.playerRealmId){let t=Object.values(e.armies).find(t=>t.realmId===e.playerRealmId&&!t.isVassal);e.selectedArmyId=t?t.id:null}let r=Object.values(e.provinces).find(e=>e.owner===o.id);r&&n&&n(e,s.id,r.id);let u=`💀 MUTINY! ${a.name} flipped sides and defected to ${l.name} over unpaid wages!`;yo(e,u),o.id===e.playerRealmId&&i.push(u)}else{let n=Math.min(45,Math.max(0,Math.round(o.gold)));if(o.gold=Math.max(0,o.gold-n),e.selectedArmyId===s.id){let t=Object.values(e.armies).find(e=>e.realmId===o.id&&!e.isVassal&&e.id!==s.id);e.selectedArmyId=t?t.id:null}delete e.armies[s.id],t.hiredBy=null,t.armyId=null,t.monthsLeft=0,t.unpaidMonths=0,t.awaitingRenewal=!1;let r=`💀 MUTINY! ${a.name} deserted over unpaid wages${n?` (plundered ${n}g)`:``}!`;yo(e,r),o.id===e.playerRealmId&&i.push(r)}continue}}else t.unpaidMonths=0;if(t.monthsLeft>0){if(--t.monthsLeft,t.monthsLeft===0){if(o.id===e.playerRealmId){t.awaitingRenewal=!0;let n=`📜 Contract expired for ${a.name} — Renew or Dismiss in Warband → Mercenaries!`;yo(e,n),i.push(n)}else(e.wars||[]).some(e=>e.attacker===o.id||e.defender===o.id)&&o.gold>=a.hireCost?To(e,a.id,o.id):Eo(e,a.id,o.id)}}else t.awaitingRenewal&&Eo(e,a.id,o.id)}}let a=go.filter(t=>!e.mercenaries[t.id]?.hiredBy);if(a.length>0){for(let t of Object.values(e.realms||{}))if(!(t.isPlayer||t.eliminated||t.gold<320)&&(e.wars||[]).some(e=>e.attacker===t.id||e.defender===t.id)&&!Object.values(e.mercenaries).some(e=>e.hiredBy===t.id)&&Math.random()<.12){let n=a.find(e=>t.gold>=e.hireCost+100);if(n){wo(e,n.id,t.id);break}}}return i}var ts=`crown_and_banner_v1_save`,ns=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],rs=1,is=(e=`id`)=>`${e}_${rs++}_${Math.floor(Math.random()*9999)}`;function as(e){return e[Math.floor(Math.random()*e.length)]}function os(e){return`${ns[(e.month-1)%12]} ${e.day}, ${e.year} AD`}function ss(e){let t={...e.stats};for(let n of e.traits||[]){let e=cc[n];if(e&&e.mods)for(let[n,r]of Object.entries(e.mods))t[n]=Math.max(1,(t[n]||5)+r)}for(let n of e.bloodlines||[]){let e=sr[n];e?.mods&&(e.mods.martial&&(t.martial=Math.max(1,(t.martial||5)+e.mods.martial)),e.mods.stewardship&&(t.stewardship=Math.max(1,(t.stewardship||5)+e.mods.stewardship)))}return t}function cs(e,t=0){let n=c[(t+Math.floor(Math.random()*c.length))%c.length];return{id:is(`ct`),name:`${as([`Sir`,`Lord`,`Lady`,`Captain`,`Master`,`Commander`])} ${n} ${as([`the Bold`,`of the March`,`the Wise`,`the Shadow`,`Ironhand`,`the Pious`])}`,age:22+Math.floor(Math.random()*24),culture:e,stats:{diplomacy:6+Math.floor(Math.random()*11),martial:6+Math.floor(Math.random()*11),stewardship:6+Math.floor(Math.random()*11),intrigue:6+Math.floor(Math.random()*11),prowess:8+Math.floor(Math.random()*12)},isKnight:!0,councilRole:null}}function ls(e,t,n=null){let r=Array.isArray(n)&&n.length?n.filter(e=>I[e]):fc[e]||fc.feudal,i=r[0]||`feudal_levy`,a=r[1]||i,o=r[2]||a,s=r[3]||r[r.length-1]||a;return(t?[`ruler_guard`,i,a,o,s]:[`ruler_guard`,i,a,o]).map(e=>{let n=I[e];return{id:is(`sq`),typeId:e,soldiers:n.soldiers,maxSoldiers:n.soldiers,xp:t&&e===i?45:15}})}var us=`4.0.0`;function ds(e){let t=e.kind||(e.capital?`capital`:`city`),n=t===`fortress`,r=t===`port`||t===`trade`,i=e.capital?140:n?120:80;return{...e,kind:t,buildings:{keep:e.capital||n?2:1,barracks:1,stables:+!!e.capital,market:e.capital||r?2:1,farmstead:1},garrison:i,maxGarrison:i}}function fs(e){if(!e||typeof e!=`object`||!e.provinces||!e.realms||!e.armies)return null;if(!e.customTroops||typeof e.customTroops!=`object`){let t=e.realms?.[Ee];e.customTroops=t?.customConfig?lt(t.customConfig):{}}if(E(I,e.customTroops),!e.playerRealmId||!e.realms[e.playerRealmId])return null;let t=new Map(a.map(e=>[e.id,e])),n={};for(let t of a){let r=e.provinces[t.id],i=ds(t);r&&typeof r==`object`?(n[t.id]={...i,...r,id:t.id,name:t.name,x:t.x,y:t.y,biome:t.biome,kind:t.kind,capital:typeof r.capital==`boolean`?r.capital:t.capital,tax:Number.isFinite(r.tax)?r.tax:t.tax,levy:t.levy,neighbors:[...t.neighbors],owner:e.realms[r.owner]?r.owner:t.owner,buildings:{...i.buildings,...r.buildings||{}}},Number.isFinite(n[t.id].garrison)||(n[t.id].garrison=i.garrison),Number.isFinite(n[t.id].maxGarrison)||(n[t.id].maxGarrison=i.maxGarrison)):n[t.id]=i}for(let[r,i]of Object.entries(e.provinces)){if(t.has(r)||!i||typeof i!=`object`||!i.isCustomCity&&!r.startsWith(`custom_city_`))continue;let a=ds({id:r,name:String(i.name||`Custom City`).slice(0,24),owner:e.realms[i.owner]?i.owner:e.playerRealmId,x:Number.isFinite(i.x)?i.x:560,y:Number.isFinite(i.y)?i.y:295,biome:i.biome||`temperate`,kind:i.kind||(i.capital?`capital`:`city`),tax:Number.isFinite(i.tax)?i.tax:i.capital?12:8,levy:Number.isFinite(i.levy)?i.levy:i.capital?180:120,capital:!!i.capital,neighbors:[]});n[r]={...a,...i,id:r,isCustomCity:!0,owner:e.realms[i.owner]?i.owner:e.playerRealmId,buildings:{...a.buildings,...i.buildings||{}}},Number.isFinite(n[r].garrison)||(n[r].garrison=a.garrison),Number.isFinite(n[r].maxGarrison)||(n[r].maxGarrison=a.maxGarrison)}e.provinces=n;let r=e=>!!e&&!!n[e],i=e=>{let t=Object.values(n);return t.find(t=>t.owner===e&&t.capital)||t.find(t=>t.owner===e)||t.find(e=>e.capital)||t[0]};for(let t of Object.values(e.armies))if(t){if(!r(t.provinceId)){let e=i(t.realmId);t.provinceId=e.id,t.x=e.x,t.y=e.y,t.path=[],t.targetProvId=null,t.moveProgress=0}else if(!t.targetProvId){let e=n[t.provinceId];t.x=e.x,t.y=e.y}t.path=(t.path||[]).filter(r),t.targetProvId&&!r(t.targetProvId)&&(t.targetProvId=t.path[0]||null)}r(e.selectedProvinceId)||(e.selectedProvinceId=i(e.playerRealmId).id),Array.isArray(e.schemes)&&(e.schemes=e.schemes.filter(t=>t&&e.realms[t.owner]&&(!t.targetProvId||r(t.targetProvId))));for(let t of Object.values(e.realms))Array.isArray(t.claims)&&(t.claims=t.claims.filter(r));return e.pendingBattle&&!r(e.pendingBattle.provinceId)&&(e.pendingBattle=null),e.mapVersion=2,e.roadVersion===1&&Array.isArray(e.builtRoads)||(e.builtRoads=[]),Array.isArray(e.destroyedRoads)||(e.destroyedRoads=[]),le(e),or(e),Ci(e),ni(e),ba(e),mr(e),uo(e),xo(e),e.version=us,e}function ps(e=`hre`){E(I,null);let t={},n={},r={};for(let n of i){let r=[0,1,2,3,4].map(e=>cs(n.culture,e*3));r[0].councilRole=`chancellor`,r[1].councilRole=`marshal`,r[2].councilRole=`steward`,r[3].councilRole=`spymaster`;let i=n.ruler.name.split(` `)[0]+` II`;t[n.id]={...n,isPlayer:n.id===e,gold:n.gold,prestige:n.prestige,piety:n.piety,renown:120,ruler:{...n.ruler,health:88,stress:12,spouse:`Consort of ${n.short}`,heirs:[{id:is(`heir`),name:i,age:Math.max(4,n.ruler.age-18),traits:[as(Object.keys(cc)),as(Object.keys(cc))],stats:{diplomacy:11,martial:12,stewardship:11,intrigue:10,prowess:12}}]},courtiers:r,council:{chancellor:{courtierId:r[0].id,task:`improve_relations`},marshal:{courtierId:r[1].id,task:`train_troops`},steward:{courtierId:r[2].id,task:`collect_taxes`},spymaster:{courtierId:r[3].id,task:`support_schemes`}},relations:{},claims:[],prisoners:[],aiCooldown:20+Math.floor(Math.random()*40)}}let o=Object.keys(t);for(let e of o)for(let n of o){if(e===n)continue;let r=t[e].faith===t[n].faith;t[e].relations[n]=r?15:-10}for(let e of a)n[e.id]=ds(e);for(let t of i){let i=Object.values(n).find(e=>e.owner===t.id&&e.capital)||Object.values(n).find(e=>e.owner===t.id);if(!i)continue;let a=is(`army`);r[a]={id:a,realmId:t.id,name:t.id===e?`${t.short} Royal Host`:`${t.short} Host`,provinceId:i.id,x:i.x,y:i.y,path:[],targetProvId:null,moveProgress:0,squads:ls(t.culture,t.id===e)}}let s=Object.values(n).find(t=>t.owner===e&&t.capital),c=null;if(s){for(let t of ne.get(s.id)||s.neighbors)if(n[t]&&n[t].owner!==e){c=n[t].owner;break}}c&&(t[e].relations[c]=-35,t[c].relations[e]=-35);let l={version:us,customTroops:{},roadVersion:1,builtRoads:[],destroyedRoads:[],mapVersion:2,date:{year:1e3,month:1,day:1},dayAccum:0,speed:1,playerRealmId:e,selectedProvinceId:s?s.id:`aachen`,selectedArmyId:Object.values(r).find(t=>t.realmId===e)?.id||null,realms:t,provinces:n,armies:r,wars:[],alliances:[],schemes:[],pendingEvent:null,pendingBattle:null,chronicle:[{date:`Jan 1, 1000 AD`,text:`Year of Our Lord 1000. ${t[e].ruler.name} of House ${t[e].ruler.house} takes the banner of ${t[e].name}.`}],eventCooldown:28,battlesWon:0,battlesFought:0};return le(l),or(l),Ci(l),ni(l),ba(l),mr(l),uo(l),xo(l),l}function ms(e={}){let t=yt(e),n=ps(`hre`),r=lt(t);n.customTroops=r,E(I,r);let i=n.realms;for(let e of Object.values(i))e.isPlayer=!1;let a=ot(t.culture).bonus||{},o=t.cities[0],s=ft(o.x,o.y),c=[0,1,2,3,4].map(e=>cs(t.culture,e*3));c[0].councilRole=`chancellor`,c[1].councilRole=`marshal`,c[2].councilRole=`steward`,c[3].councilRole=`spymaster`;let l=t.focuses,u=(l.includes(`master_builder`)?.2:0)+(a.buildDiscount||0),d=(l.includes(`iron_defender`)?2:0)+(a.defBonus||0),f={id:Ee,name:t.name,short:t.short,region:s.region,culture:t.culture,cultureName:t.cultureName,cultureBonus:{...a},customTroops:[...t.troops],faith:t.faith,color:t.color,accent:t.accent,emblem:t.emblem,isCustom:!0,customConfig:t,focuses:[...l],isPlayer:!0,ruler:{name:t.rulerName,title:t.title,house:t.dynasty,age:t.age,traits:[...l],stats:{diplomacy:11,martial:11,stewardship:11,intrigue:11,prowess:11},health:90,stress:10,spouse:`Consort of ${t.short}`,heirs:[{id:is(`heir`),name:`${t.rulerName.split(` `)[0]} II`,age:Math.max(4,t.age-20),traits:[as(Object.keys(cc).filter(e=>!l.includes(e)))],stats:{diplomacy:11,martial:12,stewardship:11,intrigue:10,prowess:12}}]},gold:300+F[t.size].bonusGold+(l.includes(`golden_steward`)?120:0),prestige:300+(l.includes(`silver_tongue`)?80:0),piety:220,renown:120,courtiers:c,council:{chancellor:{courtierId:c[0].id,task:`improve_relations`},marshal:{courtierId:c[1].id,task:`train_troops`},steward:{courtierId:c[2].id,task:`collect_taxes`},spymaster:{courtierId:c[3].id,task:`support_schemes`}},relations:{},claims:[],prisoners:[],aiCooldown:999,buildDiscount:Math.min(.35,u),troopDefBonus:d};i[Ee]=f;for(let e of Object.values(i)){if(e.id===`custom`)continue;let t=(e.faith===f.faith?15:-10)+(l.includes(`silver_tongue`)?15:0);e.relations[Ee]=t,f.relations[e.id]=t}let p=[];for(let e=0;e<t.cities.length;e++){let r=t.cities[e],i=e===0,o=ft(r.x,r.y),s=r.id||`custom_city_${e+1}`,c=(i?12:8)+(a.taxFlat||0),u=ds({id:s,name:r.name,owner:Ee,x:Math.round(r.x),y:Math.round(r.y),biome:o.biome,kind:i?`capital`:`city`,tax:c,levy:i?190:125,capital:i,neighbors:[]});u.isCustomCity=!0,l.includes(`iron_defender`)&&(u.garrison+=40,u.maxGarrison+=40),a.garrisonFlat&&(u.garrison+=a.garrisonFlat,u.maxGarrison+=a.garrisonFlat),i&&l.includes(`master_builder`)&&(u.buildings.keep=Math.min(dc.keep.maxLv,(u.buildings.keep||1)+1),u.maxGarrison+=45,u.garrison+=45),n.provinces[s]=u,p.push(s)}n.customTaxBonus=l.includes(`golden_steward`)?p.slice():[];let m=p[0],h=n.provinces[m],g=is(`army`),_=ls(t.culture,!0,t.troops);if(l.includes(`master_strategist`))for(let e of _)e.soldiers+=3,e.maxSoldiers+=3;if(F[t.size].extraLevies)for(let e of[t.troops[0],t.troops[1]||t.troops[0]]){let t=I[e];t&&_.push({id:is(`sq`),typeId:e,soldiers:t.soldiers,maxSoldiers:t.soldiers,xp:10})}n.armies[g]={id:g,realmId:Ee,name:`${t.short} Royal Host`,provinceId:h.id,x:h.x,y:h.y,path:[],targetProvId:null,moveProgress:0,squads:_},n.playerRealmId=Ee,n.selectedProvinceId=h.id,n.selectedArmyId=g,n.customKingdom=t;let v=function(e,t){let n=new Set(ae.edges),r=new Set,i=(t||[]).filter(t=>e.provinces[t]);if(!i.length)return{edges:[...n].sort(),potentialEdges:[],borderRealms:[]};let a=(t,n)=>te(t,n,e);if(i.length>1){let e=new Set([i[0]]);for(;e.size<i.length;){let t=null;for(let n of e)for(let r of i){if(e.has(r))continue;let i=a(n,r);(!t||i<t.d)&&(t={a:n,b:r,d:i})}if(!t)break;e.add(t.b),n.add(k(t.a,t.b))}for(let e=0;e<i.length;e++)for(let t=e+1;t<i.length;t++)r.add(k(i[e],i[t]))}let o=new Set(i),s=Object.values(e.provinces).filter(e=>!o.has(e.id)),c=new Map;for(let e of i){let t=[];for(let n of s){let r=a(e,n.id);t.push({id:n.id,owner:n.owner,d:r});let i=c.get(n.owner);(!i||r<i.d)&&c.set(n.owner,{a:e,b:n.id,owner:n.owner,d:r})}t.sort((e,t)=>e.d-t.d);for(let n=0;n<t.length;n++)(t[n].d<=170||n<3)&&r.add(k(e,t[n].id))}let l=[...c.values()].sort((e,t)=>e.d-t.d),u=[];for(let e=0;e<l.length&&u.length<2;e++){let t=l[e];(e===0||t.d<=280)&&(n.add(k(t.a,t.b)),r.add(k(t.a,t.b)),u.push(t.owner))}return{edges:[...n].sort(),potentialEdges:[...r].sort(),borderRealms:u}}(n,p);n.startingRoads=v.edges,n.customPotentialEdges=v.potentialEdges,n.builtRoads=[],n.destroyedRoads=[],le(n);let y=v.borderRealms[0]||s.nearestOwner;y&&i[y]&&(f.relations[y]=Math.min(f.relations[y]??0,-35),i[y].relations[Ee]=Math.min(i[y].relations.custom??0,-35)),or(n),Ci(n),ni(n),ba(n),mr(n),uo(n),xo(n);let b=t.cities.map(e=>e.name).join(`, `);return n.chronicle=[{date:`Jan 1, 1000 AD`,text:`Year of Our Lord 1000. ${t.title} ${t.rulerName} of House ${t.dynasty} founds ${t.name} (${t.cultureName}) at ${b}.`}],n}function hs(e){return e.realms[e.playerRealmId]}function gs(e){return un(e)}function _s(e,t){return Object.values(e.provinces).filter(e=>e.owner===t)}function vs(e){return(e?.squads||[]).reduce((e,t)=>e+(t.soldiers||0),0)}function ys(e,t,n){return e.wars.some(e=>e.attacker===t&&e.defender===n||e.attacker===n&&e.defender===t)}function bs(e,t){let n=e.realms[t],r=_s(e,t),i=ss(n.ruler),a=n.courtiers.find(e=>e.id===n.council.steward.courtierId),o=a?a.stats.stewardship*.45:0,s=t===e.playerRealmId,c=s?oi(e,t):0,l=s?ti(e,`religion`):null,u=4+i.stewardship*.5+o;for(let t of r){let r=t.tax+(t.taxBonus||0)+(t.buildings.market||0)*6+(t.buildings.farmstead||0)*4+(t.buildings.keep||0)*2;t.blockaded&&(r*=1-ca),s&&l&&t.faith&&n.faith&&t.faith!==n.faith&&(r*=1+(l.nonFaithTaxMod||0)),t.vassalId&&e.vassals?.[t.vassalId]?r*=ci(e,e.vassals[t.vassalId]):c>0&&(r*=1-c),u+=r}let d=gr(e,t);d.taxMul&&(u*=1+d.taxMul);let f=Object.values(e.armies).filter(e=>e.realmId===t&&!e.isVassal&&!e.isMercenary),p=0;for(let e of f)for(let t of e.squads){let e=I[t.typeId];p+=e?e.upkeep:2}let m=function(e,t){if(!e?.mercenaries)return 0;let n=0;for(let r of Object.values(e.mercenaries))if(r&&r.hiredBy===t&&r.armyId&&e.armies?.[r.armyId]){let e=bo(r.id);e&&(n+=e.upkeep)}return n}(e,t);return p+=m,{gross:Math.round(u),upkeep:Math.round(p),mercUpkeep:Math.round(m),net:Math.round(u-p),demesnePen:c}}function xs(e,t){e.chronicle.unshift({date:os(e.date),text:t}),e.chronicle.length>40&&(e.chronicle.length=40)}function Ss(e,t,n){let r=e.armies[t];if(!r||!e.provinces[n])return{ok:!1,msg:`Invalid destination`};let i=function(e,t,n){if(t===n)return[];let r=[[t]],i=new Set([t]);for(;r.length;){let t=r.shift(),a=t[t.length-1],o=e.provinces[a];if(o)for(let e of o.neighbors){if(e===n)return[...t.slice(1),e];i.has(e)||(i.add(e),r.push([...t,e]))}}return[]}(e,r.provinceId,n);return!i.length&&r.provinceId!==n?{ok:!1,msg:`No route available`}:(r.path=i,r.targetProvId=i[0]||null,r.moveProgress=0,i.length&&(r.blockading=!1),{ok:!0,path:i})}function Cs(e,t,n,r=`Conquest`,i=null){if(t===n)return{ok:!1,msg:`Cannot declare war on yourself`};if(ys(e,t,n))return{ok:!1,msg:`Already at war`};let a=e.realms[t],o=e.realms[n];if(!a||!o)return{ok:!1,msg:`Realm not found`};let s=i;if(r===`Claim`&&!s){let r=br(e,t,n);r&&(s=r.provinceId)}let c=r===`Claim`&&s&&e.provinces[s]?.owner===n,l=c?0:r===`Claim`?30:r===`Holy War`?40:60;if(a.isPlayer&&a.prestige<l)return{ok:!1,msg:`Need ${l} Prestige for ${r} Casus Belli`};a.isPlayer&&(a.prestige=Math.max(0,a.prestige-l)),e.alliances=e.alliances.filter(([e,r])=>!(e===t&&r===n||e===n&&r===t)),a.relations[n]=Math.max(-100,(a.relations[n]||0)-55),o.relations[t]=Math.max(-100,(o.relations[t]||0)-65);let u={id:is(`war`),attacker:t,defender:n,cb:r,claimProvId:c?s:null,startYear:e.date.year,warscore:0};e.wars.push(u);let d=u.claimProvId?` for ${e.provinces[u.claimProvId]?.name} (0 Prestige CB)`:``;return xs(e,`${a.name} declared ${r} War against ${o.name}${d}!`),{ok:!0,war:u}}function ws(e,t,n){let r=e.wars.findIndex(e=>e.attacker===t&&e.defender===n||e.attacker===n&&e.defender===t);if(r<0)return{ok:!1,msg:`Not at war`};let i=e.wars[r];e.wars.splice(r,1);let a=e.realms[t],o=e.realms[n],s=null;if(i.cb===`Claim`&&i.claimProvId){let n=e.provinces[i.claimProvId];n&&n.owner===i.defender&&(t===i.attacker||(i.warscore||0)>=0)&&(n.owner=i.attacker,n.vassalId=null,n.garrison=Math.round(n.maxGarrison*.5),xr(e,i.attacker,n.id),s=n)}let c=gr(e,t);a.prestige+=Math.round(40*(1+(c.prestigeMul||0)));let l=wi(e,t,n,3),u=s?` — ${e.realms[i.attacker]?.short} annexed claimed city ${s.name}!`:``;return xs(e,`Peace signed between ${a.name} and ${o.name} (Truce until ${l} AD)${u}.`),{ok:!0,war:i,truceUntil:l,annexedProv:s}}function Ts(e,t,n,r=null){return vr(e,t,n,r,ys)}function Es(e,t,n,r,i=null){let a=e.realms[t],o=e.realms[r];if(!a||!o)return{ok:!1,msg:`Invalid target`};if(e.schemes.filter(e=>e.owner===t).length>=2)return{ok:!1,msg:`Maximum 2 active schemes at once`};let s=ss(a.ruler),c=a.courtiers.find(e=>e.id===a.council.spymaster.courtierId),l=s.intrigue+(c?c.stats.intrigue:8),u=a.ruler.traits.includes(`deceitful`)?15:0,d=Math.min(95,Math.max(20,(n===`sway`?75:n===`fabricate_claim`?70:n===`abduct`?52:48)+Math.round((l-20)*1.4)+u)),f=Math.min(95,Math.max(30,62+Math.round((l-18)*1.2))),p={id:is(`sch`),owner:t,type:n,targetRealmId:r,targetProvId:i||_s(e,r)[0]?.id||null,progress:0,successChance:d,secrecy:f};return e.schemes.push(p),xs(e,`Began ${n.replace(`_`,` `)} scheme targeting ${o.name} (${d}% success).`),{ok:!0,scheme:p}}function ec(e,t,n){let r=e.provinces[t],i=dc[n];if(!r||!i)return{ok:!1,msg:`Invalid building`};let a=e.realms[r.owner],o=r.buildings[n]||0;if(o>=i.maxLv)return{ok:!1,msg:`Already at max level`};let s=Math.round(i.baseCost*(1+o*.65));return a&&a.buildDiscount&&(s=Math.round(s*(1-a.buildDiscount))),a.gold<s?{ok:!1,msg:`Need ${s} Gold`}:(a.gold-=s,r.buildings[n]=o+1,n===`keep`&&(r.maxGarrison+=45,r.garrison=Math.min(r.maxGarrison,r.garrison+45)),a.isPlayer&&xs(e,`Upgraded ${i.name} to Lv ${o+1} in ${r.name}.`),{ok:!0,level:o+1,cost:s})}function tc(e,t,n=`natural causes`){let r=e.realms[t];if(!r)return;let i={...r.ruler},a=r.ruler.name,o=r.ruler.heirs[0]||{name:`Heir of ${r.ruler.house}`,age:19,traits:[`brave`,`just`,`diligent`],stats:{diplomacy:11,martial:12,stewardship:11,intrigue:10,prowess:12}};r.ruler={name:o.name,house:r.ruler.house,age:Math.max(16,o.age),health:92,stress:10,dread:Math.max(10,Math.round((i.dread||15)*.5)),reignStart:e.date?.year||1e3,traits:o.traits.length?o.traits:[`brave`,`just`],stats:o.stats,spouse:`Consort of ${r.short}`,heirs:[{id:is(`heir`),name:`Young ${r.ruler.house}`,age:2,traits:[as(Object.keys(cc))],stats:{diplomacy:10,martial:11,stewardship:10,intrigue:10,prowess:11}}]},r.renown+=40,xs(e,`Succession in ${r.name}: ${a} passed (${n}). Long live ${r.ruler.name}!`),function(e,t,n){mr(e);let r=e.realms?.[t];if(!r||!r.ruler)return;let i=new Set([...e.bloodlines[t]||[],...n?.bloodlines||[],...r.ruler.bloodlines||[]]);r.ruler.bloodlines=[...i].filter(e=>sr[e]),e.bloodlines[t]=[...r.ruler.bloodlines];for(let e of r.ruler.heirs||[])e.bloodlines=[...r.ruler.bloodlines]}(e,t,i),t===e.playerRealmId?function(e,t,n){Ci(e);let r=e.realms[e.playerRealmId];if(!r)return;r.lineage=r.lineage||[],r.lineage.unshift({name:t.name,house:t.house,reignStart:t.reignStart||1e3,reignEnd:e.date?.year||1e3,ageAtDeath:t.age||50,cause:n}),r.ruler.reignStart=e.date?.year||1e3,r.ruler.dread=Math.max(10,Math.round((t.dread||15)*.5)),e.newReignUntilYear=(e.date?.year||1e3)+3;let i=e.factions.find(e=>e.id===`claimant`);i&&(i.power=Math.min(100,i.power+20),i.power>=100&&!e.pendingEvent&&!e.pendingBattle&&aa(e,`claimant`,`With the passing of ${t.name}, ${i.leader} challenges ${r.ruler.name}'s succession! Negotiate or crush the claimant army in 3D battle.`))}(e,i,n):(r.lineage=r.lineage||[],r.lineage.unshift({name:a,house:i.house,reignStart:i.reignStart||1e3,reignEnd:e.date?.year||1e3,ageAtDeath:i.age||50,cause:n}))}function nc(e,t){if(e.speed===0||e.pendingEvent||e.pendingBattle)return{battleTriggered:null};let n=e.speed===1?3.5:e.speed===2?9:20;e.dayAccum+=t*n,function(e,t){if(Array.isArray(e.caravans)||(e.caravans=[]),Array.isArray(e.mapFloats)){for(let n of e.mapFloats)n.age+=t;e.mapFloats=e.mapFloats.filter(e=>e.age<e.life)}e.caravanSpawnAccum=(e.caravanSpawnAccum||0)+t,(e.caravanSpawnAccum>2||!e.caravans.length)&&(e.caravanSpawnAccum=0,er(e));let n=.11*(e.speed===1?1:e.speed===2?2.1:3.6);for(let r of e.caravans){let i=e.provinces[r.fromId],a=e.provinces[r.toId];if(!i||!a||!(i.neighbors||[]).includes(a.id)){let t=sn(e,r.realmId);if(!t)continue;r.fromId=t.id,r.toId=(t.neighbors||[])[0]||t.id,r.progress=0;continue}let o=tr(e,r.realmId,r.toId)||tr(e,r.realmId,r.fromId);if(o){if(!r.halted){let t=Math.max(6,Math.round(nr(e,r)*.8)),n=e.realms[o.realmId];n&&(n.gold+=t),r.halted=!0,r.haltedBy=o.realmId,r.raids=(r.raids||0)+1,e.caravansRaided=(e.caravansRaided||0)+1,(o.realmId===e.playerRealmId||r.realmId===e.playerRealmId)&&(rr(e,o.provinceId,`Raided +${t}g`,`#ffd36a`),on(e,o.realmId===e.playerRealmId?`Your ${o.name||`army`} raided a ${e.realms[r.realmId]?.short||`foreign`} trade caravan (+${t}g).`:`A trade caravan of yours was raided by ${n?n.short:`foes`} near ${e.provinces[o.provinceId].name}!`))}}else{if(r.halted){r.halted=!1,r.haltedBy=null;let t=r.fromId;r.fromId=r.toId,r.toId=t,r.progress=1-r.progress,e.provinces[r.fromId].owner!==r.realmId&&(e.provinces[r.fromId].neighbors||[]).length}if(r.progress+=t*n,r.progress>=1){r.progress=0;let t=e.provinces[r.toId],n=nr(e,r),i=e.realms[r.realmId];i&&(i.gold+=n),r.trips++,r.earned+=n;let a=e.realmTrade=e.realmTrade||{},o=a[r.realmId]=a[r.realmId]||{total:0,month:0};o.total+=n,o.month+=n,r.realmId===e.playerRealmId&&rr(e,t.id,`+${n}g`,`#ffe08a`);let s=Tn(e,r);if(r.fromId=r.toId,r.toId=s||r.fromId,s||(r.toId=r.fromId),r.toId===r.fromId){let e=(t.neighbors||[])[0];e&&(r.toId=e)}}}}}(e,t);let r=function(e,t,n){if(!e?.fleets)return null;let r=e.speed===1?1:e.speed===2?2.1:3.6;for(let i of Object.values(e.fleets)){if(!i.movingTo&&i.seaPath?.length&&(i.movingTo=i.seaPath[0]),!i.movingTo)continue;let a=e.provinces[i.provId],o=e.provinces[i.movingTo];if(!a||!o){i.movingTo=null,i.seaPath=[];continue}let s=la[i.shipType]||la.galley,c=a.waterX??a.x,l=a.waterY??a.y,u=o.waterX??o.x,d=o.waterY??o.y,f=Math.max(60,Math.hypot(u-c,d-l)),p=t*55*(s.speed||1)*r/f;i.progress=Math.min(1,(i.progress||0)+p);let m=i.progress,h=(c+u)/2,g=(l+d)/2,_=u-c,v=-(d-l)/f,y=_/f,b=Math.min(28,f*.14),x=h+v*b,S=g+y*b,C=1-m;if(i.x=C*C*c+2*C*m*x+m*m*u,i.y=C*C*l+2*C*m*S+m*m*d,i.embarkedArmyId&&e.armies[i.embarkedArmyId]&&(e.armies[i.embarkedArmyId].x=i.x,e.armies[i.embarkedArmyId].y=i.y),m>=1){i.provId=o.id,i.x=u,i.y=d,i.progress=0,i.seaPath.shift(),i.movingTo=i.seaPath[0]||null,i.embarkedArmyId&&e.armies[i.embarkedArmyId]&&(e.armies[i.embarkedArmyId].provinceId=o.id);let t=Object.values(e.fleets).find(t=>t.id!==i.id&&t.provId===o.id&&!t.movingTo&&n(e,i.realmId,t.realmId));if(t){if(i.realmId===e.playerRealmId)return no(e,i.id,t.id);if(t.realmId===e.playerRealmId)return no(e,t.id,i.id)}}}return null}(e,t,ys);if(r)return{battleTriggered:r};e.supplyAccum=(e.supplyAccum||0)+t,e.supplyAccum>1&&(e.supplyAccum=0,Sn(e));let i=.28*(e.speed===1?1:e.speed===2?2.1:3.6);for(let n of Object.values(e.armies))if(!n.embarkedFleetId&&(!n.targetProvId&&n.path.length&&(n.targetProvId=n.path[0]),n.targetProvId)){let r=e.provinces[n.provinceId],a=e.provinces[n.targetProvId];if(!r||!a){n.targetProvId=null,n.path=[];continue}n.moveProgress+=t*i;let o=Math.min(1,n.moveProgress);if(n.x=r.x+(a.x-r.x)*o,n.y=r.y+(a.y-r.y)*o,o>=1){if(n.provinceId=a.id,n.x=a.x,n.y=a.y,n.moveProgress=0,n.path.shift(),n.targetProvId=n.path[0]||null,n.realmId===e.playerRealmId&&!n.isVassal){let t=Object.values(e.armies).find(t=>t.realmId!==e.playerRealmId&&t.provinceId===a.id&&ys(e,e.playerRealmId,t.realmId));if(t||a.owner!==e.playerRealmId&&ys(e,e.playerRealmId,a.owner)){let r=t?t.realmId:a.owner;return n.path=[],n.targetProvId=null,e.pendingBattle={playerArmyId:n.id,provinceId:a.id,biome:a.biome,siege:!t&&a.owner!==e.playerRealmId,playerRealmId:e.playerRealmId,enemyRealmId:r,enemyArmyId:t?t.id:null},{battleTriggered:e.pendingBattle}}}else ra(e,n,a)}}for(;e.dayAccum>=1;){if(--e.dayAccum,e.date.day+=1,--e.eventCooldown,e.eventCooldown<=0&&!e.pendingEvent){e.eventCooldown=55+Math.floor(Math.random()*45),e.pendingEvent=as(o);break}e.date.day>30&&(e.date.day=1,e.date.month+=1,rc(e),e.date.month>12&&(e.date.month=1,e.date.year+=1,ic(e)))}return{battleTriggered:null}}function rc(e){(function(e){Sn(e);let t=[];for(let n of Object.values(e.provinces)){if(n.supply!==`cutOff`){n.starvingMonths=0;continue}n.starvingMonths=(n.starvingMonths||0)+1;let e=12+Math.floor(Math.random()*7),r=n.garrison;n.garrison=Math.max(Math.min(n.garrison,30),n.garrison-e),n.lastStarveLoss=r-n.garrison,t.push({id:n.id,loss:r-n.garrison})}return t})(e),function(e){Ci(e);let t=e.realms[e.playerRealmId];if(!t)return;let n=Ei(e,t.id).length>0;e.warExhaustion=Math.max(0,Math.min(100,(e.warExhaustion||0)+(n?3:-4)));let r=(e.factionSuppressionUntil||0)>=(e.date?.year||1e3),i=(e.newReignUntilYear||0)>=(e.date?.year||1e3),a=t.ruler.dread||15,o=t.prestige||0,s=t.ruler.stats||{diplomacy:10,stewardship:10};for(let c of e.factions){let l=0;r?l-=3:c.id===`liberty`?(o<150&&(l+=3),e.warExhaustion>30&&(l+=2),s.diplomacy>=14||a>=45?l-=2:l+=1):c.id===`claimant`?(i&&(l+=4),o<120&&(l+=2),(t.renown||0)>=220&&!i&&(l-=2)):c.id===`peasant`&&(a>=50&&(l+=3),e.warExhaustion>40&&(l+=3),!n&&s.stewardship>=11&&(l-=2));let u=ti(e,`authority`)?.factionDelta||0;c.power=Math.max(0,Math.min(100,Math.round(c.power+l+u)))}if(!e.pendingEvent&&!e.pendingBattle){let t=e.factions.find(e=>e.power>=100);t&&aa(e,t.id)}}(e),sa(e),function(e,t,n){ni(e);let r=e.playerRealmId,i=ri(e,r);if(!i.length)return;let a=ti(e,`levies`),o=Object.keys(e.realms).filter(t=>t!==r&&n(e,r,t)),s=o.length>0;for(let n of i){let i=ui(e,n),c=si(e,n);if(c<35){let t=(e.factions||[]).find(e=>e.id===`liberty`);t&&(t.power=Math.min(100,Math.round(t.power+4))),i&&(i.path=[],i.targetProvId=null);continue}if(!i)continue;let l=e.provinces[i.provinceId];if(!i.targetProvId&&l&&l.owner===r)for(let e of i.squads)e.soldiers<e.maxSoldiers&&(e.soldiers=Math.min(e.maxSoldiers,e.soldiers+Math.max(1,Math.round(e.maxSoldiers*(a.reinforceRate||.2)))));if(s&&c>=45&&!i.targetProvId&&t){let n=Object.values(e.armies).find(t=>o.includes(t.realmId)&&e.provinces[t.provinceId]?.owner===r);if(n){t(e,i.id,n.provinceId);continue}let a=Object.values(e.provinces).filter(e=>e.owner===r),s=null,c=1/0;for(let t of a)for(let n of t.neighbors||[]){let t=e.provinces[n];if(t&&o.includes(t.owner)){let e=Math.hypot(t.x-i.x,t.y-i.y);e<c&&(c=e,s=t.id)}}s&&t(e,i.id,s)}else if(!s&&!i.targetProvId&&n.fiefIds.length&&t){let r=n.fiefIds[Math.floor(Math.random()*n.fiefIds.length)];r&&r!==i.provinceId&&t(e,i.id,r)}}}(e,Ss,ys),function(e,t){ba(e);for(let t of Object.keys(e.raidCooldowns||{}))--e.raidCooldowns[t],e.raidCooldowns[t]<=0&&delete e.raidCooldowns[t];ya(e);for(let t of Object.values(e.provinces))t.blockaded&&(t.garrison=Math.max(20,(t.garrison||60)-15));for(let n of Object.values(e.fleets)){let r=e.provinces[n.provId];if(!n.movingTo&&r&&r.owner===n.realmId&&(n.hp=Math.min(n.maxHp,n.hp+20),n.hp>=n.maxHp&&n.ships<n.maxShips&&(n.ships+=1)),n.realmId!==e.playerRealmId&&!n.movingTo&&!n.blockading){let r=Object.keys(e.realms).filter(r=>r!==n.realmId&&t(e,n.realmId,r));if(r.length){let t=Object.values(e.provinces).find(e=>e.isPort&&r.includes(e.owner)&&!e.blockaded);t&&(n.provId===t.id?(n.blockading=!0,ya(e)):Sa(e,n.id,t.id))}}}}(e,ys);for(let t of Object.values(e.realmTrade||{}))t.month=0;let t=new Set;for(let n of Object.values(e.realms)){let r=bs(e,n.id),i=n.gold+r.net;(i<0||n.gold<=0&&r.mercUpkeep>0&&r.net<0)&&t.add(n.id),n.gold=Math.max(0,i);let a=gr(e,n.id);n.prestige+=Math.round(3*(1+(a.prestigeMul||0)));let o=n.isPlayer?ti(e,`religion`)?.monthlyPiety??2:2;if(n.piety+=(n.ruler.traits.includes(`zealous`)?2:0)+o,n.isPlayer&&n.council.marshal.task===`train_troops`)for(let t of cn(e,n.id))for(let e of t.squads)e.xp+=6}let n=es(e,ys,Ss,t);n.length&&(e._pendingAlerts=[...e._pendingAlerts||[],...n]);let r=[];for(let t of e.schemes)t.progress+=22+Math.floor(Math.random()*14),t.progress>=100&&r.push(t);for(let t of r){e.schemes=e.schemes.filter(e=>e.id!==t.id);let n=e.realms[t.owner],r=e.realms[t.targetRealmId];Math.random()*100<t.successChance?t.type===`fabricate_claim`&&t.targetProvId?(n.claims.includes(t.targetProvId)||n.claims.push(t.targetProvId),xs(e,`Scheme Succeeded! Fabricated a legal Claim on ${e.provinces[t.targetProvId]?.name} (${r.short}).`)):t.type===`sway`?(r.relations[t.owner]=Math.min(100,(r.relations[t.owner]||0)+30),xs(e,`Scheme Succeeded! Swayed ${r.ruler.name} of ${r.short} (+30 opinion).`)):t.type===`murder`?(tc(e,r.id,`mysterious assassination`),n.prestige+=40,xs(e,`Scheme Succeeded! ${r.ruler.name} fell to a shadowy plot!`)):t.type===`abduct`&&(n.prisoners.push({id:is(`pr`),name:`Noble of ${r.short}`,realmId:r.id,ransom:120,typeId:dt(r)[1]||`men_at_arms`}),xs(e,`Scheme Succeeded! Abducted a high noble of ${r.short} (120 Gold ransom).`)):(r.relations[t.owner]=Math.max(-100,(r.relations[t.owner]||0)-20),xs(e,`Scheme Failed! Your ${t.type.replace(`_`,` `)} plot against ${r.short} was exposed.`))}for(let t of Object.values(e.realms))if(!(t.isPlayer||t.eliminated)&&(--t.aiCooldown,t.aiCooldown<=0)){t.aiCooldown=4+Math.floor(Math.random()*6);let n=_s(e,t.id);n.length&&t.gold>180&&ec(e,as(n).id,as([`market`,`farmstead`,`barracks`])),ar(e,t.id);let r=e.wars.find(e=>e.attacker===t.id||e.defender===t.id),i=cn(e,t.id);for(let n of i){if(!r||n.targetProvId||i.length>=2&&n.blockading)continue;let a=r.attacker===t.id?r.defender:r.attacker,o=_s(e,a);if(!o.length)continue;let s=o[0];n._aiTarget&&e.provinces[n._aiTarget]&&e.provinces[n._aiTarget].owner===a&&(s=e.provinces[n._aiTarget]),Ss(e,n.id,s.id)}t.gold>=260&&Math.random()<.22&&sc(e,t.id)}}function ic(e){sa(e);for(let t of Object.values(e.realms)){t.ruler.age+=1;for(let e of t.ruler.heirs)e.age+=1;t.ruler.age>55&&(t.ruler.health-=Math.floor(Math.random()*8)+3),t.ruler.stress>=95&&(t.ruler.health-=8),(t.ruler.health<=0||t.ruler.age>=76)&&tc(e,t.id,`old age`)}}function ac(e){try{let t={...e,pendingBattle:null,roadBuild:null,roadDestroy:null,mapFloats:[]};return localStorage.setItem(ts,JSON.stringify(t)),!0}catch{return!1}}function oc(){try{let e=localStorage.getItem(ts);return e?fs(JSON.parse(e)):null}catch{return null}}function sc(e,t){let n=e.realms[t];if(!n||n.gold<260)return{ok:!1};let r=[];for(let i of _s(e,t))for(let a of pe(e,i.id,t)){if(n.gold-a.cost<120)continue;let e=(a.owner===t?40:0)+a.cost+(a.potential?0:15);r.push({from:i.id,to:a.id,score:e})}if(!r.length)return{ok:!1};r.sort((e,t)=>e.score-t.score||e.from.localeCompare(t.from)||e.to.localeCompare(t.to));let i=r.slice(0,Math.min(3,r.length)),a=i[Math.floor(Math.random()*i.length)],o=me(e,t,a.from,a.to);return o.ok&&xs(e,`${n.short} engineers a new ${o.type===`sea`?`sea lane`:`road`}: ${e.provinces[a.from].name} – ${e.provinces[a.to].name}.`),o}var e=class{constructor(e,t){this.canvas=e,this.ctx=e.getContext(`2d`),this.callbacks=t||{},this.camX=680,this.camY=390,this.zoom=1.05,this.minZoom=.4,this.maxZoom=4.5,this.pointers=new Map,this.pinch=null,this.downX=0,this.downY=0,this.dragging=!1,this.dragMoved=!1,this.lastX=0,this.lastY=0,this.hoverProvId=null,this.animT=0,this._setupInput()}focusOn(e,t,n=null){this.camX=e,this.camY=t,n!==null&&(this.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,n)))}zoomBy(e){this.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.zoom*e))}screenToMap(e,t){let n=this.canvas.getBoundingClientRect(),r=e-n.left-n.width/2,i=t-n.top-n.height/2;return{x:this.camX+r/this.zoom,y:this.camY+i/this.zoom}}_clampZoom(e){return Math.max(this.minZoom,Math.min(this.maxZoom,e))}_clampCam(){this.camX=Math.max(60,Math.min(ve-60,this.camX)),this.camY=Math.max(40,Math.min(ye-40,this.camY))}zoomAt(e,t,n){let r=this.screenToMap(e,t);this.zoom=this._clampZoom(this.zoom*n);let i=this.canvas.getBoundingClientRect(),a=e-i.left-i.width/2,o=t-i.top-i.height/2;this.camX=r.x-a/this.zoom,this.camY=r.y-o/this.zoom,this._clampCam()}mapToScreen(e,t){let n=this.canvas.getBoundingClientRect();return{x:n.left+n.width/2+(e-this.camX)*this.zoom,y:n.top+n.height/2+(t-this.camY)*this.zoom}}_setupInput(){let e=this.canvas;e.style.touchAction=`none`;let t=()=>{let e=[...this.pointers.values()];if(e.length<2){this.pinch=null;return}let[t,n]=e;this.pinch={dist:Math.max(1,Math.hypot(t.x-n.x,t.y-n.y)),mx:(t.x+n.x)/2,my:(t.y+n.y)/2},this.dragging=!1,this.dragMoved=!0};e.addEventListener(`pointerdown`,n=>{if(n.pointerType!==`mouse`||n.button===0){try{e.setPointerCapture(n.pointerId)}catch{}this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size===1?(this.dragging=!0,this.dragMoved=!1,this.downX=n.clientX,this.downY=n.clientY,this.lastX=n.clientX,this.lastY=n.clientY):this.pointers.size===2&&t()}}),e.addEventListener(`pointermove`,e=>{if(!this.pointers.has(e.pointerId)){if(e.pointerType===`mouse`){let t=this.screenToMap(e.clientX,e.clientY),n=this._pickProvince(t.x,t.y,e.clientX,e.clientY);this.hoverProvId=n?n.id:null}}else if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size>=2&&this.pinch){let[e,t]=[...this.pointers.values()],n=Math.max(1,Math.hypot(e.x-t.x,e.y-t.y)),r=(e.x+t.x)/2,i=(e.y+t.y)/2;this.camX-=(r-this.pinch.mx)/this.zoom,this.camY-=(i-this.pinch.my)/this.zoom,this.zoomAt(r,i,n/this.pinch.dist),this.pinch={dist:n,mx:r,my:i},this.dragMoved=!0}else this.dragging&&(!this.dragMoved&&Math.hypot(e.clientX-this.downX,e.clientY-this.downY)>9&&(this.dragMoved=!0),this.dragMoved&&(this.camX-=(e.clientX-this.lastX)/this.zoom,this.camY-=(e.clientY-this.lastY)/this.zoom,this._clampCam()),this.lastX=e.clientX,this.lastY=e.clientY)});let n=(n,r)=>{if(!this.pointers.has(n.pointerId))return;let i=!!this.pinch||this.pointers.size>=2;this.pointers.delete(n.pointerId);try{e.releasePointerCapture(n.pointerId)}catch{}if(i){if(this.pointers.size>=2){t();return}if(this.pinch=null,this.pointers.size===1){let[e]=[...this.pointers.values()];this.dragging=!0,this.dragMoved=!0,this.lastX=e.x,this.lastY=e.y}else this.dragging=!1}else{if(this.dragging&&!this.dragMoved&&!r){let e=this.screenToMap(n.clientX,n.clientY);this._handleClick(e.x,e.y,n.clientX,n.clientY)}this.dragging=!1}};e.addEventListener(`pointerup`,e=>n(e,!1)),e.addEventListener(`pointercancel`,e=>n(e,!0)),e.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&(this.hoverProvId=null)}),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?400:1,n=Math.exp(-e.deltaY*t*.0016);this.zoomAt(e.clientX,e.clientY,Math.max(.6,Math.min(1.6,n)))},{passive:!1})}_pickProvince(e,t,n,r){if(!this._lastState)return null;let i=this.canvas.getBoundingClientRect(),a,o;n===void 0?(a=i.width/2+(e-this.camX)*this.zoom,o=i.height/2+(t-this.camY)*this.zoom):(a=n-i.left,o=r-i.top);let s=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?30:22,c=null,l=s;for(let e of Object.values(this._lastState.provinces)){let t=i.width/2+(e.x-this.camX)*this.zoom,n=i.height/2+(e.y-this.camY)*this.zoom,r=Math.hypot(t-a,n-o);r<l&&(l=r,c=e)}return c}_pickArmy(e,t){if(!this._armyHits||e===void 0)return null;let n=this.canvas.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?22:17,o=null,s=a;for(let e of this._armyHits){let t=Math.hypot(e.x-r,e.y-i);t<s&&(s=t,o=e)}return o}_pickFleet(e,t){if(!this._fleetHits||e===void 0)return null;let n=this.canvas.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?24:19,o=null,s=a;for(let e of this._fleetHits){let t=Math.hypot(e.x-r,e.y-i);t<s&&(s=t,o=e)}return o}_handleClick(e,t,n,r){let i=this._pickFleet(n,r);if(i&&this.callbacks.onSelectFleet&&!(this._lastState&&(this._lastState.roadBuild||this._lastState.roadDestroy))){this.callbacks.onSelectFleet(i.id);return}let a=this._pickArmy(n,r);if(a&&this.callbacks.onSelectArmy&&!(this._lastState&&(this._lastState.roadBuild||this._lastState.roadDestroy))){this.callbacks.onSelectArmy(a.id);return}let o=this._pickProvince(e,t,n,r);o&&this.callbacks.onSelectProvince&&this.callbacks.onSelectProvince(o.id)}render(e,t=.016){this._lastState=e,this.animT+=t;let n=this.canvas,r=Math.min(window.devicePixelRatio||1,2),i=n.clientWidth||window.innerWidth,a=n.clientHeight||window.innerHeight;(n.width!==Math.round(i*r)||n.height!==Math.round(a*r))&&(n.width=Math.round(i*r),n.height=Math.round(a*r));let o=this.ctx;this._dpr=r,o.save(),o.scale(r,r);let s=o.createRadialGradient(i*.5,a*.5,40,i*.5,a*.5,Math.max(i,a)*.8);s.addColorStop(0,`#c8b896`),s.addColorStop(1,`#9c8a66`),o.fillStyle=s,o.fillRect(0,0,i,a),o.translate(i/2,a/2),o.scale(this.zoom,this.zoom),o.translate(-this.camX,-this.camY),o.strokeStyle=`rgba(72, 54, 32, 0.13)`,o.lineWidth=1;for(let e=0;e<=ve;e+=160)o.beginPath(),o.moveTo(e,0),o.lineTo(e,ye),o.stroke();for(let e=0;e<=ye;e+=140)o.beginPath(),o.moveTo(0,e),o.lineTo(ve,e),o.stroke();this._drawCompassRose(o,195,620,56);for(let e of be)o.beginPath(),e.forEach(([e,t],n)=>n===0?o.moveTo(e,t):o.lineTo(e,t)),o.closePath(),o.save(),o.shadowColor=`rgba(65, 48, 25, 0.35)`,o.shadowBlur=14,o.fillStyle=`#e5d4ae`,o.fill(),o.restore(),o.strokeStyle=`#5c462b`,o.lineWidth=2.2,o.stroke();let c=o.createRadialGradient(610,635,30,610,635,295);c.addColorStop(0,`rgba(218, 178, 108, 0.55)`),c.addColorStop(1,`rgba(218, 178, 108, 0)`),o.fillStyle=c,o.fillRect(300,480,720,320);for(let t of Object.values(e.provinces)){let n=e.realms[t.owner];if(!n)continue;let r=t.capital?50:40;o.save(),this._landPath(o),o.clip();let i=o.createRadialGradient(t.x,t.y,10,t.x,t.y,r);i.addColorStop(0,uc(n.color,.42)),i.addColorStop(.75,uc(n.color,.22)),i.addColorStop(1,uc(n.color,0)),o.fillStyle=i,o.beginPath(),o.arc(t.x,t.y,r,0,Math.PI*2),o.fill(),o.restore()}o.strokeStyle=`rgba(68, 114, 146, 0.58)`,o.lineWidth=2.1;for(let e of Se)o.beginPath(),e.forEach(([e,t],n)=>n===0?o.moveTo(e,t):o.lineTo(e,t)),o.stroke();o.fillStyle=`rgba(95, 76, 52, 0.45)`,o.strokeStyle=`rgba(68, 50, 30, 0.55)`,o.lineWidth=1.2;for(let[e,t]of xe)o.beginPath(),o.moveTo(e-10,t+6),o.lineTo(e,t-9),o.lineTo(e+10,t+6),o.closePath(),o.fill(),o.stroke();o.font=`italic 600 16px Georgia, serif`,o.fillStyle=`rgba(62, 48, 30, 0.48)`,o.textAlign=`center`;for(let e of Ce)o.fillText(e.text,e.x,e.y);let l=new Set,u=[];for(let t of Object.values(e.provinces))for(let n of t.neighbors){let r=t.id<n?`${t.id}|${n}`:`${n}|${t.id}`;if(l.has(r))continue;l.add(r);let i=e.provinces[n];if(!i)continue;let a=e.roadMeta&&e.roadMeta[r];if(a&&a.built){u.push([t,i,a]);continue}let s=j(t.id,n)===`sea`,c=e.selectedProvinceId===t.id||e.selectedProvinceId===n;o.save(),s?(o.setLineDash([2,6]),o.lineWidth=1.6,o.strokeStyle=c?`rgba(58, 104, 140, 0.85)`:`rgba(70, 104, 130, 0.48)`):(o.setLineDash([6,4]),o.lineWidth=1.6,o.strokeStyle=c?`rgba(170, 108, 24, 0.8)`:`rgba(82, 62, 36, 0.42)`),o.beginPath(),o.moveTo(t.x,t.y),o.lineTo(i.x,i.y),o.stroke(),o.restore()}for(let[e,t,n]of u)o.save(),o.lineCap=`round`,o.setLineDash([]),o.strokeStyle=`rgba(92, 58, 16, 0.85)`,o.lineWidth=n.type===`sea`?4.2:5.2,o.beginPath(),o.moveTo(e.x,e.y),o.lineTo(t.x,t.y),o.stroke(),o.strokeStyle=`#f2c75a`,o.lineWidth=n.type===`sea`?1.8:2.6,n.type===`sea`&&o.setLineDash([7,4]),o.beginPath(),o.moveTo(e.x,e.y),o.lineTo(t.x,t.y),o.stroke(),o.restore();let d=e.roadBuild;if(d&&e.provinces[d.originId]){let t=e.provinces[d.originId];for(let n of d.candidates||[]){let r=e.provinces[n.id];if(!r)continue;let i=d.targetId===n.id;o.save(),o.setLineDash(i?[]:[8,6]),o.lineDashOffset=-this.animT*14,o.lineWidth=i?3.4:2.2,o.strokeStyle=i?`rgba(255, 214, 92, 0.98)`:n.type===`sea`?`rgba(120, 210, 190, 0.85)`:`rgba(126, 214, 96, 0.88)`,o.beginPath(),o.moveTo(t.x,t.y),o.lineTo(r.x,r.y),o.stroke(),o.restore()}}let f=e.roadDestroy;if(f&&e.provinces[f.originId]){let t=e.provinces[f.originId],n=.78+Math.sin(this.animT*6)*.18;for(let r of f.candidates||[]){let i=e.provinces[r.id];if(!i)continue;let a=f.targetId===r.id;o.save(),o.setLineDash(a?[]:[8,5]),o.lineDashOffset=-this.animT*16,o.lineWidth=a?4:2.8,o.strokeStyle=a?`rgba(255, 92, 74, 0.98)`:`rgba(235, 62, 54, ${n.toFixed(2)})`,o.beginPath(),o.moveTo(t.x,t.y),o.lineTo(i.x,i.y),o.stroke(),o.restore()}}this._drawCities(o,e,i,a),this._drawCaravans(o,e),this._drawArmies(o,e),this._drawFleets(o,e),this._drawFloats(o,e),o.restore()}_landPath(e){e.beginPath();for(let t of be)t.forEach(([t,n],r)=>r===0?e.moveTo(t,n):e.lineTo(t,n)),e.closePath()}_drawCities(e,t,n,r){let i=this.zoom,a=Object.values(t.provinces),o=t.provinces[t.selectedProvinceId]||null,s=new Set(o?o.neighbors:[]),c=this.hoverProvId,l=t.roadBuild&&t.provinces[t.roadBuild.originId]?t.roadBuild:null,u=new Map(l?(l.candidates||[]).map(e=>[e.id,e]):[]),d=t.roadDestroy&&t.provinces[t.roadDestroy.originId]?t.roadDestroy:null,f=new Map(d?(d.candidates||[]).map(e=>[e.id,e]):[]),p=new Map;for(let e of a)p.set(e.id,{x:n/2+(e.x-this.camX)*i,y:r/2+(e.y-this.camY)*i});e.save(),e.setTransform(this._dpr,0,0,this._dpr,0,0);for(let n of a){let r=p.get(n.id),i=o&&o.id===n.id,a=c===n.id,m=s.has(n.id),h=n.owner===t.playerRealmId,g=!h&&ys(t,t.playerRealmId,n.owner),_=t.realms[n.owner];if(i){let t=17+Math.sin(this.animT*5)*2.5;e.strokeStyle=`#f6d169`,e.lineWidth=3,e.beginPath(),e.arc(r.x,r.y,t,0,Math.PI*2),e.stroke()}else m?(e.strokeStyle=g?`rgba(255, 120, 80, 0.95)`:`rgba(255, 226, 140, 0.85)`,e.lineWidth=2,e.setLineDash([4,3]),e.beginPath(),e.arc(r.x,r.y,14,0,Math.PI*2),e.stroke(),e.setLineDash([])):g&&(e.strokeStyle=`rgba(218, 52, 52, 0.8)`,e.lineWidth=1.8,e.beginPath(),e.arc(r.x,r.y,12,0,Math.PI*2),e.stroke());if(l&&u.has(n.id)){let t=l.targetId===n.id,i=15+Math.sin(this.animT*6+n.x)*3;e.strokeStyle=t?`#ffe07a`:`rgba(140, 235, 110, 0.95)`,e.lineWidth=t?3.4:2.6,e.beginPath(),e.arc(r.x,r.y,i,0,Math.PI*2),e.stroke(),e.strokeStyle=t?`rgba(255, 224, 122, 0.45)`:`rgba(140, 235, 110, 0.35)`,e.lineWidth=5,e.beginPath(),e.arc(r.x,r.y,i+4,0,Math.PI*2),e.stroke()}else l&&l.originId===n.id&&(e.strokeStyle=`#f6d169`,e.lineWidth=3,e.beginPath(),e.arc(r.x,r.y,16,0,Math.PI*2),e.stroke());if(d&&f.has(n.id)){let t=d.targetId===n.id,i=15+Math.sin(this.animT*6.5+n.x)*3;e.strokeStyle=t?`#ff7c6b`:`rgba(238, 68, 58, 0.96)`,e.lineWidth=t?3.5:2.6,e.beginPath(),e.arc(r.x,r.y,i,0,Math.PI*2),e.stroke(),e.strokeStyle=t?`rgba(255, 110, 92, 0.45)`:`rgba(238, 68, 58, 0.35)`,e.lineWidth=5,e.beginPath(),e.arc(r.x,r.y,i+4,0,Math.PI*2),e.stroke()}else d&&d.originId===n.id&&(e.strokeStyle=`#ff7c6b`,e.lineWidth=3,e.beginPath(),e.arc(r.x,r.y,16,0,Math.PI*2),e.stroke());a&&!i&&(e.strokeStyle=`rgba(255, 255, 255, 0.85)`,e.lineWidth=2,e.beginPath(),e.arc(r.x,r.y,13,0,Math.PI*2),e.stroke());let v=n.capital?9.5:n.kind===`fortress`?7:6;e.fillStyle=_?_.color:`#888`,e.strokeStyle=h?`#ffe285`:`#261b10`,e.lineWidth=h?2.2:1.5,n.kind===`fortress`&&!n.capital?lc(e,r.x-v,r.y-v,v*2,v*2,2):n.kind===`port`?(e.beginPath(),e.moveTo(r.x,r.y-v-1),e.lineTo(r.x+v+1,r.y),e.lineTo(r.x,r.y+v+1),e.lineTo(r.x-v-1,r.y),e.closePath()):(e.beginPath(),e.arc(r.x,r.y,v,0,Math.PI*2)),e.fill(),e.stroke(),n.capital&&_&&(e.font=`10px sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#fff`,e.fillText(_.emblem,r.x,r.y+.5))}let m=e=>o&&e.id===o.id?0:e.id===c||u.has(e.id)||f.has(e.id)?1:e.capital?3:s.has(e.id)?2:e.kind===`trade`||e.kind===`port`?4:5,h=(e,t)=>t<=1?!0:t===2?i>=1.05:t===3?i>=.5:t===4?i>=1.25:i>=1.9,g=a.slice().sort((e,t)=>m(e)-m(t)),_=[];for(let e of a){let t=p.get(e.id);_.push({x:t.x-10,y:t.y-10,w:20,h:20})}for(let e of Object.values(t.armies)){let t={x:n/2+(e.x-this.camX)*i,y:r/2+(e.y-this.camY)*i};_.push({x:t.x+16-20,y:t.y-17-11,w:40,h:22})}let v=e=>_.some(t=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h);for(let i of g){let a=m(i);if(!h(i,a))continue;let o=p.get(i.id);if(o.x<-80||o.y<-40||o.x>n+80||o.y>r+40)continue;let s=t.realms[i.owner],c=i.owner===t.playerRealmId,l=i.capital;e.font=l?`bold 12px Georgia, serif`:`600 10.5px Georgia, serif`;let u=l&&s?`${i.name} (${s.short})`:i.name,d=e.measureText(u).width+10,f=i.capital?9.5:6.5,g=[{x:o.x-d/2,y:o.y+f+4},{x:o.x-d/2,y:o.y-f-4-15},{x:o.x+f+5,y:o.y-7.5},{x:o.x-f-5-d,y:o.y-7.5},{x:o.x+f+2,y:o.y+f+3},{x:o.x-f-2-d,y:o.y+f+3},{x:o.x+f+2,y:o.y-f-3-15},{x:o.x-f-2-d,y:o.y-f-3-15},{x:o.x-d/2,y:o.y+f+20},{x:o.x-d/2,y:o.y-f-20-15},{x:o.x+f+18,y:o.y-7.5},{x:o.x-f-18-d,y:o.y-7.5},{x:o.x-d/2,y:o.y+f+36},{x:o.x-d/2,y:o.y-f-36-15},{x:o.x+f+8,y:o.y+f+18},{x:o.x-f-8-d,y:o.y+f+18}],y=null;for(let e of g){let t={x:e.x-2,y:e.y-1,w:d+4,h:17};if(!v(t)){y={c:e,rect:t};break}}if(!y&&i.capital){let e=1/0;for(let t of g){let n={x:t.x-2,y:t.y-1,w:d+4,h:17},r=0;for(let e of _){let t=Math.min(n.x+n.w,e.x+e.w)-Math.max(n.x,e.x),i=Math.min(n.y+n.h,e.y+e.h)-Math.max(n.y,e.y);t>0&&i>0&&(r+=t*i)}r<e&&(e=r,y={c:t,rect:n})}}if(!y){if(a>1)continue;y={c:g[0],rect:{x:g[0].x,y:g[0].y,w:d,h:15}}}_.push(y.rect);let b=a<=2;e.fillStyle=b?`rgba(40, 28, 12, 0.9)`:`rgba(24, 18, 12, 0.72)`,lc(e,y.c.x,y.c.y,d,15,4),e.fill(),b&&(e.strokeStyle=a===0?`#f6d169`:`rgba(246, 209, 105, 0.6)`,e.lineWidth=1,e.stroke()),e.textAlign=`center`,e.textBaseline=`top`,e.fillStyle=c?`#f7df94`:`#ede0c4`,e.fillText(u,y.c.x+d/2,y.c.y+2)}if(l){e.font=`bold 10.5px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;for(let[t,i]of u){let a=p.get(t);if(!a||a.x<-40||a.y<-40||a.x>n+40||a.y>r+40)continue;let o=`${i.type===`sea`?`⛵ `:``}${i.cost}g`,s=e.measureText(o).width+10,c=a.x-s/2,u=a.y-22-15;u<2&&(u=a.y+22);let d=l.targetId===t;e.fillStyle=d?`#f2c75a`:`rgba(28, 46, 20, 0.92)`,lc(e,c,u,s,15,5),e.fill(),e.strokeStyle=d?`#fff3c4`:`rgba(150, 230, 120, 0.9)`,e.lineWidth=1.2,e.stroke(),e.fillStyle=d?`#2a1c08`:`#d8f7c4`,e.fillText(o,a.x,u+7.5+.5)}}e.font=`bold 9.5px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t of a){if(t.supply!==`cutOff`)continue;let a=p.get(t.id);if(!a||a.x<-40||a.y<-40||a.x>n+40||a.y>r+40||i<.7&&!t.capital&&t.id!==(o&&o.id))continue;let s=`SUPPLY CUT`,c=e.measureText(s).width+8,l=a.x-c/2,u=a.y+12;e.fillStyle=`rgba(120, 18, 18, 0.94)`,lc(e,l,u,c,13,4),e.fill(),e.strokeStyle=`#ff7a6a`,e.lineWidth=1,e.stroke(),e.fillStyle=`#ffe1dc`,e.fillText(s,a.x,u+6.5+.5),e.strokeStyle=`rgba(235, 60, 50, `+(.55+.3*Math.sin(this.animT*4+t.x))+`)`,e.lineWidth=2.2,e.beginPath(),e.arc(a.x,a.y,13,0,Math.PI*2),e.stroke()}for(let t of a){let a=p.get(t.id);if(!(!a||a.x<-40||a.y<-40||a.x>n+40||a.y>r+40)&&(t.isPort&&(i>=.65||t.capital||t.id===(o&&o.id)||t.blockaded)&&(e.font=`bold 9px system-ui, sans-serif`,e.fillStyle=t.blockaded?`#ff7c6e`:`rgba(130, 210, 255, 0.92)`,e.fillText(`⚓`,a.x+11,a.y-8)),t.blockaded)){let n=15+Math.sin(this.animT*5+t.x)*2;e.strokeStyle=`rgba(240, 52, 52, 0.92)`,e.lineWidth=2.6,e.setLineDash([4,3]),e.beginPath(),e.arc(a.x,a.y,n,0,Math.PI*2),e.stroke(),e.setLineDash([]);let r=`BLOCKADED`,i=e.measureText(r).width+8;e.fillStyle=`rgba(145, 16, 16, 0.94)`,lc(e,a.x-i/2,a.y+14,i,13,4),e.fill(),e.fillStyle=`#ffd9d4`,e.font=`bold 8.5px system-ui, sans-serif`,e.fillText(r,a.x,a.y+20.5)}}e.restore(),this._labelCount=_.length}_drawCaravans(e,t){let n=Array.isArray(t.caravans)?t.caravans:[];if(!n.length)return;let r=1/this.zoom;for(let i of n){let n=ir(t,i);if(!n)continue;let a=t.realms[i.realmId],o=i.realmId===t.playerRealmId;if(!o&&this.zoom<.9)continue;let s=t.provinces[i.fromId],c=t.provinces[i.toId],l=s&&c&&c.x<s.x?-1:1;e.save(),e.translate(n.x,n.y+5*r),e.scale(r*(o?1:.82),r*(o?1:.82)),e.scale(l,1);let u=Math.sin(this.animT*6+n.x)*.5;e.translate(0,u),e.fillStyle=i.halted?`#8a6a4a`:o?`#f6cf5c`:`#d9b25a`,e.strokeStyle=`#4a2f0c`,e.lineWidth=1.1,e.beginPath(),e.moveTo(-6,-3),e.lineTo(6,-3),e.lineTo(5,2.5),e.lineTo(-5,2.5),e.closePath(),e.fill(),e.stroke(),e.fillStyle=a?a.color:`#7a4a1a`,e.beginPath(),e.moveTo(-5.5,-3),e.quadraticCurveTo(0,-9,5.5,-3),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#2a1b0c`,e.beginPath(),e.arc(-3.2,3.6,1.9,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(3.2,3.6,1.9,0,Math.PI*2),e.fill(),e.fillStyle=`#e8c878`,e.beginPath(),e.arc(-3.2,3.6,.7,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(3.2,3.6,.7,0,Math.PI*2),e.fill(),i.halted&&(e.scale(l,1),e.fillStyle=`#ff5a4a`,e.font=`bold 8px system-ui, sans-serif`,e.textAlign=`center`,e.fillText(`✖`,0,-11)),e.restore()}}_drawFloats(e,t){let n=Array.isArray(t.mapFloats)?t.mapFloats:[];if(!n.length)return;let r=1/this.zoom;e.save(),e.textAlign=`center`,e.textBaseline=`middle`;for(let t of n){let n=Math.min(1,t.age/t.life);e.globalAlpha=1-n*n,e.font=`bold `+(11*r).toFixed(2)+`px system-ui, sans-serif`,e.lineWidth=3*r,e.strokeStyle=`rgba(30, 18, 6, 0.85)`;let i=t.y-(22+n*18)*r;e.strokeText(t.text,t.x-14*r,i),e.fillStyle=t.color||`#ffe08a`,e.fillText(t.text,t.x-14*r,i)}e.restore()}_drawArmies(e,t){this._armyHits=[];let n=new Map;for(let e of Object.values(t.armies)){let t=e.targetProvId?`m:`+e.id:e.provinceId;n.has(t)||n.set(t,[]),n.get(t).push(e)}let r=new Map;for(let e of n.values())e.sort((e,n)=>(e.realmId===t.playerRealmId?-1:1)-(n.realmId===t.playerRealmId?-1:1)||(e.order||0)-(n.order||0)),e.forEach((t,n)=>r.set(t.id,{i:n,n:e.length}));for(let n of Object.values(t.armies)){let i=t.realms[n.realmId];if(!i)continue;let a=n.realmId===t.playerRealmId&&!n.isVassal,o=!!n.isVassal,s=!!n.isMercenary,c=r.get(n.id)||{i:0,n:1},l=c.n>1?(c.i-(c.n-1)/2)*40:0,u=c.n>1&&c.i%2==1?20:0;if(n.targetProvId){e.save(),e.strokeStyle=a?`#f5cf5e`:`rgba(220, 75, 55, 0.75)`,e.lineWidth=(a?3:2)/this.zoom,e.setLineDash([7/this.zoom,5/this.zoom]),e.beginPath(),e.moveTo(n.x,n.y);for(let r of n.path){let n=t.provinces[r];n&&e.lineTo(n.x,n.y)}e.stroke(),e.restore()}let d=1/this.zoom,f=n.x+(16+l)*d,p=n.y-(17+u)*d+Math.sin(this.animT*3.5+n.x)*1.4*d;if(a){let e=this.canvas.getBoundingClientRect();this._armyHits.push({id:n.id,x:e.width/2+(f-this.camX)*this.zoom,y:e.height/2+(p-this.camY)*this.zoom})}let m=a&&t.selectedArmyId===n.id&&Object.values(t.armies).filter(e=>e.realmId===t.playerRealmId).length>=1,h=vs(n);if(e.save(),e.translate(f,p),e.scale(d,d),m){let t=25+Math.sin(this.animT*4)*1.8;e.strokeStyle=`#ffd75a`,e.lineWidth=3,e.shadowColor=`rgba(255, 210, 80, 0.9)`,e.shadowBlur=8,e.beginPath(),e.ellipse(0,0,t,t*.72,0,0,Math.PI*2),e.stroke(),e.shadowBlur=0}n.blockading&&(e.strokeStyle=`#ff5a4a`,e.lineWidth=2,e.setLineDash([3,2]),e.beginPath(),e.ellipse(0,0,23,16,0,0,Math.PI*2),e.stroke(),e.setLineDash([]));let g=s?44:36;e.fillStyle=s?n.mercBanner||`#b5892a`:o?uc(i.color,.88):i.color,e.strokeStyle=s?`#ffd866`:a?`#fff0a6`:o?`#d8e8ff`:`#1b140e`,e.lineWidth=s?2.5:a?2.4:o?2:1.6,lc(e,-g/2,-10,g,18,o?8:5),e.fill(),e.stroke(),e.font=`bold 10.5px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=s?`#fffbe6`:o?`#fff8d6`:`#fff`,e.fillText(s?`💰⚔${h}`:o?`⚜${h}`:`⚔${h}`,0,-.5),e.restore()}}_drawFleets(e,t){this._fleetHits=[];let n=Object.values(t.fleets||{});if(!n.length)return;let r=1/this.zoom,i=t.selectedFleetId;for(let a of n){let n=t.realms[a.realmId];if(!n)continue;let o=a.realmId===t.playerRealmId,s=o&&a.id===i;if(a.movingTo&&t.provinces[a.movingTo]){let n=t.provinces[a.movingTo];e.save(),e.strokeStyle=o?`rgba(130, 220, 255, 0.9)`:`rgba(255, 130, 120, 0.7)`,e.lineWidth=2.2*r,e.setLineDash([6*r,4*r]),e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(n.waterX??n.x,n.waterY??n.y),e.stroke(),e.restore()}if(o){let e=this.mapToScreen(a.x,a.y);this._fleetHits.push({id:a.id,x:e.x,y:e.y})}e.save(),e.translate(a.x,a.y),e.scale(r,r);let c=Math.sin(this.animT*3.5+a.x*.05)*1.1;if(e.translate(0,c),s){let t=23+Math.sin(this.animT*4.5)*1.8;e.strokeStyle=`#7ee4ff`,e.lineWidth=2.6,e.shadowColor=`rgba(110, 220, 255, 0.9)`,e.shadowBlur=8,e.beginPath(),e.ellipse(0,0,t,t*.72,0,0,Math.PI*2),e.stroke(),e.shadowBlur=0}a.blockading&&(e.strokeStyle=`#ff4f44`,e.lineWidth=2.2,e.setLineDash([3,2]),e.beginPath(),e.ellipse(0,0,22,15,0,0,Math.PI*2),e.stroke(),e.setLineDash([])),e.fillStyle=o?`#163d5c`:`#2b1e24`,e.strokeStyle=o?`#9ee5ff`:n.color,e.lineWidth=o?2.2:1.7,lc(e,-19,-10,38,19,6),e.fill(),e.stroke(),e.fillStyle=n.color,e.fillRect(-15,-7,4,13),e.font=`bold 10px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#fff`;let l=`⛵${a.ships}${a.embarkedArmyId?`⚔`:a.blockading?`⚓`:``}`;e.fillText(l,2,-.5),e.restore()}}_drawCompassRose(e,t,n,r){e.save(),e.translate(t,n),e.strokeStyle=`rgba(72, 54, 30, 0.35)`,e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*.78,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,r*.65,0,Math.PI*2),e.stroke();for(let t=0;t<8;t++){let n=t*Math.PI/4,i=t%2==0?r:r*.62;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(n)*i,Math.sin(n)*i),e.stroke()}e.font=`bold 13px Georgia, serif`,e.fillStyle=`rgba(65, 45, 22, 0.65)`,e.textAlign=`center`,e.fillText(`N`,0,-r-4),e.restore()}};function lc(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+r-a,n),e.quadraticCurveTo(t+r,n,t+r,n+a),e.lineTo(t+r,n+i-a),e.quadraticCurveTo(t+r,n+i,t+r-a,n+i),e.lineTo(t+a,n+i),e.quadraticCurveTo(t,n+i,t,n+i-a),e.lineTo(t,n+a),e.quadraticCurveTo(t,n,t+a,n),e.closePath()}function uc(e,t){let n=e.replace(`#`,``),r=parseInt(n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${t})`}var t,n,r,pc,mc,hc,gc,_c,vc,yc=1e3,bc=1001,xc=1002,Sc=1003,Cc=1004,wc=1005,Tc=1006,Ec=1007,el=1008,tl=1009,nl=1010,rl=1011,il=1012,al=1013,ol=1014,sl=1015,cl=1016,ll=1017,ul=1018,dl=1020,fl=35902,pl=35899,ml=1021,hl=1022,gl=1023,_l=1026,vl=1027,yl=1028,bl=1029,xl=1030,Sl=1031,Cl=1033,wl=33776,Tl=33777,El=33778,eu=33779,tu=35840,nu=35841,ru=35842,iu=35843,au=36196,ou=37492,su=37496,cu=37488,lu=37489,uu=37490,du=37491,fu=37808,pu=37809,mu=37810,hu=37811,gu=37812,_u=37813,vu=37814,yu=37815,bu=37816,xu=37817,Su=37818,Cu=37819,wu=37820,Tu=37821,Eu=36492,ed=36494,td=36495,nd=36283,rd=36284,id=36285,ad=36286,od=2300,sd=2301,cd=2302,ld=2303,ud=2400,dd=2401,fd=2402,pd=3200,md=`srgb`,hd=`srgb-linear`,gd=`linear`,_d=`srgb`,vd=7680,yd=35044,bd=2e3;function xd(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Sd={};function Cd(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wd(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=wd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=wd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Td(...e){let t=e.join(` `);t in Sd||(Sd[t]=!0,L(...e))}var Ed={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ef=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tf=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nf=Math.PI/180,rf=180/Math.PI;function af(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tf[e&255]+tf[e>>8&255]+tf[e>>16&255]+tf[e>>24&255]+`-`+tf[t&255]+tf[t>>8&255]+`-`+tf[t>>16&15|64]+tf[t>>24&255]+`-`+tf[n&63|128]+tf[n>>8&255]+`-`+tf[n>>16&255]+tf[n>>24&255]+tf[r&255]+tf[r>>8&255]+tf[r>>16&255]+tf[r>>24&255]).toLowerCase()}function of(e,t,n){return Math.max(t,Math.min(n,e))}function sf(e,t,n){return(1-n)*e+n*t}function cf(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}gc=Symbol.iterator;var lf=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=of(this.x,e.x,t.x),this.y=of(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=of(this.x,e,t),this.y=of(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(of(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(of(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[gc](){yield this.x,yield this.y}};t=lf,t.prototype.isVector2=!0;var uf=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(of(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};_c=Symbol.iterator;var z=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=of(this.x,e.x,t.x),this.y=of(this.y,e.y,t.y),this.z=of(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=of(this.x,e,t),this.y=of(this.y,e,t),this.z=of(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(of(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(of(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[_c](){yield this.x,yield this.y,yield this.z}};n=z,n.prototype.isVector3=!0;var df=new z,ff=new uf,B=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Td(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pf.makeScale(e,t)),this}rotate(e){return Td(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return Td(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};r=B,r.prototype.isMatrix3=!0;var pf=new B,mf=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gf=function(){let e={enabled:!0,workingColorSpace:hd,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_f(e.r),e.g=_f(e.g),e.b=_f(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vf(e.r),e.g=vf(e.g),e.b=vf(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gd:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hd]:{primaries:t,whitePoint:r,transfer:gd,toXYZ:mf,fromXYZ:hf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:md},outputColorSpaceConfig:{drawingBufferColorSpace:md}},[md]:{primaries:t,whitePoint:r,transfer:_d,toXYZ:mf,fromXYZ:hf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:md}}}),e}();function _f(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vf(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yf,bf=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yf===void 0&&(yf=xd(`canvas`)),yf.width=e.width,yf.height=e.height;let t=yf.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yf}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xd(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_f(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_f(t[e]/255)*255):t[e]=_f(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xf=0,Sf=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=af(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cf(r[t].image)):e.push(Cf(r[t]))}else e=Cf(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cf(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var wf=0,Tf=new z,Ef=class e extends ef{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bc,i=bc,a=Tc,o=el,s=gl,c=tl,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=af(),this.name=``,this.source=new Sf(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new lf(0,0),this.repeat=new lf(1,1),this.center=new lf(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yc:e.x-=Math.floor(e.x);break;case bc:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yc:e.y-=Math.floor(e.y);break;case bc:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ef.DEFAULT_IMAGE=null,Ef.DEFAULT_MAPPING=300,Ef.DEFAULT_ANISOTROPY=1,vc=Symbol.iterator;var ep=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=of(this.x,e.x,t.x),this.y=of(this.y,e.y,t.y),this.z=of(this.z,e.z,t.z),this.w=of(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=of(this.x,e,t),this.y=of(this.y,e,t),this.z=of(this.z,e,t),this.w=of(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(of(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[vc](){yield this.x,yield this.y,yield this.z,yield this.w}};pc=ep,pc.prototype.isVector4=!0;var tp=class extends ef{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ep(0,0,e,t),this.scissorTest=!1,this.viewport=new ep(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ef({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sf(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},np=class extends tp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rp=class extends Ef{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sc,this.minFilter=Sc,this.wrapR=bc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ip=class extends Ef{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sc,this.minFilter=Sc,this.wrapR=bc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ap=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/op.setFromMatrixColumn(e,0).length(),i=1/op.setFromMatrixColumn(e,1).length(),a=1/op.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,lp)}lookAt(e,t,n){let r=this.elements;return fp.subVectors(e,t),fp.lengthSq()===0&&(fp.z=1),fp.normalize(),up.crossVectors(n,fp),up.lengthSq()===0&&(Math.abs(n.z)===1?fp.x+=1e-4:fp.z+=1e-4,fp.normalize(),up.crossVectors(n,fp)),up.normalize(),dp.crossVectors(fp,up),r[0]=up.x,r[4]=dp.x,r[8]=fp.x,r[1]=up.y,r[5]=dp.y,r[9]=fp.y,r[2]=up.z,r[6]=dp.z,r[10]=fp.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*ne,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*O+s*te+c*ie,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*ne,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*O+d*te+f*ie,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*ne,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*O+h*te+g*ie,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*ne,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*O+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=op.set(r[0],r[1],r[2]).length(),o=op.set(r[4],r[5],r[6]).length(),s=op.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sp.copy(this);let c=1/a,l=1/o,u=1/s;return sp.elements[0]*=c,sp.elements[1]*=c,sp.elements[2]*=c,sp.elements[4]*=l,sp.elements[5]*=l,sp.elements[6]*=l,sp.elements[8]*=u,sp.elements[9]*=u,sp.elements[10]*=u,t.setFromRotationMatrix(sp),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bd,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bd,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mc=ap,mc.prototype.isMatrix4=!0;var op=new z,sp=new ap,cp=new z(0,0,0),lp=new z(1,1,1),up=new z,dp=new z,fp=new z,pp=new ap,mp=new uf,hp=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(of(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-of(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(of(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-of(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(of(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-of(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mp.setFromEuler(this),this.setFromQuaternion(mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hp.DEFAULT_ORDER=`XYZ`;var gp=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_p=0,vp=new z,yp=new uf,bp=new ap,xp=new z,Sp=new z,Cp=new z,wp=new uf,Tp=new z(1,0,0),Ep=new z(0,1,0),em=new z(0,0,1),tm={type:`added`},nm={type:`removed`},rm={type:`childadded`,child:null},im={type:`childremoved`,child:null},am=class e extends ef{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=af(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new hp,r=new uf,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ap},normalMatrix:{value:new B}}),this.matrix=new ap,this.matrixWorld=new ap,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yp.setFromAxisAngle(e,t),this.quaternion.multiply(yp),this}rotateOnWorldAxis(e,t){return yp.setFromAxisAngle(e,t),this.quaternion.premultiply(yp),this}rotateX(e){return this.rotateOnAxis(Tp,e)}rotateY(e){return this.rotateOnAxis(Ep,e)}rotateZ(e){return this.rotateOnAxis(em,e)}translateOnAxis(e,t){return vp.copy(e).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tp,e)}translateY(e){return this.translateOnAxis(Ep,e)}translateZ(e){return this.translateOnAxis(em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bp.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xp.copy(e):xp.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sp.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bp.lookAt(Sp,xp,this.up):bp.lookAt(xp,Sp,this.up),this.quaternion.setFromRotationMatrix(bp),r&&(bp.extractRotation(r.matrixWorld),yp.setFromRotationMatrix(bp),this.quaternion.premultiply(yp.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tm),rm.child=e,this.dispatchEvent(rm),rm.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),im.child=e,this.dispatchEvent(im),im.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bp.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bp.multiply(e.parent.matrixWorld)),e.applyMatrix4(bp),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tm),rm.child=e,this.dispatchEvent(rm),rm.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sp,e,Cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sp,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};am.DEFAULT_UP=new z(0,1,0),am.DEFAULT_MATRIX_AUTO_UPDATE=!0,am.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var om=class extends am{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sm={type:`move`},cm=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new om,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new om,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new om,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new om;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lm={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},um={h:0,s:0,l:0},dm={h:0,s:0,l:0};function fm(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=md){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gf.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gf.workingColorSpace){return this.r=e,this.g=t,this.b=n,gf.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gf.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=of(t,0,1),n=of(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fm(i,r,e+1/3),this.g=fm(i,r,e),this.b=fm(i,r,e-1/3)}return gf.colorSpaceToWorking(this,r),this}setStyle(e,t=md){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=md){let n=lm[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_f(e.r),this.g=_f(e.g),this.b=_f(e.b),this}copyLinearToSRGB(e){return this.r=vf(e.r),this.g=vf(e.g),this.b=vf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=md){return gf.workingToColorSpace(pm.copy(this),e),Math.round(of(pm.r*255,0,255))*65536+Math.round(of(pm.g*255,0,255))*256+Math.round(of(pm.b*255,0,255))}getHexString(e=md){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gf.workingColorSpace){gf.workingToColorSpace(pm.copy(this),t);let n=pm.r,r=pm.g,i=pm.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gf.workingColorSpace){return gf.workingToColorSpace(pm.copy(this),t),e.r=pm.r,e.g=pm.g,e.b=pm.b,e}getStyle(e=md){gf.workingToColorSpace(pm.copy(this),e);let t=pm.r,n=pm.g,r=pm.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(um),this.setHSL(um.h+e,um.s+t,um.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(um),e.getHSL(dm);let n=sf(um.h,dm.h,t),r=sf(um.s,dm.s,t),i=sf(um.l,dm.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pm=new V;V.NAMES=lm;var mm=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new V(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},hm=class extends am{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hp,this.environmentIntensity=1,this.environmentRotation=new hp,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gm=new z,_m=new z,vm=new z,ym=new z,bm=new z,xm=new z,Sm=new z,Cm=new z,wm=new z,Tm=new z,Em=new ep,eh=new ep,th=new ep,nh=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gm.subVectors(e,t),r.cross(gm);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gm.subVectors(r,t),_m.subVectors(n,t),vm.subVectors(e,t);let a=gm.dot(gm),o=gm.dot(_m),s=gm.dot(vm),c=_m.dot(_m),l=_m.dot(vm),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ym)!==null&&ym.x>=0&&ym.y>=0&&ym.x+ym.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ym)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ym.x),s.addScaledVector(a,ym.y),s.addScaledVector(o,ym.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Em.setScalar(0),eh.setScalar(0),th.setScalar(0),Em.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Em,i.x),a.addScaledVector(eh,i.y),a.addScaledVector(th,i.z),a}static isFrontFacing(e,t,n,r){return gm.subVectors(n,t),_m.subVectors(e,t),gm.cross(_m).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gm.subVectors(this.c,this.b),_m.subVectors(this.a,this.b),gm.cross(_m).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bm.subVectors(r,n),xm.subVectors(i,n),Cm.subVectors(e,n);let s=bm.dot(Cm),c=xm.dot(Cm);if(s<=0&&c<=0)return t.copy(n);wm.subVectors(e,r);let l=bm.dot(wm),u=xm.dot(wm);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bm,a);Tm.subVectors(e,i);let f=bm.dot(Tm),p=xm.dot(Tm);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xm,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sm.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sm,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bm,a).addScaledVector(xm,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rh=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ah.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ah.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ah.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ah):ah.fromBufferAttribute(r,t),ah.applyMatrix4(e.matrixWorld),this.expandByPoint(ah);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oh.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oh.copy(e.boundingBox)),oh.applyMatrix4(e.matrixWorld),this.union(oh)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ah),ah.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ph),mh.subVectors(this.max,ph),sh.subVectors(e.a,ph),ch.subVectors(e.b,ph),lh.subVectors(e.c,ph),uh.subVectors(ch,sh),dh.subVectors(lh,ch),fh.subVectors(sh,lh);let t=[0,-uh.z,uh.y,0,-dh.z,dh.y,0,-fh.z,fh.y,uh.z,0,-uh.x,dh.z,0,-dh.x,fh.z,0,-fh.x,-uh.y,uh.x,0,-dh.y,dh.x,0,-fh.y,fh.x,0];return!_h(t,sh,ch,lh,mh)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,sh,ch,lh,mh))?!1:(hh.crossVectors(uh,dh),t=[hh.x,hh.y,hh.z],_h(t,sh,ch,lh,mh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ah).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ah).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ih[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ih[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ih[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ih[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ih[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ih[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ih[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ih[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ih)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ih=[new z,new z,new z,new z,new z,new z,new z,new z],ah=new z,oh=new rh,sh=new z,ch=new z,lh=new z,uh=new z,dh=new z,fh=new z,ph=new z,mh=new z,hh=new z,gh=new z;function _h(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gh.fromArray(e,a);let o=i.x*Math.abs(gh.x)+i.y*Math.abs(gh.y)+i.z*Math.abs(gh.z),s=t.dot(gh),c=n.dot(gh),l=r.dot(gh);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vh=new z,yh=new lf,bh=0,xh=class extends ef{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bh++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=sl,this.version=0,this._normalizationScale=e===void 0?void 0:cf(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yh.fromBufferAttribute(this,t),yh.applyMatrix3(e),this.setXY(t,yh.x,yh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vh.fromBufferAttribute(this,t),vh.applyMatrix3(e),this.setXYZ(t,vh.x,vh.y,vh.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vh.fromBufferAttribute(this,t),vh.applyMatrix4(e),this.setXYZ(t,vh.x,vh.y,vh.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vh.fromBufferAttribute(this,t),vh.applyNormalMatrix(e),this.setXYZ(t,vh.x,vh.y,vh.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vh.fromBufferAttribute(this,t),vh.transformDirection(e),this.setXYZ(t,vh.x,vh.y,vh.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=cf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=cf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},Sh=class extends xh{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ch=class extends xh{constructor(e,t,n){super(new Uint32Array(e),t,n)}},wh=class extends xh{constructor(e,t,n){super(new Float32Array(e),t,n)}},Th=new rh,Eh=new z,eg=new z,tg=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Th.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eh.subVectors(e,this.center);let t=Eh.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Eh,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eh.copy(e.center).add(eg)),this.expandByPoint(Eh.copy(e.center).sub(eg)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,rg=new ap,ig=new am,ag=new z,og=new rh,sg=new rh,cg=new z,lg=class e extends ef{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=af(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ch:Sh)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rg.makeRotationFromQuaternion(e),this.applyMatrix4(rg),this}rotateX(e){return rg.makeRotationX(e),this.applyMatrix4(rg),this}rotateY(e){return rg.makeRotationY(e),this.applyMatrix4(rg),this}rotateZ(e){return rg.makeRotationZ(e),this.applyMatrix4(rg),this}translate(e,t,n){return rg.makeTranslation(e,t,n),this.applyMatrix4(rg),this}scale(e,t,n){return rg.makeScale(e,t,n),this.applyMatrix4(rg),this}lookAt(e){return ig.lookAt(e),ig.updateMatrix(),this.applyMatrix4(ig.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ag).negate(),this.translate(ag.x,ag.y,ag.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new wh(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];og.setFromBufferAttribute(n),this.morphTargetsRelative?(cg.addVectors(this.boundingBox.min,og.min),this.boundingBox.expandByPoint(cg),cg.addVectors(this.boundingBox.max,og.max),this.boundingBox.expandByPoint(cg)):(this.boundingBox.expandByPoint(og.min),this.boundingBox.expandByPoint(og.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tg);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(og.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sg.setFromBufferAttribute(n),this.morphTargetsRelative?(cg.addVectors(og.min,sg.min),og.expandByPoint(cg),cg.addVectors(og.max,sg.max),og.expandByPoint(cg)):(og.expandByPoint(sg.min),og.expandByPoint(sg.max))}og.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cg.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cg));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cg.fromBufferAttribute(a,t),o&&(ag.fromBufferAttribute(e,t),cg.add(ag)),r=Math.max(r,n.distanceToSquared(cg))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xh(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new lf,p=new lf,m=new lf,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xh(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cg.fromBufferAttribute(e,t),cg.normalize(),e.setXYZ(t,cg.x,cg.y,cg.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xh(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ug=new z,dg=new z,fg=new B,pg=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ug.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ug),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fg.getNormalMatrix(e),r=this.coplanarPoint(ug).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mg=0,hg=class extends ef{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=af(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vd,this.stencilZFail=vd,this.stencilZPass=vd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pg().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new lf().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lf().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gg=new z,_g=new z,vg=new z,yg=new z,bg=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gg)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gg.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gg.copy(this.origin).addScaledVector(this.direction,t),gg.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_g.copy(e).add(t).multiplyScalar(.5),vg.copy(t).sub(e).normalize(),yg.copy(this.origin).sub(_g);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vg),o=yg.dot(this.direction),s=-yg.dot(vg),c=yg.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_g).addScaledVector(vg,d),f}intersectSphere(e,t){if(e.radius<0)return null;gg.subVectors(e.center,this.origin);let n=gg.dot(this.direction),r=gg.dot(gg)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gg)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let ne=S/w,re=C/w,ie=1/w,ae=T-ne*D,oe=E-re*D,se=O-ne*k,ce=ee-re*k,le=A-ne*j,ue=te-re*j,de=le*ce-ue*se,fe=ae*ue-oe*le,pe=se*oe-ce*ae;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ie*(de*D+fe*k+pe*j);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xg=class extends hg{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hp,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sg=new ap,Cg=new bg,wg=new tg,Tg=new z,Eg=new z,e_=new z,t_=new z,n_=new z,r_=new z,i_=new z,a_=new z,H=class extends am{constructor(e=new lg,t=new xg){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){r_.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(n_.fromBufferAttribute(s,e),a?r_.addScaledVector(n_,r):r_.addScaledVector(n_.sub(t),r))}t.add(r_)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wg.copy(n.boundingSphere),wg.applyMatrix4(i),Cg.copy(e.ray).recast(e.near),wg.containsPoint(Cg.origin)===!1&&(Cg.intersectSphere(wg,Tg)===null||Cg.origin.distanceToSquared(Tg)>(e.far-e.near)**2)||(Sg.copy(i).invert(),Cg.copy(e.ray).applyMatrix4(Sg),(n.boundingBox===null||Cg.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cg)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=o_(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=o_(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=o_(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=o_(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function o_(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Eg),e.getVertexPosition(c,e_),e.getVertexPosition(l,t_);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;a_.copy(s),a_.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(a_);return c<n.near||c>n.far?null:{distance:c,point:a_.clone(),object:e}}(e,t,n,r,Eg,e_,t_,i_);if(u){let e=new z;nh.getBarycoord(i_,Eg,e_,t_,e),i&&(u.uv=nh.getInterpolatedAttribute(i,s,c,l,e,new lf)),a&&(u.uv1=nh.getInterpolatedAttribute(a,s,c,l,e,new lf)),o&&(u.normal=nh.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};nh.getNormal(Eg,e_,t_,t.normal),u.face=t,u.barycoord=e}return u}var s_=class extends Ef{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sc,l=Sc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},c_=new tg,l_=new lf(.5,.5),u_=new z,d_=class{constructor(e=new pg,t=new pg,n=new pg,r=new pg,i=new pg,a=new pg){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bd,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),c_.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),c_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(c_)}intersectsSprite(e){return c_.center.set(0,0,0),c_.radius=.7071067811865476+l_.distanceTo(e.center),c_.applyMatrix4(e.matrixWorld),this.intersectsSphere(c_)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(u_.x=r.normal.x>0?e.max.x:e.min.x,u_.y=r.normal.y>0?e.max.y:e.min.y,u_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(u_)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},f_=new ap,p_=class e{constructor(){this.coordinateSystem=bd,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];f_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new d_),n[e].setFromProjectionMatrix(f_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new d_),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},m_=class extends hg{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},h_=new z,g_=new z,__=new ap,v_=new bg,y_=new tg,b_=new z,x_=new z,S_=class extends am{constructor(e=new lg,t=new m_){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)h_.fromBufferAttribute(t,e-1),g_.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=h_.distanceTo(g_);e.setAttribute(`lineDistance`,new wh(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),y_.copy(n.boundingSphere),y_.applyMatrix4(r),y_.radius+=i,e.ray.intersectsSphere(y_)===!1)return;__.copy(r).invert(),v_.copy(e.ray).applyMatrix4(__);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=C_(this,e,v_,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=C_(this,e,v_,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=C_(this,e,v_,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=C_(this,e,v_,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function C_(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(h_.fromBufferAttribute(s,i),g_.fromBufferAttribute(s,a),n.distanceSqToSegment(h_,g_,b_,x_)>r)return;b_.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(b_);if(!(c<t.near||c>t.far))return{distance:c,point:x_.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var w_=class extends Ef{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},T_=class extends Ef{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},E_=class extends Ef{constructor(e,t,n=ol,r,i,a,o=Sc,s=Sc,c,l=_l,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},e1=class extends E_{constructor(e,t=ol,n=301,r,i,a=Sc,o=Sc,s,c=_l){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},t1=class extends Ef{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},U=class e extends lg{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new wh(c,3)),this.setAttribute(`normal`,new wh(l,3)),this.setAttribute(`uv`,new wh(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},n1=class e extends lg{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new lf;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new wh(a,3)),this.setAttribute(`normal`,new wh(o,3)),this.setAttribute(`uv`,new wh(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},r1=class e extends lg{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new wh(u,3)),this.setAttribute(`normal`,new wh(d,3)),this.setAttribute(`uv`,new wh(f,2));function _(n){let i=p,a=new lf,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},i1=class e extends r1{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},a1=class e extends lg{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new lf,s=new lf,c=new lf;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new wh(i,3)),this.setAttribute(`normal`,new wh(i.slice(),3)),this.setAttribute(`uv`,new wh(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},o1=class e extends a1{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},s1=class e extends a1{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},c1=class e extends a1{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},l1=class e extends lg{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new wh(p,3)),this.setAttribute(`normal`,new wh(m,3)),this.setAttribute(`uv`,new wh(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},u1=class e extends lg{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new lf;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new wh(s,3)),this.setAttribute(`normal`,new wh(c,3)),this.setAttribute(`uv`,new wh(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},d1=class e extends lg{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new wh(p,3)),this.setAttribute(`normal`,new wh(m,3)),this.setAttribute(`uv`,new wh(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},f1=class e extends lg{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new wh(c,3)),this.setAttribute(`normal`,new wh(l,3)),this.setAttribute(`uv`,new wh(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function p1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(h1(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(h1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function m1(e){let t={};for(let n=0;n<e.length;n++){let r=p1(e[n]);for(let e in r)t[e]=r[e]}return t}function h1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function g1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gf.workingColorSpace}var _1={clone:p1,merge:m1},v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,b1=class extends hg{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=p1(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new lf().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ep().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ap().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},x1=class extends b1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},S1=class extends hg{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lf(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hp,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},C1=class extends hg{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},w1=class extends hg{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},T1=class extends m_{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function E1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var t0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},n0=class extends t0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dd:i=e,o=2*t-n;break;case fd:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dd:a=e,s=2*n-t;break;case fd:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},r0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},i0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},a0=class extends t0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=c0(n,t,g,y,r);i[p]=o0(x,o,_,b,m)}return i}};function o0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function s0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function c0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=o0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=s0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var l0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=E1(t,this.TimeBufferType),this.values=E1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:E1(e.times,Array),values:E1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),e0(e.settings)&&(n.settings={inTangents:E1(e.settings.inTangents,Array),outTangents:E1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new i0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new a0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case od:t=this.InterpolantFactoryMethodDiscrete;break;case sd:t=this.InterpolantFactoryMethodLinear;break;case cd:t=this.InterpolantFactoryMethodSmooth;break;case ld:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return od;case this.InterpolantFactoryMethodLinear:return sd;case this.InterpolantFactoryMethodSmooth:return cd;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;e0(this.settings)&&(u0(this.settings.inTangents,e),u0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;e0(this.settings)&&(d0(this.settings.inTangents,e),d0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cd,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,e0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function u0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function d0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}l0.prototype.ValueTypeName=``,l0.prototype.TimeBufferType=Float32Array,l0.prototype.ValueBufferType=Float32Array,l0.prototype.DefaultInterpolation=sd;var f0=class extends l0{constructor(e,t,n){super(e,t,n)}};f0.prototype.ValueTypeName=`bool`,f0.prototype.ValueBufferType=Array,f0.prototype.DefaultInterpolation=od,f0.prototype.InterpolantFactoryMethodLinear=void 0,f0.prototype.InterpolantFactoryMethodSmooth=void 0;var p0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};p0.prototype.ValueTypeName=`color`;var m0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};m0.prototype.ValueTypeName=`number`;var h0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)uf.slerpFlat(i,0,a,c-o,a,c,s);return i}},g0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new h0(this.times,this.values,this.getValueSize(),e)}};g0.prototype.ValueTypeName=`quaternion`,g0.prototype.InterpolantFactoryMethodSmooth=void 0;var _0=class extends l0{constructor(e,t,n){super(e,t,n)}};_0.prototype.ValueTypeName=`string`,_0.prototype.ValueBufferType=Array,_0.prototype.DefaultInterpolation=od,_0.prototype.InterpolantFactoryMethodLinear=void 0,_0.prototype.InterpolantFactoryMethodSmooth=void 0;var v0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};v0.prototype.ValueTypeName=`vector`;var y0=class extends am{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},b0=class extends y0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(am.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},x0=new ap,S0=new z,C0=new z,w0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lf(512,512),this.mapType=tl,this.map=null,this.mapPass=null,this.matrix=new ap,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new d_,this._frameExtents=new lf(1,1),this._viewportCount=1,this._viewports=[new ep(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;S0.setFromMatrixPosition(e.matrixWorld),t.position.copy(S0),C0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(C0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){x0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(x0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(x0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},T0=new z,E0=new uf,ev=new z,tv=class extends am{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ap,this.projectionMatrix=new ap,this.projectionMatrixInverse=new ap,this.coordinateSystem=bd,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(T0,E0,ev),ev.x===1&&ev.y===1&&ev.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(T0,E0,ev.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(T0,E0,ev),ev.x===1&&ev.y===1&&ev.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(T0,E0,ev.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nv=new z,rv=new lf,iv=new lf,av=class extends tv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rf*2*Math.atan(Math.tan(nf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nv.x,nv.y).multiplyScalar(-e/nv.z),nv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nv.x,nv.y).multiplyScalar(-e/nv.z)}getViewSize(e,t){return this.getViewBounds(e,rv,iv),t.subVectors(iv,rv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ov=class extends tv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sv=class extends w0{constructor(){super(new ov(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cv=class extends y0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(am.DEFAULT_UP),this.updateMatrix(),this.target=new am,this.shadow=new sv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lv=-90,uv=1,dv=class extends am{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new av(lv,uv,e,t);r.layers=this.layers,this.add(r);let i=new av(lv,uv,e,t);i.layers=this.layers,this.add(i);let a=new av(lv,uv,e,t);a.layers=this.layers,this.add(a);let o=new av(lv,uv,e,t);o.layers=this.layers,this.add(o);let s=new av(lv,uv,e,t);s.layers=this.layers,this.add(s);let c=new av(lv,uv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fv=class extends av{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pv=RegExp(`[\\[\\]\\.:\\/]`,`g`),mv=`[^\\[\\]\\.:\\/]`,hv=`((?:WC+[\\/:])*)`.replace(`WC`,mv),gv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mv),_v=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mv),vv=RegExp(`^`+hv+`([^\\[\\]:\\/]+)?`+gv+_v+`$`),yv=[`material`,`materials`,`bones`,`map`],bv=class{constructor(e,t,n){let r=n||xv.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xv=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pv,``)}static parseTrackName(e){let t=vv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xv.Composite=bv,xv.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xv.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xv.prototype.GetterByBindingType=[xv.prototype._getValue_direct,xv.prototype._getValue_array,xv.prototype._getValue_arrayElement,xv.prototype._getValue_toArray],xv.prototype.SetterByBindingTypeAndVersioning=[[xv.prototype._setValue_direct,xv.prototype._setValue_direct_setNeedsUpdate,xv.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xv.prototype._setValue_array,xv.prototype._setValue_array_setNeedsUpdate,xv.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xv.prototype._setValue_arrayElement,xv.prototype._setValue_arrayElement_setNeedsUpdate,xv.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xv.prototype._setValue_fromArray,xv.prototype._setValue_fromArray_setNeedsUpdate,xv.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new ap,Cv=class{constructor(e,t,n=0,r=1/0){this.ray=new bg(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new gp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Sv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sv),this}intersectObject(e,t=!0,n=[]){return Tv(e,this,n,t),n.sort(wv),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Tv(e[r],this,n,t);return n.sort(wv),n}};function wv(e,t){return e.distance-t.distance}function Tv(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Tv(r[e],t,n,!0)}}function Ev(e,t,n,r){let i=function(e){switch(e){case tl:case nl:return{byteLength:1,components:1};case il:case rl:case cl:return{byteLength:2,components:1};case ll:case ul:return{byteLength:2,components:4};case ol:case al:case sl:return{byteLength:4,components:1};case fl:case pl:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ml:return e*t;case yl:case bl:return e*t/i.components*i.byteLength;case xl:case Sl:return e*t*2/i.components*i.byteLength;case hl:return e*t*3/i.components*i.byteLength;case gl:case Cl:return e*t*4/i.components*i.byteLength;case wl:case Tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case El:case eu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nu:case iu:return Math.max(e,16)*Math.max(t,8)/4;case tu:case ru:return Math.max(e,8)*Math.max(t,8)/2;case au:case ou:case cu:case lu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case su:case uu:case du:case fu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _u:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Su:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Eu:case ed:case td:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nd:case rd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case id:case ad:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}hc=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},hc.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ey(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ty(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var ny={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new lf(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new lf(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},ry={basic:{uniforms:m1([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:ny.meshbasic_vert,fragmentShader:ny.meshbasic_frag},lambert:{uniforms:m1([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:ny.meshlambert_vert,fragmentShader:ny.meshlambert_frag},phong:{uniforms:m1([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ny.meshphong_vert,fragmentShader:ny.meshphong_frag},standard:{uniforms:m1([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ny.meshphysical_vert,fragmentShader:ny.meshphysical_frag},toon:{uniforms:m1([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new V(0)}}]),vertexShader:ny.meshtoon_vert,fragmentShader:ny.meshtoon_frag},matcap:{uniforms:m1([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:ny.meshmatcap_vert,fragmentShader:ny.meshmatcap_frag},points:{uniforms:m1([W.points,W.fog]),vertexShader:ny.points_vert,fragmentShader:ny.points_frag},dashed:{uniforms:m1([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ny.linedashed_vert,fragmentShader:ny.linedashed_frag},depth:{uniforms:m1([W.common,W.displacementmap]),vertexShader:ny.depth_vert,fragmentShader:ny.depth_frag},normal:{uniforms:m1([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:ny.meshnormal_vert,fragmentShader:ny.meshnormal_frag},sprite:{uniforms:m1([W.sprite,W.fog]),vertexShader:ny.sprite_vert,fragmentShader:ny.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ny.background_vert,fragmentShader:ny.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:ny.backgroundCube_vert,fragmentShader:ny.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ny.cube_vert,fragmentShader:ny.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ny.equirect_vert,fragmentShader:ny.equirect_frag},distance:{uniforms:m1([W.common,W.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ny.distance_vert,fragmentShader:ny.distance_frag},shadow:{uniforms:m1([W.lights,W.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:ny.shadow_vert,fragmentShader:ny.shadow_frag}};ry.physical={uniforms:m1([ry.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new lf(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new lf},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new lf},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:ny.meshphysical_vert,fragmentShader:ny.meshphysical_frag};var iy={r:0,b:0,g:0},ay=new ap,oy=new B;oy.set(-1,0,0,0,1,0,0,0,1);function sy(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(iy,g1(e)),n.buffers.color.setClear(iy.r,iy.g,iy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new U(1,1,1),new b1({name:`BackgroundCubeMaterial`,uniforms:p1(ry.backgroundCube.uniforms),vertexShader:ry.backgroundCube.vertexShader,fragmentShader:ry.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(oy),l.material.toneMapped=gf.getTransfer(i.colorSpace)!==_d,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new l1(2,2),new b1({name:`BackgroundMaterial`,uniforms:p1(ry.background.uniforms),vertexShader:ry.background.vertexShader,fragmentShader:ry.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gf.getTransfer(i.colorSpace)!==_d,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function cy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ly(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function uy(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dy(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pg,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fy=class extends np{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new w_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new U(5,5,5),i=new b1({name:`CubemapFromEquirect`,uniforms:p1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Tc),new dv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},py=256,my=3,hy=20,gy=256,_y=16,vy=3,yy=new z,by=new V,xy=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dv(1,10,null),this._boxMesh=new H(new U(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yy}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(by));let h=new dv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ty(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(py,function(e){return 2**Math.floor(Math.log(e)/Math.LN2)}(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?py:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sy(e,!1,!1),n=Math.log2(e)-my;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sy(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ty()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cy(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Cy(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_y}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_y);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vy)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gy*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cy(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Sy(e,t,n){return new fy(e,{minFilter:el,generateMipmaps:t,type:cl,colorSpace:hd,depthBuffer:n})}function Cy(e,t,n){return new b1({name:e,uniforms:t,vertexShader:ny.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wy(){return Cy(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ty(){return Cy(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ey(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xy(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new xy(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new fy(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function e2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Td(`WebGLRenderer: `+e+` extension not supported.`),t}}}function t2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ch:Sh)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function n2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function r2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function i2(e,t,n){let r=new WeakMap,i=new ep;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new rp(h,p,m,u);g.type=sl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new lf(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function a2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var o2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function s2(e,t,n,r,i,a){let o=new np(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lg;u.setAttribute(`position`,new wh([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new wh([0,2,0,0,2,0],2));let d=new x1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new ov(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new np(t,n,{type:cl,depthBuffer:!1,stencilBuffer:!1}),c=new np(t,n,{type:cl,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new E_(t,n),a===!0&&(l.format=vl,l.type=dl)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gf.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=o2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var c2=new Ef,l2=new E_(1,1),u2=new e1(1),d2=new rp,f2=new ip,p2=new w_,m2=[],h2=[],g2=new Float32Array(16),_2=new Float32Array(9),v2=new Float32Array(4);function y2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=m2[i];if(a===void 0&&(a=new Float32Array(i),m2[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function b2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function x2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function S2(e,t){let n=h2[t];n===void 0&&(n=new Int32Array(t),h2[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function C2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function w2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b2(n,t))return;e.uniform2fv(this.addr,t),x2(n,t)}}function T2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(b2(n,t))return;e.uniform3fv(this.addr,t),x2(n,t)}}function E2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b2(n,t))return;e.uniform4fv(this.addr,t),x2(n,t)}}function e4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),x2(n,t)}else{if(b2(n,r))return;v2.set(r),e.uniformMatrix2fv(this.addr,!1,v2),x2(n,r)}}function t4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),x2(n,t)}else{if(b2(n,r))return;_2.set(r),e.uniformMatrix3fv(this.addr,!1,_2),x2(n,r)}}function n4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),x2(n,t)}else{if(b2(n,r))return;g2.set(r),e.uniformMatrix4fv(this.addr,!1,g2),x2(n,r)}}function r4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function i4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b2(n,t))return;e.uniform2iv(this.addr,t),x2(n,t)}}function a4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b2(n,t))return;e.uniform3iv(this.addr,t),x2(n,t)}}function o4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b2(n,t))return;e.uniform4iv(this.addr,t),x2(n,t)}}function s4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function c4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b2(n,t))return;e.uniform2uiv(this.addr,t),x2(n,t)}}function l4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b2(n,t))return;e.uniform3uiv(this.addr,t),x2(n,t)}}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b2(n,t))return;e.uniform4uiv(this.addr,t),x2(n,t)}}function d4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function f4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?d4(l2):c2,n.setTexture2D(t||a,i)}function p4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||f2,i)}function m4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?d4(u2):p2,n.setTextureCube(t||a,i)}function h4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||d2,i)}function g4(e,t){e.uniform1fv(this.addr,t)}function _4(e,t){let n=y2(t,this.size,2);e.uniform2fv(this.addr,n)}function v4(e,t){let n=y2(t,this.size,3);e.uniform3fv(this.addr,n)}function y4(e,t){let n=y2(t,this.size,4);e.uniform4fv(this.addr,n)}function b4(e,t){let n=y2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function x4(e,t){let n=y2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function S4(e,t){let n=y2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function C4(e,t){e.uniform1iv(this.addr,t)}function w4(e,t){e.uniform2iv(this.addr,t)}function T4(e,t){e.uniform3iv(this.addr,t)}function E4(e,t){e.uniform4iv(this.addr,t)}function e3(e,t){e.uniform1uiv(this.addr,t)}function t3(e,t){e.uniform2uiv(this.addr,t)}function n3(e,t){e.uniform3uiv(this.addr,t)}function r3(e,t){e.uniform4uiv(this.addr,t)}function i3(e,t,n){let r=this.cache,i=t.length,a=S2(n,i),o;b2(r,a)||(e.uniform1iv(this.addr,a),x2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?d4(l2):c2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function a3(e,t,n){let r=this.cache,i=t.length,a=S2(n,i);b2(r,a)||(e.uniform1iv(this.addr,a),x2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||f2,a[e])}function o3(e,t,n){let r=this.cache,i=t.length,a=S2(n,i),o;b2(r,a)||(e.uniform1iv(this.addr,a),x2(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?d4(u2):p2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function s3(e,t,n){let r=this.cache,i=t.length,a=S2(n,i);b2(r,a)||(e.uniform1iv(this.addr,a),x2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||d2,a[e])}var c3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return C2;case 35664:return w2;case 35665:return T2;case 35666:return E2;case 35674:return e4;case 35675:return t4;case 35676:return n4;case 5124:case 35670:return r4;case 35667:case 35671:return i4;case 35668:case 35672:return a4;case 35669:case 35673:return o4;case 5125:return s4;case 36294:return c4;case 36295:return l4;case 36296:return u4;case 35678:case 36198:case 36298:case 36306:case 35682:return f4;case 35679:case 36299:case 36307:return p4;case 35680:case 36300:case 36308:case 36293:return m4;case 36289:case 36303:case 36311:case 36292:return h4}}(t.type)}},l3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return g4;case 35664:return _4;case 35665:return v4;case 35666:return y4;case 35674:return b4;case 35675:return x4;case 35676:return S4;case 5124:case 35670:return C4;case 35667:case 35671:return w4;case 35668:case 35672:return T4;case 35669:case 35673:return E4;case 5125:return e3;case 36294:return t3;case 36295:return n3;case 36296:return r3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return a3;case 35680:case 36300:case 36308:case 36293:return o3;case 36289:case 36303:case 36311:case 36292:return s3}}(t.type)}},u3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},d3=/(\w+)(\])?(\[|\.)?/g;function f3(e,t){e.seq.push(t),e.map[t.id]=t}function p3(e,t,n){let r=e.name,i=r.length;for(d3.lastIndex=0;;){let a=d3.exec(r),o=d3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){f3(n,l===void 0?new c3(s,e,t):new l3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new u3(s),f3(n,e)),n=e}}}var m3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);p3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function h3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var g3=37297,_3=0,v3=new B;function y3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var b3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x3=new z;function S3(e){return e!==``}function C3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T3=/^[ \t]*#include +<([\w\d./]+)>/gm;function E3(e){return e.replace(T3,e6)}function e6(e,t){let n=ny[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return E3(n)}var t6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n6(e){return e.replace(t6,r6)}function r6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i6(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var a6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o6={302:`ENVMAP_MODE_REFRACTION`},s6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(S3).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S3).join(`
`)).length>0&&(g+=`
`)):(h=[i6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(S3).join(`
`),g=[i6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ny.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b3[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ny.colorspace_pars_fragment,function(e,t){let n=function(e){gf._getMatrix(v3,gf.workingColorSpace,e);let t=`mat3( ${v3.elements.map(e=>e.toFixed(4))} )`;switch(gf.getTransfer(e)){case gd:return[t,`LinearTransferOETF`];case _d:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gf.getLuminanceCoefficients(x3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x3.x.toFixed(4)}, ${x3.y.toFixed(4)}, ${x3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(S3).join(`
`)),o=E3(o),o=C3(o,n),o=w3(o,n),s=E3(s),s=C3(s,n),s=w3(s,n),o=n6(o),s=n6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=h3(i,i.VERTEX_SHADER,v),x=h3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y3(i,b,`vertex`),n=y3(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new m3(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,g3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l6=0,u6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d6(e),t.set(e,n)),n}},d6=class{constructor(e){this.id=l6++,this.code=e,this.usedTimes=0}};function f6(e,t,n,r,i,a){let o=new gp,s=new u6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ry[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,M=_e&&!!i.diffuseRoughnessMap,et=be&&!!i.iridescenceMap,tt=be&&!!i.iridescenceThicknessMap,nt=xe&&!!i.sheenColorMap,N=xe&&!!i.sheenRoughnessMap,rt=!!i.specularMap,P=!!i.specularColorMap,F=!!i.specularIntensityMap,it=Se&&!!i.transmissionMap,at=Se&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gf.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?ft.length-1:null,envMapSize:oe?ft[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:M,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:xe,sheenColorMap:nt,sheenRoughnessMap:N,specularMap:rt,specularColorMap:P,specularIntensityMap:F,transmission:Se,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:M&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:N&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:P&&p(i.specularColorMap.channel),specularIntensityMapUv:F&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&gf.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&gf.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ry[t];n=_1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m6),r.length>1&&r.sort(t||h6),i.length>1&&i.sort(t||h6)}}}function _6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g6,e.set(t,[i])):n>=r.length?(i=new g6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function v6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var y6=0;function b6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function x6(e){let t=new v6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lf};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lf,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new ap,o=new ap;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(b6);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=y6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function S6(e){let t=new x6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function C6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new S6(e),t.set(n,[a])):r>=i.length?(a=new S6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var w6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,E6=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],eb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],tb=new ap,nb=new z,rb=new z;function ib(e,t,n){let r=new d_,i=new lf,a=new lf,o=new ep,s=new C1,c=new w1,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new b1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lf},radius:{value:4}},vertexShader:w6,fragmentShader:T6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new lg;m.setAttribute(`position`,new xh(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new H(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new np(i.x,i.y,{format:xl,type:cl,minFilter:Tc,magFilter:Tc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new E_(i.x,i.y,sl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_l,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sc,d.map.depthTexture.magFilter=Sc}else l.isPointLight?(d.map=new fy(i.x),d.map.depthTexture=new e1(i.x,ol)):(d.map=new np(i.x,i.y),d.map.depthTexture=new E_(i.x,i.y,ol)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_l,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Tc,d.map.depthTexture.magFilter=Tc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sc,d.map.depthTexture.magFilter=Sc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),nb.setFromMatrixPosition(l.matrixWorld),e.position.copy(nb),rb.copy(e.position),rb.add(E6[t]),e.up.copy(eb[t]),e.lookAt(rb),e.updateMatrixWorld(),n.makeTranslation(-nb.x,-nb.y,-nb.z),tb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(tb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new np(i.x,i.y,{format:xl,type:cl}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ab(e,t){let n=new function(){let t=!1,n=new ep,r=null,i=new ep(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ed[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new ep().fromArray(re),oe=new ep().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,ne={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ob(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lf,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xd(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gd:gf.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){ee(e.target)}function O(e){k(e.target)}function ee(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&A(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function k(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function A(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let te=0;function j(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=gf.getPrimaries(gf.workingColorSpace),r=o.colorSpace===``?null:gf.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),ee;if(oe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vl,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){ee=m[t].mipmaps;for(let r=0;r<ee.length;r++){let i=ee[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(ee=o.mipmaps,T&&E){ee.length>0&&O++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<ee.length;r++){let i=ee[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<ee.length;r++){let i=ee[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let re={[yc]:e.REPEAT,[bc]:e.CLAMP_TO_EDGE,[xc]:e.MIRRORED_REPEAT},ie={[Sc]:e.NEAREST,[Cc]:e.NEAREST_MIPMAP_NEAREST,[wc]:e.NEAREST_MIPMAP_LINEAR,[Tc]:e.LINEAR,[Ec]:e.LINEAR_MIPMAP_NEAREST,[el]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=gf.getPrimaries(gf.workingColorSpace),r=o.colorSpace===``?null:gf.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=_e(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===vl,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ev(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ev(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ve(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):j(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gf.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=j,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?k(t):ee(t))}m.clear(),d.clear()}}function sb(e,t){return{convert:function(n,r=``){let i,a=gf.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var cb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ub=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new t1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new b1({vertexShader:cb,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new l1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},db=class extends ef{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ub,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new lf,C=null,w=null,T=new av;T.viewport=new ep;let E=new av;E.viewport=new ep;let D=[T,E],O=new fv,ee=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,k=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new cm,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new cm,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new cm,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,j),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vl:_l,a=_.stencil?dl:ol);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new np(d.textureWidth,d.textureHeight,{format:gl,type:tl,depthTexture:new E_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new np(f.framebufferWidth,f.framebufferHeight,{format:gl,type:tl,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(ee!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ee=O.near,k=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ne(O,i);for(let e=0;e<a.length;e++)ne(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rf*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new ey;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new av,o.layers.enable(n),o.viewport=new ep,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new t1,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},fb=new ap,pb=new B;pb.set(-1,0,0,0,1,0,0,0,1);function mb(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(fb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(pb),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,g1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function hb(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_b=null,vb=class{constructor(e={}){let{canvas:t=function(){let e=xd(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tl}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Cl,Sl,bl]),g=new Set([tl,ol,il,dl,ll,ul]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,ee=null,k=null;this._outputColorSpace=md;let A=0,te=0,j=null,ne=-1,re=null,ie=new ep,ae=new ep,oe=null,se=new V(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,me=new ep(0,0,le,ue),he=new ep(0,0,le,ue),ge=!1,_e=new d_,ve=new p_,ye=!1,be=!1,xe=new ap,Se=new z,Ce=new ep,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return j===null?de:1}let M=n;function et(e,n){return t.getContext(e,n)}let tt,nt,N,rt,P,F,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ct,!1),t.addEventListener(`webglcontextrestored`,wt,!1),t.addEventListener(`webglcontextcreationerror`,Tt,!1),M===null){let t=`webgl2`;if((M=et(t,e))===null)throw et(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}xt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,wt,!1),t.removeEventListener(`webglcontextcreationerror`,Tt,!1),R(`WebGLRenderer: `+e.message),e}function xt(){tt=new e2(M),tt.init(),vt=new sb(M,tt),nt=new uy(M,tt,e,vt),N=new ab(M,tt),nt.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),O=M.createFramebuffer(),ee=M.createFramebuffer(),k=M.createFramebuffer(),rt=new r2(M),P=new p6,F=new ob(M,tt,N,P,nt,vt,rt),it=new Ey(T),at=new ty(M),yt=new cy(M,at),ot=new t2(M,at,rt,yt),st=new a2(M,ot,at,yt,rt),ht=new i2(M,nt,F),ft=new dy(P),ct=new f6(T,it,tt,nt,yt,ft),lt=new mb(T,P),ut=new _6,dt=new C6(tt),mt=new sy(T,it,N,st,p,s),pt=new ib(T,st,nt),bt=new hb(M,rt,nt,N),gt=new ly(M,tt,rt),_t=new n2(M,tt,rt),rt.programs=ct.programs,T.capabilities=nt,T.extensions=tt,T.properties=P,T.renderLists=ut,T.shadowMap=pt,T.state=N,T.info=rt}m!==1009&&(w=new s2(m,t.width,t.height,o,r,i));let St=new db(T,M);function Ct(e){e.preventDefault(),Cd(`WebGLRenderer: Context Lost.`),E=!0}function wt(){Cd(`WebGLRenderer: Context Restored.`),E=!1;let e=rt.autoReset,t=pt.enabled,n=pt.autoUpdate,r=pt.needsUpdate,i=pt.type;xt(),rt.autoReset=e,pt.enabled=t,pt.autoUpdate=n,pt.needsUpdate=r,pt.type=i}function Tt(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Et(e){let t=e.target;t.removeEventListener(`dispose`,Et),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial&&ct.releaseShaderCache(e))})(e),P.remove(e)}(t)}function en(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ye===!0&&ft.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,fn(e,t,r),e.side=0,e.needsUpdate=!0,fn(e,t,r),e.side=2):fn(e,t,r)}this.xr=St,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){St.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),N.viewport(ie.copy(me).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),N.scissor(ae.copy(he).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){N.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=h.has(t)}if(e){let e=j.texture.type,t=g.has(e),n=mt.getClearColor(),r=mt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,M.clearBufferuiv(M.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,M.clearBufferiv(M.COLOR,0,v))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,wt,!1),t.removeEventListener(`webglcontextcreationerror`,Tt,!1),mt.dispose(),ut.dispose(),dt.dispose(),F.dispose(),P.dispose(),it.dispose(),st.dispose(),ot.dispose(),yt.dispose(),bt.dispose(),ct.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,nn),St.removeEventListener(`sessionend`,rn),an.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=we),F.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gf.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=P.get(r),b=x.state.lights;if(ye===!0&&(be===!0||e!==re)){let t=e===re&&r.id===ne;ft.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ft.numPlanes||v.numIntersection!==ft.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===dn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=P.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=fn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):fn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,ee=!1,k=w.getUniforms(),A=v.uniforms;if(N.useProgram(w.program)&&(ee=O=E=!0),r.id!==ne&&(ne=r.id,O=!0),E||re!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(M,`projectionMatrix`,e.projectionMatrix),k.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(M,Se.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&k.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,ee=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(M,`sunShadowMap`,b.state.sunShadowMap,F),b.state.directionalShadowMap.length>0&&k.setValue(M,`directionalShadowMap`,b.state.directionalShadowMap,F),b.state.spotShadowMap.length>0&&k.setValue(M,`spotShadowMap`,b.state.spotShadowMap,F),b.state.pointShadowMap.length>0&&k.setValue(M,`pointShadowMap`,b.state.pointShadowMap,F)),i.isSkinnedMesh){k.setOptional(M,i,`bindMatrix`),k.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(M,`boneTexture`,e.boneTexture,F))}i.isBatchedMesh&&(k.setOptional(M,i,`batchingTexture`),k.setValue(M,`batchingTexture`,i._matricesTexture,F),k.setOptional(M,i,`batchingIdTexture`),k.setValue(M,`batchingIdTexture`,i._indirectTexture,F),k.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(M,`batchingColorTexture`,i._colorsTexture,F));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&ht.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(_b===null&&(_b=new s_(gb,16,16,xl,cl),_b.name=`DFG_LUT`,_b.minFilter=Tc,_b.magFilter=Tc,_b.wrapS=bc,_b.wrapT=bc,_b.generateMipmaps=!1,_b.needsUpdate=!0),_b)),O){if(k.setValue(M,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,ee),a&&r.fog===!0&&lt.refreshFogUniforms(A,a),lt.refreshMaterialUniforms(A,r,de,ue,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}m3.upload(M,pn(v),A,F)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(m3.upload(M,pn(v),A,F),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(M,`center`,i.center),k.setValue(M,`modelViewMatrix`,i.modelViewMatrix),k.setValue(M,`normalMatrix`,i.normalMatrix),k.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];bt.update(n,w),bt.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;yt.setup(i,r,s,n,c);let h,g=gt;if(c!==null&&(h=at.get(c),(g=_t).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(tt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=dt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),be=this.localClippingEnabled,(ye=ft.init(this.clippingPlanes,be))===!0&&ft.setGlobalState(this.clippingPlanes,t),D!==null&&pt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];en(o,n,t,e),r.add(o)}else en(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=P.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tn=null;function nn(){an.stop()}function rn(){an.start()}let an=new ey;function on(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=st.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=st.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)on(i[e],t,n,r)}function sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ye===!0&&ft.setGlobalState(T.clippingPlanes,n),r&&N.viewport(ie.copy(r)),i.length>0&&ln(i,t,n),a.length>0&&ln(a,t,n),o.length>0&&ln(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=tt.has(`EXT_color_buffer_half_float`)||tt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new np(1,1,{generateMipmaps:!0,type:e?cl:tl,minFilter:el,samples:Math.max(4,nt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gf.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ie;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(se),(ce=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Te&&mt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ye===!0&&ft.setGlobalState(T.clippingPlanes,r),ln(e,n,r),F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a),tt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,un(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(se,ce),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ln(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&un(o,t,n,s,l,c)}}function un(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function dn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function fn(e,t,n){t.isScene!==!0&&(t=we);let r=P.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Et),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return mn(e,s),d}else s.uniforms=ct.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ft.uniform),mn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=dn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function pn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=m3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function mn(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function hn(e){let t=P.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}an.setAnimationLoop(function(e){tn&&tn(e)}),typeof self<`u`&&an.setContext(self),this.setAnimationLoop=function(e){tn=e,St.setAnimationLoop(e),e===null?an.stop():an.start()},St.addEventListener(`sessionstart`,nn),St.addEventListener(`sessionend`,rn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=w!==null&&(j===null||n)&&w.begin(T,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,j),x=dt.get(e,C.length),x.init(t),x.state.textureUnits=F.getTextureUnits(),C.push(x),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,bd,t.reversedDepth),be=this.localClippingEnabled,ye=ft.init(this.clippingPlanes,be),b=ut.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&on(e,t,-1/0,T.sortObjects)}on(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(fe,pe),(Te=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&mt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ft.beginShadows();let i=x.state.shadowsArray;if(pt.render(i,e,t),ye===!0&&ft.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)cn(n,r,e,i[t]);Te&&mt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];sn(b,e,n,n.viewport)}}else r.length>0&&cn(n,r,e,t),Te&&mt.render(e),sn(b,e,t)}j!==null&&te===0&&(F.updateMultisampleRenderTarget(j),F.updateRenderTargetMipmap(j)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),yt.resetDefaultState(),ne=-1,re=null,C.pop(),C.length>0?(x=C[C.length-1],F.setTextureUnits(x.state.textureUnits),ye===!0&&ft.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,A=t,te=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,N.viewport(ie),N.scissor(ae),N.setScissorTest(oe),ne=-1;return}if(o.__webglFramebuffer===void 0)F.setupRenderTarget(e);else if(o.__hasExternalTextures)F.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);F.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&F.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(me).multiplyScalar(de).floor(),ae.copy(he).multiplyScalar(de).floor(),oe=ge;if(n!==0&&(r=O),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(ie),N.scissor(ae),N.setScissorTest(oe),i){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=P.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}ne=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=hn(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,vt.convert(c),vt.convert(l),a)}finally{let e=j===null?null:P.get(j).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=hn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,vt.convert(l),vt.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=j===null?null:P.get(j).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;F.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=vt.convert(t.format),_=vt.convert(t.type),v;t.isData3DTexture?(F.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(F.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(F.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ee),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,k);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&F.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?F.setTextureCube(e,0):e.isData3DTexture?F.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?F.setTexture2DArray(e,0):F.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){A=0,te=0,j=null,N.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gf._getDrawingBufferColorSpace(e),t.unpackColorSpace=gf._getUnpackColorSpace()}},yb=120,bb=90,xb=7.2,Sb={temperate:{sky:9025752,fog:0x9ec4dc,groundA:4944952,groundB:6458437,hill:5732414,treeLeaf:2774567,treeTrunk:5914152,stream:3898536},mediterranean:{sky:9618662,fog:0xc2d8e4,groundA:9277266,groundB:0xa69f62,hill:0x9e8f58,treeLeaf:5007416,treeTrunk:7033401,stream:3835053},desert:{sky:0xd8c39b,fog:0xdccaa4,groundA:0xc9a96e,groundB:0xd8ba82,hill:0xb99457,treeLeaf:5012539,treeTrunk:8019002,stream:4232360},steppe:{sky:0x9cbdd6,fog:0xbfd0d9,groundA:9145161,groundB:0xa39c57,hill:8944968,treeLeaf:5204532,treeTrunk:6112814,stream:4357276},savanna:{sky:0xd1ba88,fog:0xdac89c,groundA:0xb49650,groundB:0xc4a45c,hill:0x9f7e41,treeLeaf:4746798,treeTrunk:6702632,stream:4097433},asian:{sky:0x9ac0cc,fog:0xc1d5d8,groundA:5799234,groundB:7246415,hill:5336636,treeLeaf:3040312,treeTrunk:5532468,stream:3901086}},Cb={line:{id:`line`,name:`Line`,icon:`▬`,moveMul:1,defMul:1,missileDef:1,chargeMul:1},shield_wall:{id:`shield_wall`,name:`Shield Wall`,icon:`🛡`,moveMul:.68,defMul:1.45,missileDef:1.55,chargeMul:.7},wedge:{id:`wedge`,name:`Wedge`,icon:`▲`,moveMul:1.08,defMul:.88,missileDef:.9,chargeMul:1.38},loose:{id:`loose`,name:`Loose`,icon:`⋯`,moveMul:1.05,defMul:.85,missileDef:1.38,chargeMul:.85}};function wb(e,t=0){let n=Number(e);return Number.isFinite(n)?n:t}function Tb(e,t=0){return Math.round(wb(e,t))}function Eb(e){let t=wb(e,0);for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var e8=class{constructor(e,t,n){this.container=e,this.overlayLayer=t,this.callbacks=n||{},this.scene=null,this.camera=null,this.renderer=null,this.raycaster=new Cv,this.pointer=new lf,this.active=!1,this.turn=1,this.phase=`player`,this.squads=[],this.selectedSquadId=null,this.woods=[],this.forests=this.woods,this.hills=[],this.river=null,this.riverMesh=null,this.bridges=[],this.navalMode=!1,this.oceanMesh=null,this.navalShips=[],this.navalBridges=[],this.siegeState=null,this.gateDoors=[],this.gateBannerEl=null,this.arrows=[],this.boulders=[],this.effects=[],this.animations=[],this.callouts=[],this.stats={volleysFired:0,bouldersFired:0,ramHits:0,traitTriggers:{}},this.battleConfig=null,this.result=null,this.camTarget=new z(0,0,4),this.camYaw=0,this.camPitch=.72,this.camDist=66,this.dragging=!1,this.dragMode=`pan`,this.dragMoved=!1,this.lastMouse={x:0,y:0},this.moveRingGroup=null,this.rangeRingMesh=null,this.hoverRingMesh=null,this.groundPlane=null,this.bannerEls=new Map,this.preview=null,this.attackPreview=null,this.previewGroup=null,this.pointers=new Map,this.gesture=null,this._initThree(),this._bindEvents()}_initThree(){this.renderer=new vb({antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.08,this.container.appendChild(this.renderer.domElement),this.scene=new hm,this.camera=new av(46,16/9,.5,420),this._updateCamera()}_bindEvents(){let e=this.renderer.domElement;e.style.touchAction=`none`,e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{if(this.active){try{e.setPointerCapture(t.pointerId)}catch{}if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY,type:t.pointerType,button:t.button}),this.pointers.size===1){let e=t.pointerType===`mouse`&&(t.button===2||t.shiftKey),n=!e&&this._hitFacingHandle(t.clientX,t.clientY);this.gesture={mode:n?`facing`:e?`orbit`:`pan`,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,moved:!1,multi:!1},n&&this._dragFacingTo(t.clientX,t.clientY)}else this.pointers.size===2&&(this.gesture=this.gesture||{mode:`pan`,moved:!1},this.gesture.multi=!0,this.gesture.moved=!0,this._beginPinch())}}),e.addEventListener(`pointermove`,e=>{if(!this.active)return;if(!this.pointers.has(e.pointerId)){e.pointerType===`mouse`&&this._updateHover(e.clientX,e.clientY);return}let t=this.pointers.get(e.pointerId);t.x=e.clientX,t.y=e.clientY;let n=this.gesture;if(!n)return;if(this.pointers.size>=2){this._updatePinch();return}if(n.multi)return;let r=Math.hypot(e.clientX-n.startX,e.clientY-n.startY);if(!n.moved&&r<10)return;n.moved=!0;let i=e.clientX-n.lastX,a=e.clientY-n.lastY;n.lastX=e.clientX,n.lastY=e.clientY,n.mode===`facing`?this._dragFacingTo(e.clientX,e.clientY):n.mode===`orbit`?(this.camYaw-=i*.007,this.camPitch=Math.max(.38,Math.min(1.22,this.camPitch+a*.005)),this._updateCamera()):this._panBy(i,a)});let t=t=>{if(!this.pointers.has(t.pointerId))return;let n=this.gesture,r=n&&!n.moved&&!n.multi&&this.pointers.size===1&&n.mode!==`facing`;this.pointers.delete(t.pointerId);try{e.releasePointerCapture(t.pointerId)}catch{}if(!this.active)this.gesture=null;else if(r&&t.type!==`pointercancel`&&this._handlePointerClick(t.clientX,t.clientY),this.pointers.size===0)this.gesture=null;else if(this.pointers.size===1){let e=[...this.pointers.values()][0];this.gesture={mode:`pan`,startX:e.x,startY:e.y,lastX:e.x,lastY:e.y,moved:!0,multi:!1}}};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`wheel`,e=>{this.active&&(e.preventDefault(),this.camDist=Math.max(26,Math.min(108,this.camDist*(e.deltaY>0?1.09:.91))),this._updateCamera())},{passive:!1}),window.addEventListener(`keydown`,e=>{if(!this.active||!document.getElementById(`battleScreen`)?.classList.contains(`active`))return;let t=e.target&&e.target.tagName||``;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&(e.key===`q`||e.key===`Q`?this.orbitCamera(-.18):e.key===`e`||e.key===`E`?this.orbitCamera(.18):e.key===`Enter`||e.key===` `?(this.preview||this.attackPreview)&&(e.preventDefault(),this.confirmPreview()):e.key===`Escape`&&this.cancelPreview())})}_panBy(e,t){let n=this.camDist*.0017,r=new z(-Math.sin(this.camYaw),0,-Math.cos(this.camYaw)),i=new z(Math.cos(this.camYaw),0,-Math.sin(this.camYaw));this.camTarget.addScaledVector(i,-e*n),this.camTarget.addScaledVector(r,t*n),this.camTarget.x=Math.max(-52,Math.min(52,this.camTarget.x)),this.camTarget.z=Math.max(-38,Math.min(38,this.camTarget.z)),this._updateCamera()}_twoPointerInfo(){let e=[...this.pointers.values()];if(e.length<2)return null;let[t,n]=e;return{dist:Math.max(1,Math.hypot(n.x-t.x,n.y-t.y)),angle:Math.atan2(n.y-t.y,n.x-t.x),mx:(t.x+n.x)/2,my:(t.y+n.y)/2}}_beginPinch(){let e=this._twoPointerInfo();e&&(this.pinch={...e,camDist:this.camDist})}_updatePinch(){let e=this._twoPointerInfo();if(!e)return;if(!this.pinch){this.pinch={...e,camDist:this.camDist};return}let t=this.pinch.dist/e.dist;this.camDist=Math.max(26,Math.min(108,this.camDist*t));let n=e.angle-this.pinch.angle;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;Math.abs(n)>.004&&(this.camYaw+=n);let r=e.mx-this.pinch.mx;this.camYaw-=r*.006,this.pinch={...e,camDist:this.pinch.camDist},this._updateCamera()}_updateCamera(){let e=this.camTarget.x+Math.sin(this.camYaw)*Math.cos(this.camPitch)*this.camDist,t=this.camTarget.y+Math.sin(this.camPitch)*this.camDist,n=this.camTarget.z+Math.cos(this.camYaw)*Math.cos(this.camPitch)*this.camDist;this.camera.position.set(e,t,n),this.camera.lookAt(this.camTarget)}zoomCamera(e){this.camDist=Math.max(26,Math.min(108,this.camDist*e)),this._updateCamera()}orbitCamera(e){this.camYaw+=e,this._updateCamera()}resetCamera(){let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,n=e/Math.max(1,t);this.camTarget.set(0,0,1),this.camYaw=0,this.camPitch=n>1.85?.78:.74,this.camDist=n>1.85?86:74,this._updateCamera()}resize(){let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!0)}startBattle(e){for(this.battleConfig=e,this.active=!0,this.navalMode=!!e.naval,this.oceanMesh=null,this.navalShips=[],this.navalBridges=[],this.turn=1,this.phase=`player`,this.result=null,this.squads=[],this.woods=[],this.forests=this.woods,this.hills=[],this.river=null,this.riverMesh=null,this.bridges=[],this.siegeState=e.siege?{wallZ:-16,gateX:0,gateWidth:10,gateHp:100,maxGateHp:100,wallHp:100,maxWallHp:100,gateBreached:!1}:null,this.gateDoors=[],this.gateBannerEl=null,this.arrows=[],this.boulders=[],this.effects=[],this.animations=[],this.callouts=[],this.stats={volleysFired:0,bouldersFired:0,ramHits:0,traitTriggers:{}},this.selectedSquadId=null,this.preview=null,this.attackPreview=null,this.previewGroup=null,this.pointers.clear(),this.gesture=null;this.scene.children.length;)this.scene.remove(this.scene.children[0]);this.overlayLayer.innerHTML=``,this.bannerEls.clear();let t=Sb[e.biome]||Sb.temperate;this.scene.background=new V(e.naval?6461640:t.sky),this.scene.fog=new mm(e.naval?7775951:t.fog,e.naval?.0032:.0042);let n=new b0(0xfff4dd,4938556,.85);this.scene.add(n);let r=new cv(0xfff0cc,1.55);r.position.set(42,68,36),r.castShadow=!0,r.shadow.mapSize.width=1024,r.shadow.mapSize.height=1024,r.shadow.camera.left=-70,r.shadow.camera.right=70,r.shadow.camera.top=55,r.shadow.camera.bottom=-55,this.scene.add(r);let i=new cv(0x9fc4e8,.45);i.position.set(-40,30,-35),this.scene.add(i),e.naval?this._buildNavalTerrain(e):this._buildTerrain(t,e.siege),this._buildRangeIndicators(),this._buildPreviewVisuals();let a=[...e.playerSquads||[]];if(a.length>=3){let e=Math.floor(a.length/2),t=a[0];a[0]=a[e],a[e]=t}let o=a;if(o.forEach((t,n)=>{let r=e.naval?(n-(o.length-1)/2)*12:(n-(o.length-1)/2)*11.5,i=I[t.typeId]?.role===`ranged`,a=e.naval?i?13:10.8:(e.siege,i?24:18),s=this._createSquad({id:`p_${n}`,campaignSquadId:t.campaignSquadId||null,side:`player`,typeId:t.typeId,soldiers:t.soldiers||I[t.typeId].soldiers,maxSoldiers:t.maxSoldiers||I[t.typeId].soldiers,cmdAtk:(()=>{let n=e.playerCmdAtk||1,r=e.playerCultureBonus,i=I[t.typeId];return r&&i&&((i.mounted||i.role===`cavalry`||i.role===`horse_archer`)&&r.cavalryAtkPct&&(n*=1+r.cavalryAtkPct),!i.mounted&&i.role!==`ranged`&&r.infantryAtkPct&&(n*=1+r.infantryAtkPct),(i.range||0)>0&&r.rangedAtkPct&&(n*=1+r.rangedAtkPct),i.cost>=120&&r.eliteAtkPct&&(n*=1+r.eliteAtkPct)),n})(),moraleResist:e.playerMoraleResist,color:e.playerColor||`#d4a638`,accent:e.playerAccent||`#1f1a15`,x:r,z:a,yaw:Math.PI});this.squads.push(s)}),e.siege)for(let t of[{id:`p_ram`,typeId:`battering_ram`,x:0,z:8},{id:`p_treb`,typeId:`trebuchet`,x:-16,z:28},{id:`p_ladders`,typeId:`siege_ladders`,x:14,z:10}]){let n=I[t.typeId];if(!n)continue;let r=this._createSquad({id:t.id,campaignSquadId:null,side:`player`,typeId:t.typeId,soldiers:n.soldiers,maxSoldiers:n.soldiers,cmdAtk:e.playerCmdAtk,moraleResist:e.playerMoraleResist,color:e.playerColor||`#d4a638`,accent:e.playerAccent||`#1f1a15`,x:t.x,z:t.z,yaw:Math.PI});this.squads.push(r)}let s=[...e.enemySquads||[]];if(e.siege&&s.length===0){let t=Math.max(30,Tb(e.garrison,80)),n=Array.isArray(e.enemyTroopPool)&&e.enemyTroopPool.length?e.enemyTroopPool:fc[e.enemyCulture||`feudal`]||fc.feudal,r=n.find(e=>!I[e]?.mounted&&I[e]?.role!==`ranged`)||`feudal_levy`,i=n.find(e=>(I[e]?.range||0)>0)||`longbowmen`,a=[...n].reverse().find(e=>!I[e]?.mounted&&I[e]?.role!==`ranged`)||r,o=t>=115?[a,r,i,i]:t>=65?[r,i,a]:[r,i],c=Math.max(.55,Math.min(1,t/110));s=o.map(e=>{let t=I[e]||I.feudal_levy;return{typeId:t.id,soldiers:Math.max(6,Math.round(t.soldiers*c)),maxSoldiers:t.soldiers,isGarrison:!0}})}if(s.length>=3){let e=Math.floor(s.length/2),t=s[0];s[0]=s[e],s[e]=t}let c=s;c.forEach((t,n)=>{let r=e.naval?(n-(c.length-1)/2)*12:(n-(c.length-1)/2)*(e.siege?15:11.5),i=I[t.typeId]?.role===`ranged`,a=e.naval?i?-13:-10.8:e.siege?i?-19.5:-24.5:i?-24:-17,o=this._createSquad({id:`e_${n}`,side:`enemy`,typeId:t.typeId,soldiers:t.soldiers||I[t.typeId].soldiers,maxSoldiers:t.maxSoldiers||I[t.typeId].soldiers,cmdAtk:e.enemyCmdAtk,moraleResist:e.enemyMoraleResist,moraleMul:e.enemyMoraleMul,isGarrison:!!t.isGarrison,color:e.enemyColor||`#b83232`,accent:e.enemyAccent||`#f5d26b`,x:r,z:a,yaw:0});this.squads.push(o)}),this.resetCamera(),this.resize();let l=this.squads.find(e=>e.side===`player`&&e.def.role===`hero`)||this.squads[0];l&&this.selectSquad(l.id),this.callbacks.onStateChange&&this.callbacks.onStateChange()}getGroundY(e,t){if(this.navalMode)return 2.25;let n=wb(e,0),r=wb(t,0),i=0;for(let e of this.hills){let t=n-e.x,a=r-e.z,o=Math.max(10,(e.radius*.78)**2);i+=Math.exp(-(t*t+a*a)/o)*e.height}if(this.river&&this.river.active){let e=this.river.zAt(n),t=-Math.exp(-((r-e)**2)/Math.max(4,this.river.width*2.1))*.9;if(i+=t,this.isOnBridge(n,r))return Math.max(i,.45)}return i}getHillAt(e,t){for(let n of this.hills)if(Math.hypot(e-n.x,t-n.z)<=n.radius*.85)return n;return null}isOnHill(e,t){return!!this.getHillAt(e,t)}isOnBridge(e,t){for(let n of this.bridges)if(Math.abs(e-n.x)<=n.width*.54&&Math.abs(t-n.z)<=n.length*.54)return!0;return!1}isInRiver(e,t){return!this.river||!this.river.active||this.isOnBridge(e,t)?!1:Math.abs(t-this.river.zAt(e))<=this.river.width*.52}segmentCrossesRiverFord(e,t,n,r){if(!this.river||!this.river.active)return!1;for(let i=1;i<=12;i++){let a=i/12,o=e+(n-e)*a,s=t+(r-t)*a;if(this.isInRiver(o,s))return!0}return!1}getMoveCost(e,t,n,r){let i=Math.hypot(n-e,r-t);if(!this.river||!this.river.active||i<.1)return i;let a=i/12,o=0;for(let i=0;i<12;i++){let s=(i+.5)/12,c=e+(n-e)*s,l=t+(r-t)*s;o+=this.isInRiver(c,l)?a*2:a}return o}getTerrainAt(e,t){if(this.navalMode)return Math.abs(t)<=7.5?{key:`bridge`,icon:`⚓`,shortLabel:`Boarding Ramp`,tag:`⚓ Boarding Bridge Chokepoint`,onHill:!1,inForest:!1,onBridge:!0,inRiver:!1,elevation:2.25}:{key:`deck`,icon:`⛵`,shortLabel:`Ship Deck`,tag:`⛵ Warship Deck`,onHill:!1,inForest:!1,onBridge:!1,inRiver:!1,elevation:2.25};let n=this.isOnBridge(e,t),r=this.isInRiver(e,t),i=!!this.getHillAt(e,t),a=this.isInWoods(e,t),o=this.getGroundY(e,t);return n?{key:`bridge`,icon:`🌉`,shortLabel:`Bridge`,tag:`🌉 Bridge Chokepoint`,onHill:i,inForest:a,onBridge:n,inRiver:r,elevation:o}:r?{key:`ford`,icon:`🌊`,shortLabel:`Fording`,tag:`🌊 Fording (−15% Def, 2× Move)`,onHill:i,inForest:a,onBridge:n,inRiver:r,elevation:o}:i?{key:`hill`,icon:`⛰`,shortLabel:`High Ground`,tag:`⛰ High Ground (+15% Atk, +20% Range)`,onHill:i,inForest:a,onBridge:n,inRiver:r,elevation:o}:a?{key:`forest`,icon:`🌲`,shortLabel:`Forest Cover`,tag:`🌲 Forest Cover (−25% Ranged, −20% Charge)`,onHill:i,inForest:a,onBridge:n,inRiver:r,elevation:o}:{key:`open`,icon:``,shortLabel:`Open`,tag:``,onHill:i,inForest:a,onBridge:n,inRiver:r,elevation:o}}getEffectiveRange(e){if(!e||!e.def||!e.def.range)return 0;let t=wb(e.def.range,0);return t<=0?0:this.isOnHill(e.x,e.z)?Math.round(t*1.2):t}_buildNavalTerrain(e){let t=new l1(yb,bb);t.rotateX(-Math.PI/2);let n=new xg({visible:!1});this.groundMesh=new H(t,n),this.groundMesh.position.y=2.25,this.scene.add(this.groundMesh);let r=new l1(260,220,40,32);r.rotateX(-Math.PI/2);let i=r.attributes.position,a=new Float32Array(i.count);for(let e=0;e<i.count;e++)a[e]=i.getY(e);r.userData.baseY=a;let o=new S1({color:0xf5285,roughness:.34,metalness:.16,flatShading:!0});this.oceanMesh=new H(r,o),this.oceanMesh.position.y=-.1,this.oceanMesh.receiveShadow=!0,this.scene.add(this.oceanMesh);let s=new xg({color:0xdff2ff,transparent:!0,opacity:.36});for(let e=0;e<24;e++){let t=new H(new l1(5+e%4*2.2,.55),s);t.rotation.x=-Math.PI/2,t.position.set(-70+e*19%140,.08,-58+e*29%116),this.scene.add(t)}let c=new S1({color:4927260,roughness:.88}),l=new S1({color:0x9b7042,roughness:.82}),u=new S1({color:0xc99c3c,roughness:.55,metalness:.3}),d=new S1({color:6044706,roughness:.85}),f=new S1({color:0xcab082,roughness:.9}),p=(e,t,n,r,i)=>{let a=new om;a.position.set(e,0,t);let o=new H(new U(14,2.5,7.6),c);o.position.y=.95,o.castShadow=!0,o.receiveShadow=!0,a.add(o);let s=new H(new U(13.4,.25,7),l);s.position.y=2.18,s.receiveShadow=!0,a.add(s);let f=new H(new i1(2.8,5.2,4),c);f.rotation.z=-Math.PI/2,f.rotation.y=Math.PI/4,f.position.set(9.1,1.35,0),a.add(f);let p=new H(new U(2.6,3.2,6.4),c);p.position.set(-7.6,1.65,0),a.add(p);let m=new H(new c1(.65,0),u);m.position.set(11.3,2.35,0),a.add(m);let h=i?3.55:-3.55,g=new H(new U(13.6,.7,.35),c);g.position.set(0,2.55,h),a.add(g);let _=new H(new r1(.28,.38,13,8),d);_.position.set(-1.2,8.2,h*.45),_.castShadow=!0,a.add(_);let v=new H(new r1(.16,.16,9.6,6),d);v.rotation.z=Math.PI/2,v.position.set(-1.2,12.2,h*.45),a.add(v);let y=new S1({color:n||`#d4a638`,roughness:.78,side:2}),b=new S1({color:r||`#f5e2a8`,roughness:.72,side:2}),x=new H(new U(8.8,6.2,.24),y);x.position.set(-1.2,9,h*.45+(i?-.35:.35)),x.castShadow=!0,a.add(x);let S=new H(new U(8.9,1.35,.28),b);S.position.set(-1.2,9,h*.45+(i?-.35:.35)),a.add(S);let C=new H(new i1(.45,2.6,3),y);C.rotation.z=-Math.PI/2,C.position.set(.2,14.3,h*.45),a.add(C);for(let e=-2;e<=2;e++){let t=new H(new r1(.08,.1,5.2,5),d);t.rotation.x=i?1.15:-1.15,t.position.set(e*2.4,.65,i?5.2:-5.2),a.add(t)}this.scene.add(a),this.navalShips.push(a)},m=Math.max(2,Math.min(3,e.playerShips||3)),h=Math.max(2,Math.min(3,e.enemyShips||3)),g=m===2?[-11.5,11.5]:[-17.5,0,17.5],_=h===2?[-11.5,11.5]:[-17.5,0,17.5];for(let t of g)p(t,11.8,e.playerColor||`#d4a638`,e.playerAccent||`#1f1a15`,!0);for(let t of _)p(t,-11.8,e.enemyColor||`#b83232`,e.enemyAccent||`#f5d26b`,!1);for(let e of[-16,0,16]){let t=new om,n=new H(new U(5.2,.3,16.4),l);n.position.set(e,2.2,0),n.castShadow=!0,n.receiveShadow=!0,t.add(n);for(let n of[-2.45,2.45]){let r=new H(new U(.26,.55,16.4),f);r.position.set(e+n,2.45,0),t.add(r)}this.scene.add(t),this.navalBridges.push({x:e,z:0,width:5.2,length:16.4}),this.bridges.push({x:e,z:0,width:5.2,length:16.4})}}_buildTerrain(e,t){let n=this.battleConfig?.biome||`temperate`;if(this.hills=t?[{x:28,z:18,radius:11.5,height:2.5,name:`Siege Ridge`}]:[{x:-24,z:11,radius:13.5,height:3.9,name:`West Ridge`},{x:26,z:-15,radius:13.5,height:3.7,name:`East Mound`},{x:-4,z:-18,radius:11.5,height:2.8,name:`North Knoll`}],!t&&(n===`temperate`||n===`steppe`||n===`asian`||n===`mediterranean`)){let e=e=>Math.sin(e*.055)*4.5;this.river={active:!0,width:5.2,zAt:e},this.bridges=[{x:0,z:e(0),width:9.2,length:9.4,kind:`stone`,name:`Stone Bridge`},{x:-24,z:e(-24),width:8.2,length:9,kind:`timber`,name:`Timber Bridge`}]}else this.river={active:!1,width:0,zAt:()=>999},this.bridges=[];let r=new l1(190,150,84,64);r.rotateX(-Math.PI/2);let i=r.attributes.position,a=[],o=new V(e.groundA),s=new V(e.groundB),c=new V(e.hill).lerp(new V(0xc4ba98),.25),l=new V(9337946),u=new V;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e),r=0;for(let e of this.hills){let i=t-e.x,a=n-e.z,o=Math.max(10,(e.radius*.78)**2);r+=Math.exp(-(i*i+a*a)/o)*e.height}if(this.river.active){let e=this.river.zAt(t);r-=Math.exp(-((n-e)**2)/Math.max(4,this.river.width*2.1))*.9}i.setY(e,r);let d=(Math.sin(t*.17)*Math.cos(n*.15)+1)*.5;u.copy(o).lerp(s,d),r>1.2&&u.lerp(c,Math.min(1,(r-1.2)*.36)),this.river.active&&Math.abs(n-this.river.zAt(t))<this.river.width*.85&&u.lerp(l,.55),a.push(u.r,u.g,u.b)}r.setAttribute(`color`,new wh(a,3)),r.computeVertexNormals();let d=new H(r,new S1({vertexColors:!0,roughness:.92,metalness:.02}));d.receiveShadow=!0,this.scene.add(d),this.groundPlane=d;for(let e of this.hills){let t=[],n=e.radius*.82;for(let r=0;r<=40;r++){let i=r/40*Math.PI*2,a=e.x+Math.cos(i)*n,o=e.z+Math.sin(i)*n;t.push(new z(a,this.getGroundY(a,o)+.14,o))}let r=new lg().setFromPoints(t),i=new m_({color:0xffe49c,transparent:!0,opacity:.42});this.scene.add(new S_(r,i))}if(this.river.active){let t=new l1(184,this.river.width*1.18,64,6);t.rotateX(-Math.PI/2);let n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getZ(e);n.setZ(e,r+this.river.zAt(t)),n.setY(e,-.32)}t.computeVertexNormals();let r=new S1({color:e.stream,roughness:.18,metalness:.25,transparent:!0,opacity:.88});this.riverMesh=new H(t,r),this.riverMesh.receiveShadow=!0,this.scene.add(this.riverMesh);let i=new S1({color:9275e3,roughness:.84}),a=new S1({color:7293738,roughness:.88}),o=new S1({color:5387805,roughness:.9});for(let e of this.bridges){let t=new om,n=e.kind===`stone`,r=new H(new U(e.width,.72,e.length),n?i:a);r.position.y=.08,r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let r of[-e.width*.46,e.width*.46]){let a=new H(new U(.45,n?.95:.65,e.length),n?i:o);a.position.set(r,n?.75:.68,0),a.castShadow=!0,t.add(a)}t.position.set(e.x,0,e.z),this.scene.add(t)}}let f=t?[[-34,8,8.2],[34,4,8.2]]:[[-34,6,8.5],[32,-6,8.5],[-16,-12,6.8]],p=new S1({color:e.treeTrunk,roughness:.9}),m=new S1({color:e.treeLeaf,roughness:.85}),h=new S1({color:new V(e.treeLeaf).multiplyScalar(.8),roughness:.88}),g=new xg({color:2508834,transparent:!0,opacity:.3,depthWrite:!1,side:2});for(let[e,t,n]of f){this.woods.push({x:e,z:t,radius:n});let r=new H(new n1(n,28),g);r.rotation.x=-Math.PI/2,r.position.set(e,this.getGroundY(e,t)+.08,t),this.scene.add(r);for(let r=0;r<9;r++){let i=r/9*Math.PI*2+r%2*.4,a=(.24+r%3*.25)*n,o=e+Math.cos(i)*a,s=t+Math.sin(i)*a,c=this.getGroundY(o,s),l=new om,u=new H(new r1(.22,.36,2.5,6),p);u.position.y=1.25,u.castShadow=!0;let d=new H(new i1(1.9,3.6,7),h);d.position.y=3.2,d.castShadow=!0;let f=new H(new i1(1.4,3,7),m);f.position.y=4.9,f.castShadow=!0,l.add(u,d,f),l.position.set(o,c,s),this.scene.add(l)}}if(t&&this.siegeState){let e=new S1({color:9340537,roughness:.88}),t=new S1({color:7103835,roughness:.9}),n=new S1({color:6500644,roughness:.8}),r=new S1({color:5190171,roughness:.85}),i=new S1({color:3882306,roughness:.4,metalness:.75}),a=this.siegeState.wallZ;for(let n of[-23,23]){let r=this.getGroundY(n,a),i=new H(new U(34,7.2,3.2),e);i.position.set(n,r+3.4,a),i.castShadow=!0,i.receiveShadow=!0,this.scene.add(i);for(let e=-15;e<=15;e+=3.8){let i=new H(new U(1.8,1.35,.85),t);i.position.set(n+e,r+7.6,a+1.15),i.castShadow=!0,this.scene.add(i)}}let o=this.getGroundY(0,a),s=new H(new U(12,2.8,3.8),e);s.position.set(0,o+7,a),s.castShadow=!0,this.scene.add(s),this.gateDoors=[];for(let e of[-1,1]){let t=new om;t.position.set(e*4.4,o,a+.3);let n=new H(new U(4.3,5.8,.7),r);n.position.set(-e*2.15,2.9,0),n.castShadow=!0;let s=new H(new U(4.35,.35,.82),i);s.position.set(-e*2.15,1.6,0);let c=new H(new U(4.35,.35,.82),i);c.position.set(-e*2.15,4.2,0),t.add(n,s,c),this.scene.add(t),this.gateDoors.push({pivot:t,side:e})}for(let t of[-40,-6.8,6.8,40]){let r=new H(new r1(3,3.4,11.2,10),e),i=this.getGroundY(t,a);r.position.set(t,i+5.4,a),r.castShadow=!0;let o=new H(new i1(3.7,4,10),n);o.position.set(t,i+12.8,a),this.scene.add(r,o)}let c=document.createElement(`div`);c.className=`cb-gate-banner`,c.innerHTML=`<span>🏰 Gate</span><span class="cb-gate-hp"><i style="width:100%"></i></span><span class="cb-gate-pct">100%</span>`,c.addEventListener(`click`,e=>{e.stopPropagation();let t=this.getSelectedSquad();t&&t.side===`player`&&this.attackGate(t.id)}),this.overlayLayer.appendChild(c),this.gateBannerEl=c}}_buildRangeIndicators(){this.moveRingGroup=new om;let e=function(e,t){let n=document.createElement(`canvas`);n.width=128,n.height=128;let r=n.getContext(`2d`),i=r.createRadialGradient(64,64,4,64,64,62);i.addColorStop(0,e),i.addColorStop(.75,e),i.addColorStop(1,t),r.fillStyle=i,r.fillRect(0,0,128,128);let a=new T_(n);return a.needsUpdate=!0,a}(`rgba(246, 212, 104, 0.22)`,`rgba(246, 212, 104, 0.02)`),t=new H(new n1(1,64),new xg({map:e,transparent:!0,depthWrite:!1,side:2}));t.rotation.x=-Math.PI/2,t.name=`fill`;let n=new H(new u1(.955,1,72),new xg({color:0xf7d86e,transparent:!0,opacity:.92,depthWrite:!1,side:2}));n.rotation.x=-Math.PI/2,n.name=`border`,this.moveRingGroup.add(t,n),this.moveRingGroup.visible=!1,this.scene.add(this.moveRingGroup),this.rangeRingMesh=new H(new u1(.98,1,72),new xg({color:0xff9248,transparent:!0,opacity:.65,depthWrite:!1,side:2})),this.rangeRingMesh.rotation.x=-Math.PI/2,this.rangeRingMesh.visible=!1,this.scene.add(this.rangeRingMesh),this.hoverRingMesh=new H(new u1(.9,1.35,32),new xg({color:0xfff3b0,transparent:!0,opacity:.85,depthWrite:!1,side:2})),this.hoverRingMesh.rotation.x=-Math.PI/2,this.hoverRingMesh.visible=!1,this.scene.add(this.hoverRingMesh)}_buildHelmetMesh(e,t,n,r,i,a){let o=new om,s=e||`viking`;if(s===`great_helm`){let e=new H(new r1(.21,.21,.38,10),t),r=new H(new U(.32,.06,.08),a);r.position.set(0,.03,.19);let i=new H(new U(.05,.32,.05),n);i.position.set(0,0,.2),o.add(e,r,i)}else if(s===`turban`){let e=new H(new d1(.19,8,8),t),i=new H(new f1(.19,.095,6,12),r);i.rotation.x=Math.PI/2,i.position.y=.05;let a=new H(new i1(.07,.24,6),n);a.position.y=.25,o.add(e,i,a)}else if(s===`kabuto`){let e=new H(new d1(.21,9,8),a),t=new H(new r1(.22,.31,.13,10),a);t.position.y=-.07;let r=new H(new U(.04,.26,.03),n);r.position.set(-.09,.19,.18),r.rotation.z=.42;let i=new H(new U(.04,.26,.03),n);i.position.set(.09,.19,.18),i.rotation.z=-.42,o.add(e,t,r,i)}else if(s===`hood`){let e=new H(new d1(.17,7,7),i),t=new H(new i1(.26,.46,7),r);t.position.set(0,.08,-.04),t.rotation.x=-.22,o.add(e,t)}else if(s===`royal_plume`){let e=new H(new d1(.21,9,8),t),i=new H(new f1(.21,.04,6,12),n);i.rotation.x=Math.PI/2,i.position.y=.08;let a=new H(new U(.08,.36,.42),r);a.position.set(0,.32,-.06),o.add(e,i,a)}else{let e=new H(new d1(.21,8,8),t),n=new H(new f1(.21,.035,6,12),a);n.rotation.x=Math.PI/2,n.position.y=-.03;let r=new H(new U(.05,.18,.05),t);r.position.set(0,-.06,.2),o.add(e,n,r)}return o}_buildShieldMesh(e,t,n,r){if(!e||e===`none`)return null;let i=new om;if(e===`round`){let e=new H(new r1(.32,.32,.07,12),t);e.rotation.x=Math.PI/2;let n=new H(new d1(.1,7,7),r);n.position.z=.05,i.add(e,n)}else if(e===`tower`){let e=new H(new U(.54,.96,.09),t),a=new H(new U(.58,.1,.11),r);a.position.y=.44;let o=new H(new U(.14,.72,.11),n);i.add(e,a,o)}else{let e=new H(new U(.46,.48,.08),t);e.position.y=.12;let r=new H(new i1(.25,.42,4),t);r.rotation.z=Math.PI,r.rotation.y=Math.PI/4,r.position.y=-.3;let a=new H(new U(.18,.28,.1),n);a.position.y=.08,i.add(e,r,a)}return i}_buildWeaponMesh(e,t,n,r,i){let a=new om,o=e||`sword`;if(o===`bow`||o===`horse_bow`){let e=new H(new f1(o===`horse_bow`?.36:.44,.04,5,10,Math.PI),n);e.rotation.y=Math.PI/2,a.add(e)}else if(o===`crossbow`){let e=new H(new U(.09,.09,.72),r),n=new H(new U(.76,.06,.07),t);n.position.z=.28,a.add(e,n)}else if(o===`javelin`)for(let e of[-.05,.05]){let r=new H(new r1(.025,.028,1.55,5),n);r.position.set(e,.35,.1),r.rotation.x=.32;let i=new H(new i1(.055,.22,5),t);i.position.set(e,1.12,.35),i.rotation.x=.32,a.add(r,i)}else if(o===`lance`){let e=new H(new r1(.036,.05,3.1,5),n);e.position.set(0,.42,.6),e.rotation.x=Math.PI*.34;let r=new H(new i1(.08,.36,5),t);r.position.set(0,1.18,1.88),r.rotation.x=Math.PI*.34;let o=new H(new U(.03,.22,.42),i);o.position.set(0,.92,1.38),a.add(e,r,o)}else if(o===`spear`){let e=new H(new r1(.032,.036,2.55,5),n);e.position.set(0,.45,.12),e.rotation.x=.28;let r=new H(new i1(.07,.32,5),t);r.position.set(0,1.72,.48),r.rotation.x=.28,a.add(e,r)}else if(o===`halberd`){let e=new H(new r1(.035,.04,2.6,5),n);e.position.set(0,.48,.12),e.rotation.x=.25;let r=new H(new i1(.06,.34,5),t);r.position.set(0,1.8,.45),r.rotation.x=.25;let i=new H(new U(.05,.36,.28),t);i.position.set(0,1.48,.48),a.add(e,r,i)}else if(o===`axe`){let e=new H(new r1(.035,.038,1.45,5),n);e.position.set(0,.38,.14),e.rotation.x=.35;let r=new H(new U(.06,.38,.34),t);r.position.set(0,.94,.42),r.rotation.x=.35,a.add(e,r)}else if(o===`mace`){let e=new H(new r1(.035,.038,1.15,5),r);e.position.set(0,.3,.14),e.rotation.x=.38;let n=new H(new o1(.16,0),t);n.position.set(0,.84,.38),a.add(e,n)}else{let e=new H(new U(.075,1.08,.04),t);e.position.set(0,.44,.18),e.rotation.x=.38;let n=new H(new U(.28,.07,.07),i);n.position.set(0,.04,.02),a.add(e,n)}return a}_buildRiderOrFootBody(e,t,n,r,i,a,o,s){let c=new om,l=e.armor||`mail`,u=l===`plate`?r:l===`mail`?new S1({color:t.color,roughness:.42,metalness:.42}):t,d=new H(new r1(l===`plate`?.26:.22,.28,.94,7),u);if(d.position.y=s+.62,d.castShadow=!0,c.add(d),l===`plate`){let e=new H(new d1(.16,7,7),r);e.position.set(-.26,s+.96,0);let n=new H(new d1(.16,7,7),r);n.position.set(.26,s+.96,0);let i=new H(new U(.32,.64,.32),t);i.position.set(0,s+.56,.04),c.add(e,n,i)}let f=this._buildHelmetMesh(e.helmet,r,n,t,i,a);f.position.set(0,s+1.28,0),c.add(f);let p=e.shield||`none`,m=this._buildShieldMesh(p,t,n,r);m&&(e.weapon===`bow`||e.weapon===`horse_bow`||e.weapon===`crossbow`?(m.position.set(0,s+.72,-.32),m.rotation.y=Math.PI):m.position.set(-.31,s+.74,.22),c.add(m));let h=this._buildWeaponMesh(e.weapon,r,o,i,n);if(h.position.set(.3,s+.72,.14),c.add(h),e.weapon===`bow`||e.weapon===`horse_bow`){let e=new H(new r1(.08,.07,.5,6),i);e.position.set(-.14,s+.84,-.24),e.rotation.z=.25,c.add(e)}return c}_createSquad(e){let t=I[e.typeId]||I.feudal_levy,n=new om,r=this.getGroundY(e.x,e.z);n.position.set(e.x,r,e.z),n.rotation.y=e.yaw;let i=new S1({color:e.color,roughness:.65}),a=new S1({color:e.accent,roughness:.5}),o=new S1({color:0xc8ced6,roughness:.32,metalness:.74}),s=new S1({color:7030568,roughness:.85}),c=new S1({color:e.side===`player`?7161643:4338988,roughness:.8}),l=new S1({color:0xc7a065,roughness:.86}),u=new S1({color:7104610,roughness:.9}),d=new S1({color:0xf4ecd6,roughness:.45}),f=new H(new u1(2.6,3.3,36),new xg({color:e.side===`player`?0xf8dc72:0xe85a50,transparent:!0,opacity:0,side:2,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.14,n.add(f);let p=[],m=Math.max(1,Math.min(60,Tb(e.maxSoldiers,Tb(t.soldiers,12)))),h=t.mount||(t.role===`elephant`?`elephant`:t.mounted||t.role===`cavalry`||t.role===`horse_archer`?`horse`:`none`),g=h===`elephant`||t.role===`elephant`,_=!g&&(h!==`none`||!!(t.mounted||t.role===`cavalry`||t.role===`horse_archer`)),v=new S1({color:4927513,roughness:.9}),y=new S1({color:3882565,roughness:.35,metalness:.78}),b=new S1({color:0x99958c,roughness:.88}),x=null;if(t.role===`siege_ram`){let e=new om;e.name=`batteringRamMesh`;let t=new H(new U(2.2,.22,4.4),s);t.position.set(-.9,2.35,0),t.rotation.z=.62,t.castShadow=!0;let r=new H(new U(2.2,.22,4.4),s);r.position.set(.9,2.35,0),r.rotation.z=-.62,r.castShadow=!0;let i=new H(new U(2.6,.35,4),v);i.position.set(0,.75,0);let a=new H(new r1(.32,.38,5.2,8),v);a.rotation.x=Math.PI/2,a.position.set(0,1.35,.55),a.castShadow=!0;let o=new H(new i1(.45,.9,7),y);o.rotation.x=Math.PI/2,o.position.set(0,1.35,3.35),e.add(t,r,i,a,o);for(let t of[-1.45,1.45])for(let n of[-1.35,1.35]){let r=new H(new r1(.68,.68,.28,12),v);r.rotation.z=Math.PI/2,r.position.set(t,.68,n),r.castShadow=!0,e.add(r)}n.add(e)}else if(t.role===`siege_artillery`){let e=new om;e.name=`trebuchetMesh`;let t=new H(new U(3.4,.42,4.8),v);t.position.set(0,.22,0),t.castShadow=!0;for(let t of[-1.25,1.25]){let n=new H(new U(.32,4.8,.32),s);n.position.set(t,2.5,.85),n.rotation.x=-.22,n.castShadow=!0;let r=new H(new U(.32,4.8,.32),s);r.position.set(t,2.5,-.85),r.rotation.x=.22,r.castShadow=!0,e.add(n,r)}let r=new H(new r1(.18,.18,3,8),y);r.rotation.z=Math.PI/2,r.position.set(0,4.55,0),(x=new om).position.set(0,4.55,0);let i=new H(new U(.28,.32,6.2),s);i.position.set(0,0,-1),i.castShadow=!0;let a=new H(new U(1.45,1.35,1.35),v);a.position.set(0,-1.15,1.85),a.castShadow=!0;let o=new H(new s1(.45,1),b);o.position.set(0,.32,-3.8),x.add(i,a,o),x.rotation.x=-.35,e.add(t,r,x),n.add(e)}for(let r=0;r<m;r++){let f=new om;if(g){f.userData.isElephant=!0;let e=new H(new U(1.55,1.4,2.55),u);e.position.y=1.45,e.castShadow=!0;for(let e of[-.52,.52])for(let t of[-.82,.82]){let n=new H(new r1(.24,.27,1,7),u);n.position.set(e,.5,t),n.castShadow=!0,f.add(n)}let n=new H(new d1(.66,8,8),u);n.position.set(0,1.82,1.38);let r=new H(new r1(.14,.09,1.15,6),u);r.position.set(0,1.28,1.98),r.rotation.x=-.35;let c=new H(new U(.1,.72,.55),u);c.position.set(-.68,1.85,1.2),c.rotation.y=.35;let l=new H(new U(.1,.72,.55),u);l.position.set(.68,1.85,1.2),l.rotation.y=-.35;let p=new H(new i1(.08,.82,6),d);p.position.set(-.34,1.42,2.02),p.rotation.x=Math.PI*.42;let m=new H(new i1(.08,.82,6),d);m.position.set(.34,1.42,2.02),m.rotation.x=Math.PI*.42;let h=new H(new U(1.62,.55,1.8),i);h.position.set(0,1.5,0);let g=new H(new U(1.18,.76,1.18),a);g.position.set(0,2.45,-.05);let _=this._buildRiderOrFootBody(t,i,a,o,v,y,s,2.25);f.add(e,n,r,c,l,p,m,h,g,_)}else if(_){f.userData.isHorse=!0;let e=h===`camel`,n=h===`armored_horse`,r=e?l:c,u=new H(new U(.64,e?.76:.72,1.65),r);if(u.name=`horseBody`,u.position.set(0,e?1.08:.96,0),u.castShadow=!0,e){let e=new H(new d1(.38,8,7),l);e.position.set(0,1.54,-.04),f.add(e)}let d=new H(new U(.7,n?.62:.44,n?1.42:1.15),n?o:i);if(d.position.set(0,e?1.1:.98,.02),n){let e=new H(new U(.72,.24,1.18),i);e.position.set(0,.92,.02),f.add(e)}let p=new H(new U(.32,e?.98:.78,.42),r);p.position.set(0,e?1.64:1.42,.74),p.rotation.x=e?.28:.42,p.castShadow=!0;let m=new H(new U(.3,.34,.62),n?o:r);m.position.set(0,e?2.08:1.76,1.06),m.rotation.x=.22;let g=new H(new r1(.06,.12,.78,5),v);g.position.set(0,.85,-.92),g.rotation.x=-.35;for(let t of[-.21,.21])for(let n of[-.56,.56]){let i=new H(new U(.14,e?.86:.72,.16),r);i.position.set(t,e?.43:.36,n),i.castShadow=!0,f.add(i)}let _=this._buildRiderOrFootBody(t,i,a,o,v,y,s,e?1.24:1.06),b=new H(new U(.42,.72,.1),a);b.position.set(0,e?1.72:1.54,-.32),b.rotation.x=-.2,f.add(u,d,p,m,g,_,b)}else{let e=this._buildRiderOrFootBody(t,i,a,o,v,y,s,0);if(f.add(e),t.role===`siege_ladders`&&r%3==0){let e=new om,t=new H(new U(.08,3.2,.08),s);t.position.set(-.28,1.5,0);let n=new H(new U(.08,3.2,.08),s);n.position.set(.28,1.5,0),e.add(t,n);for(let t=0;t<5;t++){let n=new H(new U(.56,.06,.06),v);n.position.set(0,.4+t*.6,0),e.add(n)}e.position.set(.28,.2,.45),e.rotation.x=.45,f.add(e)}}f.visible=r<e.soldiers,n.add(f),p.push(f)}let S=new H(new r1(.05,.06,4.8,6),s);S.position.set(0,2.4,-.3);let C=new H(new l1(1.5,1.05),new S1({color:e.color,side:2,roughness:.6}));if(C.position.set(.75,4.15,-.3),n.add(S,C),t.role===`hero`){let e=new H(new f1(.65,.11,8,20),new S1({color:0xf7d259,emissive:7031816,roughness:.25,metalness:.8}));e.rotation.x=Math.PI/2,e.position.set(0,5.1,-.3),n.add(e)}this.scene.add(n);let w=document.createElement(`div`);w.className=`cb-unit-banner ${e.side}`,w.innerHTML=`<span class="cb-ub-dot" style="background:${e.color}"></span><span class="cb-ub-cnt">${e.soldiers}</span><span class="cb-ub-mor"><i style="width:100%"></i></span>`,w.addEventListener(`click`,e=>{e.stopPropagation(),this._onSquadClicked(T)}),this.overlayLayer.appendChild(w),this.bannerEls.set(e.id,w);let T={id:e.id,campaignSquadId:e.campaignSquadId||null,side:e.side,typeId:e.typeId,def:t,name:t.name,color:e.color,soldiers:Math.max(1,Tb(e.soldiers,Tb(t.soldiers,10))),maxSoldiers:Math.max(1,Tb(e.maxSoldiers,Tb(e.soldiers,Tb(t.soldiers,10)))),hpPerSoldier:Math.max(1,wb(t.hp,70)),hpPool:Math.max(1,Tb(e.soldiers,Tb(t.soldiers,10)))*Math.max(1,wb(t.hp,70)),morale:Math.max(1,Math.min(100,Math.round(100*(Number.isFinite(e.moraleMul)?e.moraleMul:1)))),moraleResist:Number.isFinite(e.moraleResist)?e.moraleResist:0,cmdAtk:Number.isFinite(e.cmdAtk)?e.cmdAtk:1,routed:!1,dead:!1,formation:`line`,moved:!1,acted:!1,moveDistUsed:0,rallyCooldown:0,x:e.x,z:e.z,yaw:e.yaw,group:n,selRing:f,flag:C,soldierMeshes:p,isMounted:_,isSiegeEngine:!!t.isSiegeEngine,isGarrison:!!e.isGarrison,trebArm:x};return this._applyFormationLayout(T),T}_applyFormationLayout(e){let t=e.soldierMeshes.length;if(e.def.role===`siege_ram`||e.def.role===`siege_artillery`){e.soldierMeshes.forEach((e,t)=>{let n=t%2==0?-2.2:2.2,r=Math.floor(t/2);e.position.set(n,0,-1.2+r*1.4)});return}let n=e.def.role===`elephant`||e.def.mounted,r=n?1.7:.95,i=n?2.1:1.05;e.soldierMeshes.forEach((n,a)=>{let o=0,s=0;if(e.formation===`shield_wall`){let e=Math.min(t,Math.max(4,Math.ceil(t/2))),n=Math.floor(a/e);o=(a%e-(e-1)/2)*(r*.72),s=(n-.5)*(i*.75)}else if(e.formation===`wedge`){let e=0,t=0;for(;t+(e+1)<=a;)t+=e+1,e++;o=(a-t-e/2)*(r*1.05),s=-(e-1.5)*(i*.95)}else if(e.formation===`loose`){let e=Math.min(t,Math.max(4,Math.ceil(Math.sqrt(t*1.6)))),n=Math.floor(a/e);o=(a%e-(e-1)/2)*(r*1.55),s=(n-1)*(i*1.45)}else{let e=Math.min(t,Math.max(4,Math.ceil(t/2.2))),n=Math.floor(a/e);o=(a%e-(e-1)/2)*r,s=(n-.7)*i}n.position.set(o,0,s)})}isInWoods(e,t){return this.woods.some(n=>Math.hypot(e-n.x,t-n.z)<=n.radius)}getEffectiveMoveRange(e){if(!e||e.dead||e.routed||e.moved)return 0;let t=Cb[e.formation]?.moveMul||1,n=e.def.mounted&&this.isInWoods(e.x,e.z)?.72:1,r=this.isInRiver(e.x,e.z)?.65:1,i=e.def.trait===`skirmish_volley`?1.15:1;return Math.round(e.def.move*t*n*r*i*10)/10}getSelectedSquad(){return this.squads.find(e=>e.id===this.selectedSquadId)||null}selectSquad(e){this.preview&&this.preview.squadId!==e&&this.clearPreview(!1),this.attackPreview&&this.attackPreview.attackerId!==e&&this.clearPreview(!1),this.selectedSquadId=e;for(let t of this.squads)t.selRing.material.opacity=t.id===e&&!t.dead?.92:0;this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange()}_drapeRing(e,t,n,r,i=.35){let a=e.geometry.attributes.position;e.userData.basePos||(e.userData.basePos=new Float32Array(a.array));let o=e.userData.basePos;for(let e=0;e<a.count;e++){let s=o[e*3]*r,c=o[e*3+1]*r,l=t+s,u=n-c,d=this.getGroundY(l,u)+i;a.setXYZ(e,s,c,d)}a.needsUpdate=!0}_refreshRangeRings(){let e=this.getSelectedSquad();if(!e||e.dead||e.routed||e.side!==`player`||this.phase!==`player`){this.moveRingGroup.visible=!1,this.rangeRingMesh.visible=!1;return}let t=this.getEffectiveMoveRange(e);if(t>.5){this.moveRingGroup.visible=!0,this.moveRingGroup.position.set(e.x,0,e.z),this.moveRingGroup.scale.set(1,1,1);let n=this.moveRingGroup.getObjectByName(`fill`),r=this.moveRingGroup.getObjectByName(`border`);n&&this._drapeRing(n,e.x,e.z,t,.28),r&&this._drapeRing(r,e.x,e.z,t,.36)}else this.moveRingGroup.visible=!1;let n=this.getEffectiveRange(e);n>0&&!e.acted?(this.rangeRingMesh.visible=!0,this.rangeRingMesh.position.set(e.x,0,e.z),this.rangeRingMesh.scale.set(1,1,1),this._drapeRing(this.rangeRingMesh,e.x,e.z,n,.32)):this.rangeRingMesh.visible=!1}setFormation(e,t){let n=this.squads.find(t=>t.id===e);return!n||n.dead||n.routed||!Cb[t]?{ok:!1}:(n.formation=t,this._applyFormationLayout(n),this._spawnCallout(n.x,n.z,Cb[t].name.toUpperCase()+`!`,`#f7df8c`),this.preview&&this._refreshPreviewVisuals(),this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,formation:t})}triggerHeroAbility(e,t){let n=this.squads.find(t=>t.id===e);if(!n||n.dead||n.routed||n.acted)return{ok:!1,msg:`Squad cannot act`};if(t===`rally`){if(n.rallyCooldown>0)return{ok:!1,msg:`Rally on cooldown (${n.rallyCooldown}t)`};n.rallyCooldown=2,n.acted=!0;let e=0;for(let t of this.squads)t.side===n.side&&!t.dead&&!t.routed&&Math.hypot(t.x-n.x,t.z-n.z)<=28&&(t.morale=Math.min(100,t.morale+25),e++);return this._spawnCallout(n.x,n.z,`RALLY CRY! (+${e} squads)`,`#78f0a4`),this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,count:e}}return{ok:!1}}moveSquadTo(e,t,n,r=null){let i=this.squads.find(t=>t.id===e);if(!i||i.dead||i.routed)return{ok:!1,msg:`Invalid squad`};if(i.moved)return{ok:!1,msg:`Already moved this turn`};let a=this.navalMode?23:yb/2-4,o=this.navalMode?15.2:bb/2-4,s=Math.max(-a,Math.min(a,t)),c=Math.max(-o,Math.min(o,n)),l=!1;this.siegeState&&!this.siegeState.gateBreached&&i.side===`player`&&i.z>this.siegeState.wallZ&&c<this.siegeState.wallZ+2.4&&(i.def.role===`siege_ladders`?l=!0:c=this.siegeState.wallZ+2.4);let u=Math.hypot(s-i.x,c-i.z),d=this.getMoveCost(i.x,i.z,s,c),f=this.getEffectiveMoveRange(i);if(d>f+.35){let e=u<=f+.35&&d>f+.35;return this._spawnCallout(s,c,e?`FORDING SLOWS!`:`OUT OF RANGE`,`#f07466`),{ok:!1,msg:e?`Crossing river off-bridge costs double movement`:`Target ${u.toFixed(1)}m exceeds movement radius ${f}m`}}if(u<.4)return{ok:!1,msg:`Too close`};let p=r!=null&&Number.isFinite(Number(r))?Eb(Number(r)):Math.atan2(s-i.x,c-i.z);return this._animateSquadMove(i,s,c,p),l?this._spawnCallout(s,c,`🪜 WALL SCALED!`,`#ffe38f`):this.isInRiver(s,c)&&this._spawnCallout(s,c,`🌊 FORDING!`,`#8ad4ff`),this.clearPreview(!1),i.moved=!0,i.moveDistUsed=u,this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,dist:Math.round(u*10)/10,x:s,z:c}}_animateSquadMove(e,t,n,r){let i=e.x,a=e.z;e.x=t,e.z=n,e.yaw=r;let o=Number.isFinite(e.group.rotation.y)?e.group.rotation.y:r,s=Math.hypot(t-i,n-a)>.3?Math.atan2(t-i,n-a):o;this.animations.push({sq:e,startX:i,startZ:a,tx:t,tz:n,yaw:r,startYaw:o,travelYaw:s,t:0,dur:.55})}attackTarget(e,t,n=!1){let r=this.squads.find(t=>t.id===e),i=this.squads.find(e=>e.id===t);if(!r||!i||r.dead||i.dead||r.routed||r.acted)return{ok:!1,msg:`Cannot attack`};let a=Math.hypot(i.x-r.x,i.z-r.z),o=this.getEffectiveRange(r);if(o>0&&a<=o+.5&&(r.def.role===`siege_artillery`||a>xb*.85)){r.yaw=Math.atan2(i.x-r.x,i.z-r.z),r.group.rotation.y=r.yaw,r.acted=!0,r.def.role!==`horse_archer`&&(r.moved=!0);let e=r.def.role===`siege_artillery`;e?this._spawnBoulder(r,i.x,i.z):this._spawnArrowVolley(r,i);let t=this.getGroundY(r.x,r.z)>this.getGroundY(i.x,i.z)+.7||this.isOnHill(r.x,r.z)&&!this.isOnHill(i.x,i.z),n=t?1.15:1,a=this.isInWoods(i.x,i.z),o=a?.75:1,s=e?1:Cb[i.formation]?.missileDef||1,c=.45+.55*Math.min(1,wb(r.soldiers,0)/Math.max(1,wb(r.maxSoldiers,1))),l=r.def.trait===`skirmish_volley`?1.2:1,u=r.def.trait===`siege_breacher`&&this.siegeState?1.15:1,d=!e&&i.def.trait===`shield_wall`?.75:1;l>1&&(this.stats.traitTriggers.skirmish_volley=(this.stats.traitTriggers.skirmish_volley||0)+1),u>1&&(this.stats.traitTriggers.siege_breacher=(this.stats.traitTriggers.siege_breacher||0)+1),d<1&&(this.stats.traitTriggers.shield_wall=(this.stats.traitTriggers.shield_wall||0)+1);let f=wb(r.cmdAtk,1)*wb(r.def.rangedAtk,10)*c*(e?12.5:9.5)*n*o*l*u*d/Math.max(.2,wb(s,1)),p=Math.max(18,Tb(f,18)),m=this._applyDamage(i,p,e?24:12);if(e){this._spawnImpactEffect(i.x,i.z,0xffaa44,2.2);for(let e of this.squads)e.side===i.side&&e.id!==i.id&&!e.dead&&Math.hypot(e.x-i.x,e.z-i.z)<=10.5&&this._applyDamage(e,Math.max(12,Tb(p*.4,12)),14);this._spawnCallout(i.x,i.z,`🪨 TREBUCHET! −${m}`,`#ff9c54`)}else{let e=d<1?`🛡 SHIELD WALL! VOLLEY`:l>1?`🏹 SKIRMISH VOLLEY!`:t?`⛰ HIGH GROUND VOLLEY!`:a?`🌲 COVER! VOLLEY`:`VOLLEY!`;this._spawnCallout(i.x,i.z,`${e} −${m}`,`#ffba5a`)}return this._refreshRangeRings(),this._checkBattleEnd(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,kind:`ranged`,killed:m,dmg:p,highGround:t,cover:a}}let s=r.moveDistUsed||0;if(a>xb){let e=this.getEffectiveMoveRange(r),t=a-xb*.72;if(e>=t){let e=t/a,n=r.x+(i.x-r.x)*e,o=r.z+(i.z-r.z)*e,c=Math.atan2(i.x-r.x,i.z-r.z);this._animateSquadMove(r,n,o,c),r.moved=!0,s=t}else return this._spawnCallout(i.x,i.z,`TOO FAR TO CHARGE`,`#f07466`),{ok:!1,msg:`Enemy is beyond charge range`}}r.yaw=Math.atan2(i.x-r.x,i.z-r.z),r.group.rotation.y=r.yaw,r.acted=!0,r.moved=!0;let c=Math.sin(i.yaw),l=Math.cos(i.yaw),u=(r.x-i.x)/Math.max(.01,Math.hypot(r.x-i.x,r.z-i.z)),d=(r.z-i.z)/Math.max(.01,Math.hypot(r.x-i.x,r.z-i.z)),f=c*u+l*d,p=`CLASH!`,m=1,h=14,g=`#f5e29e`;f<-.45?(p=`REAR CHARGE!`,m=1.5,h=30,g=`#ff6b52`):f<.35&&(p=`FLANK!`,m=1.25,h=20,g=`#ffa94d`);let _=0,v=this.isInWoods(i.x,i.z),y=s>=r.def.move*.4,b=!!(r.def.mounted||r.def.mount&&r.def.mount!==`none`||r.def.role===`elephant`),x=!!(i.def.mounted||i.def.mount&&i.def.mount!==`none`||i.def.role===`elephant`);if(y&&b){let e=Cb[r.formation]?.chargeMul||1,t=(i.def.antiCav||i.def.trait===`anti_cav`||i.formation===`shield_wall`)&&f>=.35;_=t?r.def.charge*.25:r.def.charge*e,i.def.trait===`anti_cav`&&(_*=.5,this.stats.traitTriggers.anti_cav=(this.stats.traitTriggers.anti_cav||0)+1),v&&(_*=.8),t?(p=`🔱 ANTI-CAV BRACED!`,g=`#7ec8f2`):p===`CLASH!`&&(p=`CAVALRY CHARGE!`,g=`#ffd257`)}let S=this.getGroundY(r.x,r.z)>this.getGroundY(i.x,i.z)+.7||this.isOnHill(r.x,r.z)&&!this.isOnHill(i.x,i.z),C=S?1.15:1,w=n?1.4:1,T=f>=.35?Cb[i.formation]?.defMul||1:.9,E=this.isInRiver(i.x,i.z),D=E?.85:1,O=1;r.def.trait===`anti_cav`&&x&&(O*=1.35,this.stats.traitTriggers.anti_cav=(this.stats.traitTriggers.anti_cav||0)+1,p===`CLASH!`&&(p=`🔱 ANTI-CAV STRIKE!`,g=`#7ec8f2`)),r.def.trait===`devastating_charge`&&s>2.5&&(O*=1.28,this.stats.traitTriggers.devastating_charge=(this.stats.traitTriggers.devastating_charge||0)+1,p=`⚡ DEVASTATING CHARGE!`,g=`#ffe066`),r.def.trait===`siege_breacher`&&this.siegeState&&(O*=1.15,this.stats.traitTriggers.siege_breacher=(this.stats.traitTriggers.siege_breacher||0)+1);let ee=.45+.55*Math.min(1,wb(r.soldiers,0)/Math.max(1,wb(r.maxSoldiers,1))),k=(wb(r.def.atk,10)+wb(_,0))*ee*m*C*w*O,A=Math.max(0,wb(i.def&&i.def.def,10))*D,te=Math.max(.45,1-A*wb(T,1)*.018),j=Math.max(24,Tb(k*10.5*te*wb(r.cmdAtk,1),24)),ne=this._applyDamage(i,j,h);this._spawnImpactEffect(i.x,i.z,y?0xffd257:0xffe8b0,y?1.6:1.1);let re=S?` · ⛰ HIGH GROUND!`:E?` · 🌊 FORDING!`:``;this._spawnCallout(i.x,i.z,`${p}${re} −${ne}`,g);let ie=0;if(!i.dead&&!i.routed&&!r.dead){let e=Math.min(1,wb(i.soldiers,0)/Math.max(1,wb(i.maxSoldiers,1))),t=f<=-.45?.6:1,n=Math.max(8,Tb(wb(i.def.atk,10)*e*4.5*t,8));ie=this._applyDamage(r,n,6),r.dead||this._spawnCallout(r.x,r.z,ie>0?`COUNTER −${ie}`:`COUNTER!`,`#ffd0c8`)}return this._refreshRangeRings(),this._checkBattleEnd(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,kind:`melee`,dirLabel:p,killed:ne,counterKilled:ie,dmg:j}}_applyDamage(e,t,n){let r=Math.max(1,wb(e.hpPerSoldier,wb(e.def&&e.def.hp,70)));e.hpPerSoldier=r,Number.isFinite(e.soldiers)||(e.soldiers=Math.max(0,Tb(e.maxSoldiers,1))),Number.isFinite(e.hpPool)||(e.hpPool=Math.max(0,e.soldiers)*r),Number.isFinite(e.morale)||(e.morale=100);let i=Math.max(0,Tb(e.soldiers,0)),a=Math.max(0,wb(t,0));e.hpPool=Math.max(0,wb(e.hpPool-a,0)),e.soldiers=e.hpPool<=0?0:Math.max(1,Math.ceil(e.hpPool/r)),e.soldiers=Math.max(0,Math.min(Math.max(i,Tb(e.maxSoldiers,i)),Tb(e.soldiers,0)));let o=Math.max(0,i-e.soldiers);for(let t=0;t<e.soldierMeshes.length;t++)e.soldierMeshes[t].visible=t<e.soldiers;e.soldiers>0&&(e.group.visible=!0);let s=o/Math.max(1,wb(e.maxSoldiers,1)),c=Math.max(0,Math.min(.5,wb(e.moraleResist,0))),l=e.def.trait===`fearless`?.75:1;return l<1&&(n>0||o>0)&&(this.stats.traitTriggers.fearless=(this.stats.traitTriggers.fearless||0)+1),e.morale=Math.max(0,Math.min(100,Tb(e.morale-(wb(n,0)+s*48)*(1-c)*l,0))),e.soldiers<=0?(e.dead=!0,e.group.visible=!1,this._spawnCallout(e.x,e.z,`${e.name} WIPED OUT!`,`#ff5e5e`)):e.morale<=0&&!e.routed&&(e.def.trait===`fearless`&&!e._fearlessHeld&&e.soldiers>1?(e._fearlessHeld=!0,e.morale=15,this.stats.traitTriggers.fearless=(this.stats.traitTriggers.fearless||0)+1,this._spawnCallout(e.x,e.z,`👑 FEARLESS HOLD!`,`#ffe066`)):(e.routed=!0,e.flag.material.color.setHex(0xeeeeee),this._spawnCallout(e.x,e.z,`ROUTED!`,`#ffffff`))),o}attackGate(e){if(!this.siegeState)return{ok:!1,msg:`Not a siege battle`};if(this.siegeState.gateBreached)return{ok:!1,msg:`Gate is already breached!`};let t=this.squads.find(t=>t.id===e);if(!t||t.dead||t.routed||t.acted)return{ok:!1,msg:`Unit cannot act this turn`};let n=t.def.trait===`siege_breacher`;if(t.def.role!==`siege_ram`&&t.def.role!==`siege_artillery`&&!n)return{ok:!1,msg:`Select Battering Ram, Trebuchet, or a Siege Breacher unit to strike the Gate`};let r=this.siegeState.gateX,i=this.siegeState.wallZ,a=Math.hypot(r-t.x,i-t.z);if(t.def.role===`siege_ram`||t.def.role!==`siege_artillery`&&n){let e=i+3.6,a=this.getEffectiveMoveRange(t),o=Math.hypot(r-t.x,e-t.z);if(o>4.5){if(t.moved||o>a+6.5){if(!t.moved&&a>1){let n=Math.min(a*.95,o),i=t.x+(r-t.x)/Math.max(.1,o)*n,s=t.z+(e-t.z)/Math.max(.1,o)*n;return this.moveSquadTo(t.id,i,s,Math.PI),this._spawnCallout(i,s,`🪵 RAM ADVANCING!`,`#f5c96b`),{ok:!0,kind:`ram_advance`,gateHp:this.siegeState.gateHp,breached:!1}}return{ok:!1,msg:`Move Battering Ram closer to the Gate`}}this._animateSquadMove(t,r,e,Math.PI),t.moved=!0}t.acted=!0,t.moved=!0;let s=t.def.siegeDmg||Math.max(24,wb(t.def.atk,16)*2),c=n?1.35:1;n&&(this.stats.traitTriggers.siege_breacher=(this.stats.traitTriggers.siege_breacher||0)+1);let l=Math.max(30,Tb(s*c,55));return this.siegeState.gateHp=Math.max(0,Tb(this.siegeState.gateHp-l,0)),this.stats.ramHits+=1,this._spawnImpactEffect(r,i+1.2,0xffaa44,2.2),this._checkGateBreach(l,`🪵 RAM SMASH!`),this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,kind:`ram_hit`,dmg:l,gateHp:this.siegeState.gateHp,breached:this.siegeState.gateBreached}}{if(a>this.getEffectiveRange(t)+2)return{ok:!1,msg:`Gate out of Trebuchet range`};t.yaw=Math.atan2(r-t.x,i-t.z),t.group.rotation.y=t.yaw,t.acted=!0,t.moved=!0,this._spawnBoulder(t,r,i);let e=n?1.35:1;n&&(this.stats.traitTriggers.siege_breacher=(this.stats.traitTriggers.siege_breacher||0)+1);let o=Math.max(25,Tb((t.def.siegeDmg||42)*e,42));return this.siegeState.gateHp=Math.max(0,Tb(this.siegeState.gateHp-o,0)),this.siegeState.wallHp=Math.max(0,Tb(this.siegeState.wallHp-Math.round(o*.6),0)),this._spawnImpactEffect(r,i,0xff8c42,2.5),this._checkGateBreach(o,`🪨 GATE HIT!`),this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,kind:`trebuchet_gate`,dmg:o,gateHp:this.siegeState.gateHp,breached:this.siegeState.gateBreached}}}_checkGateBreach(e,t){if(this.siegeState){if(this.siegeState.gateHp<=0&&!this.siegeState.gateBreached){this.siegeState.gateBreached=!0;for(let e of this.gateDoors)e.pivot.rotation.y=e.side*1.45;this._spawnImpactEffect(this.siegeState.gateX,this.siegeState.wallZ,0xff5a36,3.2),this._spawnCallout(this.siegeState.gateX,this.siegeState.wallZ,`🔥 GATE BREACHED!`,`#ff7654`);for(let e of this.squads)e.side===`enemy`&&!e.dead&&!e.routed&&(e.morale=Math.max(10,Tb(e.morale-15,10)))}else this._spawnCallout(this.siegeState.gateX,this.siegeState.wallZ,`${t} −${e}`,`#ffba5a`)}}_spawnArrowVolley(e,t){this.stats.volleysFired+=1;let n=Math.min(18,Math.max(10,Tb(wb(e.soldiers,10)*.9,12))),r=new xg({color:0xfef0c4}),i=new xg({color:0xffd37a,transparent:!0,opacity:.65});for(let a=0;a<n;a++){let n=new om,o=new H(new r1(.032,.032,1.5,4),r);o.rotation.x=Math.PI/2;let s=new H(new r1(.016,.06,2.2,4),i);s.rotation.x=Math.PI/2,s.position.z=-1.6,n.add(o,s);let c=e.x+(Math.random()-.5)*3.8,l=e.z+(Math.random()-.5)*2.6,u=t.x+(Math.random()-.5)*3.8,d=t.z+(Math.random()-.5)*2.6,f=this.getGroundY(c,l)+1.5,p=this.getGroundY(u,d)+.9;n.position.set(c,f,l),this.scene.add(n),this.arrows.push({mesh:n,sx:c,sy:f,sz:l,tx:u,ty:p,tz:d,t:-a*.016,dur:.45})}}_spawnBoulder(e,t,n){this.stats.bouldersFired+=1,e.trebArm&&(e.trebArm.rotation.x=.72);let r=new H(new s1(.75,1),new S1({color:9407102,roughness:.9}));r.castShadow=!0;let i=e.x,a=e.z,o=this.getGroundY(i,a)+5.2,s=this.getGroundY(t,n)+1;r.position.set(i,o,a),this.scene.add(r),this.boulders.push({mesh:r,atk:e,sx:i,sy:o,sz:a,tx:t,ty:s,tz:n,t:0,dur:.55})}_spawnImpactEffect(e,t,n=0xffe49c,r=1.2){let i=this.getGroundY(e,t)+.45,a=new H(new u1(.6,1.35,24),new xg({color:n,transparent:!0,opacity:.9,side:2,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e,i,t),this.scene.add(a),this.effects.push({mesh:a,t:0,dur:.45,scale:r})}_spawnCallout(e,t,n,r=`#ffe58f`){let i=document.createElement(`div`);i.className=`cb-callout`,i.textContent=n,i.style.color=r,this.overlayLayer.appendChild(i),this.callouts.push({el:i,x:e,y:this.getGroundY(e,t)+5.2,z:t,t:0,dur:1.5})}endPlayerTurn(){this.phase===`player`&&this.active&&(this.clearPreview(!1),this.phase=`enemy`,this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),setTimeout(()=>{this.active&&this.phase===`enemy`&&this._runEnemyAI()},320))}_runEnemyAI(){let e=this.squads.filter(e=>e.side===`enemy`&&!e.dead&&!e.routed),t=this.squads.filter(e=>e.side===`player`&&!e.dead&&!e.routed);for(let n of e){if(!t.length)break;n.moved=!1,n.acted=!1,n.moveDistUsed=0;let e=this.squads.filter(e=>e.side===`player`&&!e.dead&&!e.routed);if(!e.length)break;e.sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z));let r=e[0],i=Math.hypot(r.x-n.x,r.z-n.z);if(n.def.range>0){if(i<=n.def.range)this.attackTarget(n.id,r.id);else{let e=this.getEffectiveMoveRange(n),t=Math.min(e*.9,i-n.def.range*.8);if(t>1){let e=n.x+(r.x-n.x)/i*t,a=n.z+(r.z-n.z)/i*t;this.moveSquadTo(n.id,e,a),n.def.role===`horse_archer`&&Math.hypot(r.x-n.x,r.z-n.z)<=n.def.range&&this.attackTarget(n.id,r.id)}}}else{let e=this.getEffectiveMoveRange(n);if(i<=e+xb*.85)n.def.mounted&&this.setFormation(n.id,`wedge`),this.attackTarget(n.id,r.id);else{(n.def.role===`spear`||n.def.role===`infantry`)&&this.setFormation(n.id,`shield_wall`);let t=Math.min(e*.92,i-5),a=n.def.mounted?n.x>=0?7:-7:0,o=n.x+(r.x+a-n.x)/Math.max(1,i)*t,s=n.z+(r.z-n.z)/Math.max(1,i)*t;this.moveSquadTo(n.id,o,s)}}}for(let e of this.squads)if(e.routed&&!e.dead){let t=e.side===`player`?40:-40;this._animateSquadMove(e,e.x,t,e.side===`player`?0:Math.PI)}if(this._checkBattleEnd())return;this.turn+=1,this.phase=`player`;for(let e of this.squads)e.side===`player`&&!e.dead&&!e.routed&&(e.moved=!1,e.acted=!1,e.moveDistUsed=0,e.rallyCooldown>0&&--e.rallyCooldown);let n=this.squads.find(e=>e.side===`player`&&!e.dead&&!e.routed);n&&this.selectSquad(n.id),this._refreshRangeRings(),this.callbacks.onStateChange&&this.callbacks.onStateChange()}_checkBattleEnd(){if(this.phase===`ended`)return!0;let e=this.squads.filter(e=>e.side===`player`&&!e.dead&&!e.routed).length,t=this.squads.filter(e=>e.side===`enemy`&&!e.dead&&!e.routed).length;return e===0||t===0?(this.finishBattle(t===0),!0):!1}finishBattle(e){this.phase=`ended`,this.moveRingGroup.visible=!1,this.rangeRingMesh.visible=!1;let t=this.squads.filter(e=>e.side===`player`),n=this.squads.filter(e=>e.side===`enemy`),r=t.reduce((e,t)=>e+Math.max(0,Tb(t.maxSoldiers,0)-Tb(t.soldiers,0)),0),i=n.reduce((e,t)=>e+Math.max(0,Tb(t.maxSoldiers,0)-Tb(t.soldiers,0)),0),a=[];if(e){let e=n.find(e=>e.def.role!==`hero`);e&&a.push({id:`pr_${Date.now()}`,name:`Captured ${e.name}`,realmId:this.battleConfig.enemyRealmId,ransom:65+Math.floor(i*.8),typeId:e.typeId})}this.result={victory:e,turns:this.turn,playerLost:r,enemyLost:i,lootGold:e?90+i*2:0,prestigeGain:e?75+Math.round(i*1.5):0,prisoners:a,playerSquadUpdates:t.map(e=>({campaignSquadId:e.campaignSquadId,typeId:e.typeId,remaining:e.soldiers,maxSoldiers:e.maxSoldiers}))},this.callbacks.onBattleEnd&&this.callbacks.onBattleEnd(this.result),this.callbacks.onStateChange&&this.callbacks.onStateChange()}_raycastGround(e,t){let n=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e-n.left)/n.width*2-1,this.pointer.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let r=this.raycaster.intersectObject(this.groundPlane);return r.length?r[0].point:null}_updateHover(e,t){let n=this.getSelectedSquad();if(!n||n.side!==`player`||this.phase!==`player`||n.moved){this.hoverRingMesh.visible=!1;return}let r=this._raycastGround(e,t);if(!r){this.hoverRingMesh.visible=!1;return}let i=Math.hypot(r.x-n.x,r.z-n.z),a=this.getEffectiveMoveRange(n);this.hoverRingMesh.visible=!0,this.hoverRingMesh.position.set(r.x,r.y+.25,r.z),this.hoverRingMesh.material.color.setHex(i<=a?0x9ef59b:0xf06e60)}_pickSquadAt(e,t=5.2){let n=null,r=t;for(let t of this.squads){if(t.dead)continue;let i=Math.hypot(t.x-e.x,t.z-e.z);i<r&&(r=i,n=t)}return n}_onSquadClicked(e){if(this.phase!==`player`||e.dead)return;if(e.side===`player`){this.clearPreview(!1),this.selectSquad(e.id);return}let t=this.getSelectedSquad();!t||t.side!==`player`||t.acted||t.routed||(this.attackPreview&&this.attackPreview.targetId===e.id&&this.attackPreview.attackerId===t.id?this.confirmAttack():this.beginAttackPreview(t.id,e.id))}_handlePointerClick(e,t){if(this.phase!==`player`||this.preview&&this._hitFacingHandle(e,t))return;let n=this._raycastGround(e,t);if(!n)return;let r=this._pickSquadAt(n);if(r){this._onSquadClicked(r);return}let i=this.getSelectedSquad();if(this.siegeState&&!this.siegeState.gateBreached&&i&&i.side===`player`&&(i.def.role===`siege_ram`||i.def.role===`siege_artillery`)&&Math.hypot(n.x-this.siegeState.gateX,n.z-this.siegeState.wallZ)<=7.5){this.attackGate(i.id);return}let a=this.getSelectedSquad();if(!a||a.side!==`player`||a.routed)return;if(this.preview&&this.preview.squadId===a.id&&Math.hypot(n.x-this.preview.x,n.z-this.preview.z)<=2.6){this.confirmMove();return}if(a.moved){this.attackPreview&&this.clearPreview();return}let o=Math.hypot(n.x-a.x,n.z-a.z);o>this.getEffectiveMoveRange(a)+.35?this._spawnCallout(n.x,n.z,`OUT OF RANGE`,`#f07466`):o<.4||this.beginMovePreview(a.id,n.x,n.z)}_buildPreviewVisuals(){let e=new om;e.visible=!1;let t=new lg;t.setAttribute(`position`,new wh(new Float32Array(144),3));let n=new S_(t,new T1({color:0xfff1a8,dashSize:1.1,gapSize:.7,transparent:!0,opacity:.98,depthTest:!1}));n.renderOrder=20,n.frustumCulled=!1,n.name=`path`,e.add(n);let r=new lg;r.setAttribute(`position`,new wh(new Float32Array(144),3));let i=new S_(r,new m_({color:0xffc94a,transparent:!0,opacity:.45,depthTest:!1}));i.renderOrder=19,i.frustumCulled=!1,i.name=`glow`,e.add(i);let a=new om;a.name=`ghost`;let o=new xg({color:0x9fe8ff,transparent:!0,opacity:.62,depthWrite:!1,depthTest:!1});for(let e=0;e<40;e++){let e=new H(new r1(.42,.42,.25,10),o);e.renderOrder=21,e.visible=!1,a.add(e)}let s=new H(new u1(.9,1,40),new xg({color:0xbdf3ff,transparent:!0,opacity:.85,side:2,depthWrite:!1,depthTest:!1}));s.rotation.x=-Math.PI/2,s.renderOrder=21,s.name=`outline`,a.add(s),e.add(a);let c=new om;c.name=`arrow`;let l=new xg({color:0xffd23f,depthTest:!1,transparent:!0,opacity:.98}),u=new H(new U(.55,.18,5.2),l);u.position.set(0,.35,4.6),u.renderOrder=22;let d=new H(new i1(1.25,2.4,14),l);d.rotation.x=Math.PI/2,d.position.set(0,.35,8.2),d.renderOrder=22;let f=new H(new f1(1.35,.28,10,28),new xg({color:0xffffff,depthTest:!1,transparent:!0,opacity:.95}));f.rotation.x=Math.PI/2,f.position.set(0,.4,10.4),f.renderOrder=23,f.name=`knob`;let p=new H(new d1(.7,12,10),l);p.position.set(0,.45,10.4),p.renderOrder=23,c.add(u,d,f,p),e.add(c);let m=new lg;m.setAttribute(`position`,new wh(new Float32Array(96),3));let h=new S_(m,new T1({color:0xff5a48,dashSize:1,gapSize:.6,transparent:!0,opacity:.98,depthTest:!1}));h.renderOrder=20,h.frustumCulled=!1,h.name=`atkLine`,h.visible=!1,e.add(h),this.previewGroup=e,this.scene.add(e)}_formationOffsets(e,t,n){let r=n?1.7:.95,i=n?2.1:1.05,a=[];for(let n=0;n<t;n++){let o=0,s=0;if(e===`shield_wall`){let e=Math.min(t,Math.max(4,Math.ceil(t/2)));o=(n%e-(e-1)/2)*(r*.72),s=(Math.floor(n/e)-.5)*(i*.75)}else if(e===`wedge`){let e=0,t=0;for(;t+(e+1)<=n;)t+=e+1,e++;o=(n-t-e/2)*(r*1.05),s=-(e-1.5)*(i*.95)}else if(e===`loose`){let e=Math.min(t,Math.max(4,Math.ceil(Math.sqrt(t*1.6))));o=(n%e-(e-1)/2)*(r*1.55),s=(Math.floor(n/e)-1)*(i*1.45)}else{let e=Math.min(t,Math.max(4,Math.ceil(t/2.2)));o=(n%e-(e-1)/2)*r,s=(Math.floor(n/e)-.7)*i}a.push([o,s])}return a}_defaultFacing(e,t,n){let r=null,i=1/0;for(let a of this.squads){if(a.side===e.side||a.dead||a.routed)continue;let o=Math.hypot(a.x-t,a.z-n);o<i&&(i=o,r=a)}return r&&i<=24?Math.atan2(r.x-t,r.z-n):Math.hypot(t-e.x,n-e.z)>.5?Math.atan2(t-e.x,n-e.z):e.yaw}beginMovePreview(e,t,n,r=null){let i=this.squads.find(t=>t.id===e);if(!i||i.side!==`player`||i.dead||i.routed||i.moved||this.phase!==`player`)return{ok:!1,msg:`Cannot preview move`};let a=Math.max(-56,Math.min(yb/2-4,wb(t,i.x))),o=Math.max(-41,Math.min(bb/2-4,wb(n,i.z)));this.siegeState&&!this.siegeState.gateBreached&&i.side===`player`&&i.z>this.siegeState.wallZ&&o<this.siegeState.wallZ+2.4&&i.def.role!==`siege_ladders`&&(o=this.siegeState.wallZ+2.4);let s=Math.hypot(a-i.x,o-i.z),c=this.getMoveCost(i.x,i.z,a,o),l=this.getEffectiveMoveRange(i);if(c>l+.35)return{ok:!1,msg:s<=l+.35?`Fording river costs 2× move`:`Out of range`};if(s<.4)return{ok:!1,msg:`Too close`};this.attackPreview=null;let u=this.preview&&this.preview.squadId===i.id&&r===null?null:r,d=r!==null&&Number.isFinite(Number(r))?Number(r):u===null?this._defaultFacing(i,a,o):u,f=this.getTerrainAt(a,o);return this.preview={squadId:i.id,x:a,z:o,facing:Eb(d),dist:s,terrain:f},this._refreshPreviewVisuals(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,x:a,z:o,facing:this.preview.facing,terrain:f}}setPreviewFacing(e){return this.preview?(this.preview.facing=Eb(Number(e)),this._refreshPreviewVisuals(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!0,facing:this.preview.facing}):{ok:!1}}nudgePreviewFacing(e){return this.preview?this.setPreviewFacing(this.preview.facing+wb(e,0)):{ok:!1}}confirmMove(){if(!this.preview)return{ok:!1,msg:`No pending move`};let e=this.preview;this.preview=null;let t=this.moveSquadTo(e.squadId,e.x,e.z,e.facing);return this._refreshPreviewVisuals(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{...t,facing:e.facing}}cancelPreview(){return this.clearPreview(!0),{ok:!0}}clearPreview(e=!0){let t=!!(this.preview||this.attackPreview);this.preview=null,this.attackPreview=null,this._refreshPreviewVisuals(),t&&e&&this.callbacks.onStateChange&&this.callbacks.onStateChange()}_attackProjection(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z),r=this.getEffectiveRange(e);if(r>0&&n<=r+.5&&(e.def.role===`siege_artillery`||n>xb*.85)){let r=this.isOnHill(e.x,e.z)&&!this.isOnHill(t.x,t.z),i=this.isInWoods(t.x,t.z);return{ok:!0,kind:`ranged`,label:e.def.role===`siege_artillery`?`🪨 TREBUCHET`:r?`⛰ HIGH GROUND VOLLEY`:i?`🌲 VOLLEY (COVER)`:`VOLLEY`,dist:n}}let i=e.moveDistUsed||0,a=e.x,o=e.z;if(n>xb){let r=this.getEffectiveMoveRange(e),s=n-xb*.72;if(e.moved||r<s)return{ok:!1,kind:`melee`,label:`TOO FAR`,dist:n};let c=s/n;a=e.x+(t.x-e.x)*c,o=e.z+(t.z-e.z)*c,i=s}let s=Math.sin(t.yaw),c=Math.cos(t.yaw),l=Math.max(.01,Math.hypot(a-t.x,o-t.z)),u=s*(a-t.x)/l+c*(o-t.z)/l,d=`CLASH!`;u<-.45?d=`REAR CHARGE!`:u<.35&&(d=`FLANK!`);let f=i>=e.def.move*.4;return f&&(e.def.mounted||e.def.role===`elephant`)&&(d=(t.def.antiCav||t.formation===`shield_wall`)&&u>=.35?`SHIELD WALL BRACED!`:d===`CLASH!`?`CAVALRY CHARGE!`:d.replace(`!`,``)+` CHARGE!`),{ok:!0,kind:`melee`,label:d,dist:n,charge:f}}beginAttackPreview(e,t){let n=this.squads.find(t=>t.id===e),r=this.squads.find(e=>e.id===t);if(!n||!r||n.side!==`player`||r.side!==`enemy`||n.acted||r.dead||this.phase!==`player`)return{ok:!1};this.preview=null;let i=this._attackProjection(n,r);return this.attackPreview={attackerId:e,targetId:t,kind:i.kind,label:i.label,valid:i.ok},i.ok||this._spawnCallout(r.x,r.z,`TOO FAR TO CHARGE`,`#f07466`),this._refreshPreviewVisuals(),this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:i.ok,...i}}confirmAttack(){if(!this.attackPreview)return{ok:!1,msg:`No pending attack`};let e=this.attackPreview;return this.attackPreview=null,this._refreshPreviewVisuals(),e.valid?this.attackTarget(e.attackerId,e.targetId):(this.callbacks.onStateChange&&this.callbacks.onStateChange(),{ok:!1,msg:`Target out of range`})}confirmPreview(){return this.preview?this.confirmMove():this.attackPreview?this.confirmAttack():{ok:!1}}_setLinePoints(e,t,n,r,i,a){let o=e.geometry.attributes.position;for(let e=0;e<a;e++){let s=e/(a-1),c=t+(r-t)*s,l=n+(i-n)*s;o.setXYZ(e,c,this.getGroundY(c,l)+.55,l)}e.geometry.setDrawRange(0,a),o.needsUpdate=!0,e.computeLineDistances()}_refreshPreviewVisuals(){let e=this.previewGroup;if(!e)return;let t=e.getObjectByName(`path`),n=e.getObjectByName(`glow`),r=e.getObjectByName(`ghost`),i=e.getObjectByName(`arrow`),a=e.getObjectByName(`atkLine`);e.visible=!0;let o=this.preview,s=o?this.squads.find(e=>e.id===o.squadId):null,c=!!(o&&s);if(t.visible=n.visible=r.visible=i.visible=c,c){this._setLinePoints(t,s.x,s.z,o.x,o.z,48),this._setLinePoints(n,s.x,s.z,o.x,o.z,48);let e=this.getGroundY(o.x,o.z);r.position.set(o.x,e+.3,o.z),r.rotation.y=o.facing;let a=Math.min(40,Math.max(1,Tb(s.soldiers,1))),c=this._formationOffsets(s.formation,a,s.def.role===`elephant`||s.def.mounted),l=2;r.children.forEach((e,t)=>{e.name!==`outline`&&(t<c.length?(e.visible=!0,e.position.set(c[t][0],.2,c[t][1]),l=Math.max(l,Math.hypot(c[t][0],c[t][1]))):e.visible=!1)}),r.getObjectByName(`outline`).scale.set(l+1.2,l+1.2,1),i.position.set(o.x,e,o.z),i.rotation.y=o.facing,this._facingHandleWorld=new z(o.x+Math.sin(o.facing)*10.4,e+.5,o.z+Math.cos(o.facing)*10.4)}else this._facingHandleWorld=null;let l=this.attackPreview,u=l?this.squads.find(e=>e.id===l.attackerId):null,d=l?this.squads.find(e=>e.id===l.targetId):null;a.visible=!!(l&&u&&d),a.visible&&(this._setLinePoints(a,u.x,u.z,d.x,d.z,32),a.material.color.setHex(l.valid?0xff5a48:8947848)),!c&&!a.visible&&(e.visible=!1)}worldToScreen(e,t,n=0){let r=this.renderer.domElement.getBoundingClientRect(),i=new z(e,this.getGroundY(e,t)+n,t);return i.project(this.camera),{x:r.left+(i.x*.5+.5)*r.width,y:r.top+(-i.y*.5+.5)*r.height}}_hitFacingHandle(e,t){if(!this.preview||!this._facingHandleWorld)return!1;let n=this.renderer.domElement.getBoundingClientRect(),r=this._facingHandleWorld.clone().project(this.camera),i=n.left+(r.x*.5+.5)*n.width,a=n.top+(-r.y*.5+.5)*n.height;return Math.hypot(e-i,t-a)<=34}_dragFacingTo(e,t){if(!this.preview)return;let n=this._raycastGround(e,t);n&&(Math.hypot(n.x-this.preview.x,n.z-this.preview.z)<.6||(this.preview.facing=Eb(Math.atan2(n.x-this.preview.x,n.z-this.preview.z)),this._refreshPreviewVisuals(),this.callbacks.onStateChange&&this.callbacks.onStateChange()))}render(e=.016){if(!this.active)return;for(let t=this.animations.length-1;t>=0;t--){let n=this.animations[t];n.t+=e;let r=Math.min(1,n.t/n.dur),i=r*(2-r),a=n.startX+(n.tx-n.startX)*i,o=n.startZ+(n.tz-n.startZ)*i,s;if(n.sq.group.position.set(a,this.getGroundY(a,o),o),r<.7){let e=r/.7;s=n.startYaw+Eb(n.travelYaw-n.startYaw)*(e*(2-e))}else{let e=(r-.7)/.3;s=n.travelYaw+Eb(n.yaw-n.travelYaw)*(e*(2-e))}n.sq.group.rotation.y=r>=1?n.yaw:s,r>=1&&this.animations.splice(t,1)}for(let t=this.arrows.length-1;t>=0;t--){let n=this.arrows[t];if(n.t+=e,n.t<0)continue;let r=Math.min(1,n.t/n.dur),i=n.sx+(n.tx-n.sx)*r,a=n.sz+(n.tz-n.sz)*r,o=Math.sin(r*Math.PI)*9.5,s=n.sy+(n.ty-n.sy)*r+o;n.mesh.position.set(i,s,a),n.mesh.lookAt(n.tx,n.ty,n.tz),r>=1&&(this.scene.remove(n.mesh),this.arrows.splice(t,1))}for(let t=this.boulders.length-1;t>=0;t--){let n=this.boulders[t];n.t+=e;let r=Math.min(1,n.t/n.dur),i=n.sx+(n.tx-n.sx)*r,a=n.sz+(n.tz-n.sz)*r,o=Math.sin(r*Math.PI)*18,s=n.sy+(n.ty-n.sy)*r+o;n.mesh.position.set(i,s,a),n.mesh.rotation.x+=e*8,n.mesh.rotation.z+=e*5,r>=1&&(this.scene.remove(n.mesh),n.atk&&n.atk.trebArm&&(n.atk.trebArm.rotation.x=-.35),this.boulders.splice(t,1))}for(let t=this.effects.length-1;t>=0;t--){let n=this.effects[t];n.t+=e;let r=Math.min(1,n.t/n.dur),i=.6+r*3.8*n.scale;n.mesh.scale.set(i,i,1),n.mesh.material.opacity=Math.max(0,.9*(1-r)),r>=1&&(this.scene.remove(n.mesh),this.effects.splice(t,1))}let t=performance.now()*.004;for(let e of this.squads)e.dead||(e.flag.rotation.y=Math.sin(t+e.x)*.25);if(this.riverMesh&&(this.riverMesh.position.y=Math.sin(t*.5)*.04),this.oceanMesh){let e=this.oceanMesh.geometry.attributes.position,n=this.oceanMesh.geometry.userData.baseY;if(e&&n){for(let r=0;r<e.count;r++){let i=e.getX(r),a=e.getZ(r);e.setY(r,n[r]+Math.sin(t*.48+i*.09+a*.08)*.28)}e.needsUpdate=!0}for(let e=0;e<this.navalShips.length;e++)this.navalShips[e].position.y=Math.sin(t*.36+e*1.1)*.09}this.renderer.render(this.scene,this.camera),this._updateOverlays(e)}_updateOverlays(e){let t=this.container.clientWidth||window.innerWidth,n=this.container.clientHeight||window.innerHeight,r=new z;for(let e of this.squads){let i=this.bannerEls.get(e.id);if(!i)continue;if(e.dead||(r.copy(e.group.position),r.y+=5.4,r.project(this.camera),r.z>1)){i.style.display=`none`;continue}i.style.display=`flex`,i.style.left=`${(r.x*.5+.5)*t}px`,i.style.top=`${(-r.y*.5+.5)*n}px`,i.classList.toggle(`selected`,e.id===this.selectedSquadId),i.classList.toggle(`routed`,e.routed),i.classList.toggle(`done`,e.side===`player`&&e.moved&&e.acted);let a=Math.max(0,Tb(e.soldiers,0));i.querySelector(`.cb-ub-cnt`).textContent=e.routed?`🏳`:String(a),i.querySelector(`.cb-ub-mor i`).style.width=`${Math.max(0,Math.min(100,wb(e.morale,0)))}%`}if(this.siegeState&&this.gateBannerEl){let e=this.getGroundY(this.siegeState.gateX,this.siegeState.wallZ)+5.2;if(r.set(this.siegeState.gateX,e,this.siegeState.wallZ+1.8),r.project(this.camera),r.z>1)this.gateBannerEl.style.display=`none`;else{this.gateBannerEl.style.display=`flex`,this.gateBannerEl.style.left=`${(r.x*.5+.5)*t}px`,this.gateBannerEl.style.top=`${(-r.y*.5+.5)*n}px`;let e=Math.max(0,Math.round(this.siegeState.gateHp/Math.max(1,this.siegeState.maxGateHp)*100));this.gateBannerEl.classList.toggle(`breached`,!!this.siegeState.gateBreached),this.gateBannerEl.querySelector(`.cb-gate-hp i`).style.width=`${e}%`,this.gateBannerEl.querySelector(`.cb-gate-pct`).textContent=this.siegeState.gateBreached?`BREACHED`:`${e}%`}}for(let i=this.callouts.length-1;i>=0;i--){let a=this.callouts[i];a.t+=e,r.set(a.x,a.y+a.t*3.5,a.z),r.project(this.camera),a.el.style.left=`${(r.x*.5+.5)*t}px`,a.el.style.top=`${(-r.y*.5+.5)*n}px`,a.el.style.opacity=String(Math.max(0,1-a.t/a.dur)),a.t>=a.dur&&(a.el.remove(),this.callouts.splice(i,1))}}},G=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),t8=Object.fromEntries(i.map(e=>[e.id,e])),K=function(){let e=`feudal`,t=ht(562,296,3,e,[`Aurelia`,`Highcrest`,`Valmont`]);return yt({name:`Kingdom of Aurelia`,short:``,dynasty:`Valen`,rulerName:`Aldric`,title:`King`,age:28,colorId:`purple`,emblemId:`crown`,culture:e,cultureName:ot(e).name,troops:st(e),customSlots:ct(e),faith:`Catholic`,focuses:[`master_strategist`,`golden_steward`],size:3,cities:t})}(),n8=`map`,r8=0,i8={type:`info`,msg:`Tap any open spot on land to place or move your selected starting city.`},a8=null,q={x:640,y:340,zoom:1.15},o8=null,s8=!1,c8=null,l8=null;function u8(){return structuredClone(K)}function d8(e,t){i8={type:e,msg:t};let n=document.getElementById(`ckMapToast`);n&&(n.className=`cb-ckmap-toast ${e}`,n.textContent=t)}function f8(){let e=yt(K),t=function(e){let t=yt(e),n=300+F[t.size].bonusGold,r=300,i=0;t.focuses.includes(`golden_steward`)&&(n+=120),t.focuses.includes(`silver_tongue`)&&(r+=80,i+=15);let a=t.cities[0],o=a?ft(a.x,a.y):{region:`Europe`,nearestProvinceName:`Paris`};return{cities:t.cities,gold:n,prestige:r,relations:i,sizeName:F[t.size].name,region:o.region,nearestProvinceName:o.nearestProvinceName}}(e),n=function(e){let t=parseInt(e.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255>.62?`#1d150b`:`#fff8e6`}(e.color),r=ot(e.culture),i=e.cities.map((e,t)=>(t===0?`★ `:``)+e.name),a=e.focuses.map(e=>`${P[e].icon} ${P[e].name}`),o=Et(e.troops,e.customTroopDefs),s=document.getElementById(`customPreview`);s&&(s.innerHTML=`
      <div class="cb-herald" id="customHerald">
        <div class="cb-herald-banner" style="background:linear-gradient(180deg, ${e.color}, ${e.color}cc);color:${n}">
          <div class="cb-herald-shield" id="heraldShield" style="background:${e.color};color:${e.accent}">${e.emblem}</div>
          <div class="cb-herald-name" id="heraldName">${G(e.name)}</div>
          <div class="cb-herald-sub" id="heraldRuler">${G(e.title)} ${G(e.rulerName)} · House ${G(e.dynasty)}</div>
        </div>
        <div class="cb-herald-info">
          <div><small>SHORT LABEL</small><b id="heraldShort">${G(e.short)}</b></div>
          <div><small>FAITH</small><b id="heraldFaith">${G(e.faith)}</b></div>
          <div class="wide"><small>CULTURE</small><b id="heraldCulture">${G(e.cultureName)}</b><div class="cb-herald-bonus">${G(r.bonus.label)}</div></div>
          <div class="wide"><small>TROOP TREE (4 SLOTS)</small><b id="heraldTroops">${G(o.join(` · `))}</b></div>
          <div class="wide"><small>FOUNDED CITIES · ${G(t.sizeName)}</small><b id="heraldCities">${G(i.join(` · `))}</b></div>
          <div><small>STARTING GOLD</small><b id="heraldGold">🪙 ${t.gold}</b></div>
          <div><small>PRESTIGE</small><b>♛ ${t.prestige}</b></div>
          <div class="wide"><small>RULER FOCUS</small><b id="heraldFocus">${a.length?G(a.join(` · `)):`None chosen`}</b></div>
        </div>
      </div>`);let c=document.getElementById(`customFootNote`);c&&(c.textContent=`${e.name} · ${e.cities.length} newly founded ${e.cities.length===1?`city`:`cities`} (${t.region}) · All 17 historical realms stay intact`)}function p8(){q.zoom=Math.max(.55,Math.min(4.2,q.zoom)),q.x=Math.max(120,Math.min(ve-120,q.x)),q.y=Math.max(80,Math.min(ye-80,q.y))}function m8(e,t){if(!o8)return{x:0,y:0};let n=o8.getBoundingClientRect(),r=e-n.left,i=t-n.top;return{x:(r-n.width/2)/q.zoom+q.x,y:(i-n.height/2)/q.zoom+q.y}}function h8(){if(!K.cities?.length)return;let e=0,t=0;for(let n of K.cities)e+=n.x,t+=n.y;q.x=e/K.cities.length,q.y=t/K.cities.length,q.zoom=Math.max(1.25,Math.min(2,q.zoom)),p8()}function g8(){let e=document.getElementById(`ckMapCanvas`);if(!e)return;o8=e;let t=e.getBoundingClientRect();if(t.width<10||t.height<10)return;let n=Math.min(window.devicePixelRatio||1,2),r=Math.round(t.width*n),i=Math.round(t.height*n);(e.width!==r||e.height!==i)&&(e.width=r,e.height=i);let o=e.getContext(`2d`);o.save(),o.scale(n,n);let s=o.createLinearGradient(0,0,0,t.height);s.addColorStop(0,`#c8b48e`),s.addColorStop(1,`#b59d74`),o.fillStyle=s,o.fillRect(0,0,t.width,t.height),o.translate(t.width/2,t.height/2),o.scale(q.zoom,q.zoom),o.translate(-q.x,-q.y),o.save(),o.beginPath();for(let e of be){o.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)o.lineTo(e[t][0],e[t][1]);o.closePath()}o.fillStyle=`#e5d4ae`,o.fill(),o.strokeStyle=`#6c5334`,o.lineWidth=2/Math.sqrt(q.zoom),o.stroke(),o.clip();for(let e of a){let t=t8[e.owner];if(!t)continue;let n=e.capital?66:52,r=o.createRadialGradient(e.x,e.y,4,e.x,e.y,n);r.addColorStop(0,t.color+`44`),r.addColorStop(1,t.color+`00`),o.fillStyle=r,o.beginPath(),o.arc(e.x,e.y,n,0,Math.PI*2),o.fill()}for(let e of K.cities){let t=o.createRadialGradient(e.x,e.y,4,e.x,e.y,e.capital?62:48);t.addColorStop(0,K.color+`77`),t.addColorStop(1,K.color+`00`),o.fillStyle=t,o.beginPath(),o.arc(e.x,e.y,e.capital?62:48,0,Math.PI*2),o.fill()}o.strokeStyle=`rgba(72, 112, 140, 0.55)`,o.lineWidth=1.8/Math.sqrt(q.zoom);for(let e of Se){o.beginPath(),o.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)o.lineTo(e[t][0],e[t][1]);o.stroke()}o.fillStyle=`rgba(95, 76, 52, 0.42)`;for(let[e,t]of xe)o.beginPath(),o.moveTo(e-8,t+5),o.lineTo(e,t-7),o.lineTo(e+8,t+5),o.closePath(),o.fill();o.restore(),o.font=`italic 600 14px Georgia, serif`,o.fillStyle=`rgba(62, 48, 30, 0.45)`,o.textAlign=`center`;for(let e of Ce)o.fillText(e.text,e.x,e.y);let c=q.zoom>=1.35;o.font=`600 ${Math.max(8,11/Math.sqrt(q.zoom))}px Georgia, serif`;for(let e of a){let t=t8[e.owner];o.beginPath(),o.arc(e.x,e.y,e.capital?4.4:3.1,0,Math.PI*2),o.fillStyle=t?t.color:`#665544`,o.fill(),o.strokeStyle=`rgba(255,248,230,0.85)`,o.lineWidth=1/Math.sqrt(q.zoom),o.stroke(),c&&(o.fillStyle=`rgba(38, 28, 16, 0.72)`,o.fillText(e.name,e.x,e.y+11/Math.sqrt(q.zoom)+3))}let{internal:l,borders:u}=function(e){let t=[];if(e.length>1){let n=new Set([0]);for(;n.size<e.length;){let r=null;for(let t of n)for(let i=0;i<e.length;i++){if(n.has(i))continue;let a=Math.hypot(e[t].x-e[i].x,e[t].y-e[i].y);(!r||a<r.d)&&(r={a:t,b:i,d:a})}if(!r)break;n.add(r.b),t.push([e[r.a],e[r.b]])}}let n=new Map;for(let t of e)for(let e of a){let r=Math.hypot(t.x-e.x,t.y-e.y),i=n.get(e.owner);(!i||r<i.d)&&n.set(e.owner,{a:t,b:e,d:r})}return{internal:t,borders:[...n.values()].sort((e,t)=>e.d-t.d).slice(0,2).filter((e,t)=>t===0||e.d<=280)}}(K.cities);o.save(),o.setLineDash([5,4]),o.lineWidth=2.2/Math.sqrt(q.zoom),o.strokeStyle=`#d99a26`;for(let[e,t]of l)o.beginPath(),o.moveTo(e.x,e.y),o.lineTo(t.x,t.y),o.stroke();o.strokeStyle=`rgba(130, 88, 32, 0.75)`,o.lineWidth=1.6/Math.sqrt(q.zoom);for(let e of u)o.beginPath(),o.moveTo(e.a.x,e.a.y),o.lineTo(e.b.x,e.b.y),o.stroke();o.restore();let d=1/Math.sqrt(q.zoom);K.cities.forEach((e,t)=>{let n=t===r8,r=t===0,i=(r?9.5:7.5)*d;n&&(o.beginPath(),o.arc(e.x,e.y,i+5*d,0,Math.PI*2),o.strokeStyle=`#ffe27a`,o.lineWidth=2.4*d,o.stroke()),o.beginPath(),o.arc(e.x,e.y,i,0,Math.PI*2),o.fillStyle=K.color,o.fill(),o.strokeStyle=r?`#ffd866`:`#fff5d6`,o.lineWidth=2.2*d,o.stroke(),o.fillStyle=K.accent||`#fff8e6`,o.font=`700 ${(r?11:9.5)*d}px sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(r?`★`:String(t+1),e.x,e.y+.5*d),o.textBaseline=`alphabetic`;let a=(r?`★ `:``)+(e.name||`City ${t+1}`);o.font=`700 ${11*d}px Georgia, serif`;let s=o.measureText(a).width+8*d,c=14*d,l=e.y+i+4*d;o.fillStyle=`rgba(22, 16, 10, 0.85)`,o.fillRect(e.x-s/2,l,s,c),o.strokeStyle=r?`#e4ba52`:`rgba(210,175,110,0.6)`,o.lineWidth=+d,o.strokeRect(e.x-s/2,l,s,c),o.fillStyle=r?`#ffe285`:`#f7ead0`,o.fillText(a,e.x,l+c-3.5*d)}),o.restore()}function _8(e,t,n=r8){let r=Math.max(0,Math.min(K.cities.length-1,n)),i=pt(e,t,K.cities,r);if(!i.ok)return d8(`error`,i.msg),g8(),i;let a=K.cities[r];return K.cities[r]={...a,id:`custom_city_${r+1}`,x:i.x,y:i.y,capital:r===0},d8(`ok`,`Placed ${r===0?`Capital "${a.name}"`:`City ${r+1} "${a.name}"`} at (${i.x}, ${i.y}).`),K.cities.length>1&&(r8=(r+1)%K.cities.length),Math.hypot(i.x-q.x,i.y-q.y)>220&&(q.x=i.x,q.y=i.y,p8()),v8(),f8(),g8(),{ok:!0,x:i.x,y:i.y,slot:r}}function v8(){let e=document.getElementById(`ckCitySlots`);e&&(e.innerHTML=K.cities.map((e,t)=>`
      <button type="button" class="cb-chip sm ${t===r8?`active`:``}" data-city-slot="${t}">
        ${t===0?`★ Capital`:`City ${t+1}`} <small>(${e.x},${e.y})</small>
      </button>`).join(``),e.querySelectorAll(`[data-city-slot]`).forEach(e=>e.addEventListener(`click`,()=>{r8=Number(e.dataset.citySlot);let t=K.cities[r8];t&&(q.x=t.x,q.y=t.y,p8()),d8(`info`,`Tap on land to reposition ${r8===0?`your Capital`:`City `+(r8+1)} ("${t?.name||``}").`),v8(),g8()})));let t=document.getElementById(`ckCityNames`);t&&(t.innerHTML=K.cities.map((e,t)=>`
      <label class="cb-ckcity-field ${t===r8?`active`:``}">
        <span>${t===0?`★ Capital Name`:`City ${t+1} Name`}</span>
        <div class="cb-ckcity-row">
          <input id="ckCityName${t}" data-city-name="${t}" maxlength="24" value="${G(e.name)}" placeholder="${G(ut(K.culture,t))}">
          <button type="button" class="cb-btn sm" data-focus-slot="${t}" title="Move on map">📍</button>
        </div>
      </label>`).join(``),t.querySelectorAll(`[data-city-name]`).forEach(e=>e.addEventListener(`input`,e=>{let t=Number(e.target.dataset.cityName);K.cities[t]&&(K.cities[t].name=e.target.value.replace(/[<>]/g,``).slice(0,24),f8(),g8())})),t.querySelectorAll(`[data-focus-slot]`).forEach(e=>e.addEventListener(`click`,()=>{r8=Number(e.dataset.focusSlot);let t=K.cities[r8];t&&(q.x=t.x,q.y=t.y,p8()),d8(`info`,`Tap on land to move ${r8===0?`Capital`:`City `+(r8+1)} ("${t?.name||``}").`),v8(),g8()})))}function y8(e){let t=l[e.trait],n=e.range?`<span>RNG <b>${e.rangedAtk}/${e.range}m</b></span>`:``;return`
    <div class="cb-forge-stats">
      <span>ATK <b>${e.atk}</b></span>
      <span>DEF <b>${e.def}</b></span>
      ${n}
      <span>SPD <b>${e.move}m</b></span>
      <span>SIZE <b>${e.soldiers}</b></span>
      <span class="cb-forge-cost">COST <b>${e.cost}g</b></span>
      ${t?`<span class="cb-trait-pill compact" title="${G(t.desc)}">${t.icon} ${G(t.name)}</span>`:``}
    </div>`}function b8(e){let t=nt[e];K.customSlots&&K.customSlots[e]||(K.customSlots=nt.map((e,t)=>({mode:`prebuilt`,spec:C(t,K.culture)})));let n=K.customSlots[e];if(n.mode===`forge`){let t=n.spec,r=T(t,e,K.culture),i=l[t.trait];return`
      <div class="cb-forge-panel" data-forge-slot="${e}">
        <div class="cb-forge-grid">
          <label class="cb-forge-field cb-forge-name">
            <span>Unit Name</span>
            <input type="text" id="ckForgeName${e}" data-forge-input="${e}:name" maxlength="26" value="${G(t.name)}" placeholder="Custom Unit">
          </label>
          <label class="cb-forge-field">
            <span>Weapon</span>
            <select id="ckForgeWeapon${e}" data-forge-select="${e}:weapon">
              ${f.map(e=>`<option value="${e.id}" ${t.weapon===e.id?`selected`:``}>${e.icon} ${G(e.name)} (${e.kind===`ranged`?`RNG `+e.rangedAtk:`ATK `+e.atk})</option>`).join(``)}
            </select>
          </label>
          <label class="cb-forge-field">
            <span>Mount</span>
            <select id="ckForgeMount${e}" data-forge-select="${e}:mount">
              ${m.map(e=>`<option value="${e.id}" ${t.mount===e.id?`selected`:``}>${e.icon} ${G(e.name)}</option>`).join(``)}
            </select>
          </label>
          <label class="cb-forge-field">
            <span>Armor</span>
            <select id="ckForgeArmor${e}" data-forge-select="${e}:armor">
              ${g.map(e=>`<option value="${e.id}" ${t.armor===e.id?`selected`:``}>${e.icon} ${G(e.name)} (DEF +${e.def})</option>`).join(``)}
            </select>
          </label>
          <label class="cb-forge-field">
            <span>Shield</span>
            <select id="ckForgeShield${e}" data-forge-select="${e}:shield">
              ${v.map(e=>`<option value="${e.id}" ${t.shield===e.id?`selected`:``}>${e.icon} ${G(e.name)}${e.def?` (DEF +`+e.def+`)`:``}</option>`).join(``)}
            </select>
          </label>
          <label class="cb-forge-field">
            <span>Helmet / Style</span>
            <select id="ckForgeHelmet${e}" data-forge-select="${e}:helmet">
              ${b.map(e=>`<option value="${e.id}" ${t.helmet===e.id?`selected`:``}>${e.icon} ${G(e.name)}</option>`).join(``)}
            </select>
          </label>
        </div>
        <div class="cb-forge-traits">
          <span class="cb-forge-lbl">Tactical Trait:</span>
          <div class="cb-forge-trait-row">
            ${u.map(n=>`
              <button type="button" class="cb-forge-trait-btn ${t.trait===n.id?`active`:``}" data-forge-trait="${e}:${n.id}" title="${G(n.desc)}">
                ${n.icon} ${G(n.name)}
              </button>`).join(``)}
          </div>
          ${i?`<div class="cb-forge-trait-desc" id="ckForgeTraitDesc${e}">${i.icon} <b>${G(i.name)}:</b> ${G(i.desc)}</div>`:``}
        </div>
        <div id="ckForgeStats${e}">${y8(r)}</div>
      </div>`}let r=K.troops[e];return`<div class="cb-tslot-grid">${t.troops.map(t=>{let n=I[t];if(!n)return``;let i=n.range?` · RNG ${n.rangedAtk}/${n.range}m`:``,a=l[n.trait];return`<button type="button" class="cb-troop-chip ${r===t?`active`:``}" data-slot-pick="${e}:${t}" title="${a?G(a.name+`: `+a.desc):``}">
      <span class="cb-tc-name">${G(n.name)} ${a?`<span class="cb-tc-tr">${a.icon}</span>`:``}</span>
      <small>ATK ${n.atk} · DEF ${n.def}${i} · ${n.cost}g</small>
    </button>`}).join(``)}</div>`}function x8(){return K.customSlots&&K.customSlots.length===nt.length||(K.customSlots=nt.map((e,t)=>({mode:`prebuilt`,spec:C(t,K.culture)}))),nt.map((e,t)=>{let n=K.customSlots[t],r=n.mode===`forge`,i=r?T(n.spec,t,K.culture):I[K.troops[t]]||I[e.troops[0]];return`
      <div class="cb-tslot ${r?`forged`:``}" data-slot="${t}">
        <div class="cb-tslot-head">
          <strong>${e.icon} Slot ${t+1}: ${e.label}</strong>
          <div class="cb-tslot-head-r">
            <div class="cb-mode-toggle" role="group" aria-label="Slot ${t+1} troop source">
              <button type="button" class="cb-mode-btn ${r?``:`active`}" data-slot-mode="${t}:prebuilt">Pre-Built</button>
              <button type="button" class="cb-mode-btn forge ${r?`active`:``}" data-slot-mode="${t}:forge">⚒ Forge Custom</button>
            </div>
            <span class="cb-tslot-cur" id="ckSlotCur${t}">${r?`⚒ `:``}${G(i.name)} (${i.cost}g)</span>
          </div>
        </div>
        <div class="cb-tslot-body" id="ckSlotBody${t}">${b8(t)}</div>
      </div>`}).join(``)}function S8(){let e=document.getElementById(`customForm`);s8=!1,e.innerHTML=`
    <div class="cb-ctabs" role="tablist">
      <button type="button" class="cb-ctab ${n8===`map`?`active`:``}" data-ctab="map">🗺 Map &amp; Cities <small>(${K.cities.length})</small></button>
      <button type="button" class="cb-ctab ${n8===`culture`?`active`:``}" data-ctab="culture">⚔ Culture &amp; Troops</button>
      <button type="button" class="cb-ctab ${n8===`identity`?`active`:``}" data-ctab="identity">♛ Identity &amp; Ruler</button>
    </div>

    <!-- TAB 1: INTERACTIVE MAP PLACEMENT & CUSTOM CITY NAMES -->
    <div class="cb-ctab-panel ${n8===`map`?`active`:``}" id="ckTabMap">
      <div class="cb-csec cb-map-sec">
        <div class="cb-map-topbar">
          <div class="cb-map-sizes" id="ckSizes">
            <span class="cb-map-lbl">Cities:</span>
            ${Object.values(F).map(e=>`<button type="button" class="cb-chip sm ${K.size===e.size?`active`:``}" data-size="${e.size}">${e.size}</button>`).join(``)}
          </div>
          <div class="cb-map-slots" id="ckCitySlots"></div>
          <div class="cb-map-zooms">
            <button type="button" class="cb-btn sm" id="btnCkZoomIn" title="Zoom in">＋</button>
            <button type="button" class="cb-btn sm" id="btnCkZoomOut" title="Zoom out">－</button>
            <button type="button" class="cb-btn sm" id="btnCkZoomReset" title="Reset view">Reset</button>
            <button type="button" class="cb-btn sm gold" id="btnCkAutoPlace" title="Auto-place near map center">Auto</button>
          </div>
        </div>
        <div class="cb-ckmap-wrap">
          <canvas id="ckMapCanvas" class="cb-ckmap-canvas"></canvas>
        </div>
        <div id="ckMapToast" class="cb-ckmap-toast ${i8.type}">${G(i8.msg)}</div>
        <div id="ckCityNames" class="cb-ckcity-names"></div>
      </div>
    </div>

    <!-- TAB 2: CUSTOM CULTURE TYPE & 4-SLOT TROOP TREE BUILDER -->
    <div class="cb-ctab-panel ${n8===`culture`?`active`:``}" id="ckTabCulture">
      <div class="cb-csec">
        <div class="cb-csec-head">
          <h4>Culture Type &amp; Name</h4>
          <button type="button" class="cb-btn sm gold" id="btnMatchCultureTroops">Match Culture Troops</button>
        </div>
        <div class="cb-cgrid" style="margin-bottom:6px">
          <label class="cb-cfield" style="grid-column:1 / -1">
            <span>Custom Culture Name</span>
            <input id="ckCultureName" maxlength="26" value="${G(K.cultureName)}" placeholder="${G(ot(K.culture).name)}">
          </label>
        </div>
        <div class="cb-chips cb-cult-chips" id="ckCultures">
          ${tt.map(e=>`<button type="button" class="cb-chip ${K.culture===e.id?`active`:``}" data-culture="${e.id}"><b>${G(e.name)}</b><small>${G(e.bonus.label)}</small></button>`).join(``)}
        </div>
      </div>

      <div class="cb-csec">
        <h4>Custom 4-Slot Troop Tree <small style="font-weight:normal;color:var(--muted)">(mix &amp; match any medieval unit)</small></h4>
        <div id="ckTroopBuilder" class="cb-troop-builder">${x8()}</div>
      </div>
    </div>

    <!-- TAB 3: IDENTITY, HERALDRY, FAITH & RULER FOCUSES -->
    <div class="cb-ctab-panel ${n8===`identity`?`active`:``}" id="ckTabIdentity">
      <div class="cb-csec">
        <h4>Kingdom &amp; Ruler</h4>
        <div class="cb-cgrid">
          <label class="cb-cfield"><span>Kingdom Name</span><input id="ckName" maxlength="32" value="${G(K.name)}" placeholder="Kingdom of Aurelia"></label>
          <label class="cb-cfield"><span>Short Label</span><input id="ckShort" maxlength="16" value="${G(K.shortRaw??``)}" placeholder="${G(gt(K.name))}"></label>
          <label class="cb-cfield"><span>Dynasty (House)</span><input id="ckDynasty" maxlength="24" value="${G(K.dynasty)}" placeholder="Valen"></label>
          <label class="cb-cfield"><span>Ruler Name</span><input id="ckRuler" maxlength="24" value="${G(K.rulerName)}" placeholder="Aldric"></label>
          <label class="cb-cfield"><span>Title</span><select id="ckTitle">${rt.map(e=>`<option value="${e}" ${e===K.title?`selected`:``}>${e}</option>`).join(``)}</select></label>
          <label class="cb-cfield"><span>Starting Age</span><input id="ckAge" type="number" min="18" max="55" value="${K.age}"></label>
        </div>
      </div>

      <div class="cb-csec">
        <h4>Banner Colour &amp; Heraldic Crest</h4>
        <div class="cb-swatches" id="ckColors">
          ${M.map(e=>`<button type="button" class="cb-swatch ${K.colorId===e.id?`active`:``}" data-color="${e.id}" title="${e.name}" style="background:${e.color};border-color:${e.accent}"></button>`).join(``)}
        </div>
        <div class="cb-emblems" id="ckEmblems">
          ${et.map(e=>`<button type="button" class="cb-emb ${K.emblemId===e.id?`active`:``}" data-emblem="${e.id}" title="${e.name}">${e.glyph}</button>`).join(``)}
        </div>
      </div>

      <div class="cb-csec">
        <h4>State Faith</h4>
        <div class="cb-chips" id="ckFaiths">
          ${N.map(e=>`<button type="button" class="cb-chip sm ${K.faith===e?`active`:``}" data-faith="${G(e)}">${G(e)}</button>`).join(``)}
        </div>
      </div>

      <div class="cb-csec">
        <h4>Ruler Focus <span id="ckFocusCount" style="color:var(--gold-bright)">(${K.focuses.length}/2 chosen)</span></h4>
        <div class="cb-chips" id="ckFocuses">
          ${Object.values(P).map(e=>`<button type="button" class="cb-chip ${K.focuses.includes(e.id)?`active`:``}" data-focus="${e.id}">${e.icon} ${G(e.name)}<small>${G(e.desc)}</small></button>`).join(``)}
        </div>
      </div>
    </div>
  `,e.querySelectorAll(`[data-ctab]`).forEach(e=>e.addEventListener(`click`,()=>{E8(e.dataset.ctab)})),e.querySelectorAll(`#ckSizes [data-size]`).forEach(t=>t.addEventListener(`click`,()=>{let n=Number(t.dataset.size),r=K.cities.map(e=>e.name),i=K.cities[0]||{x:562,y:296};if(n<K.cities.length)K.cities=K.cities.slice(0,n);else if(n>K.cities.length){let e=ht(i.x,i.y,n,K.culture,r);for(let t=0;t<K.cities.length;t++)e[t]=K.cities[t];K.cities=e}K.size=n,r8=Math.min(r8,K.cities.length-1),e.querySelectorAll(`#ckSizes [data-size]`).forEach(e=>e.classList.toggle(`active`,Number(e.dataset.size)===n));let a=e.querySelector(`[data-ctab="map"] small`);a&&(a.textContent=`(${K.cities.length})`),v8(),f8(),g8()})),document.getElementById(`btnCkZoomIn`)?.addEventListener(`click`,()=>{q.zoom*=1.28,p8(),g8()}),document.getElementById(`btnCkZoomOut`)?.addEventListener(`click`,()=>{q.zoom*=.78,p8(),g8()}),document.getElementById(`btnCkZoomReset`)?.addEventListener(`click`,()=>{q.x=640,q.y=340,q.zoom=1.15,g8()}),document.getElementById(`btnCkAutoPlace`)?.addEventListener(`click`,()=>{let e=K.cities.map(e=>e.name);K.cities=ht(q.x,q.y,K.size,K.culture,e),r8=0,d8(`ok`,`Auto-placed ${K.cities.length} starting ${K.cities.length===1?`city`:`cities`} on open land.`),v8(),f8(),g8()}),v8(),function(){let e=document.getElementById(`ckMapCanvas`);e&&!s8&&(s8=!0,o8=e,e.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaY<0?1.18:.85;q.zoom*=t,p8(),g8()},{passive:!1}),e.addEventListener(`mousedown`,e=>{c8={sx:e.clientX,sy:e.clientY,cx:q.x,cy:q.y,moved:!1}}),window.addEventListener(`mousemove`,e=>{if(!c8)return;let t=e.clientX-c8.sx,n=e.clientY-c8.sy;Math.hypot(t,n)>5&&(c8.moved=!0),c8.moved&&(q.x=c8.cx-t/q.zoom,q.y=c8.cy-n/q.zoom,p8(),g8())}),window.addEventListener(`mouseup`,e=>{if(!c8)return;let t=c8.moved;if(c8=null,!t&&e.target===o8){let{x:t,y:n}=m8(e.clientX,e.clientY);_8(t,n,r8)}}),e.addEventListener(`touchstart`,e=>{if(e.touches.length===1){let t=e.touches[0];c8={sx:t.clientX,sy:t.clientY,cx:q.x,cy:q.y,moved:!1},l8=null}else if(e.touches.length===2){c8=null;let t=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);l8={dist:Math.max(10,t),zoom:q.zoom}}},{passive:!0}),e.addEventListener(`touchmove`,e=>{if(e.touches.length===1&&c8){e.preventDefault();let t=e.touches[0],n=t.clientX-c8.sx,r=t.clientY-c8.sy;Math.hypot(n,r)>6&&(c8.moved=!0),c8.moved&&(q.x=c8.cx-n/q.zoom,q.y=c8.cy-r/q.zoom,p8(),g8())}else if(e.touches.length===2&&l8){e.preventDefault();let t=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);q.zoom=l8.zoom*(t/l8.dist),p8(),g8()}},{passive:!1}),e.addEventListener(`touchend`,e=>{if(c8&&!c8.moved&&e.changedTouches.length===1){let t=e.changedTouches[0],{x:n,y:r}=m8(t.clientX,t.clientY);_8(n,r,r8)}l8=c8=null}))}(),document.getElementById(`ckCultureName`)?.addEventListener(`input`,e=>{K.cultureName=e.target.value.replace(/[<>]/g,``).slice(0,26)||ot(K.culture).name,f8()}),e.querySelectorAll(`#ckCultures [data-culture]`).forEach(t=>t.addEventListener(`click`,()=>{let n=ot(K.culture),r=t.dataset.culture,i=ot(r),a=!K.cultureName||K.cultureName===n.name;if(K.culture=r,a){K.cultureName=i.name;let e=document.getElementById(`ckCultureName`);e&&(e.value=i.name,e.placeholder=i.name)}e.querySelectorAll(`#ckCultures [data-culture]`).forEach(e=>e.classList.toggle(`active`,e.dataset.culture===r)),f8()})),document.getElementById(`btnMatchCultureTroops`)?.addEventListener(`click`,()=>{K.troops=st(K.culture),K.customSlots=nt.map((e,t)=>({mode:`prebuilt`,spec:C(t,K.culture)}));let e=document.getElementById(`ckTroopBuilder`);e&&(e.innerHTML=x8(),T8(e)),f8()}),T8(document.getElementById(`ckTroopBuilder`));let t=(e,t)=>document.getElementById(e)?.addEventListener(`input`,e=>{if(K[t]=e.target.value,t===`name`){(K.shortRaw||``).trim()||(K.short=``);let t=document.getElementById(`ckShort`);t&&(t.placeholder=gt(e.target.value))}f8()});t(`ckName`,`name`),document.getElementById(`ckShort`)?.addEventListener(`input`,e=>{K.shortRaw=e.target.value,K.short=e.target.value,f8()}),t(`ckDynasty`,`dynasty`),t(`ckRuler`,`rulerName`),document.getElementById(`ckTitle`)?.addEventListener(`change`,e=>{K.title=e.target.value,f8()}),document.getElementById(`ckAge`)?.addEventListener(`input`,e=>{K.age=Number(e.target.value)||28,f8()}),e.querySelectorAll(`[data-color]`).forEach(t=>t.addEventListener(`click`,()=>{let n=M.find(e=>e.id===t.dataset.color);n&&(K.colorId=n.id,K.color=n.color,K.accent=n.accent,e.querySelectorAll(`[data-color]`).forEach(e=>e.classList.toggle(`active`,e.dataset.color===n.id)),f8(),g8())})),e.querySelectorAll(`[data-emblem]`).forEach(t=>t.addEventListener(`click`,()=>{let n=et.find(e=>e.id===t.dataset.emblem);n&&(K.emblemId=n.id,K.emblem=n.glyph,e.querySelectorAll(`[data-emblem]`).forEach(e=>e.classList.toggle(`active`,e.dataset.emblem===n.id)),f8())})),e.querySelectorAll(`[data-faith]`).forEach(t=>t.addEventListener(`click`,()=>{K.faith=t.dataset.faith,e.querySelectorAll(`[data-faith]`).forEach(e=>e.classList.toggle(`active`,e.dataset.faith===K.faith)),f8()})),e.querySelectorAll(`[data-focus]`).forEach(t=>t.addEventListener(`click`,()=>{let n=t.dataset.focus;K.focuses.includes(n)?K.focuses=K.focuses.filter(e=>e!==n):K.focuses.length<2?K.focuses=[...K.focuses,n]:K.focuses=[K.focuses[1],n],document.getElementById(`ckFocusCount`).textContent=`(${K.focuses.length}/2 chosen)`,e.querySelectorAll(`[data-focus]`).forEach(e=>e.classList.toggle(`active`,K.focuses.includes(e.dataset.focus))),f8()})),requestAnimationFrame(()=>g8())}function C8(e){let t=K.customSlots[e];if(!t)return;let n=T(t.spec,e,K.culture);K.troops[e]=n.id;let r=document.getElementById(`ckSlotCur${e}`);r&&(r.textContent=`⚒ ${n.name} (${n.cost}g)`);let i=document.getElementById(`ckForgeStats${e}`);i&&(i.innerHTML=y8(n));let a=l[t.spec.trait],o=document.getElementById(`ckForgeTraitDesc${e}`);o&&a&&(o.innerHTML=`${a.icon} <b>${G(a.name)}:</b> ${G(a.desc)}`),f8()}function w8(e,t){e&&(e.querySelectorAll(`[data-slot-pick]`).forEach(t=>t.addEventListener(`click`,()=>{let[n,r]=t.dataset.slotPick.split(`:`),i=Number(n);if(!I[r])return;K.troops[i]=r,e.querySelectorAll(`[data-slot-pick]`).forEach(e=>e.classList.toggle(`active`,e.dataset.slotPick===`${i}:${r}`));let a=document.getElementById(`ckSlotCur${i}`);a&&(a.textContent=`${I[r].name} (${I[r].cost}g)`),f8()})),e.querySelectorAll(`[data-forge-input]`).forEach(e=>e.addEventListener(`input`,e=>{let[t,n]=e.target.dataset.forgeInput.split(`:`),r=Number(t);K.customSlots?.[r]&&(K.customSlots[r].spec[n]=e.target.value.replace(/[<>]/g,``).slice(0,26),C8(r))})),e.querySelectorAll(`[data-forge-select]`).forEach(e=>e.addEventListener(`change`,e=>{let[t,n]=e.target.dataset.forgeSelect.split(`:`),r=Number(t);K.customSlots?.[r]&&(K.customSlots[r].spec[n]=e.target.value,C8(r))})),e.querySelectorAll(`[data-forge-trait]`).forEach(t=>t.addEventListener(`click`,()=>{let[n,r]=t.dataset.forgeTrait.split(`:`),i=Number(n);K.customSlots?.[i]&&l[r]&&(K.customSlots[i].spec.trait=r,e.querySelectorAll(`[data-forge-trait]`).forEach(e=>e.classList.toggle(`active`,e.dataset.forgeTrait===`${i}:${r}`)),C8(i))})))}function T8(e){if(e){e.querySelectorAll(`[data-slot-mode]`).forEach(t=>t.addEventListener(`click`,()=>{let[n,r]=t.dataset.slotMode.split(`:`),i=Number(n);if(!K.customSlots?.[i])return;if(K.customSlots[i].mode=r===`forge`?`forge`:`prebuilt`,r===`forge`){let e=T(K.customSlots[i].spec,i,K.culture);K.troops[i]=e.id}else{let e=nt[i],t=st(K.culture);(!I[K.troops[i]]||String(K.troops[i]).startsWith(`custom_troop_`))&&(K.troops[i]=t[i]||e.troops[0])}let a=e.querySelector(`[data-slot="${i}"]`);if(a){a.classList.toggle(`forged`,r===`forge`),a.querySelectorAll(`[data-slot-mode]`).forEach(e=>e.classList.toggle(`active`,e.dataset.slotMode===`${i}:${r}`));let e=document.getElementById(`ckSlotBody${i}`);e&&(e.innerHTML=b8(i),w8(a,i));let t=document.getElementById(`ckSlotCur${i}`);if(t){let e=r===`forge`?T(K.customSlots[i].spec,i,K.culture):I[K.troops[i]];e&&(t.textContent=`${r===`forge`?`⚒ `:``}${e.name} (${e.cost}g)`)}}f8()}));for(let t=0;t<nt.length;t++){let n=e.querySelector(`[data-slot="${t}"]`);n&&w8(n,t)}}}function E8(e){if(![`map`,`culture`,`identity`].includes(e))return;n8=e;let t=document.getElementById(`customForm`);t&&(t.querySelectorAll(`[data-ctab]`).forEach(t=>t.classList.toggle(`active`,t.dataset.ctab===e)),document.getElementById(`ckTabMap`)?.classList.toggle(`active`,e===`map`),document.getElementById(`ckTabCulture`)?.classList.toggle(`active`,e===`culture`),document.getElementById(`ckTabIdentity`)?.classList.toggle(`active`,e===`identity`),e===`map`&&(h8(),requestAnimationFrame(()=>g8())))}function ex(e){e&&(a8=e),K=yt(K),r8=0,h8(),document.getElementById(`customCreator`).style.display=`flex`,S8(),f8(),requestAnimationFrame(()=>g8())}function tx(){document.getElementById(`customCreator`).style.display=`none`}function J(e){let t=document.getElementById(`toastWrap`);if(!t)return;for(;t.children.length>=2;)t.firstElementChild.remove();let n=document.createElement(`div`);n.className=`cb-toast`,n.textContent=e,t.appendChild(n),setTimeout(()=>n.remove(),2400)}function nx(e,t){let n=document.getElementById(`realmGrid`);n.innerHTML=``;let r=i.filter(t=>e===`All`||t.region===e);for(let e of r){let r=document.createElement(`div`);r.className=`cb-realm-card`,r.dataset.realmId=e.id,r.innerHTML=`
      <div class="cb-realm-head">
        <span class="cb-realm-swatch" style="background:${e.color}">${e.emblem}</span>
        <div>
          <strong style="color:var(--gold-bright)">${e.name}</strong>
          <div style="font-size:11px;color:var(--muted)">${e.ruler.name} · ${e.region} · ${e.faith}</div>
        </div>
      </div>
      <p>${e.desc}</p>
      <div style="display:flex;gap:6px;margin-top:3px">
        ${e.suggested?`<span class="cb-badge">★ Suggested</span>`:``}
        <span class="cb-badge">🪙 ${e.gold}</span>
        <span class="cb-badge">⚔ Martial ${e.ruler.stats.martial}</span>
      </div>
    `,r.addEventListener(`click`,()=>t(e.id)),n.appendChild(r)}}function Y(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function rx(e){return String(e||`Army`).replace(/^.*?\s(?=(Royal Host|Host|2nd Banner|Northern Levy|Southern Levy|\d+th Banner)$)/,``)}function ix(e,t){let n=hs(e),r=un(e),i=bs(e,e.playerRealmId),a=function(e,t){let n=(e.caravans||[]).filter(e=>e.realmId===t),r=e.realmTrade&&e.realmTrade[t]||{total:0,month:0};return{count:n.length,halted:n.filter(e=>e.halted).length,month:Math.round(r.month||0),total:Math.round(r.total||0)}}(e,e.playerRealmId);document.getElementById(`hudEmblem`).textContent=n.emblem,document.getElementById(`hudRuler`).textContent=`${n.ruler.title?n.ruler.title+` `:``}${n.ruler.name} (${n.ruler.age})`,document.getElementById(`hudRealm`).textContent=`${n.name} · House ${n.ruler.house}`,document.getElementById(`hudGold`).textContent=`${Math.floor(n.gold)} (${i.net>=0?`+`:``}${i.net})`,document.getElementById(`hudPrestige`).textContent=Math.floor(n.prestige),document.getElementById(`hudPiety`).textContent=Math.floor(n.piety);let o=cn(e,e.playerRealmId);document.getElementById(`hudLevies`).textContent=o.reduce((e,t)=>e+vs(t),0);let s=document.getElementById(`hudGold`);s&&s.parentElement&&(s.parentElement.title=`Treasury · Trade caravans: `+a.count+` active`+(a.halted?` (`+a.halted+` halted)`:``)+` · +`+a.month+`g this month · Armies `+o.length+`/`+ln(e,e.playerRealmId)),document.getElementById(`hudStress`).textContent=`${n.ruler.stress}%`,document.getElementById(`hudDate`).textContent=os(e.date),document.querySelectorAll(`.cb-spd`).forEach(t=>{t.classList.toggle(`active`,Number(t.dataset.spd)===e.speed)});let c=e.provinces[e.selectedProvinceId],l=document.getElementById(`provCard`);if(c){let n=e.realms[c.owner],i=c.owner===e.playerRealmId,s=!i&&ys(e,e.playerRealmId,c.owner),u=!i&&function(e,t,n){return!e||!t||!n?!1:e.realms?.[t]?.claims?.includes(n)?!0:(e.claims||[]).some(e=>e.realmId===t&&e.provinceId===n)}(e,e.playerRealmId,c.id);l.style.display=`block`;let d=c.supply===`cutOff`,f=function(e,t){return cn(e,e.playerRealmId).filter(e=>e.provinceId===t&&!e.targetProvId).sort((e,t)=>(e.order||0)-(t.order||0))}(e,c.id),p=r,m=d?`<span class="cb-supply cut">Supply: CUT OFF — Garrison starving (-15/mo)</span>`:`<span class="cb-supply ok">Supply: Connected to Capital</span>`,h=`<span class="cb-supply car">🛒 `+function(e,t){return(e.caravans||[]).filter(e=>e.fromId===t||e.toId===t).length}(e,c.id)+` caravans · trade +`+a.month+`g/mo</span>`,g=f.length?`<div class="cb-army-badges">`+f.map(e=>`<button class="cb-army-badge`+(p&&e.id===p.id?` sel`:``)+`" data-army="`+e.id+`" title="`+Y(e.name)+`">⚑ `+Y(rx(e.name))+`</button>`).join(``)+(o.length>1?`<button class="cb-army-badge cycle" data-act="cycleArmy" title="Cycle army">⟳</button>`:``)+`</div>`:``,_=i&&o.length<ln(e,e.playerRealmId),v=p&&(Cn(e,p)||p.blockading),y=i&&ge(e,c.id,e.playerRealmId).length>0,b=c.vassalId?e.vassals?.[c.vassalId]:null,x=_a(e,e.playerRealmId),S=x.filter(e=>e.provId===c.id&&!e.movingTo),C=function(e){if(!e?.fleets)return null;let t=e.selectedFleetId&&e.fleets[e.selectedFleetId];return t&&t.realmId===e.playerRealmId?t:null}(e)||S[0]||null,w=Object.values(e.fleets||{}).find(t=>t.provId===c.id&&!t.movingTo&&t.realmId!==e.playerRealmId&&ys(e,e.playerRealmId,t.realmId)),T=i&&c.isPort&&x.length<3,E=S.length?`<div class="cb-army-badges">`+S.map(e=>`<button class="cb-army-badge`+(C&&e.id===C.id?` sel`:``)+`" data-fleet="`+e.id+`">⛵ `+Y(e.name)+` (`+e.ships+`)`+(e.embarkedArmyId?` ⚔`:``)+`</button>`).join(``)+`</div>`:``,D=[c.isPort?`<span class="cb-v3-pill port">⚓ Coastal Port</span>`:``,c.blockaded?`<span class="cb-v3-pill blockaded">🔴 BLOCKADED (-60% Tax)</span>`:``,b?`<span class="cb-v3-pill vassal">🛡 Vassal: `+Y(b.name)+`</span>`:``,u?`<span class="cb-v3-pill claim">👑 Claimed</span>`:``].filter(Boolean).join(``);l.innerHTML=`
      <h4><span>${n?.emblem||``} ${c.name}</span><span class="cb-badge ${s?`war`:``}">${n?.short||``}</span></h4>
      <div class="cb-prov-meta">${c.capital?`Capital`:{fortress:`Fortress`,port:`Port`,trade:`Trade Hub`,city:`City`}[c.kind]||`City`} · Biome: ${c.biome} · Tax: ${c.tax+(c.taxBonus||0)}${c.taxBonus?` <span class="cb-road-bonus">(+${c.taxBonus} roads)</span>`:``} · Keep Lv ${c.buildings.keep} · Garrison: ${c.garrison}</div>
      ${D?`<div class="cb-v3-tags">`+D+`</div>`:``}
      <div class="cb-prov-supply">${m}${h}</div>
      ${g}${E}
      <div class="cb-prov-btns">
        <button class="cb-btn sm gold" data-act="march">⚔ March ${p?Y(rx(p.name)):`Army`} Here</button>
        ${i?`<button class="cb-btn sm" data-act="raiseArmy"`+(_?``:` disabled`)+`>⚑ Raise Army (120g)</button>`:``}
        ${v?`<button class="cb-btn sm `+(p.blockading?`gold`:`crimson`)+`" data-act="blockade">`+(p.blockading?`✓ Blockading`:`⛓ Cut Supply`)+`</button>`:``}
        ${i?`<button class="cb-btn sm" data-act="fiefs">🏰 Build</button>`:``}
        ${i&&!c.capital&&!b?`<button class="cb-btn sm" data-act="grantFief">👑 Grant Fief</button>`:``}
        ${i&&b?`<button class="cb-btn sm crimson" data-act="revokeFief">⚖ Revoke Fief</button>`:``}
        ${i&&c.isPort?`<button class="cb-btn sm naval" data-act="buildFleet"`+(T?``:` disabled`)+`>⚓ Build Fleet (110g)</button>`:``}
        ${c.isPort&&C&&C.provId!==c.id?`<button class="cb-btn sm naval" data-act="sailFleet">⛵ Sail Fleet Here</button>`:``}
        ${i&&C&&C.provId===c.id&&!C.movingTo&&!C.embarkedArmyId&&p&&p.provinceId===c.id&&!p.embarkedFleetId?`<button class="cb-btn sm naval" data-act="embarkArmy">⛵ Embark Army</button>`:``}
        ${i&&C&&C.provId===c.id&&C.embarkedArmyId?`<button class="cb-btn sm naval" data-act="disembarkArmy">⬇ Disembark</button>`:``}
        ${!i&&s&&c.isPort&&C&&C.provId===c.id&&!C.movingTo?`<button class="cb-btn sm crimson" data-act="coastalRaid">🔥 Coastal Raid</button>`:``}
        ${!i&&s&&c.isPort&&C&&C.provId===c.id&&!C.movingTo?`<button class="cb-btn sm `+(C.blockading?`gold`:`crimson`)+`" data-act="portBlockade">`+(C.blockading?`✓ Blockading Port`:`⚓ Blockade Port`)+`</button>`:``}
        ${!i&&s&&c.isPort&&C&&C.provId===c.id&&C.embarkedArmyId?`<button class="cb-btn sm gold" data-act="amphibious">⚔ Amphibious Assault</button>`:``}
        ${w&&C&&C.provId===c.id?`<button class="cb-btn sm crimson" data-act="seaBattle">⛵ Fight Sea Battle</button>`:``}
        ${i?`<button class="cb-btn sm road" data-act="buildRoad">🛤 Build Road</button>`:``}
        ${y?`<button class="cb-btn sm destroy-road" data-act="destroyRoad">🔥 Destroy Road</button>`:``}
        ${!i&&!s?`<button class="cb-btn sm ${u?`gold`:`crimson`}" data-act="war">${u?`👑 Press Claim War (0p)`:`Declare War`}</button>`:``}
        ${!i&&s?`<button class="cb-btn sm crimson" data-act="attackNow">⚔ Engage Now</button>`:``}
      </div>
    `,l.querySelector(`[data-act="march"]`)?.addEventListener(`click`,()=>t.marchTo(c.id)),l.querySelector(`[data-act="raiseArmy"]`)?.addEventListener(`click`,()=>t.raiseArmy(c.id)),l.querySelector(`[data-act="blockade"]`)?.addEventListener(`click`,()=>t.toggleBlockade()),l.querySelector(`[data-act="cycleArmy"]`)?.addEventListener(`click`,()=>t.cycleArmy()),l.querySelectorAll(`[data-army]`).forEach(e=>e.addEventListener(`click`,()=>t.selectArmy(e.dataset.army))),l.querySelectorAll(`[data-fleet]`).forEach(e=>e.addEventListener(`click`,()=>t.selectFleet(e.dataset.fleet))),l.querySelector(`[data-act="fiefs"]`)?.addEventListener(`click`,()=>t.openDrawer(`fiefs`)),l.querySelector(`[data-act="grantFief"]`)?.addEventListener(`click`,()=>t.openGrantFief(c.id)),l.querySelector(`[data-act="revokeFief"]`)?.addEventListener(`click`,()=>t.revokeFief(c.id)),l.querySelector(`[data-act="buildFleet"]`)?.addEventListener(`click`,()=>t.buildFleet(c.id,`galley`)),l.querySelector(`[data-act="sailFleet"]`)?.addEventListener(`click`,()=>C&&t.sailFleet(C.id,c.id)),l.querySelector(`[data-act="embarkArmy"]`)?.addEventListener(`click`,()=>C&&p&&t.embarkArmy(C.id,p.id)),l.querySelector(`[data-act="disembarkArmy"]`)?.addEventListener(`click`,()=>C&&t.disembarkArmy(C.id)),l.querySelector(`[data-act="coastalRaid"]`)?.addEventListener(`click`,()=>C&&t.coastalRaid(C.id,c.id)),l.querySelector(`[data-act="portBlockade"]`)?.addEventListener(`click`,()=>C&&t.togglePortBlockade(C.id)),l.querySelector(`[data-act="amphibious"]`)?.addEventListener(`click`,()=>C&&t.launchAmphibious(C.id,c.id)),l.querySelector(`[data-act="seaBattle"]`)?.addEventListener(`click`,()=>C&&w&&t.fightSeaBattle(C.id,w.id)),l.querySelector(`[data-act="buildRoad"]`)?.addEventListener(`click`,()=>t.startRoadBuild(c.id)),l.querySelector(`[data-act="destroyRoad"]`)?.addEventListener(`click`,()=>t.startRoadDestroy(c.id)),l.querySelector(`[data-act="war"]`)?.addEventListener(`click`,()=>u?t.declareClaimWar(c.owner,c.id):t.declareWar(c.owner,`Conquest`)),l.querySelector(`[data-act="attackNow"]`)?.addEventListener(`click`,()=>t.engageProvince(c.id))}else l.style.display=`none`;(e.roadBuild||e.roadDestroy)&&(l.style.display=`none`),cx(e,t)}function ax(e,t,n){let r=document.getElementById(`campDrawer`),i=document.getElementById(`drawerTitle`),a=document.getElementById(`drawerBody`);if(!e){r.style.display=`none`;return}r.style.display=`flex`;let o=hs(t),s=gs(t);if(e===`dynasty`){i.textContent=`♛ Dynasty — House ${o.ruler.house}`;let e=ss(o.ruler),r=o.ruler.traits.map(e=>{let t=cc[e];return t?`<span class="cb-badge" title="${t.desc}">${t.icon} ${t.name}</span>`:``}).join(` `),s=hr(t,t.playerRealmId),c=s.length?s.map(e=>{let t=sr[e];return t?`<span class="cb-bl-badge ${t.badgeClass}" title="${Y(t.desc)}">${t.icon} ${Y(t.name)}</span>`:``}).join(``):`<span style="font-size:11px;color:var(--muted)">No bloodline traits yet</span>`,l=o.ruler.heirs.map(e=>{let t=(e.bloodlines||[]).map(e=>{let t=sr[e];return t?`<span class="cb-bl-badge ${t.badgeClass}" title="${Y(t.desc)}">${t.icon} ${Y(t.name)}</span>`:``}).join(``);return`<div style="margin-bottom:5px"><div class="cb-card-row"><span>${Y(e.name)} (Age ${e.age})</span><span class="cb-badge">Primary Heir</span></div>${t?`<div class="cb-bl-row">${t}</div>`:``}</div>`}).join(``),u=(t.marriages||[]).filter(e=>e.realmA===t.playerRealmId||e.realmB===t.playerRealmId),d=_r(t,t.playerRealmId),f=Object.values(t.realms).filter(e=>e.id!==t.playerRealmId&&!e.eliminated&&!ys(t,t.playerRealmId,e.id)&&!u.some(t=>t.realmA===e.id||t.realmB===e.id)),p=u.length?u.map(e=>{let n=e.realmA===t.playerRealmId?e.realmB:e.realmA,r=t.realms[n],i=sr[e.bloodlineId],a=e.claimProvId?t.provinces[e.claimProvId]:null;return`<div style="font-size:11px;padding:4px 0;border-bottom:1px solid #312519">
        💍 <b>${Y(e.memberName)}</b> wed <b>${Y(e.foreignRoyalName)}</b> (${r?.emblem||``} ${Y(r?.short||n)})
        <div class="cb-bl-row">
          ${i?`<span class="cb-bl-badge ${i.badgeClass}">${i.icon} ${Y(i.name)}</span>`:``}
          ${a?`<span class="cb-v3-pill claim">👑 Claim: ${Y(a.name)}</span>`:``}
        </div>
      </div>`}).join(``):`<div style="font-size:11px;color:var(--muted)">No Royal Marriages forged yet. Wed a foreign royal house for an Alliance, Bloodline Trait, and Claim!</div>`,m=fo(t),h=(t.tournamentChampions||[]).length?(t.tournamentChampions||[]).slice(0,4).map(e=>`<div class="cb-lineage-row"><span>🏆 <b>${Y(e.name)}</b> <small>(MAR ${e.martial})</small></span><span class="cb-bl-badge gold">${e.traitIcon} ${Y(e.traitName)}</span></div>`).join(``):`<div style="font-size:11px;color:var(--muted)">Host a Grand Tournament to attract elite champions to your court.</div>`,g=(t.newReignUntilYear||0)>=(t.date?.year||1e3),_=(t.factions||[]).map(e=>{let t=Math.max(0,Math.min(100,Math.round(e.power||0))),n=t>=75?`danger`:t>=40?`warn`:`calm`;return`
        <div class="cb-faction-row" data-faction-id="${e.id}">
          <div class="cb-card-row">
            <strong>${e.icon} ${e.name}</strong>
            <span class="cb-badge ${n===`danger`?`war`:``}">${t}% Discontent</span>
          </div>
          <div style="font-size:11px;color:var(--muted);margin:2px 0 4px">${e.leader} · ${e.desc}</div>
          <div class="cb-faction-bar"><i class="${n}" style="width:${t}%"></i></div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px">
            <button class="cb-btn sm" data-fac="concession:${e.id}">📜 Concession (30g, 25p)</button>
            <button class="cb-btn sm gold" data-fac="bribe:${e.id}">🍷 Bribe / Feast (65g)</button>
            <button class="cb-btn sm crimson" data-fac="intimidate:${e.id}">🗡 Intimidate (20p)</button>
          </div>
        </div>
      `}).join(``),v=o.lineage||[],y=v.length?v.slice(0,6).map(e=>`<div class="cb-lineage-row"><span>♛ <b>${Y(e.name)}</b> <small>(${e.reignStart}–${e.reignEnd} AD)</small></span><small>Age ${e.ageAtDeath} · ${Y(e.cause)}</small></div>`).join(``):`<div style="font-size:11.5px;color:var(--muted)">Founding monarch still sits upon the throne.</div>`,b=t.chronicle.slice(0,8).map(e=>`<div style="font-size:11.5px;color:var(--muted);border-bottom:1px solid #312519;padding:3px 0"><b style="color:var(--gold)">${e.date}:</b> ${e.text}</div>`).join(``);a.innerHTML=`
      <div class="cb-card">
        <div class="cb-card-row"><strong>${o.ruler.name}</strong><span class="cb-badge">Age ${o.ruler.age} · Health ${o.ruler.health}%</span></div>
        <div style="font-size:11.5px;color:var(--muted);margin:3px 0">Faith: ${o.faith} · Renown: ${o.renown} · Dread: ${o.ruler.dread??15} · Stress: ${o.ruler.stress}/100</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px">${r}</div>
        <div class="cb-bl-row" id="dynastyBloodlines">${c}</div>
        <div class="cb-stat-grid">
          <div class="cb-stat-cell"><small>DIP</small><b>${e.diplomacy}</b></div>
          <div class="cb-stat-cell"><small>MAR</small><b>${e.martial}</b></div>
          <div class="cb-stat-cell"><small>STE</small><b>${e.stewardship}</b></div>
          <div class="cb-stat-cell"><small>INT</small><b>${e.intrigue}</b></div>
          <div class="cb-stat-cell"><small>PRW</small><b>${e.prowess}</b></div>
        </div>
      </div>
      <div class="cb-card">
        <div class="cb-card-row">
          <strong style="color:var(--gold-bright)">Succession &amp; Heirs</strong>
          ${g?`<span class="cb-badge war">New Reign (+Claimant)</span>`:``}
        </div>
        <div style="margin-top:5px">${l}</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px">
          <button class="cb-btn sm" id="btnRecruitKnight">⚔ Invite Knight (75 Gold)</button>
          ${g?`<button class="cb-btn sm gold" data-fac="coronation:claimant">♛ Coronation Feast (80g)</button>`:``}
        </div>
      </div>
      <div class="cb-card" id="royalMarriagesCard">
        <div class="cb-card-row">
          <strong style="color:var(--gold-bright)">💍 Royal Marriages &amp; Bloodlines</strong>
          <span class="cb-badge">${u.length} Active</span>
        </div>
        <div style="margin-top:5px">${p}</div>
        ${f.length?`
          <div class="cb-vassal-form" style="margin-top:7px">
            <select id="marryMemberSel" class="cb-btn sm">
              ${d.length?d.map(e=>`<option value="${Y(e.key)}">${Y(e.name)} (${Y(e.role)})</option>`).join(``):`<option value="kin">Royal Kinsman (45g dowry)</option>`}
            </select>
            <select id="marryRealmSel" class="cb-btn sm">
              ${f.map(e=>{let t=sr[pr(e)];return`<option value="${e.id}">${e.emblem} ${Y(e.short)} — ${t?t.icon+` `+t.name:``}</option>`}).join(``)}
            </select>
            <button id="btnArrangeMarriage" class="cb-btn sm gold">💍 Arrange Royal Marriage</button>
          </div>
        `:``}
      </div>
      <div class="cb-card" id="tournamentCard">
        <div class="cb-card-row">
          <strong style="color:var(--gold-bright)">🏆 Grand Tournaments</strong>
          <span class="cb-badge">${t.tournamentsWon||0} Won</span>
        </div>
        <div style="font-size:11px;color:var(--muted);margin:4px 0 6px">Host 3 medieval contests for Gold, +80–180 Prestige, +12–20 Vassal Loyalty, and an Elite Champion.</div>
        <button id="btnHostTournament" class="cb-btn sm gold" ${m.ok?``:`disabled`} title="${Y(m.reason||``)}">🏆 Host Grand Tournament (140g)</button>
        ${m.ok?``:`<div style="font-size:10.5px;color:var(--muted);margin-top:4px">${Y(m.reason)}</div>`}
        <div style="margin-top:7px">${h}</div>
      </div>
      <div class="cb-card" id="factionsCard">
        <div class="cb-card-row">
          <strong style="color:var(--gold-bright)">⚔ Internal Vassal Factions</strong>
          <span class="cb-badge">War Exh. ${Math.round(t.warExhaustion||0)}%</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:6px">${_}</div>
      </div>
      <div class="cb-card" id="lineageCard">
        <strong style="color:var(--gold-bright)">📜 Dynasty Lineage</strong>
        <div style="margin-top:5px">${y}</div>
      </div>
      <div class="cb-card">
        <strong style="color:var(--gold-bright)">Realm Chronicle</strong>
        <div style="margin-top:5px">${b}</div>
      </div>
    `,a.querySelector(`#btnRecruitKnight`)?.addEventListener(`click`,()=>n.recruitKnight()),a.querySelector(`#btnArrangeMarriage`)?.addEventListener(`click`,()=>{let e=a.querySelector(`#marryMemberSel`)?.value||null,t=a.querySelector(`#marryRealmSel`)?.value;t&&n.arrangeMarriage(t,e)}),a.querySelector(`#btnHostTournament`)?.addEventListener(`click`,()=>n.hostTournament()),a.querySelectorAll(`[data-fac]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.fac.split(`:`);n.manageFaction(r,t)}))}else if(e===`council`)i.textContent=`⚖ Royal Council`,a.innerHTML=[{id:`chancellor`,name:`Chancellor`,stat:`diplomacy`,tasks:[`improve_relations`,`fabricate_claim`]},{id:`marshal`,name:`Marshal`,stat:`martial`,tasks:[`train_troops`,`increase_levies`]},{id:`steward`,name:`Steward`,stat:`stewardship`,tasks:[`collect_taxes`,`develop_fief`]},{id:`spymaster`,name:`Spymaster`,stat:`intrigue`,tasks:[`support_schemes`,`disrupt_schemes`]}].map(e=>{let t=o.council[e.id],n=o.courtiers.map(n=>`<option value="${n.id}" ${n.id===t.courtierId?`selected`:``}>${n.name} (${e.stat.slice(0,3).toUpperCase()} ${n.stats[e.stat]})</option>`).join(``),r=e.tasks.map(e=>`<option value="${e}" ${e===t.task?`selected`:``}>${e.replace(`_`,` `)}</option>`).join(``);return`
        <div class="cb-card">
          <div class="cb-card-row"><strong>${e.name}</strong><span class="cb-badge">${e.stat}</span></div>
          <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px">
            <select class="cb-btn sm" data-crole="${e.id}">${n}</select>
            <select class="cb-btn sm" data-ctask="${e.id}">${r}</select>
          </div>
        </div>
      `}).join(``),a.querySelectorAll(`[data-crole]`).forEach(e=>{e.addEventListener(`change`,()=>n.assignCouncil(e.dataset.crole,e.value,null))}),a.querySelectorAll(`[data-ctask]`).forEach(e=>{e.addEventListener(`change`,()=>n.assignCouncil(e.dataset.ctask,null,e.value))});else if(e===`warband`){let e=t._warbandSubTab||`warband`,r=Co(t,t.playerRealmId);i.textContent=e===`mercs`?`💰 Mercenary Companies (${r.length} Hired)`:`⚔ Warband (${s?s.squads.length:0}/8 Squads)`;let c=`
      <div class="cb-subtabs">
        <button class="cb-subtab ${e===`warband`?`active`:``}" data-wsub="warband">⚔ Warband</button>
        <button class="cb-subtab ${e===`mercs`?`active`:``}" data-wsub="mercs">💰 Mercs (${r.length})</button>
      </div>
    `;if(e===`mercs`){a.innerHTML=c+go.map(e=>{let n=t.mercenaries?.[e.id]||{},r=So(t,e.id,t.playerRealmId),i=r<e.hireCost,a=n.hiredBy===t.playerRealmId,o=n.hiredBy&&!a,s=o?t.realms?.[n.hiredBy]?.short||n.hiredBy:``,c=Math.round(r*.5),u=e.roster.map(e=>{let t=I[e],n=t&&l[t.trait];return t?`<span class="cb-merc-unit">${n?n.icon+` `:``}${Y(t.name)}</span>`:``}).join(``);return`
          <div class="cb-card cb-merc-card" style="border-left-color:${e.color}" data-merc-id="${e.id}">
            <div class="cb-card-row">
              <strong>⚔ ${Y(e.name)}</strong>
              <span class="cb-badge ${a?`ally`:o?`war`:``}">${a?`Hired · ${n.monthsLeft} mo`:o?`Hired: ${Y(s)}`:`Available`}</span>
            </div>
            <div style="font-size:11px;color:var(--muted);margin-top:3px">
              Captain <b>${Y(e.captain)}</b> (MAR ${e.martial}) · ${Y(e.region)}
            </div>
            <div style="font-size:11px;color:var(--muted);margin-top:2px">${Y(e.desc)}</div>
            <div class="cb-merc-roster">${u}</div>
            <div style="font-size:11px;color:var(--gold-bright);margin-top:5px">
              Hire: <b>${r}g</b>${i?` <small style="color:#d6f5a3">(-20% Golden Tongue)</small>`:``} · Upkeep: <b>${e.upkeep}g/mo</b> · Contract: ${e.contractMonths} mo
            </div>
            ${a&&n.unpaidMonths>0?`<div class="cb-merc-warn">⚠️ UNPAID WAGES — Restore treasury immediately or they will MUTINY!</div>`:``}
            ${a&&n.awaitingRenewal?`<div class="cb-merc-warn">📜 Contract expired — Renew now or they depart next month!</div>`:``}
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px">
              ${n.hiredBy?``:`<button class="cb-btn sm gold" data-merc-hire="${e.id}">💰 Hire (${r}g)</button>`}
              ${a?`
                <button class="cb-btn sm" data-merc-sel="${n.armyId}">⚑ Select Army</button>
                <button class="cb-btn sm gold" data-merc-renew="${e.id}">🔄 Renew (${c}g)</button>
                <button class="cb-btn sm crimson" data-merc-dismiss="${e.id}">Dismiss</button>
              `:``}
            </div>
          </div>
        `}).join(``),a.querySelectorAll(`[data-wsub]`).forEach(e=>e.addEventListener(`click`,()=>{t._warbandSubTab=e.dataset.wsub,ax(`warband`,t,n)})),a.querySelectorAll(`[data-merc-hire]`).forEach(e=>e.addEventListener(`click`,()=>n.hireMercenary(e.dataset.mercHire))),a.querySelectorAll(`[data-merc-renew]`).forEach(e=>e.addEventListener(`click`,()=>n.renewMercenary(e.dataset.mercRenew))),a.querySelectorAll(`[data-merc-dismiss]`).forEach(e=>e.addEventListener(`click`,()=>n.dismissMercenary(e.dataset.mercDismiss))),a.querySelectorAll(`[data-merc-sel]`).forEach(e=>e.addEventListener(`click`,()=>n.selectArmy(e.dataset.mercSel)));return}let u=(s?.squads||[]).map(e=>{let t=I[e.typeId],n=(t.upgradesTo||[]).map(n=>{let r=I[n],i=e.xp>=t.xpToUpgrade,a=Math.max(25,Math.round((r.cost-t.cost)*.7));return`<button class="cb-btn sm ${i?`gold`:``}" data-upg="${e.id}:${n}" ${i?``:`disabled`}>⬆ ${r.name} (${a}g)</button>`}).join(` `),r=D(t.trait);return`
        <div class="cb-card">
          <div class="cb-card-row">
            <strong>${t.isCustomTroop?`⚒ `:``}${t.name}</strong>
            <span class="cb-badge">${e.soldiers}/${e.maxSoldiers} men · XP ${e.xp}${t.upgradesTo.length?`/`+t.xpToUpgrade:``}</span>
          </div>
          <div style="font-size:11px;color:var(--muted);margin:3px 0">Move: ${t.move}m · ATK ${t.atk} · DEF ${t.def}${t.range?` · RNG `+t.range+`m`:``}</div>
          ${r?`<div class="cb-sq-trait-row">${r}</div>`:``}
          ${n?`<div style="margin-top:5px;display:flex;gap:5px;flex-wrap:wrap">${n}</div>`:``}
        </div>
      `}).join(``),d=dt(o).map(e=>{let t=I[e];if(!t)return``;let n=l[t.trait];return`<button class="cb-btn sm cb-rec-btn" data-rec="${e}" title="${n?`${n.icon} ${n.name}: ${n.desc}`:``}">
        <span>+ ${t.isCustomTroop?`⚒ `:``}${t.name} (${t.cost}g)</span>
        ${n?`<small class="cb-rec-tr">${n.icon} ${n.name}</small>`:``}
      </button>`}).join(``),f=o.prisoners.length?o.prisoners.map(e=>`
      <div class="cb-card cb-card-row">
        <span>${e.name}</span>
        <div style="display:flex;gap:4px">
          <button class="cb-btn sm gold" data-pris="ransom:${e.id}">Ransom (${e.ransom}g)</button>
          <button class="cb-btn sm" data-pris="recruit:${e.id}">Recruit</button>
        </div>
      </div>
    `).join(``):`<div style="font-size:11.5px;color:var(--muted)">Capture prisoners in 3D battles or Abduction schemes.</div>`;a.innerHTML=`
      ${c}
      ${function(e,t){let n=cn(e,e.playerRealmId).sort((e,t)=>(e.order||0)-(t.order||0)),r=ln(e,e.playerRealmId),i=n.map(e=>`<button class="cb-army-pill`+(t&&e.id===t.id?` sel`:``)+`" data-selarmy="`+e.id+`">⚑ `+Y(rx(e.name))+` <small>`+vs(e)+`</small></button>`).join(``),a=t&&t.commander,o=t?gn(e,t.realmId):[],s=a?`<option value="">`+Y(a.name)+` · `+Y(a.role)+` · Martial `+a.martial+`</option>`+o.map(e=>`<option value="`+Y(e.key)+`">`+Y(e.name)+` · `+Y(e.role)+` · Martial `+e.martial+`</option>`).join(``):``,c=t?function(e,t){let n=e.armies[t];return n?cn(e,n.realmId).filter(e=>e.id!==n.id&&yn(n,e)):[]}(e,t.id):[],l=``;t&&c.length?l=c.map(n=>{let r=t.squads.map(e=>`<button class="cb-btn sm" data-xfer="`+t.id+`|`+n.id+`|`+e.id+`">→ `+Y(I[e.typeId]?.name||`Squad`)+`</button>`).join(``);return`<div class="cb-army-manage"><div class="cb-army-manage-h">With <b>`+Y(n.name)+`</b> in `+Y(e.provinces[t.provinceId]?.name||``)+`</div><div class="cb-army-xfer"><span>Transfer squad:</span>`+r+`</div><div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px"><button class="cb-btn sm gold" data-merge="`+t.id+`|`+n.id+`">Merge into `+Y(rx(n.name))+`</button></div></div>`}).join(``):t&&n.length>1&&(l=`<div class="cb-army-manage-h" style="color:var(--muted)">Station another of your armies in `+Y(e.provinces[t.provinceId]?.name||`this city`)+` to transfer or merge squads.</div>`);let u=t?(e.provinces[t.provinceId]?.name||``)+(t.targetProvId?` → `+(e.provinces[t.targetProvId]?.name||``):``):``;return`<div class="cb-card cb-army-switcher"><div class="cb-card-row"><strong style="color:var(--gold-bright)">Armies `+n.length+`/`+r+`</strong><button class="cb-btn sm gold" data-act="raiseArmy"`+(n.length>=r?` disabled`:``)+`>⚑ Raise New Army (120g)</button></div><div class="cb-army-pills">`+i+`</div>`+(t?`<div class="cb-army-cmd"><span>Commanding <b>`+Y(t.name)+`</b> · `+Y(u)+(t.blockading?` · <span class="cb-supply cut">Blockading</span>`:``)+`</span><label>Commander <select class="cb-btn sm" data-cmd="`+t.id+`">`+s+`</select></label>`+(a?`<small class="cb-cmd-bonus">`+Y(a.role)+` · `+Y(a.bonusLabel)+` in battle</small>`:``)+`</div>`:``)+l+(t&&n.length>1?`<div style="margin-top:5px"><button class="cb-btn sm crimson" data-disband="`+t.id+`">Disband `+Y(rx(t.name))+`</button></div>`:``)+`</div>`}(t,s)}
      <div class="cb-card cb-card-row">
        <span>Total Strength: <b style="color:var(--gold-bright)">${vs(s)}</b></span>
        <button class="cb-btn sm gold" id="btnReinforce">Reinforce All</button>
      </div>
      ${u}
      <div class="cb-card">
        <strong style="color:var(--gold-bright)">Recruit ${o.cultureName?o.cultureName+` `:`Regional `}Troops</strong>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">${d}</div>
      </div>
      <div class="cb-card">
        <strong style="color:var(--gold-bright)">Prisoners (${o.prisoners.length})</strong>
        <div style="display:flex;flex-direction:column;gap:5px;margin-top:5px">${f}</div>
      </div>
    `,a.querySelectorAll(`[data-wsub]`).forEach(e=>e.addEventListener(`click`,()=>{t._warbandSubTab=e.dataset.wsub,ax(`warband`,t,n)})),function(e,t,n){e.querySelectorAll(`[data-selarmy]`).forEach(e=>e.addEventListener(`click`,()=>n.selectArmy(e.dataset.selarmy))),e.querySelector(`[data-act="raiseArmy"]`)?.addEventListener(`click`,()=>n.raiseArmy(null)),e.querySelectorAll(`[data-cmd]`).forEach(e=>e.addEventListener(`change`,()=>{e.value&&n.assignCommander(e.dataset.cmd,e.value)})),e.querySelectorAll(`[data-xfer]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r,i]=e.dataset.xfer.split(`|`);n.transferSquad(t,r,i)})),e.querySelectorAll(`[data-merge]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.merge.split(`|`);n.mergeArmy(t,r)})),e.querySelectorAll(`[data-disband]`).forEach(e=>e.addEventListener(`click`,()=>n.disbandArmy(e.dataset.disband)))}(a,t,n),a.querySelector(`#btnReinforce`)?.addEventListener(`click`,()=>n.reinforce()),a.querySelectorAll(`[data-rec]`).forEach(e=>e.addEventListener(`click`,()=>n.recruitSquad(e.dataset.rec))),a.querySelectorAll(`[data-upg]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.upg.split(`:`);n.upgradeSquad(t,r)})),a.querySelectorAll(`[data-pris]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.pris.split(`:`);n.handlePrisoner(r,t)}))}else if(e===`diplomacy`){i.textContent=`🕊 Diplomacy & Wars`;let e=Object.values(t.realms).filter(e=>e.id!==t.playerRealmId&&!e.eliminated),r=Ei(t,t.playerRealmId).length>0;a.innerHTML=e.map(e=>{let n=ys(t,t.playerRealmId,e.id),i=function(e,t,n){return e.alliances.some(([e,r])=>e===t&&r===n||e===n&&r===t)}(t,t.playerRealmId,e.id),a=i&&ea(t,e.id,t.playerRealmId),o=Ti(t,t.playerRealmId,e.id),s=ta(t,e.id,t.playerRealmId),c=e.relations[t.playerRealmId]||0,l=_s(t,e.id).length,u=sr[pr(e)],d=(t.marriages||[]).some(n=>n.realmA===t.playerRealmId&&n.realmB===e.id||n.realmA===e.id&&n.realmB===t.playerRealmId),f=br(t,t.playerRealmId,e.id),p=f?t.provinces[f.provinceId]:null;return`
        <div class="cb-card" data-dip-realm="${e.id}">
          <div class="cb-card-row">
            <strong>${e.emblem} ${e.short}</strong>
            <span>
              ${n?`<span class="cb-badge war">AT WAR</span>`:a?`<span class="cb-badge ally-war">⚔ Allied in War</span>`:i?`<span class="cb-badge ally">ALLIED</span>`:``}
              ${o?`<span class="cb-badge">🕊 Truce ${o}</span>`:``}
              <span class="cb-badge">Op ${c>=0?`+`:``}${c} · ${l} fiefs</span>
            </span>
          </div>
          <div class="cb-bl-row">
            ${u?`<span class="cb-bl-badge ${u.badgeClass}" title="${Y(u.desc)}">${u.icon} ${Y(u.name)}</span>`:``}
            ${d?`<span class="cb-badge ally">💍 Royal Marriage</span>`:``}
            ${p?`<span class="cb-v3-pill claim">👑 Claim: ${Y(p.name)}</span>`:``}
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">
            ${n?`<button class="cb-btn sm gold" data-dip="peace:${e.id}">Make Peace</button>`:`${p?`<button class="cb-btn sm gold" data-dip-claim="${e.id}:${p.id}">👑 Claim War: ${Y(p.name)} (0p)</button>`:``}
                 <button class="cb-btn sm crimson" data-dip="war:${e.id}">Declare War</button>
                 ${i&&r&&!a?`<button class="cb-btn sm gold" data-dip="call_ally:${e.id}">🎺 Call Ally to War (${s?s+`p`:`Free`})</button>`:``}
                 ${d?``:`<button class="cb-btn sm" data-dip="marry:${e.id}">💍 Royal Marriage</button>`}
                 <button class="cb-btn sm" data-dip="gift:${e.id}">🪙 Gift (60g)</button>
                 <button class="cb-btn sm" data-dip="vassal:${e.id}">Vassalize</button>`}
          </div>
        </div>
      `}).join(``),a.querySelectorAll(`[data-dip]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.dip.split(`:`);n.diplomacy(t,r)})),a.querySelectorAll(`[data-dip-claim]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.dipClaim.split(`:`);n.declareClaimWar(t,r)}))}else if(e===`intrigue`){i.textContent=`🗡 Intrigue & Schemes`;let e=t.schemes.filter(e=>e.owner===t.playerRealmId),r=e.length?e.map(e=>{let n=t.realms[e.targetRealmId];return`
        <div class="cb-card">
          <div class="cb-card-row">
            <strong>${e.type.replace(`_`,` `).toUpperCase()} → ${n?.short}</strong>
            <span class="cb-badge">${e.progress}% · ${e.successChance}% odds</span>
          </div>
          <div style="font-size:11px;color:var(--muted);margin-top:3px">Secrecy: ${e.secrecy}%</div>
        </div>
      `}).join(``):`<div class="cb-card" style="color:var(--muted)">No active schemes. Choose a realm below to begin plotting.</div>`,o=Object.values(t.realms).filter(e=>e.id!==t.playerRealmId&&!e.eliminated).map(e=>`<option value="${e.id}">${e.emblem} ${e.name} (${e.ruler.name})</option>`).join(``);a.innerHTML=`
      <strong style="color:var(--gold-bright)">Active Schemes (${e.length}/2)</strong>
      ${r}
      <div class="cb-card">
        <strong style="color:var(--gold-bright)">Launch New Scheme</strong>
        <select id="schemeTargetSel" class="cb-btn sm" style="width:100%;margin:6px 0">${o}</select>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
          <button class="cb-btn sm" data-sch="fabricate_claim">📜 Fabricate Claim</button>
          <button class="cb-btn sm" data-sch="sway">🍷 Sway Ruler</button>
          <button class="cb-btn sm crimson" data-sch="murder">🗡 Murder Plot</button>
          <button class="cb-btn sm crimson" data-sch="abduct">⛓ Abduct Noble</button>
        </div>
      </div>
    `,a.querySelectorAll(`[data-sch]`).forEach(e=>e.addEventListener(`click`,()=>{let t=a.querySelector(`#schemeTargetSel`).value;n.startScheme(e.dataset.sch,t)}))}else if(e===`fiefs`){let e=t._fiefsSubTab||`cities`;i.textContent=e===`vassals`?`🛡 Vassals & Fief Grants`:e===`laws`?`⚖ Crown Laws`:e===`fleets`?`⚓ Naval Fleets`:`🏰 Fiefs, Vassals & Laws`;let r=_s(t,t.playerRealmId),o=ii(t,t.playerRealmId).length,s=ai(t,t.playerRealmId),c=oi(t,t.playerRealmId),l=o>s,u=ri(t,t.playerRealmId),d=_a(t,t.playerRealmId),f=`
      <div class="cb-subtabs" role="tablist">
        <button class="cb-subtab ${e===`cities`?`active`:``}" data-fsub="cities">🏰 Cities (${r.length})</button>
        <button class="cb-subtab ${e===`vassals`?`active`:``}" data-fsub="vassals">🛡 Vassals (${u.length})</button>
        <button class="cb-subtab ${e===`laws`?`active`:``}" data-fsub="laws">⚖ Laws</button>
        <button class="cb-subtab ${e===`fleets`?`active`:``}" data-fsub="fleets">⚓ Fleets (${d.length}/3)</button>
      </div>
      <div class="cb-demesne-bar ${l?`over`:``}">
        <span>👑 Direct Fiefs: <b>${o}/${s}</b></span>
        <span>${l?`⚠ Over Demesne (−`+Math.round(c*100)+`% surplus tax — grant cities to vassals!)`:`✓ Demesne balanced`}</span>
      </div>
    `,p=``;if(e===`cities`)p=r.map(e=>{let n=e.vassalId?t.vassals?.[e.vassalId]:null,r=Object.values(dc).map(t=>{let n=e.buildings[t.id]||0,r=Math.round(t.baseCost*(1+n*.65)),i=n>=t.maxLv;return`<button class="cb-btn sm" data-bld="${e.id}:${t.id}" ${i?`disabled`:``}>${t.icon} ${t.name} Lv${n}${i?` MAX`:` (`+r+`g)`}</button>`}).join(``);return`
          <div class="cb-card">
            <div class="cb-card-row">
              <strong>${e.name}${e.isPort?` ⚓`:``}${n?` · 🛡 `+Y(n.name):``}</strong>
              <span class="cb-badge">Tax ${e.tax} · Gar ${e.garrison}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${r}
              ${!e.capital&&!n?`<button class="cb-btn sm gold" data-qgrant="${e.id}">👑 Grant Fief</button>`:``}
              ${n?`<button class="cb-btn sm crimson" data-qrevoke="${e.id}">⚖ Revoke</button>`:``}
            </div>
          </div>
        `}).join(``);else if(e===`vassals`){let e=r.filter(e=>!e.capital&&!e.vassalId),n=function(e){ni(e);let t=e.realms[e.playerRealmId];if(!t)return[];let n=ri(e,t.id),r=new Set(n.map(e=>e.name)),i=[];for(let t of n)i.push({id:t.id,kind:`vassal`,label:`🛡 ${t.name} (House ${t.house} · ${t.fiefIds.length} fiefs · ${si(e,t)}% loyalty)`});t.heir&&!r.has(t.heir.name)&&i.push({id:`heir`,kind:`family`,label:`👑 Heir ${t.heir.name} (House ${t.ruler.house})`}),t.spouse&&!r.has(t.spouse.name)&&i.push({id:`spouse`,kind:`family`,label:`💍 Spouse ${t.spouse.name}`});for(let e of t.children||[])e&&(e.age||0)>=16&&!r.has(e.name)&&(!t.heir||e.name!==t.heir.name)&&i.push({id:`child:`+e.name,kind:`family`,label:`⚜ Child ${e.name} (Age ${e.age})`});for(let t of e.tournamentChampions||[])t&&t.availableAsVassal&&!r.has(t.name)&&i.push({id:`champ:`+t.id,kind:`champion`,label:`🏆 Champion ${t.name} (Martial ${t.martial} · ${t.traitName})`});return i.push({id:`new_noble`,kind:`new_noble`,label:`✨ Elevate Loyal Noble (New Vassal Lord)`}),i}(t),i=t._grantCityId&&e.some(e=>e.id===t._grantCityId)?t._grantCityId:e[0]?.id;p=(e.length?`
        <div class="cb-card">
          <strong style="color:var(--gold-bright)">👑 Grant a Fief to a Vassal Lord</strong>
          <div class="cb-vassal-form">
            <select id="grantCitySel" class="cb-btn sm">
              ${e.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${e.name} (Tax ${e.tax})</option>`).join(``)}
            </select>
            <select id="grantTargetSel" class="cb-btn sm">
              ${n.map(e=>`<option value="${Y(e.id)}">${Y(e.label)}</option>`).join(``)}
            </select>
            <button id="btnDoGrantFief" class="cb-btn sm gold">👑 Confirm Grant Fief</button>
          </div>
        </div>
      `:`<div class="cb-card" style="color:var(--muted)">All non-capital cities are already granted to vassals. Conquer more cities to expand your feudal realm!</div>`)+(u.length?u.map(e=>{let n=si(t,e),r=e.armyId?t.armies[e.armyId]:null,i=r?vs(r):0,a=n<35?`🔴 Disloyal (stirs factions)`:n>=45?`🟢 Loyal (marches to war)`:`🟡 Cautious`,o=e.fiefIds.map(e=>{let n=t.provinces[e];return n?`<button class="cb-btn sm crimson" data-vrevoke="${e}">⚖ Revoke ${n.name}</button>`:``}).join(``);return`
          <div class="cb-card">
            <div class="cb-card-row">
              <strong>🛡 ${Y(e.name)} <small style="color:var(--muted)">House ${Y(e.house)} · ${Y(e.role)}</small></strong>
              <span class="cb-badge ${n<35?`war`:``}">Loyalty ${n}%</span>
            </div>
            <div style="font-size:11px;color:var(--muted);margin-top:4px">
              Fiefs: <b>${e.fiefIds.map(e=>t.provinces[e]?.name||e).join(`, `)||`None`}</b> · Banner Army: <b>⚜ ${i}</b> · Martial ${e.martial} · ${a}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              <button class="cb-btn sm gold" data-vgift="${e.id}">🎁 Gift (50g · +18 Loyalty)</button>
              ${o}
            </div>
          </div>
        `}).join(``):`<div class="cb-card" style="color:var(--muted)">No vassal lords yet. Grant a non-capital city above to elevate a noble or family member!</div>`)}else if(e===`laws`){let e=t.date?.year||1e3;p=`<div class="cb-card" style="font-size:11px;color:var(--muted)">Changing a Crown Law costs <b style="color:var(--gold-bright)">35 Prestige</b> and has a 2-year cooldown per law.</div>`+Cr.map(n=>{let r=t.laws?.[n.key]||n.tiers[1].id,i=t.laws?.lastChangedYear?.[n.key],a=i!==void 0&&e-i<2?2-(e-i):0,o=ti(t,n.key);return`
            <div class="cb-card">
              <div class="cb-card-row">
                <strong>${n.icon} ${n.name}</strong>
                <span class="cb-badge">${o.name}${a?` · CD `+a+`y`:``}</span>
              </div>
              <div style="font-size:11px;color:var(--muted);margin:3px 0 6px">${o.desc}</div>
              <div class="cb-law-tiers">
                ${n.tiers.map(e=>`<button class="cb-btn sm ${e.id===r?`gold`:``}" data-law="${n.key}:${e.id}" ${e.id===r||a>0?`disabled`:``}>${e.name}</button>`).join(``)}
              </div>
            </div>
          `}).join(``)}else if(e===`fleets`){let e=r.filter(e=>e.isPort);p=(e.length?`
        <div class="cb-card">
          <strong style="color:var(--gold-bright)">⚓ Commission Naval Fleet (${d.length}/3)</strong>
          <div class="cb-vassal-form">
            <select id="fleetPortSel" class="cb-btn sm">
              ${e.map(e=>`<option value="${e.id}">${e.name} (Port)</option>`).join(``)}
            </select>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              ${Object.values(la).map(e=>`<button class="cb-btn sm naval" data-mkfleet="${e.id}" ${d.length>=3?`disabled`:``}>${e.icon} ${e.short} (${e.cost}g · ${e.ships} ships)</button>`).join(``)}
            </div>
          </div>
        </div>
      `:`<div class="cb-card" style="color:var(--muted)">You hold no coastal ports yet. Conquer a coastal city (⚓) to build naval fleets!</div>`)+(d.length?d.map(e=>{let n=t.provinces[e.provId],r=e.embarkedArmyId?t.armies[e.embarkedArmyId]:null;return`
          <div class="cb-card">
            <div class="cb-card-row">
              <strong>⛵ ${Y(e.name)}</strong>
              <span class="cb-badge">${e.ships}/${e.maxShips} ships · HP ${e.hp}/${e.maxHp}</span>
            </div>
            <div style="font-size:11px;color:var(--muted);margin-top:3px">
              Port: <b>${n?.name||e.provId}</b>${e.movingTo?` → Sailing to `+(t.provinces[e.movingTo]?.name||e.movingTo):``}${r?` · Embarked: ⚔ `+Y(r.name):``}${e.blockading?` · 🔴 Blockading Port`:``}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              <button class="cb-btn sm naval" data-selfleet="${e.id}">🎯 Select &amp; Focus</button>
              ${r&&n?.owner===t.playerRealmId?`<button class="cb-btn sm" data-disembark="${e.id}">⬇ Disembark</button>`:``}
            </div>
          </div>
        `}).join(``):`<div class="cb-card" style="color:var(--muted)">No fleets commissioned yet.</div>`)}a.innerHTML=f+p,a.querySelectorAll(`[data-fsub]`).forEach(e=>e.addEventListener(`click`,()=>{t._fiefsSubTab=e.dataset.fsub,n.refresh()})),a.querySelectorAll(`[data-bld]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.bld.split(`:`);n.upgradeBuilding(t,r)})),a.querySelectorAll(`[data-qgrant]`).forEach(e=>e.addEventListener(`click`,()=>n.openGrantFief(e.dataset.qgrant))),a.querySelectorAll(`[data-qrevoke], [data-vrevoke]`).forEach(e=>e.addEventListener(`click`,()=>n.revokeFief(e.dataset.qrevoke||e.dataset.vrevoke))),a.querySelector(`#btnDoGrantFief`)?.addEventListener(`click`,()=>{let e=a.querySelector(`#grantCitySel`)?.value,t=a.querySelector(`#grantTargetSel`)?.value||`new_noble`;e&&n.grantFief(e,t)}),a.querySelectorAll(`[data-vgift]`).forEach(e=>e.addEventListener(`click`,()=>n.giftVassal(e.dataset.vgift))),a.querySelectorAll(`[data-law]`).forEach(e=>e.addEventListener(`click`,()=>{let[t,r]=e.dataset.law.split(`:`);n.enactLaw(t,r)})),a.querySelectorAll(`[data-mkfleet]`).forEach(e=>e.addEventListener(`click`,()=>{let t=a.querySelector(`#fleetPortSel`)?.value;t&&n.buildFleet(t,e.dataset.mkfleet)})),a.querySelectorAll(`[data-selfleet]`).forEach(e=>e.addEventListener(`click`,()=>n.selectFleet(e.dataset.selfleet,!0))),a.querySelectorAll(`[data-disembark]`).forEach(e=>e.addEventListener(`click`,()=>n.disembarkArmy(e.dataset.disembark)))}}function ox(e){if(!e||!e.active)return;let t=e=>Number.isFinite(e.soldiers)?Math.max(0,Math.round(e.soldiers)):0,n=e.squads.filter(e=>e.side===`player`&&!e.dead).reduce((e,n)=>e+t(n),0),r=e.squads.filter(e=>e.side===`enemy`&&!e.dead).reduce((e,n)=>e+t(n),0),i=Math.max(1,n+r);document.getElementById(`btlTitle`).textContent=e.battleConfig?.title||`Tactical Battle`,document.getElementById(`btlTurnBadge`).textContent=e.phase===`player`?`Turn ${e.turn} · Your Phase`:e.phase===`enemy`?`Turn ${e.turn} · Enemy Phase`:`Battle Complete`,document.getElementById(`btlPlayerCnt`).textContent=n,document.getElementById(`btlEnemyCnt`).textContent=r,document.getElementById(`btlStrFill`).style.width=`${Math.round(n/i*100)}%`;let a=document.getElementById(`btlSiegeBadge`);if(a){if(e.siegeState){let t=Math.max(0,Math.round(e.siegeState.gateHp/Math.max(1,e.siegeState.maxGateHp)*100));a.style.display=`inline-block`,a.classList.toggle(`breached`,!!e.siegeState.gateBreached),a.textContent=e.siegeState.gateBreached?`🔥 GATE BREACHED`:`🏰 Gate ${t}%`}else a.style.display=`none`}let o=e.getSelectedSquad(),s=document.getElementById(`squadCard`),c=document.getElementById(`btnRallyCry`),l=document.getElementById(`btnGateAction`),u=document.getElementById(`btnEndTurn`);if(u.disabled=e.phase!==`player`,o&&!o.dead){let n=e.getEffectiveMoveRange(o),r=e.getEffectiveRange?e.getEffectiveRange(o):o.def.range||0,i=e.getTerrainAt?e.getTerrainAt(o.x,o.z):null,a=o.def.role===`siege_artillery`?`🪨 `:o.def.role===`siege_ram`?`🪵 `:o.def.role===`siege_ladders`?`🪜 `:o.def.isCustomTroop?`⚒ `:``,u=D(o.def.trait);if(s.style.display=`block`,s.innerHTML=`
      <h4><span>${a}${o.name}</span><span class="cb-badge">${t(o)}/${Number.isFinite(o.maxSoldiers)?o.maxSoldiers:t(o)}</span></h4>
      <div class="cb-sq-bars">
        <span>Morale: <b style="color:${o.morale>40?`#7be39e`:`#f28279`}">${Number.isFinite(o.morale)?Math.round(o.morale):0}%</b></span>
        <span>Move: <b>${n}m</b></span>
        ${r?`<span>Range: <b>${r}m</b></span>`:``}
      </div>
      ${u?`<div class="cb-btl-trait">${u}</div>`:``}
      ${i&&i.tag?`<div class="cb-terrain-tag ${i.key}">${i.tag}</div>`:``}
      <div class="cb-sq-pips">
        <span class="cb-pip ${o.moved?`used`:``}">${o.moved?`Moved`:`Ready to Move`}</span>
        <span class="cb-pip ${o.acted?`used`:``}">${o.acted?`Acted`:`Ready to Act`}</span>
      </div>
    `,document.querySelectorAll(`.cb-fbtn`).forEach(t=>{t.classList.toggle(`active`,t.dataset.form===o.formation),t.disabled=o.side!==`player`||e.phase!==`player`||o.routed||!!o.def.isSiegeEngine}),c.style.display=o.side===`player`&&o.def.role===`hero`&&!o.routed?`inline-block`:`none`,c.disabled=o.acted||o.rallyCooldown>0||e.phase!==`player`,l){let t=!(!e.siegeState||e.siegeState.gateBreached||o.side!==`player`||o.routed||o.def.role!==`siege_ram`&&o.def.role!==`siege_artillery`&&o.def.trait!==`siege_breacher`);l.style.display=t?`inline-block`:`none`,l.textContent=o.def.role===`siege_artillery`?`🪨 Bombard Gate`:`🪵 Smash Gate`,l.disabled=o.acted||e.phase!==`player`}}else s.style.display=`none`,c.style.display=`none`,l&&(l.style.display=`none`)}function sx(e){let t=document.getElementById(`movePreviewBar`);if(!t)return;if(!e||!e.active||e.phase!==`player`){t.style.display=`none`;return}let n=document.getElementById(`previewLabel`),r=document.getElementById(`btnConfirmPreview`),i=document.getElementById(`btnFaceLeft`),a=document.getElementById(`btnFaceRight`);if(e.preview){let o=e.squads.find(t=>t.id===e.preview.squadId),s=Math.round((e.preview.facing*180/Math.PI%360+360)%360);t.style.display=`flex`,t.classList.remove(`attack`);let c=e.preview.terrain||(e.getTerrainAt?e.getTerrainAt(e.preview.x,e.preview.z):null),l=c&&c.shortLabel&&c.key!==`open`?` · ${c.icon} ${c.shortLabel}`:``;n.textContent=`Move ${Math.round(e.preview.dist)}m · Face ${s}°${o?` · `+o.formation.replace(`_`,` `):``}${l}`,r.textContent=`✓ Confirm Move`,r.disabled=!1,i.style.display=a.style.display=`inline-block`}else if(e.attackPreview){let o=e.attackPreview,s=e.squads.find(e=>e.id===o.targetId);t.style.display=`flex`,t.classList.add(`attack`),n.textContent=o.valid?`${o.kind===`ranged`?`🏹`:`⚔`} ${o.label}${s?` → `+s.name:``}`:`Out of range${s?` → `+s.name:``}`,r.textContent=o.kind===`ranged`?`✓ Confirm Volley`:`✓ Confirm Attack`,r.disabled=!o.valid,i.style.display=a.style.display=`none`}else t.style.display=`none`}function cx(e,t){let n=document.getElementById(`roadBuildPanel`);if(!n)return;let r=e&&e.roadBuild,i=e&&e.roadDestroy,a=i&&e.provinces[i.originId]?`destroy`:r&&e.provinces[r.originId]?`build`:null;if(document.body.classList.toggle(`road-mode`,!!a),n.classList.toggle(`destroy-mode`,a===`destroy`),!a){n.style.display=`none`,n.innerHTML=``;return}n.setAttribute(`aria-label`,a===`destroy`?`Destroy Road`:`Build Road`);let o=Math.floor(hs(e).gold),s=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);if(a===`destroy`){let r=e.provinces[i.originId],a=i.candidates||[],c=i.targetId?a.find(e=>e.id===i.targetId):null,l=`<div class="cb-road-head"><span class="cb-road-title">🔥 ${c?`Confirm road destruction`:`Select a highlighted road to destroy from ${s(r.name)}`}</span><button class="cb-btn sm" data-road="cancelDestroy">✕ Cancel</button></div>`;if(c){let t=e.provinces[c.id],n=e.realms[t.owner],i=o>=c.cost,a=[];c.losesTradeBonus&&a.push(`−2 Trade Tax (both cities)`),c.opinionPenalty>0&&a.push(`−${c.opinionPenalty} Opinion (${s(n?.short||``)})`),l+=`<div class="cb-road-confirm">
        <div><b>${s(r.name)}</b> ${c.type===`sea`?`⛵ sea lane`:`🛤 road`} to <b>${s(t.name)}</b> <span class="cb-badge">${s(n?.short||``)}</span></div>
        <div class="cb-road-cost">Cost: <b>${c.cost}g</b> · Treasury ${o}g${a.length?` · <span class="cb-road-warn">${a.join(` · `)}</span>`:` · No diplomatic penalty`}</div>
        ${i?``:`<div class="cb-road-warn">Not enough gold — you need ${c.cost-o}g more.</div>`}
        <div class="cb-road-actions">
          <button class="cb-btn sm crimson" data-road="confirmDestroy" ${i?``:`disabled title="Not enough gold"`}>🔥 Confirm Destroy (${c.cost}g)</button>
          <button class="cb-btn sm" data-road="backDestroy">◂ Other roads</button>
        </div>
      </div>`}else a.length?l+=`<div class="cb-road-list">${a.map(t=>{let n=e.provinces[t.id],r=e.realms[n.owner],i=o>=t.cost,a=[];t.opinionPenalty>0&&a.push(`−${t.opinionPenalty}♡`),t.losesTradeBonus&&a.push(`−2g`);let c=s(r?.short||``)+(a.length?` · `+a.join(` `):``);return`<button class="cb-road-cand ${i?``:`poor`}" data-destroy-cand="${t.id}"><span>${t.type===`sea`?`⛵`:`🔥`} ${s(n.name)}</span><small>${c}</small><b>${t.cost}g</b></button>`}).join(``)}</div>`:l+=`<div class="cb-road-empty">No active roads connected to ${s(r.name)}.</div>`;n.innerHTML=l,n.style.display=`flex`,n.querySelector(`[data-road="cancelDestroy"]`)?.addEventListener(`click`,()=>t.cancelRoadDestroy()),n.querySelector(`[data-road="confirmDestroy"]`)?.addEventListener(`click`,()=>t.confirmRoadDestroy()),n.querySelector(`[data-road="backDestroy"]`)?.addEventListener(`click`,()=>t.pickRoadDestroyTarget(null)),n.querySelectorAll(`[data-destroy-cand]`).forEach(e=>e.addEventListener(`click`,()=>t.pickRoadDestroyTarget(e.dataset.destroyCand)));return}let c=e.provinces[r.originId],l=r.candidates||[],u=r.targetId?l.find(e=>e.id===r.targetId):null,d=`<div class="cb-road-head"><span class="cb-road-title">🛤 ${u?`Confirm new road`:`Select a highlighted city to build a road from ${s(c.name)}`}</span><button class="cb-btn sm" data-road="cancel">✕ Cancel</button></div>`;if(u){let t=e.provinces[u.id],n=e.realms[t.owner],r=o>=u.cost;d+=`<div class="cb-road-confirm">
      <div><b>${s(c.name)}</b> ${u.type===`sea`?`⛵ sea lane`:`🛤 road`} to <b>${s(t.name)}</b> <span class="cb-badge">${s(n?.short||``)}</span></div>
      <div class="cb-road-cost">Cost: <b>${u.cost}g</b> · Treasury ${o}g · <span class="cb-road-bonus">+2 Trade Tax</span> for both cities</div>
      ${r?``:`<div class="cb-road-warn">Not enough gold — you need ${u.cost-o}g more.</div>`}
      <div class="cb-road-actions">
        <button class="cb-btn sm gold" data-road="confirm" ${r?``:`disabled title="Not enough gold"`}>✓ Build (${u.cost}g)</button>
        <button class="cb-btn sm" data-road="back">◂ Other cities</button>
      </div>
    </div>`}else l.length?d+=`<div class="cb-road-list">${l.map(t=>{let n=e.provinces[t.id],r=e.realms[n.owner];return`<button class="cb-road-cand ${o>=t.cost?``:`poor`}" data-cand="${t.id}"><span>${t.type===`sea`?`⛵`:`🛤`} ${s(n.name)}</span><small>${s(r?.short||``)}</small><b>${t.cost}g</b></button>`}).join(``)}</div>`:d+=`<div class="cb-road-empty">No unconnected cities within road-building range of ${s(c.name)}.</div>`;n.innerHTML=d,n.style.display=`flex`,n.querySelector(`[data-road="cancel"]`)?.addEventListener(`click`,()=>t.cancelRoadBuild()),n.querySelector(`[data-road="confirm"]`)?.addEventListener(`click`,()=>t.confirmRoadBuild()),n.querySelector(`[data-road="back"]`)?.addEventListener(`click`,()=>t.pickRoadTarget(null)),n.querySelectorAll(`[data-cand]`).forEach(e=>e.addEventListener(`click`,()=>t.pickRoadTarget(e.dataset.cand)))}function lx(e,t){let n=document.getElementById(`tournamentModal`),r=document.getElementById(`tournTitle`),i=document.getElementById(`tournBadge`),a=document.getElementById(`tournBody`);if(!n||!a)return;let o=e?.activeTournament;if(!o){n.style.display=`none`;return}n.style.display=`flex`;let s=o.log.length?`
    <div class="cb-tourn-log">
      ${o.log.map(e=>`<div class="cb-tourn-log-item ${e.won?`win`:`loss`}">${e.won?`✅`:`⚔`} ${Y(e.text)}</div>`).join(``)}
    </div>
  `:``,c=`
    <div class="cb-tourn-stats">
      <span>🏆 Wins: <b>${o.roundsWon}/3</b></span>
      <span>🪙 Prize: <b>+${o.goldPrize}g</b></span>
      <span>👑 Prestige: <b>+${o.prestigeGain}</b></span>
      <span>🛡 Vassal Loyalty: <b>+${o.vassalLoyaltyGain}</b></span>
    </div>
  `;if(o.completed){let e=o.champion;i.textContent=`🏆 GRAND TOURNAMENT · CLOSING CEREMONY`,r.textContent=o.roundsWon>=2?`👑 Victor of the Grand Tournament!`:`⚔ Tournament Concluded`,a.innerHTML=`
      ${c}
      ${s}
      ${e?`
        <div class="cb-champ-card">
          <div class="cb-card-row">
            <strong>🏆 ${Y(e.name)}</strong>
            <span class="cb-bl-badge gold">${e.traitIcon} ${Y(e.traitName)}</span>
          </div>
          <div style="font-size:11.5px;color:var(--text);margin-top:4px">
            Martial <b>${e.martial}</b> · Prowess <b>${e.prowess}</b> — ${Y(e.traitDesc)}
          </div>
          <div style="font-size:11px;color:var(--muted);margin-top:4px">Impressed by your court's splendor, this elite knight kneels and offers their sword:</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
            <button class="cb-btn sm gold" data-tfinish="commander">⚔ Recruit as Commander</button>
            <button class="cb-btn sm gold" data-tfinish="vassal">🛡 Recruit as Loyal Vassal</button>
            <button class="cb-btn sm" data-tfinish="decline">👑 Decline (+25 Prestige)</button>
          </div>
        </div>
      `:`<button class="cb-btn gold" data-tfinish="decline">Claim Prizes &amp; Return</button>`}
    `,a.querySelectorAll(`[data-tfinish]`).forEach(e=>e.addEventListener(`click`,()=>{t.concludeTournament(e.dataset.tfinish)}))}else{let e=ro[o.roundIndex];i.textContent=`🏆 GRAND TOURNAMENT · ROUND ${o.roundIndex+1} OF 3`,r.textContent=`${e.icon} ${e.title}`,a.innerHTML=`
      ${c}
      <p class="cb-ev-text" style="margin:2px 0">${Y(e.desc)}</p>
      <div class="cb-tourn-choices">
        ${e.choices.map(e=>`
          <button class="cb-btn cb-tourn-choice" data-tchoice="${e.id}">
            <strong>${Y(e.label)}</strong>
            <small>${Y(e.hint)}</small>
          </button>
        `).join(``)}
      </div>
      ${s}
    `,a.querySelectorAll(`[data-tchoice]`).forEach(e=>e.addEventListener(`click`,()=>{t.tournamentChoice(e.dataset.tchoice)}))}}var ux=`title`,X=null,Z=null,dx=null,fx=`All`,px=new e(document.getElementById(`mapCanvas`),{onSelectFleet(e){if(!X)return;let t=X.fleets?.[e];t&&(va(X,e),X.selectedProvinceId=t.provId,J(`⛵ Selected ${t.name} (${t.ships} ships)`),Sx())},onSelectArmy(e){if(!X)return;let t=X.armies[e];t&&(X.roadBuild||X.roadDestroy||(dn(X,e),X.selectedProvinceId=t.provinceId,ix(X,$),Z===`warband`&&ax(`warband`,X,$),J(`Selected `+t.name+(t.commander?` — `+t.commander.name:``))))},onSelectProvince(e){if(X){if(X.roadBuild){let t=X.roadBuild;if(e===t.originId)return;if((t.candidates||[]).some(t=>t.id===e)){$.pickRoadTarget(e);return}J(`Tap one of the highlighted cities to build a road there`)}else if(X.roadDestroy){let t=X.roadDestroy;if(e===t.originId)return;if((t.candidates||[]).some(t=>t.id===e)){$.pickRoadDestroyTarget(e);return}J(`Tap one of the highlighted cities to destroy that road`)}else X.selectedProvinceId=e,ix(X,$)}}}),Q=new e8(document.getElementById(`battleCanvasWrap`),document.getElementById(`battleOverlay`),{onStateChange(){ox(Q),sx(Q)},onBattleEnd(e){{let t=document.getElementById(`battleResultModal`);document.getElementById(`resTitle`).textContent=e.victory?`♛ Glorious Victory!`:`☠ Defeat on the Field`,document.getElementById(`resBody`).innerHTML=`
    <p><strong>Turns Fought:</strong> ${e.turns}</p>
    <p><strong>Your Casualties:</strong> ${e.playerLost} soldiers</p>
    <p><strong>Enemy Casualties:</strong> ${e.enemyLost} soldiers</p>
    ${e.victory?`<p style="color:var(--gold-bright);margin-top:8px"><strong>Spoils:</strong> +${e.lootGold} Gold · +${e.prestigeGain} Prestige · +45 Warband XP</p>`:``}
    ${e.prisoners?.length?`<p style="color:#8af0a6"><strong>Prisoners Captured:</strong> ${e.prisoners.map(e=>e.name).join(`, `)}</p>`:``}
  `,document.getElementById(`btnResContinue`).textContent=dx?`Return to Campaign Map`:`Return to Title Screen`,t.style.display=`flex`}}});function mx(e){ux=e,document.getElementById(`titleScreen`).classList.toggle(`active`,e===`title`),document.getElementById(`campaignScreen`).classList.toggle(`active`,e===`campaign`),document.getElementById(`battleScreen`).classList.toggle(`active`,e===`battle`),e===`battle`&&(function(){let e=document.getElementById(`toastWrap`);e&&(e.innerHTML=``)}(),Q.resize())}function hx(e){X=ms(e),Z=null,document.getElementById(`realmPicker`).style.display=`none`,document.getElementById(`customCreator`).style.display=`none`,mx(`campaign`);let t=X.provinces[X.selectedProvinceId];t&&px.focusOn(t.x,t.y,1.6),ix(X,$),ax(null,X,$),ac(X),J(`Campaign begun as ${hs(X).name} (1000 AD)`)}function gx(e){X=ps(e),Z=null,document.getElementById(`realmPicker`).style.display=`none`,mx(`campaign`);let t=X.provinces[X.selectedProvinceId];t&&px.focusOn(t.x,t.y,1.15),ix(X,$),ax(null,X,$),ac(X),J(`Campaign begun as ${hs(X).name} (1000 AD)`)}function _x(e,t){let n=Math.max(30,Number.isFinite(e?.garrison)?Math.round(e.garrison):80),r=dt(t),i=r.find(e=>!I[e]?.mounted&&I[e]?.role!==`ranged`)||`feudal_levy`,a=r.find(e=>(I[e]?.range||0)>0)||`longbowmen`,o=[...r].reverse().find(e=>!I[e]?.mounted&&I[e]?.role!==`ranged`)||i,s=n>=115?[o,i,a,a]:n>=65?[i,a,o]:[i,a],c=Math.max(.55,Math.min(1,n/110));return s.map(e=>{let t=I[e]||I.feudal_levy,n=Math.max(6,Math.round(t.soldiers*c));return{typeId:t.id,soldiers:n,maxSoldiers:t.soldiers,isGarrison:!0}})}function vx(e){if(dx=e,e.naval){let t=X.realms[e.playerRealmId],n=X.realms[e.enemyRealmId],r=X.fleets?.[e.playerFleetId],i=X.fleets?.[e.enemyFleetId],a=X.provinces[e.provinceId],o=to(X,r),s=to(X,i);mx(`battle`),Q.startBattle({title:`⚓ Sea Boarding Battle off ${a?.name||`the Coast`}`,biome:`mediterranean`,naval:!0,siege:!1,playerShips:r?.ships||e.playerShips||3,enemyShips:i?.ships||e.enemyShips||3,playerRealmId:t.id,enemyRealmId:n.id,playerColor:t.color,playerAccent:t.accent,enemyColor:n.color,enemyAccent:n.accent,playerSquads:o,enemySquads:s,playerCmdAtk:1.05,playerMoraleResist:.08,enemyCmdAtk:1,enemyMoraleResist:.04,playerArmyName:r?.name||`Royal Fleet`}),ox(Q),sx(Q);return}let t=X.realms[e.playerRealmId],n=X.realms[e.enemyRealmId],r=e.playerArmyId&&X.armies[e.playerArmyId]||gs(X),i=X.provinces[e.provinceId],a=e.enemyArmyId?X.armies[e.enemyArmyId]:e.siege?null:Object.values(X.armies).find(t=>t.realmId===e.enemyRealmId),o=[];if(e.isRebelBattle&&Array.isArray(e.rebelSquads))o=e.rebelSquads.map(e=>({typeId:e.typeId,soldiers:e.soldiers,maxSoldiers:e.maxSoldiers}));else if(e.siege){let e=_x(i,n);o=a&&a.squads?.length?[...a.squads.map(e=>({typeId:e.typeId,soldiers:e.soldiers,maxSoldiers:e.maxSoldiers})),...e.slice(0,2)].slice(0,6):e}else o=(a?.squads||[]).length?a.squads.map(e=>({typeId:e.typeId,soldiers:e.soldiers,maxSoldiers:e.maxSoldiers})):_x(i,n);mx(`battle`),Q.startBattle({title:e.isRebelBattle?e.rebelTitle||`Rebel Suppression Battle`:e.siege?`Siege of ${i?.name||`Fortress`}`:`Battle of ${i?.name||`the Frontier`}`,biome:e.biome||`temperate`,siege:!!e.siege,garrison:i?.garrison||80,isCutOff:!!(i&&i.supply===`cutOff`),enemyCulture:n?.culture||`feudal`,enemyTroopPool:dt(n),playerCultureBonus:t?.cultureBonus||null,playerRealmId:t.id,enemyRealmId:n.id,playerColor:t.color,playerAccent:t.accent,enemyColor:e.isRebelBattle?`#9b2626`:n.color,enemyAccent:e.isRebelBattle?`#e8b24c`:n.accent,playerSquads:(r?.squads||[]).map(e=>({campaignSquadId:e.id,typeId:e.typeId,soldiers:e.soldiers,maxSoldiers:e.maxSoldiers})),enemySquads:o,playerCmdAtk:bn(r),playerMoraleResist:Math.max(0,bn(r)-1)+(t.faith&&n.faith&&t.faith!==n.faith&&ti(X,`religion`)?.holyWarMorale||0)+(gr(X,t.id).moraleResist||0),enemyCmdAtk:a?bn(a):1,enemyMoraleResist:a?Math.max(0,bn(a)-1):0,enemyMoraleMul:e.siege&&i&&i.supply===`cutOff`?en:1,playerArmyName:r?r.name:null}),ox(Q),sx(Q)}function yx(e){dx=null,document.getElementById(`skirmishPicker`).style.display=`none`;let t=i.find(t=>t.id===e.playerRealm)||i[0],n=i.find(t=>t.id===e.enemyRealm)||i[1];mx(`battle`),Q.startBattle({title:e.name,biome:e.biome,siege:e.siege,playerRealmId:t.id,enemyRealmId:n.id,playerColor:t.color,playerAccent:t.accent,enemyColor:n.color,enemyAccent:n.accent,playerSquads:e.playerSquads.map(e=>({typeId:e,soldiers:I[e].soldiers,maxSoldiers:I[e].soldiers})),enemySquads:e.enemySquads.map(e=>({typeId:e,soldiers:I[e].soldiers,maxSoldiers:I[e].soldiers}))}),ox(Q),sx(Q)}function bx(e){let t=document.getElementById(`eventModal`),n=document.getElementById(`evEraBadge`);n&&(e.era?(n.style.display=`inline-block`,n.className=`cb-ev-era`+(e.kind===`crisis`?` crisis`:``),n.textContent=e.kind===`world_event`?`🌍 HISTORICAL ERA · ${e.era}`:`🔥 ${e.era}`):n.style.display=`none`),document.getElementById(`evTitle`).textContent=`${e.icon||`📜`} ${e.title}`,document.getElementById(`evText`).textContent=e.text;let r=document.getElementById(`evChoices`);r.innerHTML=``,e.choices.forEach((n,i)=>{let a=document.createElement(`button`);a.className=`cb-btn`+(n.effect?.launchCrisisBattle?` crimson`:e.kind===`world_event`&&i===0?` gold`:``),a.textContent=n.label,a.addEventListener(`click`,()=>{let e=function(e,t){let n=e.pendingEvent;if(!n)return{ok:!1};let r=n.choices[t]||n.choices[0],i=hs(e),a=r.effect||{};if(a.gold&&(i.gold=Math.max(0,i.gold+a.gold)),a.prestige&&(i.prestige=Math.max(0,i.prestige+a.prestige)),a.piety&&(i.piety=Math.max(0,i.piety+a.piety)),a.renown&&(i.renown=Math.max(0,i.renown+a.renown)),a.stress&&(i.ruler.stress=Math.max(0,Math.min(100,i.ruler.stress+a.stress))),a.armyXp){let t=gs(e);if(t)for(let e of t.squads)e.xp+=a.armyXp}let o=function(e,t,n){Ci(e);let r=e.realms[e.playerRealmId],i=n?.effect||{};if(!r)return{launchCrisisBattle:null};if(i.dread&&(r.ruler.dread=Math.max(0,Math.min(100,(r.ruler.dread||15)+i.dread))),i.garrisonBoost)for(let t of Object.values(e.provinces))t.owner===r.id&&(t.maxGarrison=(t.maxGarrison||80)+i.garrisonBoost,t.garrison=Math.min(t.maxGarrison,(t.garrison||60)+i.garrisonBoost));if(i.capitalTaxBoost){let t=Object.values(e.provinces).find(e=>e.owner===r.id&&e.capital)||Object.values(e.provinces).find(e=>e.owner===r.id);t&&(t.taxBonus=(t.taxBonus||0)+i.capitalTaxBoost)}if(i.sameFaithOpinion)for(let t of Object.values(e.realms))t.id!==r.id&&!t.eliminated&&t.faith===r.faith&&(t.relations[r.id]=Math.min(100,(t.relations[r.id]||0)+i.sameFaithOpinion));if(i.factionDelta)for(let t of e.factions)t.power=Math.max(0,Math.min(100,t.power+i.factionDelta));if(i.resetFactionId){let t=e.factions.find(e=>e.id===i.resetFactionId);t&&(t.power=Math.max(0,Math.min(100,i.resetFactionTo??25)))}if(i.recruitSquad||i.recruitElite){let t=Object.values(e.armies||{}).find(e=>e&&e.realmId===r.id);if(t&&t.squads.length<8){let e=dt(r),n=i.recruitSquad&&I[i.recruitSquad]?i.recruitSquad:e[e.length-1]||`heavy_knights`,a=I[n];a&&t.squads.push({id:gi(`sq`),typeId:n,soldiers:a.soldiers,maxSoldiers:a.soldiers,xp:40})}}if(i.launchCrisisBattle){let t=Object.values(e.armies||{}).find(e=>e&&e.realmId===r.id),n=Object.values(e.provinces).find(e=>e.owner===r.id&&e.capital)||Object.values(e.provinces).find(e=>e.owner===r.id),a=e.factions.find(e=>e.id===i.launchCrisisBattle),o=dt(r),s=[o[0],o[1]||o[0],o[2]||o[0],o[o.length-1]||o[0]].map(e=>{let t=I[e]||I.men_at_arms;return{typeId:e,soldiers:Math.max(10,Math.round(t.soldiers*.85)),maxSoldiers:t.soldiers}}),c={playerArmyId:t?.id||null,provinceId:n?.id||e.selectedProvinceId,biome:n?.biome||`temperate`,siege:!1,playerRealmId:r.id,enemyRealmId:r.id,enemyArmyId:null,isRebelBattle:!0,crisisFactionId:i.launchCrisisBattle,rebelTitle:a?`Battle vs ${a.name}`:`Rebel Suppression Battle`,rebelSquads:s};return e.pendingBattle=c,{launchCrisisBattle:c}}return{launchCrisisBattle:null}}(e,n,r);return xs(e,`${n.kind===`world_event`?`🌍 ${n.era||`Era Event`}`:n.kind===`crisis`?`🔥 Crisis`:`Court Event`} — ${n.title}: ${r.label}`),e.pendingEvent=null,{ok:!0,launchCrisisBattle:o.launchCrisisBattle||null}}(X,i);t.style.display=`none`,ix(X,$),Z&&ax(Z,X,$),e&&e.launchCrisisBattle&&vx(e.launchCrisisBattle)}),r.appendChild(a)}),t.style.display=`flex`}function xx(e){X&&xs(X,e)}function Sx(){X&&(ix(X,$),cx(X,$))}var $={selectArmy(e){let t=dn(X,e);t.ok&&(X.selectedProvinceId=t.army.provinceId,J(`Commanding `+t.army.name)),Sx(),Z&&ax(Z,X,$)},cycleArmy(){let e=fn(X,1);e&&J(`Commanding `+e.name),Sx(),Z&&ax(Z,X,$)},raiseArmy(e){let t=vn(X,X.playerRealmId,e||null);J(t.msg),Sx(),Z&&ax(Z,X,$),t.ok&&ac(X)},assignCommander(e,t){J(function(e,t,n){let r=e.armies[t];if(!r)return{ok:!1,msg:`Army not found`};let i=gn(e,r.realmId).find(e=>e.key===n);return i?(r.commander=hn(i),{ok:!0,msg:`${i.name} now commands ${r.name}`}):{ok:!1,msg:`That commander is already leading another army`}}(X,e,t).msg),Z&&ax(Z,X,$)},transferSquad(e,t,n){J(function(e,t,n,r){let i=e.armies[t],a=e.armies[n];if(!i||!a||i.id===a.id||i.realmId!==a.realmId)return{ok:!1,msg:`Invalid armies`};if(!yn(i,a))return{ok:!1,msg:`Both armies must be stationed in the same city`};let o=i.squads.findIndex(e=>e.id===r);if(o<0)return{ok:!1,msg:`Squad not found`};if(i.squads.length<=1)return{ok:!1,msg:`An army must keep at least one squad (use Merge instead)`};if(a.squads.length>=8)return{ok:!1,msg:`${a.name} is full (8 squads)`};let[s]=i.squads.splice(o,1);return a.squads.push(s),{ok:!0,msg:`Transferred ${I[s.typeId]?.name||`squad`} to ${a.name}`}}(X,e,t,n).msg),Sx(),Z&&ax(Z,X,$)},mergeArmy(e,t){let n=function(e,t,n){let r=e.armies[t],i=e.armies[n];if(!r||!i||r.id===i.id||r.realmId!==i.realmId)return{ok:!1,msg:`Invalid armies`};if(!yn(r,i))return{ok:!1,msg:`Both armies must be stationed in the same city`};let a=0;for(;r.squads.length&&i.squads.length<8;)i.squads.push(r.squads.shift()),a++;return r.squads.length?{ok:a>0,msg:`${i.name} is full — ${r.squads.length} squad(s) remain in ${r.name}`}:(delete e.armies[r.id],e.selectedArmyId===r.id&&(e.selectedArmyId=i.id),e.pendingBattle&&e.pendingBattle.playerArmyId===r.id&&(e.pendingBattle.playerArmyId=i.id),{ok:!0,msg:`${r.name} merged into ${i.name} (${a} squads)`})}(X,e,t);J(n.msg),Sx(),Z&&ax(Z,X,$),n.ok&&ac(X)},disbandArmy(e){let t=function(e,t){let n=e.armies[t];if(!n)return{ok:!1,msg:`Army not found`};let r=cn(e,n.realmId).filter(e=>e.id!==n.id);if(!r.length)return{ok:!1,msg:`You cannot disband your last army`};let i=r.filter(e=>yn(e,n))[0]||r.find(e=>e.royal)||r[0],a=0;for(let e of n.squads)i.squads.length<8&&(i.squads.push(e),a++);return delete e.armies[n.id],e.selectedArmyId===n.id&&(e.selectedArmyId=i.id),{ok:!0,msg:`${n.name} disbanded; ${a} squad(s) joined ${i.name}`}}(X,e);J(t.msg),Sx(),Z&&ax(Z,X,$),t.ok&&ac(X)},toggleBlockade(){let e=gs(X);J(function(e,t){let n=e.armies[t];if(!n)return{ok:!1,msg:`No army`};if(n.blockading)return n.blockading=!1,Sn(e),{ok:!0,blockading:!1,msg:`${n.name} lifts the blockade`};if(!Cn(e,n))return{ok:!1,msg:`Blockade needs your army beside (or inside) a hostile city you are at war with`};n.blockading=!0,Sn(e);let r=Object.values(e.provinces).filter(t=>t.supply===`cutOff`&&an(e,n.realmId,t.owner)).length;return n.realmId===e.playerRealmId&&on(e,`${n.name} blockades the roads around ${e.provinces[n.provinceId].name}.`),{ok:!0,blockading:!0,cut:r,msg:`${n.name} is cutting supply lines (${r} hostile cit${r===1?`y`:`ies`} cut off)`}}(X,e?e.id:null).msg),Sx()},startRoadBuild(e){let t=X.provinces[e];if(!t||t.owner!==X.playerRealmId){J(`You can only build roads from a city you own`);return}X.roadDestroy=null;let n=pe(X,e,X.playerRealmId);X.roadBuild={originId:e,targetId:null,candidates:n},X.selectedProvinceId=e,Z&&$.openDrawer(null),Sx(),J(n.length?`Select a highlighted city to build a road from ${t.name}`:`No unconnected cities within range of ${t.name}`)},pickRoadTarget(e){X.roadBuild&&(X.roadBuild.targetId=e&&X.roadBuild.candidates.some(t=>t.id===e)?e:null,Sx())},confirmRoadBuild(){let e=X.roadBuild;if(!e||!e.targetId)return;let t=me(X,X.playerRealmId,e.originId,e.targetId);if(!t.ok){J(t.msg),Sx();return}let n=X.provinces[e.originId],r=X.provinces[e.targetId];xx(`Engineers finished a new ${t.type===`sea`?`sea lane`:`road`} from ${n.name} to ${r.name} (−${t.cost}g, +2 trade tax to both cities).`),X.roadBuild=null,X.selectedProvinceId=n.id,Sx(),ac(X),J(`🛤 ${t.msg}`);let i=document.getElementById(`provCard`);i.classList.remove(`road-flash`),i.offsetWidth,i.classList.add(`road-flash`)},cancelRoadBuild(){X&&X.roadBuild&&(X.roadBuild=null,Sx())},startRoadDestroy(e){let t=X.provinces[e];if(!t||t.owner!==X.playerRealmId){J(`You can only destroy roads from a city you own`);return}X.roadBuild=null;let n=ge(X,e,X.playerRealmId);X.roadDestroy={originId:e,targetId:null,candidates:n},X.selectedProvinceId=e,Z&&$.openDrawer(null),Sx(),J(n.length?`Select a highlighted road to destroy from ${t.name}`:`No active roads connected to ${t.name}`)},pickRoadDestroyTarget(e){X.roadDestroy&&(X.roadDestroy.targetId=e&&X.roadDestroy.candidates.some(t=>t.id===e)?e:null,Sx())},confirmRoadDestroy(){let e=X.roadDestroy;if(!e||!e.targetId)return;let t=_e(X,X.playerRealmId,e.originId,e.targetId);if(!t.ok){J(t.msg),Sx();return}Sn(X);let n=X.provinces[e.originId],r=X.provinces[e.targetId],i=t.type===`sea`?`sea lane`:`road`,a=[];t.engineered&&a.push(`−2 trade tax each`),t.opinionPenalty>0&&t.otherOwner&&X.realms[t.otherOwner]&&a.push(`−${t.opinionPenalty} opinion with ${X.realms[t.otherOwner].short}`);let o=a.length?`, `+a.join(`, `):``;xx(`Destroyed the ${i} between ${n.name} and ${r.name} (−${t.cost}g${o}).`),X.roadDestroy=null,X.selectedProvinceId=n.id,Sx(),ac(X),J(`🔥 ${t.msg}`);let s=document.getElementById(`provCard`);s.classList.remove(`road-flash`),s.offsetWidth,s.classList.add(`road-flash`)},cancelRoadDestroy(){X&&X.roadDestroy&&(X.roadDestroy=null,Sx())},refresh(){Sx()},openGrantFief(e){X&&(X._fiefsSubTab=`vassals`,X._grantCityId=e,$.openDrawer(`fiefs`))},grantFief(e,t){X&&(J(di(X,e,t).msg),Sx())},revokeFief(e){X&&(J(fi(X,e).msg),Sx())},giftVassal(e){X&&(J(pi(X,e).msg),Sx())},enactLaw(e,t){X&&(J(mi(X,e,t).msg),Sx())},buildFleet(e,t=`galley`){X&&(J(xa(X,X.playerRealmId,e,t).msg),Sx())},selectFleet(e,t=!1){if(!X)return;let n=va(X,e);n.ok&&n.fleet&&(X.selectedProvinceId=n.fleet.provId,t&&px.focusOn(n.fleet.x,n.fleet.y,1.35),J(`⛵ Selected ${n.fleet.name}`)),Sx()},sailFleet(e,t){X&&(J(Sa(X,e,t).msg),Sx())},embarkArmy(e,t){X&&(J(Ca(X,e,t).msg),Sx())},disembarkArmy(e){X&&(J(wa(X,e).msg),Sx())},coastalRaid(e,t){X&&(J(Ta(X,e,t,ys).msg),Sx())},togglePortBlockade(e){X&&(J(Ea(X,e,ys).msg),Sx())},launchAmphibious(e,t){if(!X)return;let n=eo(X,e,t,ys);J(n.msg),n.ok&&X.pendingBattle?vx(X.pendingBattle):Sx()},fightSeaBattle(e,t){if(!X)return;let n=no(X,e,t);n&&vx(n)},openDrawer(e){X&&X.roadBuild&&(X.roadBuild=null),X&&X.roadDestroy&&(X.roadDestroy=null),Z=Z===e?null:e,X&&cx(X,$),document.querySelectorAll(`.cb-dock-btn[data-tab]`).forEach(e=>e.classList.toggle(`active`,e.dataset.tab===Z)),ax(Z,X,$)},marchTo(e){let t=gs(X);if(!t)return;let n=Ss(X,t.id,e);n.ok?(X.speed===0&&(X.speed=1),J(`Warband marching toward ${X.provinces[e].name}`),ix(X,$)):J(n.msg)},declareWar(e,t){let n=Cs(X,X.playerRealmId,e,t);J(n.ok?`War declared on ${X.realms[e].name}!`:n.msg),ix(X,$),Z&&ax(Z,X,$)},engageProvince(e){let t=X.provinces[e];if(!t||t.owner===X.playerRealmId)return;let n=Object.values(X.armies).find(n=>n.realmId===t.owner&&n.provinceId===e),r=gs(X);vx({playerArmyId:r?r.id:null,provinceId:e,biome:t.biome,siege:!n,playerRealmId:X.playerRealmId,enemyRealmId:t.owner,enemyArmyId:n?n.id:null})},assignCouncil(e,t,n){(function(e,t,n,r,i){let a=e.realms[t];if(!a||!a.council[n])return{ok:!1};if(r){for(let e of a.courtiers)e.councilRole===n&&(e.councilRole=null),e.id===r&&(e.councilRole=n);a.council[n].courtierId=r}return i&&(a.council[n].task=i),{ok:!0}})(X,X.playerRealmId,e,t,n),J(`Updated ${e}`),ax(`council`,X,$)},recruitSquad(e){let t=function(e,t,n){let r=e.realms[t],i=Object.values(e.armies).find(e=>e.realmId===t),a=I[n];if(!r||!i||!a)return{ok:!1,msg:`Invalid troop type`};if(i.squads.length>=8)return{ok:!1,msg:`Warband full (max 8 squads)`};if(r.gold<a.cost)return{ok:!1,msg:`Need ${a.cost} Gold`};r.gold-=a.cost;let o={id:is(`sq`),typeId:n,soldiers:a.soldiers,maxSoldiers:a.soldiers,xp:0};return i.squads.push(o),r.isPlayer&&xs(e,`Recruited ${a.name} (${a.soldiers} men) into your warband.`),{ok:!0,squad:o}}(X,X.playerRealmId,e);J(t.ok?`Recruited ${I[e].name}`:t.msg),ix(X,$),ax(`warband`,X,$)},upgradeSquad(e,t){let n=function(e,t,n,r){let i=e.realms[t],a=Object.values(e.armies).find(e=>e.realmId===t)?.squads.find(e=>e.id===n);if(!i||!a)return{ok:!1,msg:`Squad not found`};let o=I[a.typeId],s=I[r];if(!s||!o.upgradesTo.includes(r))return{ok:!1,msg:`Invalid upgrade path`};if(a.xp<o.xpToUpgrade)return{ok:!1,msg:`Need ${o.xpToUpgrade} XP (has ${a.xp})`};let c=Math.max(25,Math.round((s.cost-o.cost)*.7));return i.gold<c?{ok:!1,msg:`Need ${c} Gold to equip ${s.name}`}:(i.gold-=c,a.typeId=r,a.maxSoldiers=s.soldiers,a.soldiers=s.soldiers,a.xp=0,i.isPlayer&&xs(e,`Promoted ${o.name} → ${s.name}!`),{ok:!0,squad:a})}(X,X.playerRealmId,e,t);J(n.ok?`Promoted to ${I[t].name}!`:n.msg),ix(X,$),ax(`warband`,X,$)},reinforce(){let e=function(e,t){let n=e.realms[t],r=Object.values(e.armies).find(e=>e.realmId===t);if(!n||!r)return{ok:!1,msg:`No army`};let i=0;for(let e of r.squads)i+=Math.max(0,e.maxSoldiers-e.soldiers);if(i===0)return{ok:!1,msg:`All squads are at full strength`};let a=Math.max(15,i*3);if(n.gold<a)return{ok:!1,msg:`Need ${a} Gold to reinforce ${i} men`};n.gold-=a;for(let e of r.squads)e.soldiers=e.maxSoldiers;return xs(e,`Reinforced ${i} troops in your warband for ${a} Gold.`),{ok:!0,cost:a,needed:i}}(X,X.playerRealmId);J(e.ok?`Reinforced ${e.needed} soldiers`:e.msg),ix(X,$),ax(`warband`,X,$)},recruitKnight(){let e=function(e,t){let n=e.realms[t];if(!n)return{ok:!1,msg:`Invalid realm`};if(n.gold<75)return{ok:!1,msg:`Need 75 Gold to invite a Knight`};n.gold-=75;let r=cs(n.culture,n.courtiers.length+2);return r.stats.prowess=Math.min(24,r.stats.prowess+4),n.courtiers.push(r),xs(e,`${r.name} (Prowess ${r.stats.prowess}) joined your court as a sworn Knight.`),{ok:!0,knight:r}}(X,X.playerRealmId);J(e.ok?`${e.knight.name} joined your court!`:e.msg),ix(X,$),ax(`dynasty`,X,$)},handlePrisoner(e,t){let n=function(e,t,n,r){let i=e.realms[t],a=i.prisoners.findIndex(e=>e.id===n);if(a<0)return{ok:!1,msg:`Prisoner not found`};let o=i.prisoners[a];if(i.prisoners.splice(a,1),r===`ransom`)return i.gold+=o.ransom,xs(e,`Ransomed ${o.name} for ${o.ransom} Gold.`),{ok:!0,msg:`+${o.ransom} Gold`};if(r===`recruit`){let t=gs(e);if(t&&t.squads.length<8&&I[o.typeId]){let n=I[o.typeId];return t.squads.push({id:is(`sq`),typeId:o.typeId,soldiers:Math.max(6,Math.round(n.soldiers*.65)),maxSoldiers:n.soldiers,xp:20}),xs(e,`Recruited captured ${n.name} into your warband!`),{ok:!0,msg:`Recruited ${n.name}`}}return i.prestige+=25,{ok:!0,msg:`+25 Prestige (warband full)`}}return{ok:!1}}(X,X.playerRealmId,e,t);J(n.ok?n.msg:`Failed`),ix(X,$),ax(`warband`,X,$)},diplomacy(e,t){let n={ok:!1,msg:``};e===`war`?n=Cs(X,X.playerRealmId,t,`Conquest`):e===`peace`?n=ws(X,X.playerRealmId,t):e===`marry`?n=Ts(X,X.playerRealmId,t):e===`call_ally`?n=na(X,X.playerRealmId,t):e===`gift`?n=function(e,t,n){let r=e.realms[t],i=e.realms[n];if(!r||!i)return{ok:!1,msg:`Invalid realm`};if(r.gold<60)return{ok:!1,msg:`Need 60 Gold to send a royal gift`};r.gold-=60,i.gold+=60;let a=r.ruler.traits.includes(`generous`)?35:25;return i.relations[t]=Math.min(100,(i.relations[t]||0)+a),r.relations[n]=Math.min(100,(r.relations[n]||0)+15),xs(e,`Sent 60 Gold gift to ${i.name} (+${a} opinion).`),{ok:!0,msg:`+${a} opinion with ${i.short}`}}(X,X.playerRealmId,t):e===`vassal`&&(n=function(e,t,n){let r=e.realms[t],i=e.realms[n];if(!r||!i)return{ok:!1,msg:`Invalid realm`};let a=_s(e,t).length,o=_s(e,n).length,s=i.relations[t]||0;if(a>=o*2&&s>=40){for(let r of _s(e,n))r.owner=t;return r.prestige+=120,r.renown+=50,xs(e,`${i.name} swore fealty as a vassal of ${r.name}!`),{ok:!0,msg:`${i.name} accepted vassalization!`}}return{ok:!1,msg:`${i.short} refused (need 2x their provinces & 40+ opinion)`}}(X,X.playerRealmId,t)),J(n.msg||(n.ok?`Diplomatic action completed`:`Action failed`)),ix(X,$),ax(`diplomacy`,X,$)},manageFaction(e,t){let n=ia(X,e,t);J(n.msg||(n.ok?`Faction addressed`:`Action failed`)),ix(X,$),Z&&ax(Z,X,$),n.ok&&ac(X)},startScheme(e,t){let n=Es(X,X.playerRealmId,e,t);J(n.ok?`Started ${e.replace(`_`,` `)} scheme!`:n.msg),ax(`intrigue`,X,$)},upgradeBuilding(e,t){let n=ec(X,e,t);J(n.ok?`Upgraded building to Lv ${n.level}`:n.msg),ix(X,$),ax(`fiefs`,X,$)},arrangeMarriage(e,t=null){let n=vr(X,X.playerRealmId,e,t,ys);J(n.msg||(n.ok?`Royal Marriage forged!`:`Marriage declined`)),ix(X,$),Z&&ax(Z,X,$),n.ok&&ac(X)},declareClaimWar(e,t){let n=Cs(X,X.playerRealmId,e,`Claim`,t);J(n.ok?`👑 Claim War declared (0 Prestige)!`:n.msg),ix(X,$),Z&&ax(Z,X,$),n.ok&&ac(X)},hostTournament(){let e=po(X);e.ok?(X.speed=0,ix(X,$),lx(X,$)):J(e.msg)},tournamentChoice(e){let t=mo(X,e);t.ok?lx(X,$):J(t.msg)},concludeTournament(e){J(ho(X,e).msg||`Tournament finished!`),lx(X,$),ix(X,$),Z&&ax(Z,X,$),ac(X)},hireMercenary(e){let t=wo(X,e,X.playerRealmId);J(t.msg||(t.ok?`Mercenary company hired!`:`Cannot hire`)),ix(X,$),Z&&ax(Z,X,$),t.ok&&ac(X)},renewMercenary(e){let t=To(X,e,X.playerRealmId);J(t.msg||(t.ok?`Contract renewed!`:`Cannot renew`)),ix(X,$),Z&&ax(Z,X,$),t.ok&&ac(X)},dismissMercenary(e){let t=Eo(X,e,X.playerRealmId);J(t.msg||`Company dismissed`),ix(X,$),Z&&ax(Z,X,$),t.ok&&ac(X)}};(function(){try{return!!localStorage.getItem(ts)}catch{return!1}})()&&(document.getElementById(`btnContinue`).style.display=`block`),document.getElementById(`btnNewCampaign`).addEventListener(`click`,()=>{nx(fx,gx),document.getElementById(`realmPicker`).style.display=`flex`}),document.getElementById(`btnContinue`).addEventListener(`click`,()=>{let e=oc();if(e){X=e,mx(`campaign`);let t=X.provinces[X.selectedProvinceId];t&&px.focusOn(t.x,t.y,1.15),ix(X,$),J(`Campaign loaded`)}}),document.getElementById(`btnQuickSkirmish`).addEventListener(`click`,()=>{(function(e){let t=document.getElementById(`skirmishList`);t.innerHTML=``;for(let n of s){let r=i.find(e=>e.id===n.playerRealm),a=i.find(e=>e.id===n.enemyRealm),o=document.createElement(`div`);o.className=`cb-card cb-card-row`,o.innerHTML=`
      <div>
        <strong style="color:var(--gold-bright)">${n.name}</strong>
        <div style="font-size:11.5px;color:var(--muted)">${n.siege?`🏰 Siege Battle`:`⚔ Open Field`} · Biome: ${n.biome} · ${r.short} vs ${a.short}</div>
      </div>
      <button class="cb-btn gold sm">Fight ▸</button>
    `,o.querySelector(`button`).addEventListener(`click`,()=>e(n)),t.appendChild(o)}})(yx),document.getElementById(`skirmishPicker`).style.display=`flex`}),function(e){a8=e,document.getElementById(`btnCustomRandom`).addEventListener(`click`,()=>(K=function(){let e=bt(rt),t=e===`Queen`||e===`Empress`,n=bt(xt),r=e===`Emperor`||e===`Empress`?`Empire of `:e===`Sultan`?`Sultanate of `:e===`Khan`?`Khanate of `:e===`Duke`||e===`Grand Prince`?`Duchy of `:`Kingdom of `,i=Object.keys(P).sort(()=>Math.random()-.5).slice(0,2),a=bt(tt).id,o=bt([1,2,3,3]),[s,c]=bt(Tt),l=ht(s,c,o,a),u=nt.map(e=>bt(e.troops));return yt({name:r+n,short:``,dynasty:bt(St),rulerName:bt(t?wt:Ct),title:e,age:20+Math.floor(Math.random()*30),colorId:bt(M).id,emblemId:bt(et).id,culture:a,cultureName:ot(a).name,troops:u,faith:bt(N),focuses:i,size:o,cities:l})}(),K.shortRaw=``,r8=0,h8(),d8(`info`,`Randomized ${K.name} (${K.cultureName}) with ${K.cities.length} founded ${K.cities.length===1?`city`:`cities`}.`),S8(),f8(),requestAnimationFrame(()=>g8()),u8())),document.getElementById(`btnCustomBack`).addEventListener(`click`,()=>{tx(),document.getElementById(`realmPicker`).style.display=`flex`}),document.getElementById(`btnCloseCustom`).addEventListener(`click`,()=>tx()),document.getElementById(`btnStartCustom`).addEventListener(`click`,()=>{let e=yt({...K,short:(K.shortRaw??``).trim()?K.shortRaw:K.short});tx(),a8&&a8(e)}),window.addEventListener(`resize`,()=>{let e=document.getElementById(`customCreator`);e&&e.style.display===`flex`&&n8===`map`&&g8()})}(hx);var Cx=()=>{nx(fx,gx),ex(hx)};document.getElementById(`btnCustomKingdomTitle`).addEventListener(`click`,Cx),document.getElementById(`btnCustomKingdom`).addEventListener(`click`,Cx),document.getElementById(`btnClosePicker`).addEventListener(`click`,()=>document.getElementById(`realmPicker`).style.display=`none`),document.getElementById(`btnCloseSkirmish`).addEventListener(`click`,()=>document.getElementById(`skirmishPicker`).style.display=`none`),document.querySelectorAll(`#regionTabs .cb-tab`).forEach(e=>{e.addEventListener(`click`,()=>{fx=e.dataset.region,document.querySelectorAll(`#regionTabs .cb-tab`).forEach(t=>t.classList.toggle(`active`,t===e)),nx(fx,gx)})}),document.querySelectorAll(`.cb-spd`).forEach(e=>e.addEventListener(`click`,()=>{X&&(X.speed=Number(e.dataset.spd),ix(X,$))})),document.getElementById(`btnZoomIn`).addEventListener(`click`,()=>px.zoomBy(1.22)),document.getElementById(`btnZoomOut`).addEventListener(`click`,()=>px.zoomBy(.82)),document.getElementById(`btnZoomHome`).addEventListener(`click`,()=>{if(!X)return;let e=Object.values(X.provinces).find(e=>e.owner===X.playerRealmId&&e.capital)||X.provinces[X.selectedProvinceId];e&&px.focusOn(e.x,e.y,1.15)}),document.querySelectorAll(`.cb-dock-btn[data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>$.openDrawer(e.dataset.tab))}),document.getElementById(`btnCloseDrawer`).addEventListener(`click`,()=>$.openDrawer(null)),document.getElementById(`btnSaveCamp`).addEventListener(`click`,()=>{X&&ac(X)&&J(`Campaign saved to browser`)}),document.querySelectorAll(`.cb-fbtn`).forEach(e=>e.addEventListener(`click`,()=>{let t=Q.getSelectedSquad();t&&Q.setFormation(t.id,e.dataset.form)})),document.getElementById(`btnGateAction`).addEventListener(`click`,()=>{let e=Q.getSelectedSquad();if(e){let t=Q.attackGate(e.id);!t.ok&&t.msg&&J(t.msg)}}),document.getElementById(`btnRallyCry`).addEventListener(`click`,()=>{let e=Q.getSelectedSquad();if(e){let t=Q.triggerHeroAbility(e.id,`rally`);!t.ok&&t.msg&&J(t.msg)}}),document.getElementById(`btnNextSquad`).addEventListener(`click`,()=>{let e=Q.squads.filter(e=>e.side===`player`&&!e.dead&&!e.routed);if(!e.length)return;let t=e.findIndex(e=>e.id===Q.selectedSquadId);Q.selectSquad(e[(t+1)%e.length].id)}),document.getElementById(`btnEndTurn`).addEventListener(`click`,()=>Q.endPlayerTurn()),document.getElementById(`btnConfirmPreview`).addEventListener(`click`,()=>Q.confirmPreview()),document.getElementById(`btnCancelPreview`).addEventListener(`click`,()=>Q.cancelPreview()),document.getElementById(`btnFaceLeft`).addEventListener(`click`,()=>Q.nudgePreviewFacing(-Math.PI/12)),document.getElementById(`btnFaceRight`).addEventListener(`click`,()=>Q.nudgePreviewFacing(Math.PI/12));var wx=!1;function Tx(){if(!wx){wx=!0;try{screen.orientation&&typeof screen.orientation.lock==`function`&&screen.orientation.lock(`landscape`).catch(()=>{})}catch{}}}window.addEventListener(`pointerdown`,Tx,{passive:!0}),window.addEventListener(`touchend`,Tx,{passive:!0}),document.getElementById(`btnContinuePortrait`).addEventListener(`click`,()=>{document.getElementById(`rotateOverlay`).classList.add(`dismissed`)}),document.getElementById(`btnCamZoomIn`).addEventListener(`click`,()=>Q.zoomCamera(.84)),document.getElementById(`btnCamZoomOut`).addEventListener(`click`,()=>Q.zoomCamera(1.18)),document.getElementById(`btnCamOrbit`).addEventListener(`click`,()=>Q.orbitCamera(.45)),document.getElementById(`btnCamReset`).addEventListener(`click`,()=>Q.resetCamera()),document.getElementById(`btnBattleRetreat`).addEventListener(`click`,()=>Q.finishBattle(!1)),document.getElementById(`btnResContinue`).addEventListener(`click`,()=>{document.getElementById(`battleResultModal`).style.display=`none`,Q.active=!1,dx&&X&&Q.result?(function(e,t,n){let r=hs(e),i=t.playerArmyId&&e.armies[t.playerArmyId]||gs(e),a=e.realms[t.enemyRealmId],o=t.enemyArmyId?e.armies[t.enemyArmyId]:null,s=t.provinceId?e.provinces[t.provinceId]:null;if(e.battlesFought+=1,i&&n.playerSquadUpdates)for(let e of n.playerSquadUpdates){let t=i.squads.find(t=>t.id===e.campaignSquadId);t&&(t.soldiers=Math.max(1,e.remaining),t.xp+=n.victory?45:20)}if(t.naval){let r=e,i=r.realms[r.playerRealmId],a=r.realms[t.enemyRealmId],o=r.fleets[t.playerFleetId],s=r.fleets[t.enemyFleetId],c=r.provinces[t.provinceId];if(n.victory){r.battlesWon+=1;let e=(n.lootGold||65)+(s?s.ships*15:30);i&&(i.gold+=e,i.prestige+=n.prestigeGain||45,i.renown+=30,i.ruler.stress=Math.max(0,i.ruler.stress-10)),s&&delete r.fleets[s.id],ya(r),pa(r,`⚓ NAVAL VICTORY off ${c?.name||`the coast`}! Sank ${a?.short||`enemy`} fleet (+${e}g prize gold)!`)}else{if(i&&(i.prestige=Math.max(0,i.prestige-30),i.ruler.stress=Math.min(100,i.ruler.stress+14)),o){o.ships=Math.max(1,o.ships-1),o.hp=Math.max(25,Math.round(o.maxHp*.5)),o.blockading=!1;let e=Object.values(r.provinces).find(e=>e.owner===r.playerRealmId&&e.isPort);e&&(o.provId=e.id,o.x=e.waterX??e.x,o.y=e.waterY??e.y,o.movingTo=null,o.seaPath=[])}ya(r),pa(r,`⚓ Naval defeat off ${c?.name||`the coast`}. Your fleet withdrew to friendly waters.`)}r.pendingBattle=null}else if(t.isRebelBattle)n.victory?(e.battlesWon+=1,r.gold+=n.lootGold,r.renown+=30,r.ruler.stress=Math.max(0,r.ruler.stress-12)):r.ruler.stress=Math.min(100,r.ruler.stress+14),function(e,t,n){Ci(e);let r=e.realms[e.playerRealmId],i=e.factions.find(e=>e.id===t.crisisFactionId);if(r){if(n.victory){r.prestige+=150,e.factionSuppressionUntil=(e.date?.year||1e3)+3,e.newReignUntilYear=0;for(let t of e.factions)t.power=Math.max(0,t.power-50);vi(e,`♛ Crushed the ${i?i.name:`Rebels`} in 3D battle! ${r.ruler.name}'s reign is cemented (+150 Prestige, −50% faction discontent).`)}else r.gold=Math.max(0,r.gold-80),r.prestige=Math.max(0,r.prestige-50),i&&(i.power=40),vi(e,`☠ The ${i?i.name:`Rebels`} forced concessions after battle (−80g, −50 Prestige).`)}}(e,t,n),e.pendingBattle=null;else{if(n.victory){e.battlesWon+=1,r.gold+=n.lootGold;let t=gr(e,e.playerRealmId);if(r.prestige+=Math.round(n.prestigeGain*(1+(t.prestigeMul||0))),r.renown+=30,r.ruler.stress=Math.max(0,r.ruler.stress-10),n.prisoners&&n.prisoners.length)for(let e of n.prisoners)r.prisoners.push(e);if(s&&s.owner!==e.playerRealmId){let t=e.realms[s.owner];s.owner=e.playerRealmId,s.vassalId=null,s.garrison=Math.round(s.maxGarrison*.5);let r=(e.wars||[]).find(t=>t.claimProvId===s.id&&(t.attacker===e.playerRealmId||t.defender===e.playerRealmId));r&&(r.warscore=Math.min(100,(r.warscore||0)+25),xr(e,e.playerRealmId,s.id)),xs(e,`VICTORY! Captured ${s.name} from ${t?t.name:`foes`}!${r?` (+25% Claim Warscore)`:``} (+${n.lootGold} Gold, +${n.prestigeGain} Prestige)`)}else xs(e,`VICTORY in the field against ${a?a.name:`enemy host`}! (+${n.lootGold} Gold, +${n.prestigeGain} Prestige)`);if(o&&a){let t=_s(e,a.id)[0];if(t){o.provinceId=t.id,o.x=t.x,o.y=t.y,o.path=[],o.targetProvId=null;for(let e of o.squads)e.soldiers=Math.max(4,Math.round(e.maxSoldiers*.55))}}}else{r.prestige=Math.max(0,r.prestige-35),r.ruler.stress=Math.min(100,r.ruler.stress+16);let t=_s(e,e.playerRealmId)[0];i&&t&&(i.provinceId=t.id,i.x=t.x,i.y=t.y,i.path=[],i.targetProvId=null),xs(e,`DEFEAT against ${a?a.name:`enemy host`}. Your warband regroups at ${t?t.name:`home`}.`)}e.pendingBattle=null}}(X,dx,Q.result),dx=null,ac(X),mx(`campaign`),ix(X,$)):mx(`title`)}),window.addEventListener(`resize`,()=>{ux===`battle`&&Q.resize()});var Ex=performance.now(),e5=0;function t5(e){let t=Math.min(.05,(e-Ex)/1e3);if(Ex=e,ux===`campaign`&&X){let e=nc(X,t);if(px.render(X,t),(e5+=t)>=.25&&(e5=0,ix(X,$),X.pendingEvent&&document.getElementById(`eventModal`).style.display===`none`&&bx(X.pendingEvent),X._pendingAlerts?.length))for(;X._pendingAlerts.length;)J(X._pendingAlerts.shift());e.battleTriggered&&vx(e.battleTriggered)}else ux===`battle`&&Q.render(t);requestAnimationFrame(t5)}requestAnimationFrame(t5),`serviceWorker`in navigator&&!location.search.includes(`qa=1`)&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})}),window.__cb={get mode(){return ux},get state(){return X},get battle(){return Q},get map(){return px},startCampaign:gx,startCustomCampaign:hx,startQuickSkirmish:(e=0)=>yx(s[e]||s[0]),startCampaignBattle:vx,previewMove:(e,t,n=null)=>{let r=Q.getSelectedSquad();return r?Q.beginMovePreview(r.id,e,t,n):{ok:!1}},setPreviewFacing:e=>Q.setPreviewFacing(e),confirmMove:()=>Q.confirmMove(),cancelPreview:()=>Q.cancelPreview(),previewAttack:e=>{let t=Q.getSelectedSquad();return t?Q.beginAttackPreview(t.id,e):{ok:!1}},confirmAttack:()=>Q.confirmAttack(),attackGate:e=>Q.attackGate(e||Q.selectedSquadId),worldToScreen:(e,t)=>Q.worldToScreen(e,t),openDrawer:e=>$.openDrawer(e),tickDays(e){if(!X)return;let t=X.speed;X.speed=3;for(let t=0;t<e*2;t++)nc(X,.05);X.speed=t,ix(X,$)},actions:$,aiBuildRoad:e=>X&&sc(X,e),destroyRoad:(e,t,n)=>X&&_e(X,n||X.playerRealmId,e,t),getDestroyRoadCandidates:(e,t)=>X?ge(X,e,t||X.playerRealmId):[],countActiveRoads:()=>X?function(e){let t=0;for(let n of Object.values(e.provinces))for(let e of n.neighbors)n.id<e&&t++;return t}(X):0,callAllyToWar:(e,t)=>X&&na(X,X.playerRealmId,e,t),manageFaction:(e,t)=>X&&ia(X,e,t),triggerSuccession:(e,t)=>X&&tc(X,e||X.playerRealmId,t||`natural causes`),triggerFactionCrisis:e=>{if(!X)return null;let t=aa(X,e);return t&&bx(t),t},triggerWorldEvent:e=>{if(!X)return null;let t=oa(X,e);return t&&bx(t),t},checkWorldEvents:()=>{if(!X)return null;let e=sa(X);return e&&bx(e),e},troopTypes:I,troopForge:{TROOP_TRAITS:l,FORGE_WEAPONS:d,FORGE_MOUNTS:p,FORGE_ARMORS:h,FORGE_SHIELDS:_,FORGE_HELMETS:y},grantFief:(e,t)=>X&&di(X,e,t),revokeFief:e=>X&&fi(X,e),giftVassal:e=>X&&pi(X,e),enactLaw:(e,t)=>X&&mi(X,e,t),getDemesneLimit:e=>X?ai(X,e||X.playerRealmId):0,getDirectFiefs:e=>X?ii(X,e||X.playerRealmId):[],buildFleet:(e,t)=>X&&xa(X,X.playerRealmId,e,t||`galley`),sailFleet:(e,t)=>X&&Sa(X,e,t),embarkArmy:(e,t)=>X&&Ca(X,e,t),disembarkArmy:e=>X&&wa(X,e),coastalRaid:(e,t)=>X&&Ta(X,e,t,ys),togglePortBlockade:e=>X&&Ea(X,e,ys),launchAmphibious:(e,t)=>{if(!X)return null;let n=eo(X,e,t,ys);return n.ok&&X.pendingBattle&&vx(X.pendingBattle),n},startNavalBattle:(e,t)=>{if(!X)return null;let n=no(X,e,t);return n&&vx(n),n},arrangeMarriage:(e,t)=>X&&vr(X,X.playerRealmId,e,t,ys),declareClaimWar:(e,t)=>X&&Cs(X,X.playerRealmId,e,`Claim`,t),makePeace:e=>X&&ws(X,X.playerRealmId,e),getClaims:()=>X?yr(X,X.playerRealmId):[],getBloodlines:e=>X?hr(X,e||X.playerRealmId):[],hostTournament:()=>{if(!X)return null;let e=po(X);return e.ok&&lx(X,$),e},resolveTournamentRound:e=>{if(!X)return null;let t=mo(X,e);return lx(X,$),t},concludeTournament:e=>{if(!X)return null;let t=ho(X,e);return lx(X,$),ix(X,$),Z&&ax(Z,X,$),t},hireMercenary:e=>{if(!X)return null;let t=wo(X,e,X.playerRealmId);return ix(X,$),Z&&ax(Z,X,$),t},renewMercenary:e=>X&&To(X,e,X.playerRealmId),dismissMercenary:e=>X&&Eo(X,e,X.playerRealmId),refreshHUD:()=>X&&ix(X,$),advanceDays:e=>{if(!X)return;let t=X.speed;X.speed=3,X.eventCooldown=Math.max(X.eventCooldown||0,e+15);for(let t=0;t<e;t++)X.pendingEvent=null,X.pendingBattle=null,nc(X,.051);X.speed=t,ix(X,$),Z&&ax(Z,X,$)},saveCampaign:()=>X&&ac(X),loadCampaign:oc,custom:{open:()=>ex(hx),getConfig:u8,setConfig:function(e){return K={...K,...e},e&&`short`in e&&(K.shortRaw=e.short),K={...yt(K),shortRaw:K.shortRaw},r8=Math.min(r8,K.cities.length-1),h8(),S8(),f8(),requestAnimationFrame(()=>g8()),u8()},setTab:E8,placeCityAt:_8}},window.__boot=!0;
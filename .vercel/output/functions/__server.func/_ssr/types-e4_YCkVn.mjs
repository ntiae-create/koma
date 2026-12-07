//#region node_modules/.nitro/vite/services/ssr/assets/types-e4_YCkVn.js
var STYLE_META = {
	shonen: {
		id: "shonen",
		label: "Shonen",
		jp: "少年",
		blurb: "Determinação, laços e impulso.",
		image: "shonen anime, dynamic heroic poses, determined expressive eyes, speed-line energy, vibrant saturated colors, cinematic action framing, clean manga linework",
		narrative: "Ritmo de shonen clássico: amizade, coragem e crescimento. Conflito físico sugerido, nunca sangrento. Final esperançoso.",
		colors: "vibrant saturated colors, dramatic skies, high contrast"
	},
	seinen: {
		id: "seinen",
		label: "Seinen leve",
		jp: "青年",
		blurb: "Maduro, contemplativo, humano.",
		image: "mature seinen anime, grounded faces, detailed quiet backgrounds, muted cinematic colors, contemplative mood, realistic anime proportions, refined linework",
		narrative: "Tom adulto e introspectivo, sem niilismo. Drama emocional, escolhas pesadas, violência apenas implícita.",
		colors: "muted cinematic palette, ochre, slate blue, soft grain"
	},
	shojo: {
		id: "shojo",
		label: "Shojo",
		jp: "少女",
		blurb: "Olhares, flores, sentimento.",
		image: "shojo manga, delicate linework, sparkling expressive eyes, floral motifs, soft pastel colors, emotional close-ups, elegant composition, flowing hair",
		narrative: "Foco em relações, vulnerabilidade e beleza cotidiana. Gestos pequenos carregam o plot. Romance leve permitido.",
		colors: "soft pastel colors, petal pink, window light, delicate highlights"
	},
	fantasy: {
		id: "fantasy",
		label: "Fantasy anime",
		jp: "幻想",
		blurb: "Magia, relíquias, reinos.",
		image: "fantasy anime, ornate costumes, magical particles, dramatic painted skies, lush detailed worlds, jewel-tone colors, epic cinematic scale, clean manga lines",
		narrative: "Aventura high-fantasy com maravilha e mistério. Magia visível, relíquias, juramentos. Sem horror corporal.",
		colors: "jewel tones, dusk gold, forest green, soft magical violet"
	},
	slice: {
		id: "slice",
		label: "Slice of life",
		jp: "日常",
		blurb: "O extraordinário no comum.",
		image: "slice of life anime, everyday clothing, warm indoor lighting, gentle expressions, quiet intimate moments, soft natural colors, cozy detailed interiors",
		narrative: "Vida cotidiana com calor e humor suave. Conflitos pequenos, refeições, estações, crescimento quieto.",
		colors: "warm natural light, tea tones, wood interiors, late afternoon sky"
	},
	adventure: {
		id: "adventure",
		label: "Aventura",
		jp: "冒険",
		blurb: "Estrada, ruínas, horizonte.",
		image: "adventure anime, travel landscapes, wind-blown flowing hair, ancient ruins and maps, golden hour light, sense of wonder, wide cinematic shots, clean manga lineart",
		narrative: "Viagem e descoberta. Cada página avança o mapa. Perigo atmosférico, nunca gratuito. Maravilha em primeiro plano.",
		colors: "golden hour, dusty gold, distant blue, trail green"
	}
};
var STYLE_LIST = Object.values(STYLE_META);
var IMAGE_SAFETY = "anime style, manga style, clean lines, expressive eyes, detailed, cinematic lighting, high quality, no gore, no extreme violence, no blood, no body horror, no wounds, no text, no letters, no written signs, no speech bubbles, no watermark, no signature";
var CASTS = {
	shonen: {
		a: {
			name: "Ren",
			appearance: "lean teenage swordsman, messy black hair with a red wrap, sharp amber eyes, dark travel haori, wooden practice scars none visible, determined look",
			role: "espadachim teimoso"
		},
		b: {
			name: "Aoi",
			appearance: "young mage girl, long midnight-blue hair in a high tail, bright teal eyes, cream and indigo robes, small fox-ear hood, satchel of charms",
			role: "maga itinerante"
		}
	},
	seinen: {
		a: {
			name: "Haru",
			appearance: "calm adult man, tired kind eyes, short ash hair, charcoal coat, faint stubble, composed posture",
			role: "investigador"
		},
		b: {
			name: "Sora",
			appearance: "quiet woman in her twenties, bobbed brown hair, grey-green eyes, simple knit sweater and long skirt, notebook in hand",
			role: "arquivista"
		}
	},
	shojo: {
		a: {
			name: "Hana",
			appearance: "soft-featured schoolgirl, wavy chestnut hair with a ribbon, large hazel eyes, cream cardigan, skirt, gentle blush",
			role: "protagonista"
		},
		b: {
			name: "Yuki",
			appearance: "tall boy, silver-tipped black hair, cool grey eyes that soften, school uniform slightly undone, kind mouth",
			role: "interesse e aliado"
		}
	},
	fantasy: {
		a: {
			name: "Lyra",
			appearance: "young female mage, long pale-gold hair, violet eyes, layered travel cloak over ornate teal robes, staff of living wood, luminous runes",
			role: "maga"
		},
		b: {
			name: "Takeshi",
			appearance: "young male swordsman, dark wind-swept hair, steel-blue eyes, weathered leather armor with a white cloak, slender katana sheathed",
			role: "espadachim"
		}
	},
	slice: {
		a: {
			name: "Mei",
			appearance: "gentle girl, short black hair with a clip, warm brown eyes, oversized beige sweater, backpack, shy smile",
			role: "estudante"
		},
		b: {
			name: "Jiro",
			appearance: "boy next door, tousled brown hair, round glasses, green parka, kind crooked smile, sketchbook",
			role: "amigo de infância"
		}
	},
	adventure: {
		a: {
			name: "Niko",
			appearance: "sun-kissed traveler girl, braided auburn hair, bright green eyes, scarf, practical tunic, boots dusty from the road, map case",
			role: "exploradora"
		},
		b: {
			name: "Aya",
			appearance: "reserved guide, short ink-black hair, calm dark eyes, layered traveler's coat, compass at the belt, quiet confidence",
			role: "guia"
		}
	}
};
/** Hash determinístico — o mesmo prompt sempre gera a mesma variação. */
function hashString(s) {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return Math.abs(h);
}
var NAMES_A = [
	"Ren",
	"Aiko",
	"Kaito",
	"Yuna",
	"Sora",
	"Hana",
	"Daichi",
	"Mei",
	"Riku",
	"Aya",
	"Haru",
	"Niko"
];
var NAMES_B = [
	"Aoi",
	"Takeshi",
	"Yuki",
	"Hina",
	"Kenta",
	"Sakura",
	"Renji",
	"Mio",
	"Shin",
	"Emi",
	"Kohaku",
	"Rin"
];
var HAIR = [
	"messy black hair",
	"long silver hair",
	"braided auburn hair",
	"short spiky red hair",
	"long midnight-blue hair",
	"wavy chestnut hair",
	"short ash hair",
	"long pale-gold hair",
	"tousled brown hair",
	"silver-tipped black hair",
	"short ink-black hair",
	"long dark hair"
];
/** Arquétipos detectados no prompt — o papel vem do que o usuário pediu. */
var ARCHETYPES = [
	{
		keys: [
			"maga",
			"feiticeira",
			"bruxa"
		],
		role: "maga",
		appearance: "young mage, bright eyes, layered robes with glowing runes, wooden staff"
	},
	{
		keys: [
			"mago",
			"feiticeiro",
			"bruxo"
		],
		role: "mago",
		appearance: "young mage, sharp eyes, layered robes with glowing runes, wooden staff"
	},
	{
		keys: ["espadachim", "espadachina"],
		role: "espadachim",
		appearance: "young swordsman, determined look, weathered leather armor, slender katana sheathed"
	},
	{
		keys: ["guerreiro", "guerreira"],
		role: "guerreiro",
		appearance: "strong warrior, battle-worn armor, heavy blade on the back, confident stance"
	},
	{
		keys: ["cavaleiro", "cavaleira"],
		role: "cavaleiro",
		appearance: "knight in polished armor with a tabard, sword at the belt, calm and loyal eyes"
	},
	{
		keys: [
			"ladrão",
			"ladra",
			"ladina",
			"ladino"
		],
		role: "ladrão",
		appearance: "nimble thief, hooded cloak, quick clever eyes, daggers at the belt"
	},
	{
		keys: [
			"detetive",
			"investigador",
			"investigadora"
		],
		role: "detetive",
		appearance: "calm investigator, tired kind eyes, long charcoal coat, notebook in hand"
	},
	{
		keys: ["princesa"],
		role: "princesa",
		appearance: "young princess, elegant dress, gentle regal posture, crown of small flowers"
	},
	{
		keys: ["príncipe"],
		role: "príncipe",
		appearance: "young prince, elegant coat, gentle regal posture, kind eyes"
	},
	{
		keys: ["vampiro", "vampira"],
		role: "vampiro",
		appearance: "pale vampire, crimson eyes, dark elegant coat, fangs hidden in a faint smile"
	},
	{
		keys: [
			"dragão",
			"dragoa",
			"dragonoide"
		],
		role: "dragonoide",
		appearance: "dragon-blooded warrior, small horns, scaled shoulders, ember eyes"
	},
	{
		keys: ["robô", "androide"],
		role: "robô",
		appearance: "sleek android, glowing joints, gentle mechanical face, worn traveler coat"
	},
	{
		keys: ["espiã", "espião"],
		role: "espiã",
		appearance: "discreet spy, plain clothes that hide a dozen pockets, watchful eyes"
	},
	{
		keys: ["pirata"],
		role: "pirata",
		appearance: "cheerful pirate, bandana, striped shirt, cutlass, sea wind in hair"
	},
	{
		keys: ["caçador", "caçadora"],
		role: "caçador",
		appearance: "focused hunter, fur-lined cloak, bow on the back, sharp tracking eyes"
	},
	{
		keys: [
			"clérigo",
			"clériga",
			"curandeira",
			"curandeiro"
		],
		role: "clérigo",
		appearance: "gentle cleric, white and gold robes, holy symbol glowing softly"
	},
	{
		keys: ["assassino", "assassina"],
		role: "assassino",
		appearance: "silent assassin, dark fitted clothes, masked lower face, cold precise eyes"
	},
	{
		keys: [
			"estudante",
			"aluno",
			"aluna",
			"escola",
			"colega",
			"colegas"
		],
		role: "estudante",
		appearance: "student with a backpack, school uniform, curious bright eyes"
	},
	{
		keys: [
			"biblioteca",
			"bibliotecário",
			"bibliotecária",
			"arquivista"
		],
		role: "arquivista",
		appearance: "quiet archivist, round glasses, cozy cardigan, a stack of old books under one arm"
	},
	{
		keys: [
			"explorador",
			"exploradora",
			"viajante"
		],
		role: "explorador",
		appearance: "sun-kissed traveler, scarf, practical tunic, map case at the belt"
	},
	{
		keys: ["demônio", "demônia"],
		role: "demônio",
		appearance: "cheerful demon, small curved horns, dark elegant clothes, mischievous grin"
	},
	{
		keys: ["anjo"],
		role: "anjo",
		appearance: "serene angel, soft white wings, glowing halo, gentle warm eyes"
	},
	{
		keys: ["samurai"],
		role: "samurai",
		appearance: "stoic samurai, topknot, worn kimono under armor plates, katana at the hip"
	}
];
function detectArchetypes(prompt) {
	const lower = ` ${prompt.toLowerCase()} `;
	const found = [];
	for (const at of ARCHETYPES) {
		let pos = -1;
		for (const key of at.keys) {
			const i = lower.indexOf(key);
			if (i >= 0 && (pos < 0 || i < pos)) pos = i;
		}
		if (pos >= 0) found.push({
			at,
			pos
		});
	}
	found.sort((x, y) => x.pos - y.pos);
	return found.map((f) => f.at);
}
function pickCast(prompt, style) {
	const base = CASTS[style];
	const seed = hashString(prompt);
	const detected = detectArchetypes(prompt);
	const nameA = NAMES_A[seed % NAMES_A.length];
	const nameB = NAMES_B[(seed >> 3) % NAMES_B.length];
	const hairA = HAIR[seed % HAIR.length];
	const hairB = HAIR[(seed >> 5) % HAIR.length];
	const makeChar = (name, hair, at, fallback) => {
		if (!at) return {
			...fallback,
			name
		};
		return {
			name,
			appearance: `${at.appearance}, ${hair}`,
			role: at.role
		};
	};
	return {
		a: makeChar(nameA, hairA, detected[0] ?? null, base.a),
		b: makeChar(nameB, hairB, detected.find((d) => d !== detected[0]) ?? null, base.b)
	};
}
var STOPWORDS = /* @__PURE__ */ new Set([
	"uma",
	"umas",
	"uns",
	"com",
	"para",
	"pelo",
	"pela",
	"pelos",
	"pelas",
	"num",
	"numa",
	"dum",
	"sobre",
	"entre",
	"sem",
	"quando",
	"onde",
	"como",
	"jovem",
	"jovens",
	"dois",
	"duas",
	"viajam",
	"viaja",
	"buscam",
	"busca",
	"encontram",
	"descobrem",
	"vive",
	"tenta",
	"tentam",
	"mora",
	"mais",
	"muito",
	"vai",
	"está",
	"estão",
	"tem",
	"têm",
	"cada",
	"todo",
	"toda",
	"todos",
	"todas",
	"outro",
	"outra",
	"novo",
	"nova",
	"grande",
	"pequeno",
	"pequena",
	"mundo",
	"vida",
	"tempo",
	"lugar",
	"coisa",
	"coisas"
]);
/** Palavra-tema do prompt — o que a história gira em torno (no singular). */
function themeWord(prompt) {
	return prompt.toLowerCase().replace(/[“”".,;:!?()]/g, " ").split(/\s+/).filter((w) => w.length >= 4 && !STOPWORDS.has(w)).map((w) => {
		if (w.endsWith("ões") || w.endsWith("ães")) return `${w.slice(0, -3)}ão`;
		if (w.endsWith("s") && w.length > 4) return w.slice(0, -1);
		return w;
	})[0] ?? "";
}
function titleFromPrompt(prompt, style) {
	const titles = {
		shonen: {
			title: "O Pacto do Horizonte",
			titleJP: "地平の契"
		},
		seinen: {
			title: "Arquivo das Horas Quietas",
			titleJP: "静時の記録"
		},
		shojo: {
			title: "A Carta que o Vento Trouxe",
			titleJP: "風の手紙"
		},
		fantasy: {
			title: "A Relíquia do Crepúsculo",
			titleJP: "黄昏の遺物"
		},
		slice: {
			title: "Onde o Chá Esfria Devagar",
			titleJP: "緩茶の午後"
		},
		adventure: {
			title: "O Mapa do Verso em Branco",
			titleJP: "白紙の地図"
		}
	};
	const theme = themeWord(prompt);
	if (!theme) return titles[style];
	const cap = theme.charAt(0).toUpperCase() + theme.slice(1);
	const feminine = !(/* @__PURE__ */ new Set([
		"mapa",
		"dia",
		"tema",
		"colega",
		"clima",
		"sistema",
		"problema",
		"programa",
		"fantasma",
		"planeta",
		"poeta",
		"atleta"
	])).has(theme) && (theme.endsWith("a") || theme.endsWith("ade") || theme.endsWith("ã"));
	const art = feminine ? "A" : "O";
	const artDe = feminine ? "da" : "do";
	const perdido = feminine ? "Perdida" : "Perdido";
	const esquecido = feminine ? "Esquecida" : "Esquecido";
	const ultimo = feminine ? "Última" : "Último";
	const templates = [
		`${art} ${cap} ${perdido}`,
		`${art} ${cap} ${esquecido}`,
		`O Segredo ${artDe} ${cap}`,
		`${ultimo} ${cap}`
	];
	return {
		title: templates[hashString(prompt) % templates.length],
		titleJP: titles[style].titleJP
	};
}
var BEATS = [
	(c) => ({
		visual: `wide establishing shot of the story world at dawn, atmospheric, ${c.a.name} seen small in the landscape, cinematic depth, no violence`,
		narration: "Toda jornada começa num silêncio que ainda não sabe que é o primeiro capítulo.",
		dialogues: []
	}),
	(c) => ({
		visual: `medium shot of ${c.a.name}, ${c.a.appearance}, standing in a doorway or trailhead, wind in hair, expressive eyes, hopeful and nervous`,
		narration: "",
		dialogues: [{
			speaker: c.a.name,
			text: "Se eu não for agora, esse mapa vai amarelar na gaveta.",
			emotion: "normal"
		}]
	}),
	(c) => ({
		visual: `two-shot of ${c.a.name} meeting ${c.b.name}, ${c.b.appearance}, facing each other on a stone path, soft backlight, first-meeting tension`,
		narration: "Alguém já estava no caminho. Como se o destino tivesse combinado o horário.",
		dialogues: [{
			speaker: c.b.name,
			text: "Você também veio por causa do rumor?",
			emotion: "normal"
		}, {
			speaker: c.a.name,
			text: "Vim porque não consegui dormir.",
			emotion: "normal"
		}]
	}),
	(c, prompt) => ({
		visual: `the inciting image of the story: a relic, a sealed gate, a letter, or a strange light connected to "${prompt.slice(0, 80)}", characters reacting in awe, no gore`,
		narration: "O mundo, de repente, deixa de ser só cenário.",
		dialogues: [{
			speaker: c.a.name,
			text: "Então era verdade.",
			emotion: "whisper"
		}]
	}),
	(c) => ({
		visual: `traveling shot, ${c.a.name} and ${c.b.name} walking a long road or corridor, bags and cloaks, golden hour, landscape storytelling`,
		narration: "Passos repetidos viram uma linguagem. O silêncio entre eles também.",
		dialogues: [{
			speaker: c.b.name,
			text: "Se cansar, avisa. Eu não leio mentes — só mapas.",
			emotion: "normal"
		}]
	}),
	(c) => ({
		visual: `obstacle scene: collapsed bridge, sealed door, thick mist or a guardian statue, ${c.a.name} thinking, ${c.b.name} watching the path, tense but not bloody`,
		narration: "",
		dialogues: [{
			speaker: c.a.name,
			text: "Não é o fim. É só o mundo pedindo jeito.",
			emotion: "normal"
		}, {
			speaker: c.b.name,
			text: "Então vamos dar jeito.",
			emotion: "normal"
		}]
	}),
	(c) => ({
		visual: `intimate quiet moment, campfire or lantern light, ${c.a.name} and ${c.b.name} sitting close, sharing food or a story, warm colors, gentle expressions`,
		narration: "Às vezes o tesouro é um prato quente e alguém que não vai embora.",
		dialogues: [{
			speaker: c.a.name,
			text: "Quando isso acabar… você volta para casa?",
			emotion: "whisper"
		}, {
			speaker: c.b.name,
			text: "Casa, para mim, tem sido o próximo passo.",
			emotion: "thought"
		}]
	}),
	(c) => ({
		visual: `rising threat as weather, shadow, or a sealed curse-mark in the sky, characters standing together, dramatic clouds, no gore, no monsters eating anyone`,
		narration: "O reino inteiro parece prender o fôlego.",
		dialogues: [{
			speaker: c.a.name,
			text: "Se corrermos agora, a gente se perde de nós.",
			emotion: "shout"
		}]
	}),
	(c) => ({
		visual: `confrontation without gore: ${c.a.name} raising a staff or charm of light, ${c.b.name} holding a blade in a defensive stance, glowing barrier, sparks, cinematic, no blood`,
		narration: "",
		dialogues: [{
			speaker: c.b.name,
			text: "Eu cubro. Você abre o caminho.",
			emotion: "shout"
		}, {
			speaker: c.a.name,
			text: "Juntos. Eu não vim até aqui para brilhar sozinha.",
			emotion: "normal"
		}]
	}),
	(c) => ({
		visual: `turning point: a relic awakening with gentle light, the curse mark cracking like ice, characters reaching toward it, awe, tears of relief, no horror`,
		narration: "O que estava perdido não era um objeto. Era uma promessa.",
		dialogues: [{
			speaker: c.a.name,
			text: "Eu te escuto. Pode descansar.",
			emotion: "whisper"
		}]
	}),
	(c) => ({
		visual: `aftermath, soft morning light returning to the kingdom, ${c.a.name} and ${c.b.name} standing on a high place, wind, small smiles, hopeful sky`,
		narration: "Nem todo final é um portão se fechando. Alguns são uma estrada que continua.",
		dialogues: [{
			speaker: c.b.name,
			text: "O mapa ainda tem verso em branco.",
			emotion: "normal"
		}, {
			speaker: c.a.name,
			text: "Ótimo. Eu ainda tenho pernas.",
			emotion: "normal"
		}]
	}),
	(c) => ({
		visual: `epilogue close-up of the two leads walking away into a painted horizon, backs to camera, relic now a simple charm on a necklace, peaceful, cinematic`,
		narration: "E se alguém perguntar o nome dessa história, eles vão rir e dizer: a gente ainda está escrevendo.",
		dialogues: []
	})
];
var INDEX_FOR_COUNT = {
	4: [
		0,
		3,
		8,
		10
	],
	5: [
		0,
		2,
		3,
		8,
		10
	],
	6: [
		0,
		1,
		3,
		6,
		8,
		10
	],
	7: [
		0,
		1,
		3,
		5,
		6,
		8,
		10
	],
	8: [
		0,
		1,
		2,
		3,
		5,
		7,
		8,
		10
	],
	9: [
		0,
		1,
		2,
		3,
		5,
		6,
		8,
		10,
		11
	],
	10: [
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		8,
		10,
		11
	],
	11: [
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		10,
		11
	],
	12: [
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11
	]
};
var PANEL_ALTS = {
	0: [(c) => ({
		narration: "Toda jornada começa num silêncio que ainda não sabe que é o primeiro capítulo.",
		dialogues: []
	}), (c) => ({
		narration: `O dia em que ${c.a.name} decidiu partir não parecia especial. Era só o único dia possível.`,
		dialogues: []
	})],
	1: [(c) => ({
		narration: "",
		dialogues: [{
			speaker: c.a.name,
			text: "Se eu não for agora, esse mapa vai amarelar na gaveta.",
			emotion: "normal"
		}]
	}), (c) => ({
		narration: "",
		dialogues: [{
			speaker: c.a.name,
			text: "Eu já adiei isso vezes demais. Hoje, não.",
			emotion: "shout"
		}]
	})],
	2: [(c) => ({
		narration: "Alguém já estava no caminho. Como se o destino tivesse combinado o horário.",
		dialogues: [{
			speaker: c.b.name,
			text: "Você também veio por causa do rumor?",
			emotion: "normal"
		}, {
			speaker: c.a.name,
			text: "Vim porque não consegui dormir.",
			emotion: "normal"
		}]
	}), (c) => ({
		narration: "Dois estranhos, o mesmo rumo. O caminho ficou menor de repente.",
		dialogues: [{
			speaker: c.b.name,
			text: "Não me siga. Eu não sou companhia.",
			emotion: "normal"
		}, {
			speaker: c.a.name,
			text: "Ótimo. Eu também não.",
			emotion: "thought"
		}]
	})],
	5: [(c) => ({
		narration: "",
		dialogues: [{
			speaker: c.a.name,
			text: "Não é o fim. É só o mundo pedindo jeito.",
			emotion: "normal"
		}, {
			speaker: c.b.name,
			text: "Então vamos dar jeito.",
			emotion: "normal"
		}]
	}), (c) => ({
		narration: "O obstáculo não pedia força. Pedia paciência — e eles não tinham nenhuma.",
		dialogues: [{
			speaker: c.b.name,
			text: "Tem outro caminho. Sempre tem.",
			emotion: "normal"
		}, {
			speaker: c.a.name,
			text: "Então por que a gente sempre escolhe o difícil?",
			emotion: "thought"
		}]
	})],
	6: [(c) => ({
		narration: "Às vezes o tesouro é um prato quente e alguém que não vai embora.",
		dialogues: [{
			speaker: c.a.name,
			text: "Quando isso acabar… você volta para casa?",
			emotion: "whisper"
		}, {
			speaker: c.b.name,
			text: "Casa, para mim, tem sido o próximo passo.",
			emotion: "thought"
		}]
	}), (c) => ({
		narration: "Perto do fogo, até o medo fala baixo.",
		dialogues: [{
			speaker: c.b.name,
			text: "Você confia em mim?",
			emotion: "whisper"
		}, {
			speaker: c.a.name,
			text: "Ainda não. Mas estou tentando.",
			emotion: "normal"
		}]
	})],
	9: [(c) => ({
		narration: "O que estava perdido não era um objeto. Era uma promessa.",
		dialogues: [{
			speaker: c.a.name,
			text: "Eu te escuto. Pode descansar.",
			emotion: "whisper"
		}]
	}), (c) => ({
		narration: "Naquele instante, o mundo inteiro fez silêncio para ouvir.",
		dialogues: [{
			speaker: c.a.name,
			text: "Então era isso. Era você o tempo todo.",
			emotion: "shout"
		}]
	})],
	10: [(c) => ({
		narration: "Nem todo final é um portão se fechando. Alguns são uma estrada que continua.",
		dialogues: [{
			speaker: c.b.name,
			text: "O mapa ainda tem verso em branco.",
			emotion: "normal"
		}, {
			speaker: c.a.name,
			text: "Ótimo. Eu ainda tenho pernas.",
			emotion: "normal"
		}]
	}), (c) => ({
		narration: "A manhã seguinte não pediu desculpas. Só ofereceu um céu limpo.",
		dialogues: [{
			speaker: c.a.name,
			text: "A gente conseguiu?",
			emotion: "whisper"
		}, {
			speaker: c.b.name,
			text: "Conseguimos. E ainda estamos aqui.",
			emotion: "normal"
		}]
	})]
};
function buildFallbackStory(prompt, style, panelCount) {
	const count = Math.min(12, Math.max(4, panelCount));
	const cast = pickCast(prompt, style);
	const { title, titleJP } = titleFromPrompt(prompt, style);
	const seed = hashString(prompt);
	const theme = themeWord(prompt);
	const panels = (INDEX_FOR_COUNT[count] ?? INDEX_FOR_COUNT[8]).map((i, pos) => {
		const panel = BEATS[i](cast, prompt);
		const alts = PANEL_ALTS[i];
		if (alts && alts.length > 1) {
			const alt = alts[(seed + pos) % alts.length];
			return {
				...panel,
				...alt(cast)
			};
		}
		return panel;
	});
	const meta = STYLE_META[style];
	return {
		title,
		titleJP,
		synopsis: seed % 2 === 0 ? `A partir de “${prompt.trim().slice(0, 120)}”, ${cast.a.name} e ${cast.b.name} cruzam um mundo ${meta.blurb.toLowerCase()} em busca do que foi esquecido — e descobrem que o que procuram também os procura.` : `Quando “${prompt.trim().slice(0, 100)}”, ${cast.a.name} e ${cast.b.name} percebem que nada será como antes — e que o caminho de volta passa por ${theme ? `“${theme}”` : "um lugar que não está em nenhum mapa"}.`,
		characters: [cast.a, cast.b],
		coverVisual: `cinematic manga cover of ${cast.a.name} and ${cast.b.name} standing back to back in a dramatic landscape related to "${prompt.slice(0, 70)}", wind in flowing hair, expressive eyes, ${meta.image}, no text`,
		panels
	};
}
/** Sub-estilos visuais do estúdio — cada um muda tom, paleta e enquadramento. */
var SUB_STYLES = [
	"shonen",
	"seinen",
	"shojo",
	"fantasy",
	"slice",
	"adventure"
];
//#endregion
export { buildFallbackStory as a, SUB_STYLES as i, STYLE_LIST as n, STYLE_META as r, IMAGE_SAFETY as t };

const CATEGORIES = [
  { id: "all", label: "✦ All" },
  { id: "favorites", label: "♡ Favorites" },
  { id: "recent", label: "↺ Recent" },
  { id: "kaomoji", label: "૮꒰ ˶• ༝ •˶꒱ა Kaomoji" },
  { id: "letters", label: "🔤 Aesthetic Letters" },
  { id: "hearts", label: "♡ Hearts & Stars" },
  { id: "bows", label: "🎀 Bows & Angels" },
  { id: "dividers", label: "─ Dividers" },
  { id: "music", label: "♪ Music" },
  { id: "nature", label: "🌸 Nature" },
  { id: "emojis", label: "🧸 Cute Picks" },
  { id: "combos", label: "⋆˚꩜｡ Combos" },
  { id: "smileys", label: "😀 Smileys" },
  { id: "people", label: "👋 People" },
  { id: "animals", label: "🐰 Animals" },
  { id: "food", label: "🍓 Food" },
  { id: "travel", label: "✈️ Travel" },
  { id: "activities", label: "⚽ Activities" },
  { id: "objects", label: "💡 Objects" },
  { id: "symbols", label: "🔣 Symbols" },
  { id: "flags", label: "🏳️ Flags" }
];

const RAW_ITEMS = {
  kaomoji: [
    ["૮꒰ ˶• ༝ •˶꒱ა ♡", "Bunny heart", "bunny rabbit cute heart"],
    ["(˶ᵔ ᵕ ᵔ˶)", "Happy blush", "happy smile blush cute"],
    ["⸜(｡˃ ᵕ ˂ )⸝♡", "Excited love", "excited happy love"],
    ["(˶>⩊<˶)", "Big smile", "happy grin cute"],
    ["૮₍ ˃ ⤙ ˂ ₎ა", "Tiny pout", "pout cute bunny"],
    ["૮₍ ´ ꒳ `₎ა", "Soft smile", "soft happy bunny"],
    ["(╥﹏╥)", "Crying", "sad cry tears"],
    ["(˶˃ ᵕ ˂˶)", "Sweet smile", "sweet happy blush"],
    ["𐔌՞ ܸ.ˬ.ܸ՞𐦯", "Shy face", "shy cute face"],
    ["(˵◝ ⩊ ◜˵マ", "Cheerful wave", "wave happy cute"],
    ["꒰১ ໒꒱", "Angel wings", "angel wings cute"],
    ["( -_•)ᡕᠵデᡁ᠊╾━💥", "Action pose", "cool action game"],
    ["⚞^. .^⚟", "Cat face", "cat kitty face"],
    ["₍^. .^₎⟆", "Kitty wave", "cat kitty cute"],
    ["≽^• ˕ • ྀི≼", "Cat sparkle", "cat kitty sparkle"],
    ["𓃠", "Cat silhouette", "cat kitty animal"],
    ["(˶ᵔ ᵕ ᵔ˶) ♡", "Love smile", "love happy heart"],
    ["૮₍ ˶ᵔ ᵕ ᵔ˶ ₎ა", "Bunny smile", "bunny happy cute"],
    ["(づ ᴗ _ᴗ)づ♡", "Hug", "hug love cute"],
    ["(˶ˆ꒳ˆ˵)", "Joyful", "joy happy cute"]
  ],
  hearts: [
    ["♡", "White heart", "heart love white"],
    ["♥︎", "Black heart", "heart love black"],
    ["ᥫ᭡", "Heart flourish", "heart love aesthetic"],
    ["ꨄ︎", "Heart symbol", "heart love"],
    ["❤︎", "Classic heart", "heart love red"],
    ["💗⃝", "Circled pink heart", "heart pink love"],
    ["⋆˚꩜｡", "Sparkle swirl", "star sparkle swirl"],
    ["✮⋆˙", "Star trail", "star sparkle"],
    ["★", "Star", "star black"],
    ["☆", "Outline star", "star white"],
    ["✩°｡", "Tiny star", "star sparkle"],
    ["⋆˙⟡", "Sparkle dots", "star sparkle"],
    ["˚˖𓍢ִ໋", "Dreamy sparkle", "sparkle dream"],
    ["✧˚.", "Sparkle trail", "sparkle star"],
    ["⋆.˚✮", "Star cluster", "star sparkle"],
    ["𖤐", "Pentagram star", "star symbol"],
    ["⚝", "Star outline", "star symbol"],
    ["✦", "Four-point star", "star sparkle"],
    ["⟡", "Diamond sparkle", "sparkle diamond"],
    ["⋆꙳•❅‧*₊⋆", "Winter sparkle", "snow star winter"]
  ],
  bows: [
    ["🎀", "Ribbon bow", "bow ribbon pink"],
    ["𐙚", "Bow symbol", "bow ribbon aesthetic"],
    ["𝜗𝜚", "Bow flourish", "bow ribbon aesthetic"],
    ["୨ৎ", "Bow divider mark", "bow ribbon"],
    ["౨ৎ", "Tiny bow", "bow ribbon"],
    ["˚.🎀༘⋆", "Bow sparkle", "bow ribbon star"],
    ["𓍯𓂃", "Ribbon trail", "ribbon bow trail"],
    ["꧁⎝ 𓆩༺✧༻𓆪 ⎠꧂", "Royal frame", "royal frame angel"],
    ["𓆩♡𓆪", "Angel heart", "angel wings heart"],
    ["🪽", "Wing", "angel wing"],
    ["ִֶָ. ..𓂃 ࣪ ִֶָ🪽་༘࿐", "Angel trail", "angel wing dreamy"],
    ["˚₊‧꒰ა 𝒜𝓃𝑔ℯ𝓁 ໒꒱ ‧₊˚", "Angel text", "angel name text"],
    ["𐙚⋆", "Bow star", "bow star"],
    ["⋆.𐙚 ̊", "Bow sparkle mark", "bow sparkle"],
    ["𓍼", "Ribbon curl", "ribbon curl"],
    ["🎀ིྀ", "Soft bow", "bow ribbon soft"],
    ["🧸ྀི", "Teddy soft", "teddy bear cute"],
    ["🩰", "Ballet shoes", "ballet pink shoes"],
    ["🦢", "Swan", "swan angel white"],
    ["🪞", "Mirror", "mirror vanity"]
  ],
  dividers: [
    ["────୨ৎ────", "Bow divider", "divider line bow"],
    ["─── ⋆⋅☆⋅⋆ ──", "Star divider", "divider line star"],
    ["˚˖𓍢ִ໋🌷͙֒✧˚.🎀༘⋆", "Tulip bow divider", "divider tulip bow"],
    ["𓇼 ⋆.˚ 𓆉 𓆝 𓆡⋆.˚ 𓇼", "Ocean divider", "divider ocean fish"],
    ["°❀⋆.ೃ࿔*:･°❀⋆.ೃ࿔*:･", "Flower divider", "divider flower"],
    [". ݁₊ ⊹ . ݁˖ . ݁", "Dot divider", "divider dots sparkle"],
    ["⊹ ࣪ ˖", "Sparkle divider", "divider sparkle"],
    ["✿", "Flower mark", "flower divider"],
    ["❀", "Blossom mark", "flower blossom"],
    ["𓂃˖˳·˖ ִֶָ ⋆🪷⋆ ִֶָ˖·˳˖𓂃 ִֶָ", "Lotus divider", "divider lotus"],
    ["⏔⏔⏔ ꒰ ᧔ෆ᧓ ꒱ ⏔⏔⏔", "Heart line", "divider heart line"],
    ["﹌﹌﹌﹌﹌﹌﹌﹌", "Wavy line", "divider wave line"],
    ["───────", "Simple line", "divider line"],
    ["╰┈➤", "Arrow trail", "arrow divider"],
    ["⋆⭒˚.⋆🪐 ⋆⭒˚.⋆", "Planet divider", "divider planet space"],
    ["𖦹 ׂ 𓈒 🥞 ／ ⋆ ۪", "Swirl divider", "divider swirl"],
    ["✦•┈๑⋅⋯ ⋯⋅๑┈•✦", "Sparkle line", "divider sparkle line"],
    ["⊹₊˚‧︵‿₊୨ᰔ୧₊‿︵‧˚₊⊹", "Heart wave divider", "divider heart wave"],
    ["── ⋆⋅𖤓⋅⋆ ──", "Sun divider", "divider sun star"],
    ["𓆝 𓆟 𓆞 𓆝 𓆟", "Fish divider", "divider fish ocean"]
  ],
  music: [
    ["𝄞", "Treble clef", "music note clef"],
    ["♪", "Music note", "music note"],
    ["♫", "Music notes", "music notes"],
    ["🎧ྀི", "Headphones", "music headphones"],
    ["⋆.˚✮🎧✮˚.⋆", "Headphone sparkle", "music headphones star"],
    ["▶︎ •၊၊||၊|။||||| 0:10", "Song player", "music player song"],
    ["▶︎ •၊၊||၊|။||||| 0:30", "Long song player", "music player song"],
    ["🎧ྀི♪⋆.✮", "Music sparkle", "music headphones note"],
    ["𝄞⨾𓍢ִ໋", "Clef trail", "music clef trail"],
    ["🎵", "Musical note", "music note"],
    ["🎶", "Musical notes", "music notes"],
    ["💿", "Disc", "music cd disc"],
    ["📻", "Radio", "music radio"],
    ["🎤", "Microphone", "music sing microphone"],
    ["🎹", "Piano", "music piano keyboard"],
    ["🎸", "Guitar", "music guitar"],
    ["🎻", "Violin", "music violin"],
    ["🪩", "Disco ball", "music disco party"],
    ["🎼", "Sheet music", "music score"],
    ["𝄢", "Bass clef", "music bass clef"]
  ],
  nature: [
    ["🌸", "Cherry blossom", "flower sakura pink nature"],
    ["🌷", "Tulip", "flower tulip nature"],
    ["🪷", "Lotus", "flower lotus nature"],
    ["🌿", "Herb leaves", "leaf green nature"],
    ["☘︎", "Clover", "clover leaf luck nature"],
    ["🍓", "Strawberry", "fruit strawberry nature"],
    ["🍒", "Cherries", "fruit cherry nature"],
    ["🦋", "Butterfly", "butterfly nature"],
    ["🐇", "Rabbit", "bunny rabbit animal nature"],
    ["🐰", "Bunny face", "bunny rabbit animal"],
    ["🧸", "Teddy bear", "teddy bear cute"],
    ["🪼", "Jellyfish", "jellyfish ocean nature"],
    ["🫧", "Bubbles", "bubbles ocean"],
    ["🌙", "Moon", "moon night nature"],
    ["☁︎", "Cloud", "cloud sky nature"],
    ["❄︎", "Snowflake", "snow winter nature"],
    ["☃︎", "Snowman", "snow winter nature"],
    ["🌊", "Wave", "ocean wave nature"],
    ["🐚", "Shell", "shell ocean nature"],
    ["🌱", "Sprout", "plant sprout nature"]
  ],
  emojis: [
    ["🥹", "Holding tears", "sad cute tears emoji"],
    ["🫶🏻", "Heart hands", "love hands heart emoji"],
    ["💗", "Growing heart", "heart pink love emoji"],
    ["🩷", "Pink heart", "heart pink emoji"],
    ["🤍", "White heart emoji", "heart white emoji"],
    ["🖤", "Black heart emoji", "heart black emoji"],
    ["✨", "Sparkles", "sparkle star emoji"],
    ["💫", "Dizzy star", "star sparkle emoji"],
    ["🍥", "Fish cake swirl", "swirl cute emoji"],
    ["🧁", "Cupcake", "cake sweet emoji"],
    ["🍰", "Cake slice", "cake sweet emoji"],
    ["☕︎", "Coffee cup", "coffee drink emoji"],
    ["🧋", "Bubble tea", "boba tea drink emoji"],
    ["📷", "Camera", "camera photo emoji"],
    ["💌", "Love letter", "letter love emoji"],
    ["🔮", "Crystal ball", "magic crystal emoji"],
    ["🧿", "Evil eye", "evil eye protection emoji"],
    ["🪐", "Planet", "planet space emoji"],
    ["🌕", "Full moon", "moon night emoji"],
    ["🎄", "Christmas tree", "christmas tree emoji"]
  ],
  combos: [
    ["⋆. 𐙚˚࿔ 𝐧𝐚𝐦𝐞 𝜗𝜚˚⋆", "Name combo", "name bow combo"],
    ["˚˖𓍢ִ໋🦢˚", "Swan dream", "swan dream combo"],
    ["🖤⃝🦋𓍯𓂃𓏧♡", "Butterfly heart", "butterfly heart combo"],
    ["˚₊‧꒰ა 𝒜𝓃𝑔ℯ𝓁 ໒꒱ ‧₊˚", "Angel combo", "angel combo name"],
    ["🧸ྀི", "Teddy combo", "teddy cute combo"],
    ["🪼⋆｡𖦹°🫧⋆.ೃ࿔*:･", "Jellyfish bubbles", "jellyfish bubbles combo"],
    ["⋆˚꩜｡, ✮⋆˙, 𑣲⋆, ────୨ৎ────, ❤︎", "Sparkle set", "sparkle bow heart set"],
    ["𓇼 ⋆.˚ 𓆉 𓆝 𓆡⋆.˚ 𓇼", "Ocean combo", "ocean fish combo"],
    ["˚.🎀༘⋆", "Bow combo", "bow star combo"],
    ["𐙚⋆", "Tiny bow combo", "bow star combo"],
    ["૮꒰ ˶• ༝ •˶꒱ა ♡", "Bunny love combo", "bunny heart combo"],
    ["≽^• ˕ • ྀི≼ᥫ᭡", "Cat heart combo", "cat heart combo"],
    ["🎧ྀི♪⋆.✮", "Music combo", "music headphones combo"],
    ["🌸⃝⎯๛ᯓᡣ𐭩", "Blossom combo", "flower blossom combo"],
    ["𓂃˖˳·˖ ִֶָ ⋆🌷͙⋆ ִֶָ˖·˳˖𓂃 ִֶָ", "Tulip combo", "tulip flower combo"],
    ["⋆⭒˚.⋆🪐 ⋆⭒˚.⋆", "Planet combo", "planet space combo"],
    ["💕⃝🕊️ 💕⃝🕊️🥀", "Dove hearts", "dove heart rose combo"],
    ["𖧷₊˚˖𓍢ִ🍓✧˚.🎀༘⋆ﾟ＊", "Strawberry bow", "strawberry bow combo"],
    ["⋆｡‧˚ʚ🧸ɞ˚‧｡⋆", "Teddy sparkle", "teddy sparkle combo"],
    ["𓆩❤︎𓆪", "Winged heart", "angel heart combo"]
  ]
};

const NAME_TEMPLATES = [
  "⋆. 𐙚˚࿔ {name} 𝜗𝜚˚⋆",
  "˚₊‧꒰ა {name} ໒꒱ ‧₊˚",
  "⋆˚꩜｡ {name} ✮⋆˙",
  "𓆩♡𓆪 {name} 𓆩♡𓆪",
  "🎀 {name} 🎀",
  "૮꒰ ˶• ༝ •˶꒱ა {name} ♡",
  "≽^• ˕ • ྀི≼ {name} ᥫ᭡",
  "˚˖𓍢ִ໋🌷͙֒ {name} ✧˚.🎀༘⋆",
  "── ⋆⋅☆⋅⋆ ── {name} ── ⋆⋅☆⋅⋆ ──",
  "🎧ྀི♪⋆.✮ {name} ⋆.✮♪🎧ྀི",
  "𓇼 ⋆.˚ {name} ⋆.˚ 𓇼",
  "🪼⋆｡𖦹° {name} 🫧⋆.ೃ࿔*:･",
  "「 ✦ {name} ✦ 」",
  "꒰১ {name} ໒꒱",
  "⋆.˚✮ {name} ✮˚.⋆",
  "♡ {name} ♡",
  "🌸 {name} 🌸",
  "🧸ྀི {name} 🧸ྀི",
  "⋆⭒˚.⋆ {name} ⋆⭒˚.⋆",
  "˚.🎀༘⋆ {name} ⋆༘🎀.˚",
  "𐙚 {name} 𝜗𝜚",
  "✧˚. {name} .˚✧",
  "🪽 {name} 🪽",
  "⋆꙳•❅‧*₊⋆ {name} ⋆₊*‧❅•꙳⋆"
];

// Aesthetic alphabet: fancy letter styles, full sets and single letters.
const ALPHABET_UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const ALPHABET_LOWER = "abcdefghijklmnopqrstuvwxyz";
const ALPHABET_DIGITS = "0123456789";
const alphabetFromRange = (base, alphabet, exceptions = {}) =>
  [...alphabet].map((ch, i) => exceptions[ch] || String.fromCodePoint(base + i));
const LETTER_STYLES = [
  { name: "Bold Serif", upper: alphabetFromRange(0x1d400, ALPHABET_UPPER), lower: alphabetFromRange(0x1d41a, ALPHABET_LOWER), digits: alphabetFromRange(0x1d7ce, ALPHABET_DIGITS) },
  { name: "Italic Serif", upper: alphabetFromRange(0x1d434, ALPHABET_UPPER), lower: alphabetFromRange(0x1d44e, ALPHABET_LOWER, { h: "ℎ" }) },
  { name: "Bold Italic", upper: alphabetFromRange(0x1d468, ALPHABET_UPPER), lower: alphabetFromRange(0x1d482, ALPHABET_LOWER) },
  {
    name: "Script Cursive",
    upper: alphabetFromRange(0x1d49c, ALPHABET_UPPER, { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ" }),
    lower: alphabetFromRange(0x1d4b6, ALPHABET_LOWER, { e: "ℯ", g: "ℊ", o: "ℴ" })
  },
  { name: "Bold Script", upper: alphabetFromRange(0x1d4d0, ALPHABET_UPPER), lower: alphabetFromRange(0x1d4ea, ALPHABET_LOWER) },
  {
    name: "Fraktur Gothic",
    upper: alphabetFromRange(0x1d504, ALPHABET_UPPER, { C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ" }),
    lower: alphabetFromRange(0x1d51e, ALPHABET_LOWER)
  },
  { name: "Bold Fraktur", upper: alphabetFromRange(0x1d56c, ALPHABET_UPPER), lower: alphabetFromRange(0x1d586, ALPHABET_LOWER) },
  {
    name: "Double Struck Outline",
    upper: alphabetFromRange(0x1d538, ALPHABET_UPPER, { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" }),
    lower: alphabetFromRange(0x1d552, ALPHABET_LOWER),
    digits: alphabetFromRange(0x1d7d8, ALPHABET_DIGITS)
  },
  { name: "Sans Serif", upper: alphabetFromRange(0x1d5a0, ALPHABET_UPPER), lower: alphabetFromRange(0x1d5ba, ALPHABET_LOWER), digits: alphabetFromRange(0x1d7e2, ALPHABET_DIGITS) },
  { name: "Sans Bold", upper: alphabetFromRange(0x1d5d4, ALPHABET_UPPER), lower: alphabetFromRange(0x1d5ee, ALPHABET_LOWER), digits: alphabetFromRange(0x1d7ec, ALPHABET_DIGITS) },
  { name: "Sans Italic", upper: alphabetFromRange(0x1d608, ALPHABET_UPPER), lower: alphabetFromRange(0x1d622, ALPHABET_LOWER) },
  { name: "Sans Bold Italic", upper: alphabetFromRange(0x1d63c, ALPHABET_UPPER), lower: alphabetFromRange(0x1d656, ALPHABET_LOWER) },
  { name: "Monospace Typewriter", upper: alphabetFromRange(0x1d670, ALPHABET_UPPER), lower: alphabetFromRange(0x1d68a, ALPHABET_LOWER), digits: alphabetFromRange(0x1d7f6, ALPHABET_DIGITS) },
  {
    name: "Circled Bubble",
    upper: alphabetFromRange(0x24b6, ALPHABET_UPPER),
    lower: alphabetFromRange(0x24d0, ALPHABET_LOWER),
    digits: ["⓪", ...alphabetFromRange(0x2460, "123456789")]
  },
  { name: "Fullwidth Wide", upper: alphabetFromRange(0xff21, ALPHABET_UPPER), lower: alphabetFromRange(0xff41, ALPHABET_LOWER), digits: alphabetFromRange(0xff10, ALPHABET_DIGITS) },
  { name: "Squared", upper: alphabetFromRange(0x1f130, ALPHABET_UPPER) },
  { name: "Negative Squared", upper: alphabetFromRange(0x1f170, ALPHABET_UPPER) },
  { name: "Regional Indicator Flag", upper: alphabetFromRange(0x1f1e6, ALPHABET_UPPER) },
  { name: "Parenthesized", lower: alphabetFromRange(0x249c, ALPHABET_LOWER), digits: alphabetFromRange(0x2474, "123456789") },
  { name: "Small Caps", lower: [..."ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘꞯʀꜱᴛᴜᴠᴡxʏᴢ"] },
  {
    name: "Superscript Tiny",
    upper: [...ALPHABET_UPPER].map((ch) => ({ A: "ᴬ", B: "ᴮ", D: "ᴰ", E: "ᴱ", G: "ᴳ", H: "ᴴ", I: "ᴵ", J: "ᴶ", K: "ᴷ", L: "ᴸ", M: "ᴹ", N: "ᴺ", O: "ᴼ", P: "ᴾ", R: "ᴿ", T: "ᵀ", U: "ᵁ", V: "ⱽ", W: "ᵂ" }[ch] || ch)),
    lower: [..."ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻ"],
    digits: [..."⁰¹²³⁴⁵⁶⁷⁸⁹"]
  },
  {
    name: "Subscript Tiny",
    lower: [...ALPHABET_LOWER].map((ch) => ({ a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ" }[ch] || ch)),
    digits: [..."₀₁₂₃₄₅₆₇₈₉"]
  },
  {
    name: "Upside Down",
    upper: [..."∀ᙠƆᗡƎℲ⅁HIſʞ⅃WNOԀΌᴚS⊥∩ΛMX⅄Z"],
    lower: [..."ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz"],
    digits: [..."0ƖᄅƐㄣϛ9ㄥ86"]
  },
  { name: "Love Heart", upper: [...ALPHABET_UPPER].map((ch) => `${ch}♡`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}♡`), digits: [...ALPHABET_DIGITS].map((ch) => `${ch}♡`) },
  { name: "Script Love", upper: alphabetFromRange(0x1d4d0, ALPHABET_UPPER).map((ch) => `${ch}♡`), lower: alphabetFromRange(0x1d4ea, ALPHABET_LOWER).map((ch) => `${ch}♡`) },
  { name: "Pink Love", upper: [...ALPHABET_UPPER].map((ch) => `${ch}🩷`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}🩷`) },
  { name: "Sparkle Star", upper: [...ALPHABET_UPPER].map((ch) => `${ch}✦`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}✦`), digits: [...ALPHABET_DIGITS].map((ch) => `${ch}✦`) },
  { name: "Flower Cute", upper: [...ALPHABET_UPPER].map((ch) => `${ch}❀`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}❀`) },
  { name: "Bow Ribbon", upper: [...ALPHABET_UPPER].map((ch) => `${ch}୨ৎ`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}୨ৎ`) },
  { name: "Crown Royal", upper: [...ALPHABET_UPPER].map((ch) => `${ch}♛`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}♛`) },
  { name: "Black Bubble", upper: alphabetFromRange(0x1f150, ALPHABET_UPPER) },
  { name: "Dotted Circle", upper: [...ALPHABET_UPPER].map((ch) => `${ch}⃝`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}⃝`), digits: [...ALPHABET_DIGITS].map((ch) => `${ch}⃝`) },
  { name: "Underline", upper: [...ALPHABET_UPPER].map((ch) => `${ch}̲`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}̲`), digits: [...ALPHABET_DIGITS].map((ch) => `${ch}̲`) },
  { name: "Double Underline", upper: [...ALPHABET_UPPER].map((ch) => `${ch}̳`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}̳`) },
  { name: "Strikethrough", upper: [...ALPHABET_UPPER].map((ch) => `${ch}̶`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}̶`) },
  { name: "Wavy Line", upper: [...ALPHABET_UPPER].map((ch) => `${ch}̴`), lower: [...ALPHABET_LOWER].map((ch) => `${ch}̴`) },
  { name: "Angel Wing", upper: [...ALPHABET_UPPER].map((ch) => `𓆩${ch}𓆪`), lower: [...ALPHABET_LOWER].map((ch) => `𓆩${ch}𓆪`) }
];


const BANGLA_VOWELS = [..."অআইঈউঊঋএঐওঔ"];
const BANGLA_CONSONANTS = ["ক","খ","গ","ঘ","ঙ","চ","ছ","জ","ঝ","ঞ","ট","ঠ","ড","ঢ","ণ","ত","থ","দ","ধ","ন","প","ফ","ব","ভ","ম","য","র","ল","শ","ষ","স","হ","ড়","ঢ়","য়","ৎ","ং","ঃ","ঁ"];
const BANGLA_DIGITS = [..."০১২৩৪৫৬৭৮৯"];
const BANGLA_WORDS = ["ভালোবাসা","স্বপ্ন","চাঁদ","ফুল","মেঘ","বৃষ্টি","প্রজাপতি","জোনাকি","শিশির","কবিতা","মায়া","আলো","নদী","আকাশ","তারা","হৃদয়","স্মৃতি","বসন্ত","শরৎ","পাখি","মিষ্টি","সুন্দর","আদর","হাসি"];
const GREEK_STYLES = [
  { name: "Greek Bold", upper: [..."𝚨𝚩𝚪𝚫𝚬𝚭𝚮𝚯𝚰𝚱𝚲𝚳𝚴𝚵𝚶𝚷𝚸𝚺𝚻𝚼𝚽𝚾𝚿𝛀"], lower: [..."𝛂𝛃𝛄𝛅𝛆𝛇𝛈𝛉𝛊𝛋𝛌𝛍𝛎𝛏𝛐𝛑𝛒𝛓𝛔𝛕𝛖𝛗𝛘𝛙𝛚"] },
  { name: "Greek Italic", upper: [..."𝛢𝛣𝛤𝛥𝛦𝛧𝛨𝛩𝛪𝛫𝛬𝛭𝛮𝛯𝛰𝛱𝛲𝛴𝛵𝛶𝛷𝛸𝛹𝛺"], lower: [..."𝛼𝛽𝛾𝛿𝜀𝜁𝜂𝜃𝜄𝜅𝜆𝜇𝜈𝜉𝜊𝜋𝜌𝜍𝜎𝜏𝜐𝜑𝜒𝜓𝜔"] },
  { name: "Greek Bold Italic", upper: [..."𝜜𝜝𝜞𝜟𝜠𝜡𝜢𝜣𝜤𝜥𝜦𝜧𝜨𝜩𝜪𝜫𝜬𝜮𝜯𝜰𝜱𝜲𝜳𝜴"], lower: [..."𝜶𝜷𝜸𝜹𝜺𝜻𝜼𝜽𝜾𝜿𝝀𝝁𝝂𝝃𝝄𝝅𝝆𝝇𝝈𝝉𝝊𝝋𝝌𝝍𝝎"] },
  { name: "Greek Sans Bold", upper: [..."𝝖𝝗𝝘𝝙𝝚𝝛𝝜𝝝𝝞𝝟𝝠𝝡𝝢𝝣𝝤𝝥𝝦𝝨𝝩𝝪𝝫𝝬𝝭𝝮"], lower: [..."𝝰𝝱𝝲𝝳𝝴𝝵𝝶𝝷𝝸𝝹𝝺𝝻𝝼𝝽𝝾𝝿𝞀𝞁𝞂𝞃𝞄𝞅𝞆𝞇𝞈"] },
  { name: "Greek Sans Bold Italic", upper: [..."𝞐𝞑𝞒𝞓𝞔𝞕𝞖𝞗𝞘𝞙𝞚𝞛𝞜𝞝𝞞𝞟𝞠𝞢𝞣𝞤𝞥𝞦𝞧𝞨"], lower: [..."𝞪𝞫𝞬𝞭𝞮𝞯𝞰𝞱𝞲𝞳𝞴𝞵𝞶𝞷𝞸𝞹𝞺𝞻𝞼𝞽𝞾𝞿𝟀𝟁𝟂"] }
];
const JAPANESE_HIRAGANA = [..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"];
const JAPANESE_KATAKANA = [..."アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン"];
const JAPANESE_HALFWIDTH = [..."ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜｦﾝ"];
const JAPANESE_KANJI = [
  ["愛","love"],["夢","dream"],["星","star"],["月","moon"],["花","flower"],["雪","snow"],
  ["心","heart"],["空","sky"],["海","sea"],["森","forest"],["桜","sakura"],["光","light"],
  ["風","wind"],["雨","rain"],["虹","rainbow"],["蝶","butterfly"],["猫","cat"],["兎","rabbit"],
  ["鳥","bird"],["魚","fish"],["雲","cloud"],["山","mountain"],["川","river"],["春","spring"],
  ["夏","summer"],["秋","autumn"],["冬","winter"],["夜","night"],["朝","morning"],["夕","evening"],
  ["姫","princess"],["王子","prince"],["魔法","magic"],["天使","angel"],["妖精","fairy"],["宝石","jewel"]
];
const JAPANESE_SYMBOLS = [..."〒〓〄々〆〇〰〽〻〼〾〿ゝゞヽヾ゛゜"];


const KOREAN_JAMO = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎㅏㅐㅑㅒㅓㅔㅕㅖㅗㅛㅜㅠㅡㅢㅣ"];
const KOREAN_SYLLABLES = [..."가나다라마바사아자차카타파하갸냐댜랴먀뱌샤야쟈챠캬탸퍄햐거너더러머버서어저처커터퍼허겨녀뎌려며벼셔여져쳐켜텨펴혀고노도로모보소오조초코토포호교뇨됴료묘뵤쇼요죠쵸쿄툐표효구누두루무부수우주추쿠투푸후규뉴듀류뮤뷰슈유쥬츄큐튜퓨휴그느드르므브스으즈츠크트프흐기니디리미비시이지치키티피히"];
const KOREAN_CIRCLED = [..."㉠㉡㉢㉣㉤㉥㉦㉧㉨㉩㉪㉫㉬㉭㉮㉯㉰㉱㉲㉳㉴㉵㉶㉷㉸㉹㉺㉻"];
const CHINESE_HANZI = [
  ["爱","love"],["梦","dream"],["星","star"],["月","moon"],["花","flower"],["雪","snow"],
  ["心","heart"],["空","sky"],["海","sea"],["森","forest"],["光","light"],["风","wind"],
  ["雨","rain"],["虹","rainbow"],["蝶","butterfly"],["猫","cat"],["兔","rabbit"],["鸟","bird"],
  ["云","cloud"],["山","mountain"],["川","river"],["春","spring"],["夏","summer"],["秋","autumn"],
  ["冬","winter"],["夜","night"],["晨","morning"],["夕","evening"],["公主","princess"],["王子","prince"],
  ["魔法","magic"],["天使","angel"],["精灵","fairy"],["宝石","jewel"],["樱","sakura"],["桃","peach"],
  ["莲","lotus"],["兰","orchid"],["梅","plum"],["竹","bamboo"],["茶","tea"],["诗","poem"],
  ["歌","song"],["舞","dance"],["笑","smile"],["甜","sweet"],["可爱","cute"],["美丽","beautiful"],
  ["幸福","happiness"],["幸运","lucky"],["永恒","eternity"],["自由","freedom"],["勇气","courage"],["希望","hope"]
];
const MATH_SYMBOLS = [..."∑∏∫∬∭∮∯∰∂∇∆∞√∛∜∝∅∈∉∋∌⊂⊃⊆⊇⊄⊅∪∩∧∨¬⇒⇔→←↔↦∀∃∄∴∵∶∷∼∽≃≅≈≉≠≡≢≤≥≦≧≪≫⊕⊗⊖⊘⊙⊚⊛⊜⊝⊥∥∦∠∡∢⊿πθλφψΩαβγδεζηικμνξρστυχω±×÷·•∘°′″‴∕∖∣∤∔∸∹∺∻≀≁≂≄≅≆≇≊≋≌≍≎≏≐≑≒≓≔≕≖≗≘≙≚≛≜≝≞≟≠≤≥≦≧≨≩≪≫≬≭≮≯≰≱≲≳≴≵≶≷≸≹≺≻≼≽≾≿⊀⊁⊂⊃⊄⊅⊆⊇⊈⊉⊊⊋⊌⊍⊎⊏⊐⊑⊒⊓⊔⊕⊖⊗⊘⊙⊚⊛⊜⊝⊞⊟⊠⊡⊢⊣⊤⊥⊦⊧⊨⊩⊪⊫⊬⊭⊮⊯⊰⊱⊲⊳⊴⊵⊶⊷⊸⊹⊺⊻⊼⊽⊾⊿⋀⋁⋂⋃⋄⋅⋆⋇⋈⋉⋊⋋⋌⋍⋎⋏⋐⋑⋒⋓⋔⋕⋖⋗⋘⋙⋚⋛⋜⋝⋞⋟⋠⋡⋢⋣⋤⋥⋦⋧⋨⋩⋪⋫⋬⋭⋮⋯⋰⋱⋲⋳⋴⋵⋶⋷⋸⋹⋺⋻⋼⋽⋾⋿"];
const MATH_FRACTIONS = [..."½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞⅐⅑⅒↉"];
const MATH_SIGNS = ["＋","－","×","÷","＝","≠","≈","≤","≥","∞","√","π","∑","∫","∂","∇","∆","∈","∉","⊂","∪","∩","∀","∃","⇒","⇔","∴","∵","∝","∠","⊥","∥","⊕","⊗","°","%","‰","∅","⊆","⊇"];

function buildGeneratedItems() {
  const generated = { kaomoji: [], hearts: [], dividers: [], combos: [], letters: [], symbols: [] };

  const extraKaomoji = [
    "(˶ᵔ ᵕ ᵔ˶)♡", "(˵ •̀ ᴗ - ˵ ) ✧", "(˶˃𐃷˂˶)", "(˶ˆᗜˆ˵)", "(˶ᵔᗜᵔ˶)",
    "(˶˃ ᵕ ˂˶) .ᐟ.ᐟ", "(˶ᵔ ᵕ ᵔ˶) ‹𝟹", "(˶˃⤙˂˶)", "(˶˃ ᵕ ˂˶)♡", "(˶ᵔ ᵕ ᵔ˶)✧",
    "૮꒰ྀི ˶• ༝ •˶꒱ྀིა", "૮₍ ˶• ༝ •˶ ₎ა", "૮꒰ ˶ᵔ ᵕ ᵔ˶ ꒱ა", "૮₍˶ᵔ ᵕ ᵔ˶₎ა",
    "(˶˃𐃷˂˶)♡", "(˶ᵔᗜᵔ˶)♡", "(˶˃ ᵕ ˂˶)✿", "(˶ᵔ ᵕ ᵔ˶)🎀", "(˶˃ ᵕ ˂˶)🌸",
    "₍ᐢ. ̫.ᐢ₎", "₍ᐢ- ̫-ᐢ₎", "ᐢ. ̫.ᐢ", "(˶˃𐃷˂˶)✧", "(˶ᵔ ᵕ ᵔ˶)⋆",
    "(˶˃ ᵕ ˂˶)⋆.˚", "(˶ᵔᗜᵔ˶)✿", "(˶˃𐃷˂˶)🎀", "(˶ᵔ ᵕ ᵔ˶)🌷", "(˶˃ ᵕ ˂˶)🧸",
    "(˶ᵔ ᵕ ᵔ˶)🪽"
  ];
  extraKaomoji.forEach((value) => generated.kaomoji.push([value, "Cute kaomoji", "kaomoji cute face blush happy"]));

  const extraSymbols = "♡ ♥ ❥ ❦ ❧ ღ ۵ ᥫ᭡ ꨄ︎ ✦ ✧ ✩ ✪ ✫ ✬ ✭ ✮ ✯ ✰ ★ ☆ ⍟ ⍣ ⍤ ⍥ ⍨ ⍩ ⍪ ⍫ ⍬ ⍭ ⍮ ⍯ ⍰ ⍱ ⍲ ⍳ ⍴ ⍵ ⍶ ⍷ ⍸ ⍹ ⍺ ⍻ ⍼ ⍽ ⍾ ⍿ ⎈ ⎉ ⎊ ⎋ ⎌ ⎍ ⎎ ⎏ ⎐ ⎑ ⎒ ⎓ ⎔ ⎕ ⎖ ⎗ ⎘ ⎙ ⎚ ⎛ ⎜ ⎝ ⎞ ⎟ ⎠ ⎡ ⎢ ⎣ ⎤ ⎥ ⎦ ⎧ ⎨ ⎩ ⎪ ⎫ ⎬ ⎭ ⎮ ⎯ ⎰ ⎱ ⎲ ⎳ ⎴ ⎵ ⎶ ⎷ ⎸ ⎹ ⎺ ⎻ ⎼ ⎽ ⎾ ⎿ ⏀ ⏁ ⏂ ⏃ ⏄ ⏅ ⏆ ⏇ ⏈ ⏉ ⏊ ⏋ ⏌ ⏍ ⏎ ⏏ ⏐ ⏑ ⏒ ⏓ ⏔ ⏕ ⏖ ⏗ ⏘ ⏙ ⏚ ⏛ ⏜ ⏝ ⏞ ⏟ ⏠ ⏡ ⏢ ⏣ ⏤ ⏥ ⏦ ⏧ ⏨ ⏩ ⏪ ⏫ ⏬ ⏭ ⏮ ⏯ ⏰ ⏱ ⏲ ⏳ ⏴ ⏵ ⏶ ⏷ ⏸ ⏹ ⏺ ⏻ ⏼ ⏽ ⏾ ⏿".split(" ");
  extraSymbols.forEach((value) => generated.hearts.push([value, "Aesthetic symbol", "symbol heart star aesthetic"]));

  const dividerMarks = ["─", "⋆", "✦", "♡", "୨ৎ", "𐙚", "🌸", "🎀", "✿", "⟡", "𝜗𝜚", "🪽"];
  dividerMarks.forEach((mark) => {
    generated.dividers.push([`${mark.repeat(3)} ${mark} ${mark.repeat(3)}`, "Pattern divider", "divider line pattern aesthetic"]);
    generated.dividers.push([`⋆.˚ ${mark} ˚.⋆`, "Sparkle divider", "divider sparkle aesthetic"]);
    generated.dividers.push([`──── ${mark} ────`, "Line divider", "divider line aesthetic"]);
  });

  const frames = [
    ["⋆.𐙚˚࿔ ", " 𝜗𝜚˚⋆"], ["˚₊‧꒰ა ", " ໒꒱ ‧₊˚"], ["⋆˚꩜｡ ", " ✮⋆˙"],
    ["🎀 ", " 🎀"], ["♡ ", " ♡"], ["˚˖𓍢ִ໋ ", " ✧˚."],
    ["𓆩♡𓆪 ", " 𓆩♡𓆪"], ["⋆.˚✮ ", " ✮˚.⋆"], ["🌸 ", " 🌸"],
    ["🧸ྀི ", " 🧸ྀི"], ["🪽 ", " 🪽"], ["⋆⭒˚.⋆ ", " ⋆⭒˚.⋆"]
  ];
  const centers = [
    ["🧸", "teddy bear"], ["🎀", "bow ribbon"], ["🌸", "sakura flower"], ["🦋", "butterfly"],
    ["🐰", "bunny rabbit"], ["🐱", "cat kitty"], ["🍓", "strawberry"], ["🍒", "cherry"],
    ["🌷", "tulip flower"], ["🪷", "lotus flower"], ["🦢", "swan"], ["🪽", "angel wing"],
    ["🎧", "headphones music"], ["🌙", "moon night"], ["⭐", "star"], ["💗", "pink heart love"],
    ["🫧", "bubbles"], ["🍰", "cake sweet"], ["🧁", "cupcake sweet"], ["☕", "coffee"],
    ["📷", "camera photo"], ["💌", "love letter"], ["🔮", "crystal magic"], ["🪐", "planet space"]
  ];
  frames.forEach(([left, right]) => {
    centers.forEach(([center, keyword]) => {
      generated.combos.push([`${left}${center}${right}`, "Aesthetic combo", `combo aesthetic ${keyword}`]);
    });
  });

  // More aesthetic combos: new frames around the same cute centers.
  const extraFrames = [
    ["˚₊· ͟͟͞͞➳❥ ", " ˚₊·"], ["꒰ঌ ", " ໒꒱"], ["⋆˚࿔ ", " 𝜗𝜚˚⋆"],
    ["𓍢ִ໋🌷͙֒ ", " 𓍢ִ໋🌷͙֒"], ["˗ˏˋ ", " ˎˊ˗"], ["꒰ ", " ꒱"],
    ["˚ ༘♡ ⋆｡˚ ", " ˚｡⋆ ♡༘ ˚"], ["𖥔 ݁ ˖ ", " ˖ ݁ 𖥔"]
  ];
  extraFrames.forEach(([left, right]) => {
    centers.forEach(([center, keyword]) => {
      generated.combos.push([`${left}${center}${right}`, "Aesthetic combo", `combo aesthetic ${keyword}`]);
    });
  });

  const upper = ALPHABET_UPPER;
  const lower = ALPHABET_LOWER;
  const digits = ALPHABET_DIGITS;
  LETTER_STYLES.forEach((style) => {
    const keyword = `aesthetic letters alphabet font ${style.name.toLowerCase()}`;
    if (style.upper) generated.letters.push([style.upper.join(""), `${style.name} alphabet A-Z`, `${keyword} uppercase set`]);
    if (style.lower) generated.letters.push([style.lower.join(""), `${style.name} alphabet a-z`, `${keyword} lowercase set`]);
    if (style.digits) generated.letters.push([style.digits.join(""), `${style.name} numbers 0-9`, `${keyword} digits numbers set`]);
    (style.upper || []).forEach((value, i) => {
      generated.letters.push([value, `${style.name} letter ${upper[i]}`, `${keyword} letter ${upper[i].toLowerCase()} uppercase`]);
    });
    (style.lower || []).forEach((value, i) => {
      generated.letters.push([value, `${style.name} letter ${lower[i]}`, `${keyword} letter ${lower[i]} lowercase`]);
    });
    (style.digits || []).forEach((value, i) => {
      generated.letters.push([value, `${style.name} number ${digits[i]}`, `${keyword} number digit ${digits[i]}`]);
    });
  });

  const greekUpper = "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ";
  const greekLower = "αβγδεζηθικλμνξοπρςστυφχψω";
  const greekNames = ["alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "iota", "kappa", "lambda", "mu", "nu", "xi", "omicron", "pi", "rho", "sigma", "sigma final", "tau", "upsilon", "phi", "chi", "psi", "omega"];
  generated.letters.push([greekUpper, "Greek alphabet capital", "aesthetic letters greek alphabet uppercase set"]);
  generated.letters.push([greekLower, "Greek alphabet small", "aesthetic letters greek alphabet lowercase set"]);
  [...greekUpper].forEach((value, i) => generated.letters.push([value, `Greek ${greekNames[i]} capital`, `aesthetic letters greek ${greekNames[i]}`]));
  [...greekLower].forEach((value, i) => generated.letters.push([value, `Greek ${greekNames[i]} small`, `aesthetic letters greek ${greekNames[i]}`]));

  const hiragana = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
  const katakana = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
  generated.letters.push([hiragana, "Hiragana alphabet", "aesthetic letters japanese hiragana kana alphabet set"]);
  generated.letters.push([katakana, "Katakana alphabet", "aesthetic letters japanese katakana kana alphabet set"]);
  [...hiragana].forEach((value) => generated.letters.push([value, "Hiragana letter", "aesthetic letters japanese hiragana kana"]));
  [...katakana].forEach((value) => generated.letters.push([value, "Katakana letter", "aesthetic letters japanese katakana kana"]));

  const cyrillicUpper = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
  const cyrillicLower = "абвгдежзийклмнопрстуфхцчшщъыьэюя";
  generated.letters.push([cyrillicUpper, "Cyrillic alphabet capital", "aesthetic letters cyrillic alphabet uppercase set"]);
  generated.letters.push([cyrillicLower, "Cyrillic alphabet small", "aesthetic letters cyrillic alphabet lowercase set"]);


  // Beautiful Bangla letters, Greek styles and Japanese aesthetic.
  const decorFrames = [
    ["꒰ ", " ꒱"], ["⋆˚ ", " ˚⋆"], ["♡ ", " ♡"],
    ["˚₊· ", " ·₊˚"], ["✿ ", " ✿"], ["𓍢ִ໋ ", " 𓍢ִ໋"]
  ];
  const banglaLetters = [...BANGLA_VOWELS, ...BANGLA_CONSONANTS];
  generated.letters.push([BANGLA_VOWELS.join(" "), "Bangla vowels", "aesthetic letters bangla bengali vowels alphabet set"]);
  generated.letters.push([BANGLA_CONSONANTS.join(" "), "Bangla consonants", "aesthetic letters bangla bengali consonants alphabet set"]);
  generated.letters.push([BANGLA_DIGITS.join(" "), "Bangla numbers", "aesthetic letters bangla bengali digits numbers set"]);
  banglaLetters.forEach((value) => {
    generated.letters.push([value, `Bangla letter ${value}`, "aesthetic letters bangla bengali alphabet sundor okkhor"]);
    decorFrames.forEach(([left, right]) => {
      generated.letters.push([`${left}${value}${right}`, `Decorated Bangla ${value}`, "aesthetic letters bangla bengali decorated sundor okkhor combo"]);
    });
  });
  BANGLA_DIGITS.forEach((value) => {
    generated.letters.push([value, `Bangla number ${value}`, "aesthetic letters bangla bengali digit number"]);
  });
  BANGLA_WORDS.forEach((word) => {
    generated.letters.push([word, `Bangla word ${word}`, "aesthetic letters bangla bengali beautiful word sundor"]);
    decorFrames.slice(0, 3).forEach(([left, right]) => {
      generated.letters.push([`${left}${word}${right}`, `Decorated Bangla word ${word}`, "aesthetic letters bangla bengali decorated word combo sundor"]);
    });
  });

  GREEK_STYLES.forEach((style) => {
    const keyword = `aesthetic letters greek alphabet font ${style.name.toLowerCase()}`;
    generated.letters.push([style.upper.join(""), `${style.name} alphabet capital`, `${keyword} uppercase set`]);
    generated.letters.push([style.lower.join(""), `${style.name} alphabet small`, `${keyword} lowercase set`]);
    style.upper.forEach((value, i) => {
      generated.letters.push([value, `${style.name} letter ${greekNames[i]}`, `${keyword} ${greekNames[i]} capital`]);
    });
    style.lower.forEach((value, i) => {
      generated.letters.push([value, `${style.name} letter ${greekNames[i]}`, `${keyword} ${greekNames[i]} small`]);
    });
  });
  [...greekUpper, ...greekLower].forEach((value) => {
    decorFrames.slice(0, 4).forEach(([left, right]) => {
      generated.letters.push([`${left}${value}${right}`, `Decorated Greek ${value}`, "aesthetic letters greek decorated combo"]);
    });
  });

  generated.letters.push([JAPANESE_HALFWIDTH.join(""), "Halfwidth katakana alphabet", "aesthetic letters japanese halfwidth katakana kana set"]);
  JAPANESE_HALFWIDTH.forEach((value) => {
    generated.letters.push([value, "Halfwidth katakana letter", "aesthetic letters japanese halfwidth katakana kana"]);
  });
  generated.letters.push([JAPANESE_KANJI.map(([value]) => value).join(""), "Aesthetic kanji set", "aesthetic letters japanese kanji beautiful set"]);
  JAPANESE_KANJI.forEach(([value, meaning]) => {
    generated.letters.push([value, `Kanji ${meaning}`, `aesthetic letters japanese kanji ${meaning}`]);
    decorFrames.slice(0, 3).forEach(([left, right]) => {
      generated.letters.push([`${left}${value}${right}`, `Decorated kanji ${meaning}`, `aesthetic letters japanese kanji decorated ${meaning} combo`]);
    });
  });
  [...JAPANESE_HIRAGANA, ...JAPANESE_KATAKANA].forEach((value) => {
    decorFrames.slice(0, 4).forEach(([left, right]) => {
      generated.letters.push([`${left}${value}${right}`, `Decorated Japanese ${value}`, "aesthetic letters japanese kana decorated combo"]);
    });
  });
  JAPANESE_SYMBOLS.forEach((value) => {
    generated.letters.push([value, `Japanese symbol ${value}`, "aesthetic letters japanese symbol mark"]);
  });


  // Cute Korean hangul, Chinese hanzi and attractive mathematics signs.
  generated.letters.push([KOREAN_JAMO.join(""), "Korean hangul jamo alphabet", "aesthetic letters korean hangul jamo cute set"]);
  KOREAN_JAMO.forEach((value) => {
    generated.letters.push([value, `Korean jamo ${value}`, "aesthetic letters korean hangul jamo cute"]);
    decorFrames.slice(0, 3).forEach(([left, right]) => {
      generated.letters.push([`${left}${value}${right}`, `Decorated Korean ${value}`, "aesthetic letters korean hangul decorated cute combo"]);
    });
  });
  generated.letters.push([KOREAN_SYLLABLES.join(""), "Korean hangul syllables", "aesthetic letters korean hangul syllables cute set"]);
  KOREAN_SYLLABLES.forEach((value) => {
    generated.letters.push([value, `Korean syllable ${value}`, "aesthetic letters korean hangul syllable cute"]);
  });
  KOREAN_CIRCLED.forEach((value) => {
    generated.letters.push([value, `Circled Korean ${value}`, "aesthetic letters korean hangul circled cute"]);
  });

  generated.letters.push([CHINESE_HANZI.map(([value]) => value).join(""), "Aesthetic Chinese hanzi set", "aesthetic letters chinese hanzi beautiful set"]);
  CHINESE_HANZI.forEach(([value, meaning]) => {
    generated.letters.push([value, `Chinese ${meaning}`, `aesthetic letters chinese hanzi ${meaning} cute`]);
    decorFrames.slice(0, 3).forEach(([left, right]) => {
      generated.letters.push([`${left}${value}${right}`, `Decorated Chinese ${meaning}`, `aesthetic letters chinese hanzi decorated ${meaning} combo`]);
    });
  });

  const mathUnique = [...new Set(MATH_SYMBOLS)];
  generated.symbols.push([mathUnique.join(" "), "Mathematics symbols set", "math mathematics symbols signs attractive set"]);
  mathUnique.forEach((value) => {
    generated.symbols.push([value, `Math sign ${value}`, "math mathematics symbol sign attractive icon"]);
  });
  MATH_SIGNS.forEach((value) => {
    decorFrames.slice(0, 4).forEach(([left, right]) => {
      generated.symbols.push([`${left}${value}${right}`, `Decorated math sign ${value}`, "math mathematics symbol sign decorated attractive combo"]);
    });
  });
  MATH_FRACTIONS.forEach((value) => {
    generated.symbols.push([value, `Math fraction ${value}`, "math mathematics fraction sign"]);
  });


  // Aesthetic styles seen on emoji collection sites: wings, ocean, music,
  // bow dividers, sparkle frames and cute kaomoji variants.
  const aestheticFrames = [
    ["⋆. 𐙚˚࿔ ", " 𝜗𝜚˚⋆"], ["˚₊‧꒰ა ", " ໒꒱ ‧₊˚"], ["⋆˚꩜｡ ", " ⋆˚꩜｡"],
    ["𓂃 ࣪ ִֶָ ", " ་༘࿐"], ["˚˖𓍢ִ໋ ", " ✧˚."], ["⋆.˚✮ ", " ✮˚.⋆"],
    ["꒰১ ", " ໒꒱"], ["*ੈ✩‧₊˚༺ ", " ༻*ੈ✩‧₊˚"], ["⊹₊˚‧︵‿₊୨ ", " ୧₊‿︵‧˚₊⊹"],
    ["⋆｡‧˚ʚ ", " ɞ˚‧｡⋆"], ["✦•┈๑⋅⋯ ", " ⋯⋅๑┈•✦"], ["𓆩 ", " 𓆪"],
    ["꧁ ", " ꧂"], ["「 ✦ ", " ✦ 」"], ["⏔⏔⏔ ꒰ ", " ꒱ ⏔⏔⏔"],
    [". ݁₊ ⊹ . ", " . ⊹ ₊ ݁."], ["꒷꒦︶꒷꒦︶ ๋ ࣭ ⭑ ", " ꒷꒦"], ["⋆⭒˚.⋆ ", " ⋆⭒˚.⋆"]
  ];
  const aestheticCenters = [
    ["🪽","angel wing"],["𓇼","ocean shell"],["𓆉","turtle ocean"],["𓆝","fish ocean"],
    ["𝄞","music clef"],["𝄢","music bass"],["🎀","bow"],["🧸","teddy bear"],
    ["🌷","tulip"],["🌸","sakura flower"],["🦢","swan"],["🦋","butterfly"],
    ["♡","heart"],["ᥫ᭡","heart love"],["✮","star"],["𐙚","bow cute"],
    ["𝜗ৎ","bow ribbon"],["୨ৎ","bow divider"],["۶ৎ","bow divider"],["౨ৎ","bow divider"],
    ["❀","flower"],["✿","flower"],["☘︎","clover"],["❄︎","snowflake"],
    ["☃︎","snowman"],["🎄","christmas tree"],["🪐","planet"],["🌙","moon"],
    ["☁︎","cloud"],["🫧","bubble"],["🍓","strawberry"],["🍒","cherry"],
    ["🐇","rabbit"],["🐾","paw"],["🎧","headphone music"],["🕯","candle"],
    ["🪷","lotus"],["🧿","evil eye"],["♱","cross"],["✞","cross"],
    ["⚜️","fleur"],["♛","crown"],["♕","crown"],["𖤐","star dark"]
  ];
  aestheticFrames.forEach(([left, right]) => {
    aestheticCenters.forEach(([center, keyword]) => {
      generated.combos.push([`${left}${center}${right}`, "Aesthetic combo", `combo aesthetic ${keyword} emojidb style`]);
    });
  });

  const dividerMiddles = ["୨ৎ","۶ৎ","౨ৎ","୨୧","♡","✿","❀","𐙚","𝜗ৎ","✮","★","☆","♱","✞","𝄞","𓇼","🪽","🎀","ᥫ᭡","꩜","⟡","⊹","❄︎","☘︎"];
  const dividerLines = ["────","──────","─ ─ ─","┈┈┈┈","•┈┈┈┈","⋯ ⋯","﹏﹏﹏","⏔⏔⏔","꒷꒦︶꒷꒦︶","✦•┈","┈•✦"];
  dividerLines.forEach((line) => {
    dividerMiddles.forEach((middle) => {
      generated.dividers.push([`${line}${middle}${line}`, "Aesthetic divider", "divider aesthetic bow line separator"]);
    });
  });

  const kaomojiEyes = ["˶• ༝ •˶","˃ ᵕ ˂","˶ᵔ ᵕ ᵔ˶","´ ꒳ `","˶• . • ⑅","..ᐢ","˃ ⤙ ˂","ᴗ͈ . ᴗ͈","• ˕ •",">⩊<","˶>⩊<˶","ᵕ ᵕ","•ﻌ•","^. .^","˘ ᵕ ˘","◕ ᵕ ◕","•̀ ᵕ •́","╥﹏╥","˵˃ ᗜ ˂˵","•̀ᴗ•́"];
  const kaomojiWraps = [["૮꒰ ","꒱ა"],["૮₍ ","₎ა"],["₍ ","₎"],["( "," )"],["⸜( "," )⸝"],["꒰ ","꒱"],["≽","≼"],["⚞","⚟"]];
  kaomojiWraps.forEach(([left, right]) => {
    kaomojiEyes.forEach((eyes) => {
      generated.kaomoji.push([`${left}${eyes}${right}`, "Cute kaomoji", "kaomoji cute cat bear face aesthetic"]);
      generated.kaomoji.push([`${left}${eyes}${right} ♡`, "Cute kaomoji heart", "kaomoji cute heart love face aesthetic"]);
    });
  });

  const nameWords = ["name","kitty","angel","love","dream","star","moon","baby","princess","queen","king","hello","sweet","cute","magic","fairy"];
  aestheticFrames.slice(0, 10).forEach(([left, right]) => {
    nameWords.forEach((word) => {
      generated.combos.push([`${left}${word}${right}`, "Aesthetic name frame", `combo aesthetic name frame ${word} username`]);
    });
  });


  // Popular emoji combos like copy-paste emoji sites, plus newest faces.
  generated.combos.push(["🫪", "Distorted face", "emoji face distorted new"]);
  [["🫈","Hairy creature"],["🪎","Treasure chest"],["🫜","Root vegetable"],["🛘","Landslide"],["🪊","Trombone"],["🫯","Fight cloud"]].forEach(([value, name]) => {
    generated.combos.push([value, name, `emoji new ${name.toLowerCase()}`]);
  });
  const comboFaces = ["🥹","🥺","😭","🥰","😍","🫠","😴","🤭","🫣","🥳","😎","🤯","😳","🥲","🙈","🫶","💅","👑","🧸","🐰","🐱","🦋","🌸","🎀"];
  const comboExtras = ["✨","💗","🩷","♡","⋆","🎀","🌷","🫧","⭐","💫","🪽","🍓","🧸","🌙","☁️","💖","🖤","🤍","🩵","💜"];
  comboFaces.forEach((face) => {
    comboExtras.forEach((extra) => {
      generated.combos.push([`${face}${extra}`, "Popular emoji combo", "combo popular emoji cute copy paste"]);
      generated.combos.push([`${extra}${face}${extra}`, "Popular emoji combo", "combo popular emoji cute copy paste frame"]);
    });
  });
  const heartColors = ["❤️","🧡","💛","💚","💙","💜","🖤","🤍","🤎","🩷","🩵","🩶","💗","💖","💘","💝","💕","💞","💓","💟"];
  heartColors.forEach((heart) => {
    generated.combos.push([`${heart}✨`, "Heart sparkle combo", "combo heart sparkle love popular"]);
    generated.combos.push([`✨${heart}✨`, "Heart sparkle combo", "combo heart sparkle love popular frame"]);
    generated.combos.push([`${heart}${heart}${heart}`, "Triple heart combo", "combo heart triple love popular"]);
  });

  // Thousands more Unicode symbols: arrows, shapes, math, cards, runes and more.
  const symbolBlocks = [
    ["Arrow", 0x2190, 0x21ff], ["Math operator", 0x2200, 0x22ff],
    ["Technical symbol", 0x2300, 0x23ff], ["Enclosed number", 0x2460, 0x24ff],
    ["Box drawing", 0x2500, 0x257f], ["Block element", 0x2580, 0x259f],
    ["Geometric shape", 0x25a0, 0x25ff], ["Misc symbol", 0x2600, 0x26ff],
    ["Dingbat", 0x2700, 0x27bf], ["Math symbol", 0x27c0, 0x27ef],
    ["Supplemental arrow", 0x27f0, 0x27ff], ["Braille pattern", 0x2800, 0x28ff],
    ["Supplemental arrow", 0x2900, 0x297f], ["Math symbol", 0x2980, 0x29ff],
    ["Supplemental math", 0x2a00, 0x2aff], ["Symbol arrow", 0x2b00, 0x2bff],
    ["Currency symbol", 0x20a0, 0x20bf], ["Letterlike symbol", 0x2100, 0x214f],
    ["Number form", 0x2150, 0x218f], ["Rune letter", 0x16a0, 0x16ff],
    ["CJK symbol", 0x3000, 0x303f], ["Mahjong domino card", 0x1f000, 0x1f02f],
    ["Playing card", 0x1f0a0, 0x1f0ff], ["Enclosed supplement", 0x1f100, 0x1f1ff],
    ["Enclosed ideographic", 0x1f200, 0x1f2ff], ["Alchemical symbol", 0x1f700, 0x1f77f],
    ["Geometric shape", 0x1f780, 0x1f7ff], ["Supplemental arrow", 0x1f800, 0x1f8ff],
    ["Supplemental symbol", 0x1f900, 0x1f9ff]
  ];
  symbolBlocks.forEach(([label, start, end]) => {
    for (let cp = start; cp <= end; cp += 1) {
      const value = String.fromCodePoint(cp);
      generated.symbols.push([
        value,
        `${label} U+${cp.toString(16).toUpperCase()}`,
        `symbol aesthetic ${label.toLowerCase()} unicode`
      ]);
    }
  });

  return generated;
}

const GENERATED_ITEMS = buildGeneratedItems();
const ALL_CURATED_CATEGORIES = [...new Set([...Object.keys(RAW_ITEMS), ...Object.keys(GENERATED_ITEMS)])];
const CURATED_ITEMS = ALL_CURATED_CATEGORIES.flatMap((category) =>
  [...(RAW_ITEMS[category] || []), ...(GENERATED_ITEMS[category] || [])].map(([value, name, keywords], index) => ({
    id: `${category}-${index}`,
    value,
    name,
    keywords,
    category
  }))
);
const UNICODE_ITEMS = (window.MEWMOJI_UNICODE || []).map(([value, name, category, subgroup], index) => ({
  id: `unicode-${index}`,
  value,
  name,
  keywords: `${name} ${subgroup} emoji`,
  category
}));
const seenValues = new Set();
const ITEMS = [...CURATED_ITEMS, ...UNICODE_ITEMS].filter((item) => {
  const key = `${item.category}|${item.value}`;
  if (seenValues.has(key)) return false;
  seenValues.add(key);
  return true;
});

const PAGE_SIZE = 240;
const state = {
  category: "all",
  query: "",
  limit: PAGE_SIZE,
  favorites: new Set(readJSON("mewmoji-favorites", [])),
  recent: readJSON("mewmoji-recent", []),
  spotlight: null,
  nameOrder: [...NAME_TEMPLATES]
};

const grid = document.querySelector("#emojiGrid");
const categoryBar = document.querySelector("#categoryBar");
const searchInput = document.querySelector("#searchInput");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const toast = document.querySelector("#toast");
const nameInput = document.querySelector("#nameInput");
const nameStyles = document.querySelector("#nameStyles");
const spotlight = document.querySelector("#spotlight");
const spotlightValue = document.querySelector("#spotlightValue");

document.querySelector("#totalCount").textContent = ITEMS.length;
document.querySelector("#categoryCount").textContent = CATEGORIES.length - 3;

function readJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem("mewmoji-favorites", JSON.stringify([...state.favorites]));
  localStorage.setItem("mewmoji-recent", JSON.stringify(state.recent.slice(0, 40)));
}

function categoryLabel(id) {
  return CATEGORIES.find((category) => category.id === id)?.label.replace(/^[^\w]+/, "").trim() || id;
}

function visibleItems() {
  const query = state.query.trim().toLowerCase();
  let items = ITEMS;

  if (state.category === "favorites") {
    items = items.filter((item) => state.favorites.has(item.id));
  } else if (state.category === "recent") {
    const byId = new Map(ITEMS.map((item) => [item.id, item]));
    items = state.recent.map((id) => byId.get(id)).filter(Boolean);
  } else if (state.category !== "all") {
    items = items.filter((item) => item.category === state.category);
  }

  if (!query) return items;
  const tokens = query.split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = `${item.value} ${item.name} ${item.keywords} ${categoryLabel(item.category)}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

function renderCategories() {
  categoryBar.innerHTML = "";
  CATEGORIES.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-pill${state.category === category.id ? " active" : ""}`;
    button.textContent = category.label;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(state.category === category.id));
    button.addEventListener("click", () => {
      state.category = category.id;
      state.limit = PAGE_SIZE;
      render();
    });
    categoryBar.append(button);
  });
}

const showMoreButton = document.querySelector("#showMore");

function renderGrid() {
  const items = visibleItems();
  const shownItems = items.slice(0, state.limit);
  grid.innerHTML = "";
  emptyState.hidden = items.length > 0;
  resultCount.textContent = `${items.length.toLocaleString()} ${items.length === 1 ? "result" : "results"}`;
  const remaining = items.length - shownItems.length;
  showMoreButton.hidden = remaining <= 0;
  showMoreButton.textContent = `Show more (${remaining.toLocaleString()} left)`;

  shownItems.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `emoji-card${item.value.length > 14 ? " long" : ""}`;
    card.style.setProperty("--i", Math.min(index, 24));
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Copy ${item.name}: ${item.value}`);

    const value = document.createElement("span");
    value.className = "emoji-value";
    value.textContent = item.value;

    const name = document.createElement("span");
    name.className = "emoji-name";
    name.textContent = item.name;

    const hint = document.createElement("span");
    hint.className = "copy-hint";
    hint.textContent = "Tap to copy";

    const favorite = document.createElement("button");
    favorite.type = "button";
    favorite.className = `favorite-button${state.favorites.has(item.id) ? " active" : ""}`;
    favorite.textContent = state.favorites.has(item.id) ? "♥" : "♡";
    favorite.setAttribute("aria-label", `${state.favorites.has(item.id) ? "Remove" : "Add"} ${item.name} ${state.favorites.has(item.id) ? "from" : "to"} favorites`);

    favorite.addEventListener("click", (event) => {
      event.stopPropagation();
      if (state.favorites.has(item.id)) state.favorites.delete(item.id);
      else state.favorites.add(item.id);
      saveState();
      renderGrid();
      showToast(state.favorites.has(item.id) ? "Saved to favorites ♡" : "Removed from favorites");
    });

    card.append(favorite, value, name, hint);
    card.addEventListener("click", () => copyItem(item));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        copyItem(item);
      }
    });
    grid.append(card);
  });
}

function renderNameStyles() {
  const name = nameInput.value.trim() || "name";
  nameStyles.innerHTML = "";
  state.nameOrder.forEach((template) => {
    const decorated = template.replaceAll("{name}", name);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "name-style";
    button.textContent = decorated;
    button.setAttribute("aria-label", `Copy decorated name: ${decorated}`);
    button.addEventListener("click", () => copyText(decorated));
    nameStyles.append(button);
  });
}


const alphabetStylesEl = document.querySelector("#alphabetStyles");
const alphabetInput = document.querySelector("#alphabetInput");
const alphabetPreview = document.querySelector("#alphabetPreview");
let alphabetStyleIndex = LETTER_STYLES.findIndex((style) => style.name === "Script Cursive");

function convertAlphabetText(text, style) {
  return [...text].map((ch) => {
    if (ch >= "A" && ch <= "Z" && style.upper) return style.upper[ch.charCodeAt(0) - 65];
    if (ch >= "a" && ch <= "z" && style.lower) return style.lower[ch.charCodeAt(0) - 97];
    if (ch >= "0" && ch <= "9" && style.digits) {
      return style.digits.length === 9 ? (ch === "0" ? ch : style.digits[Number(ch) - 1]) : style.digits[Number(ch)];
    }
    return ch;
  }).join("");
}

function renderAlphabetGroup(elementId, values, label) {
  const el = document.querySelector(elementId);
  el.innerHTML = "";
  (values || []).forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "alphabet-letter";
    button.textContent = value;
    button.setAttribute("aria-label", `Copy ${label} ${value}`);
    button.addEventListener("click", () => copyText(value));
    el.append(button);
  });
  el.closest(".alphabet-group").hidden = !values || values.length === 0;
}

function renderAlphabet() {
  const style = LETTER_STYLES[alphabetStyleIndex];
  alphabetStylesEl.innerHTML = "";
  LETTER_STYLES.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-pill${index === alphabetStyleIndex ? " active" : ""}`;
    const sample = item.upper ? item.upper[0] : item.lower[0];
    button.textContent = `${sample} ${item.name}`;
    button.addEventListener("click", () => {
      alphabetStyleIndex = index;
      renderAlphabet();
    });
    alphabetStylesEl.append(button);
  });
  alphabetPreview.textContent = convertAlphabetText(alphabetInput.value || "Mewmoji", style);
  renderAlphabetGroup("#alphabetUpper", style.upper, "uppercase letter");
  renderAlphabetGroup("#alphabetLower", style.lower, "lowercase letter");
  renderAlphabetGroup("#alphabetDigits", style.digits, "number");
}

alphabetInput.addEventListener("input", renderAlphabet);
document.querySelector("#copyAlphabetPreview").addEventListener("click", () => {
  copyText(alphabetPreview.textContent);
});
document.querySelector("#copyAlphabetSet").addEventListener("click", () => {
  const style = LETTER_STYLES[alphabetStyleIndex];
  const set = [style.upper, style.lower, style.digits]
    .filter(Boolean)
    .map((values) => values.join(""))
    .join(" ");
  copyText(set);
});


function renderLetterButtons(elementId, values, label) {
  const el = document.querySelector(elementId);
  el.innerHTML = "";
  values.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "alphabet-letter";
    button.textContent = value;
    button.setAttribute("aria-label", `Copy ${label} ${value}`);
    button.addEventListener("click", () => copyText(value));
    el.append(button);
  });
}

function renderWorldAlphabets() {
  renderLetterButtons("#banglaGrid", [...BANGLA_VOWELS, ...BANGLA_CONSONANTS, ...BANGLA_DIGITS], "Bangla letter");
  const greekEl = document.querySelector("#greekStyles");
  greekEl.innerHTML = "";
  GREEK_STYLES.forEach((style) => {
    [style.upper, style.lower].forEach((values) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "alphabet-set-row";
      button.textContent = `${style.name}: ${values.join("")}`;
      button.setAttribute("aria-label", `Copy ${style.name} alphabet set`);
      button.addEventListener("click", () => copyText(values.join("")));
      greekEl.append(button);
    });
  });
  renderLetterButtons("#japaneseGrid", [...JAPANESE_HIRAGANA, ...JAPANESE_KATAKANA, ...JAPANESE_HALFWIDTH], "Japanese kana");
  renderLetterButtons("#kanjiGrid", JAPANESE_KANJI.map(([value]) => value), "kanji");
  renderLetterButtons("#koreanGrid", [...KOREAN_JAMO, ...KOREAN_SYLLABLES.slice(0, 56), ...KOREAN_CIRCLED], "Korean hangul");
  renderLetterButtons("#chineseGrid", CHINESE_HANZI.map(([value]) => value), "Chinese hanzi");
  renderLetterButtons("#mathGrid", [...new Set([...MATH_SIGNS, ...MATH_FRACTIONS])], "math sign");
}

function render() {
  renderCategories();
  renderGrid();
  renderNameStyles();
  renderAlphabet();
  renderWorldAlphabets();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  showToast(`Copied ${text} ♡`);
}

async function copyItem(item) {
  await copyText(item.value);
  state.recent = [item.id, ...state.recent.filter((id) => id !== item.id)].slice(0, 40);
  saveState();
  if (state.category === "recent") renderGrid();
}

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  state.limit = PAGE_SIZE;
  renderGrid();
});

showMoreButton.addEventListener("click", () => {
  state.limit += PAGE_SIZE;
  renderGrid();
});

document.querySelector("#clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  state.query = "";
  state.category = "all";
  state.limit = PAGE_SIZE;
  render();
  searchInput.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput && document.activeElement !== nameInput && document.activeElement !== alphabetInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#surpriseButton").addEventListener("click", () => {
  state.spotlight = ITEMS[Math.floor(Math.random() * ITEMS.length)];
  spotlightValue.textContent = state.spotlight.value;
  spotlight.hidden = false;
  spotlight.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.querySelector("#spotlightCopy").addEventListener("click", () => {
  if (state.spotlight) copyItem(state.spotlight);
});

nameInput.addEventListener("input", renderNameStyles);

document.querySelector("#shuffleStyles").addEventListener("click", () => {
  state.nameOrder = [...state.nameOrder].sort(() => Math.random() - 0.5);
  renderNameStyles();
});

const themeToggle = document.querySelector("#themeToggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("mewmoji-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#19121f" : "#fff7fb";
}
applyTheme(localStorage.getItem("mewmoji-theme") || "light");
themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

render();

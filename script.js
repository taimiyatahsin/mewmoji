const CATEGORIES = [
  { id: "all", label: "✦ All" },
  { id: "favorites", label: "♡ Favorites" },
  { id: "recent", label: "↺ Recent" },
  { id: "kaomoji", label: "૮꒰ ˶• ༝ •˶꒱ა Kaomoji" },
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

function buildGeneratedItems() {
  const generated = { kaomoji: [], hearts: [], dividers: [], combos: [] };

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

  return generated;
}

const GENERATED_ITEMS = buildGeneratedItems();
const CURATED_ITEMS = Object.entries(RAW_ITEMS).flatMap(([category, items]) =>
  [...items, ...(GENERATED_ITEMS[category] || [])].map(([value, name, keywords], index) => ({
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
  return items.filter((item) =>
    `${item.value} ${item.name} ${item.keywords} ${categoryLabel(item.category)}`.toLowerCase().includes(query)
  );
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

function render() {
  renderCategories();
  renderGrid();
  renderNameStyles();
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
  if (event.key === "/" && document.activeElement !== searchInput && document.activeElement !== nameInput) {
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

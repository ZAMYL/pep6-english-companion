const fs = require("fs");
const d = require("./data.js");

const grammarData = [
  { title: "一般过去时 Simple Past", desc: "描述过去发生的事情，动词要用过去式。", rules: [
    { title: "陈述句", pattern: "主语 + 动词过去式 + 其他", examples: ["I climbed the Great Wall.", "We went to Xi'an.", "She visited the museum."] },
    { title: "疑问句", pattern: "How was + 主语? / What did + 主语 + do?", examples: ["How was your weekend?", "What did you do?", "Where did you go?"] },
    { title: "规则动词变过去式", pattern: "动词 + ed", examples: ["visit -> visited", "climb -> climbed", "walk -> walked"] },
    { title: "不规则动词", pattern: "需单独记忆", examples: ["go -> went", "see -> saw", "eat -> ate", "take -> took", "is -> was", "are -> were"] }
  ]},
  { title: "一般过去时疑问句", desc: "用 Did 开头问过去发生的事。", rules: [
    { title: "一般疑问句", pattern: "Did + 主语 + 动词原形?", examples: ["Did you take a trip?", "Did you eat mooncakes?"] },
    { title: "肯定/否定回答", pattern: "Yes, 主语 + did. / No, 主语 + didn't.", examples: ["Yes, we did.", "No, we didn't."] },
    { title: "特殊疑问句", pattern: "What did + 主语 + do/like?", examples: ["What did you do last weekend?", "What did you like about it?"] }
  ]},
  { title: "谈论感受与建议", desc: "用一般现在时描述身体状况，用情态动词提建议。", rules: [
    { title: "询问感受", pattern: "How do/does + 主语 + feel?", examples: ["How do you feel?", "How does she feel?"] },
    { title: "描述症状", pattern: "主语 + feel(s) + 形容词", examples: ["I feel ill.", "My head hurts.", "I have a runny nose."] },
    { title: "提建议 should", pattern: "主语 + should + 动词原形", examples: ["You should see a doctor.", "We should exercise."] },
    { title: "祈使句建议", pattern: "Don't + 动词原形 / 动词原形...", examples: ["Don't stay up late.", "Have a healthy diet.", "Think about happy things."] }
  ]},
  { title: "一般将来时 be going to", desc: "用 be going to 表示计划要做的事。", rules: [
    { title: "陈述句", pattern: "主语 + am/is/are going to + 动词原形", examples: ["I'm going to buy a schoolbag.", "She is going to save money."] },
    { title: "疑问句", pattern: "How/What + be going to?", examples: ["How are you going to spend it?", "What are you going to buy?"] },
    { title: "表达意愿", pattern: "want to / need to + 动词原形", examples: ["I want to buy a microscope.", "I need to save more."] }
  ]},
  { title: "There be 句型与 can", desc: "用 There be 描述存在，用 can 表达能力。", rules: [
    { title: "There be 肯定句", pattern: "There is + 单数 / There are + 复数", examples: ["There is soil on Mars.", "There are stars in the sky."] },
    { title: "There be 疑问句", pattern: "Is there / Are there + 名词?", examples: ["Is there any water on Mars?", "Are there any aliens?"] },
    { title: "回答", pattern: "Yes, there is/are. / No, there isn't/aren't.", examples: ["Yes, there is.", "No, there aren't any living things."] },
    { title: "Can 表能力", pattern: "主语 + can + 动词原形", examples: ["We can see the Sun and the clouds.", "What can you see in the sky?"] }
  ]},
  { title: "情态动词 should/can", desc: "用 should 和 can 讨论节能建议。", rules: [
    { title: "提建议 should", pattern: "主语 + should + 动词原形", examples: ["We should save energy.", "We should unplug computers and TVs."] },
    { title: "表能力 can", pattern: "主语 + can + 动词原形", examples: ["We can take quick showers.", "We can use LED lighting.", "Running water can make electricity."] },
    { title: "疑问句", pattern: "How can we + 动词原形?", examples: ["How can we save energy?", "What should we do?", "Where does water come from?"] }
  ]}
];

// Build dialogues from expressions for units 2-6
function buildDialogue(unitNum) {
  var exprUnit = (d.IRREGULAR_VERBS && false) ? null : null;
  var allExpr = [
    [ // U1 already has manual
      [{ speakers: ["Zhang Peng","Peter"], lines: [
        {speaker:"Zhang Peng",en:"Hi, Peter! How was your weekend?",cn:"嗨，彼得！你周末过得怎么样？"},
        {speaker:"Peter",en:"Not too bad, thanks. And you?",cn:"还不错，谢谢。你呢？"},
        {speaker:"Zhang Peng",en:"It was great! I climbed the Great Wall.",cn:"非常棒！我去爬长城了。"},
        {speaker:"Peter",en:"Wow! The Great Wall is amazing.",cn:"哇！长城太了不起了。"},
        {speaker:"Zhang Peng",en:"Yes, it is! It's 21,000 kilometres in all. What did you do, Peter?",cn:"是的！总共有两万一千公里长。你做什么了彼得？"},
        {speaker:"Peter",en:'I visited the Gingerbread House last Saturday.',cn:"我上周六去参观了姜饼屋。"},
        {speaker:"Zhang Peng",en:"What did you do there? Eat gingerbread?",cn:"你在那儿做了什么？吃姜饼吗？"},
        {speaker:"Peter",en:"Ha! Ha! No! It's a beautiful train station in New Zealand.",cn:"哈哈！不是！那是新西兰一个漂亮的火车站。"},
        {speaker:"Zhang Peng",en:"That sounds interesting. Please send me some pictures.",cn:"听起来很有趣。请给我发些照片。"}
      ]},
      { speakers: ["Binbin","Sarah","Amy"], lines: [
        {speaker:"Amy",en:"Where did you go over the summer holidays, Binbin?",cn:"你暑假去哪儿了斌斌？"},
        {speaker:"Binbin",en:"I went to Xi'an with my family.",cn:"我和家人去西安了。"},
        {speaker:"Sarah",en:"I like Xi'an very much. What did you do there?",cn:"我非常喜欢西安。你们在那儿做了什么？"},
        {speaker:"Binbin",en:"We ate some famous Xi'an noodles. Then we went to see the Terracotta Warriors.",cn:"我们吃了著名的西安面条，然后去看了兵马俑。"},
        {speaker:"Sarah",en:"Wow! I really want to go there! How was it?",cn:"哇！我真的很想去！怎么样？"},
        {speaker:"Binbin",en:"Amazing! There are over seven thousand clay warriors and one hundred horses.",cn:"太棒了！有超过七千个陶土士兵和一百匹马。"},
        {speaker:"Amy",en:"I saw pictures on the internet. What else did you do?",cn:"我在网上看过图片。你们还做了什么？"},
        {speaker:"Binbin",en:"Well, we walked around the old city and rode bikes on the old city wall.",cn:"我们在老城逛了逛，还在城墙上骑了自行车。"},
        {speaker:"Amy",en:"That sounds great fun!",cn:"听起来太好玩了！"}
      ]}
    ],
    [ // U2
      [{ speakers: ["Friend","Binbin"], lines: [
        {speaker:"Friend",en:"How was your Mid-Autumn Festival holiday, Binbin?",cn:"你中秋假期过得怎么样斌斌？"},
        {speaker:"Binbin",en:"It was great!",cn:"非常棒！"},
        {speaker:"Friend",en:"Did you take a trip?",cn:"你们去旅行了吗？"},
        {speaker:"Binbin",en:"No, we didn't.",cn:"不，我们没有。"},
        {speaker:"Friend",en:"Did you eat mooncakes?",cn:"你们吃月饼了吗？"},
        {speaker:"Binbin",en:"Yes, we did.",cn:"是的，吃了。"}
      ]},
      { speakers: ["Friend","Student"], lines: [
        {speaker:"Friend",en:"My mother and I went to a marathon on Sunday.",cn:"我和妈妈上周日参加了一场马拉松。"},
        {speaker:"Student",en:"What did you like about it?",cn:"你喜欢这个活动的哪个方面？"},
        {speaker:"Friend",en:"I liked watching the runners.",cn:"我喜欢看参赛者跑步。"},
        {speaker:"Student",en:"What did you do last weekend?",cn:"你上周末做什么了？"}
      ]}
    ],
    [ // U3
      [{ speakers: ["Doctor","Student"], lines: [
        {speaker:"Doctor",en:"How do you feel?",cn:"你感觉怎么样？"},
        {speaker:"Student",en:"I feel ill. My head hurts and I have a runny nose.",cn:"我感觉不太好。头痛还流鼻涕。"},
        {speaker:"Doctor",en:"I'm sorry to hear that. Maybe you should see a doctor.",cn:"很遗憾听到这个。也许你该去看医生。"}
      ]},
      { speakers: ["Teacher","Student"], lines: [
        {speaker:"Teacher",en:"How can we live a healthy life?",cn:"我们怎样才能过健康的生活？"},
        {speaker:"Student",en:"We need to eat healthy food. We should exercise too.",cn:"我们需要吃健康食物，还要运动。"},
        {speaker:"Teacher",en:"Have a healthy diet. Don't stay up late.",cn:"保持健康饮食。不要熬夜。"},
        {speaker:"Teacher",en:"Think about happy things. Join clubs and teams.",cn:"想开心的事。加入俱乐部和团队。"}
      ]}
    ],
    [ // U4
      [{ speakers: ["Mum","Child"], lines: [
        {speaker:"Mum",en:"How are you going to spend your pocket money?",cn:"你打算怎么花零花钱？"},
        {speaker:"Child",en:"I'm going to buy a schoolbag.",cn:"我打算买一个书包。"},
        {speaker:"Child",en:"I also want to buy some books.",cn:"我还想买一些书。"},
        {speaker:"Mum",en:"What else are you going to buy?",cn:"你还打算买什么？"},
        {speaker:"Child",en:"I'm going to buy a pair of sunglasses for Grandpa.",cn:"我打算给爷爷买一副太阳镜。"},
        {speaker:"Child",en:"I also want to buy a microscope.",cn:"我还想买一个显微镜。"}
      ]}
    ],
    [ // U5
      [{ speakers: ["Teacher","Student"], lines: [
        {speaker:"Teacher",en:"What can you see in the sky?",cn:"你能在天空中看到什么？"},
        {speaker:"Student",en:"We can see the Sun and the clouds.",cn:"我们能看到太阳和云。"},
        {speaker:"Student",en:"At night, we can see the Moon and the stars.",cn:"晚上能看到月亮和星星。"}
      ]},
      { speakers: ["Student A","Student B"], lines: [
        {speaker:"Student A",en:"Is there any water on Mars?",cn:"火星上有水吗？"},
        {speaker:"Student B",en:"Yes, there is. There is soil too.",cn:"是的，有的。还有土壤。"},
        {speaker:"Student A",en:"Are there any aliens?",cn:"有外星人吗？"},
        {speaker:"Student B",en:"I don't think so. They say there aren't any living things.",cn:"我不觉得。据说那里没有生物。"},
        {speaker:"Student B",en:"China already put a rover on Mars.",cn:"中国已经在火星上放了探测器。"},
        {speaker:"Student B",en:"The taikonauts get up early in the morning.",cn:"航天员早上起得早。"}
      ]}
    ],
    [ // U6
      [{ speakers: ["Teacher","Student"], lines: [
        {speaker:"Teacher",en:"What do you know about water?",cn:"关于水你知道什么？"},
        {speaker:"Student",en:"Running water can make electricity.",cn:"流水可以发电。"},
        {speaker:"Teacher",en:"Where does water come from?",cn:"水从哪儿来？"},
        {speaker:"Teacher",en:"Wind power, solar power and water power are types of green energy.",cn:"风能、太阳能和水能是绿色能源。"},
        {speaker:"Teacher",en:"But many resources are running out. What should we do?",cn:"但很多资源快耗尽了。我们该怎么办？"}
      ]},
      { speakers: ["Student A","Student B"], lines: [
        {speaker:"Student A",en:"How can we save energy?",cn:"怎么节约能源？"},
        {speaker:"Student B",en:"We can take quick showers.",cn:"可以快速淋浴。"},
        {speaker:"Student B",en:"We can also use LED lighting.",cn:"还可以用LED灯。"},
        {speaker:"Student B",en:"We should always unplug our computers and TVs.",cn:"每次都拔掉电脑电视插头。"},
        {speaker:"Student B",en:"We should use air conditioners less.",cn:"少用空调。"}
      ]}
    ]
  ];
  return allExpr[unitNum - 1];
}

var enhanced = d.UNITS.map(function(unit, i) {
  unit.grammar = grammarData[i] || null;
  unit.dialogues = buildDialogue(i + 1) || [];
  return unit;
});

var out = "// ===================================\n// 佘老师个人教学资料 - 六年级上册\n// 词汇+记忆锦囊+课文+对话剧场+语法小课堂\n// ===================================\n\nvar UNITS = " + JSON.stringify(enhanced, null, 2) + ";\n\nvar IRREGULAR_VERBS = " + JSON.stringify(d.IRREGULAR_VERBS, null, 2) + ";\n\nmodule.exports = { UNITS: UNITS, IRREGULAR_VERBS: IRREGULAR_VERBS };\n";
fs.writeFileSync("./data.js", out, "utf8");
console.log("Done! Units:", enhanced.length);
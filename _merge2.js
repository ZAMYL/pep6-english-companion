const fs = require("fs");
const d = require("./data.js");
const extra = JSON.parse(fs.readFileSync("./_extra.json", "utf8"));

// Remaining dialogues U3-U6
const u3 = [
  { speakers: ["Doctor","Student"], lines: [
    {speaker:"Doctor",en:"How do you feel?",cn:"你感觉怎么样？"},
    {speaker:"Student",en:"I feel ill. My head hurts and I have a runny nose.",cn:"我感觉不太好。头痛还流鼻涕。"},
    {speaker:"Doctor",en:"I'm sorry to hear that. Maybe you should see a doctor.",cn:"很遗憾。也许你该去看医生。"}
  ]},
  { speakers: ["Teacher","Student"], lines: [
    {speaker:"Teacher",en:"How can we live a healthy life?",cn:"怎么过健康的生活？"},
    {speaker:"Student",en:"We need to eat healthy food. We should exercise too.",cn:"要吃健康食物，还要运动。"},
    {speaker:"Teacher",en:"Have a healthy diet. Don't stay up late.",cn:"健康饮食。别熬夜。"},
    {speaker:"Teacher",en:"Think about happy things. Join clubs and teams.",cn:"想开心的事。加入俱乐部。"}
  ]}
];
const u4 = [
  { speakers: ["Mum","Child"], lines: [
    {speaker:"Mum",en:"How are you going to spend your pocket money?",cn:"零花钱打算怎么花？"},
    {speaker:"Child",en:"I'm going to buy a schoolbag.",cn:"我打算买个书包。"},
    {speaker:"Child",en:"I also want to buy some books.",cn:"还想买些书。"},
    {speaker:"Mum",en:"What else are you going to buy?",cn:"还打算买什么？"},
    {speaker:"Child",en:"I'm going to buy a pair of sunglasses for Grandpa.",cn:"打算给爷爷买太阳镜。"},
    {speaker:"Child",en:"I also want to buy a microscope.",cn:"还想买显微镜。"}
  ]}
];
const u5 = [
  { speakers: ["Teacher","Student"], lines: [
    {speaker:"Teacher",en:"What can you see in the sky?",cn:"天空中能看到什么？"},
    {speaker:"Student",en:"We can see the Sun and the clouds.",cn:"能看到太阳和云。"},
    {speaker:"Student",en:"At night, we can see the Moon and the stars.",cn:"晚上能看到月亮和星星。"}
  ]},
  { speakers: ["Student A","Student B"], lines: [
    {speaker:"Student A",en:"Is there any water on Mars?",cn:"火星上有水吗？"},
    {speaker:"Student B",en:"Yes, there is. There is soil too.",cn:"有的。还有土壤。"},
    {speaker:"Student A",en:"Are there any aliens?",cn:"有外星人吗？"},
    {speaker:"Student B",en:"I don't think so. They say there aren't any living things.",cn:"不觉得。据说没有生物。"},
    {speaker:"Student B",en:"China already put a rover on Mars.",cn:"中国已在火星放了探测器。"},
    {speaker:"Student B",en:"The taikonauts get up early in the morning.",cn:"航天员早上起得早。"}
  ]}
];
const u6 = [
  { speakers: ["Teacher","Student"], lines: [
    {speaker:"Teacher",en:"What do you know about water?",cn:"关于水你知道什么？"},
    {speaker:"Student",en:"Running water can make electricity.",cn:"流水可以发电。"},
    {speaker:"Teacher",en:"Where does water come from?",cn:"水从哪儿来？"},
    {speaker:"Teacher",en:"Wind power, solar power and water power are types of green energy.",cn:"风能、太阳能、水能是绿色能源。"},
    {speaker:"Teacher",en:"But many resources are running out. What should we do?",cn:"但很多资源快耗尽了。怎么办？"}
  ]},
  { speakers: ["Student A","Student B"], lines: [
    {speaker:"Student A",en:"How can we save energy?",cn:"怎么节约能源？"},
    {speaker:"Student B",en:"We can take quick showers.",cn:"快速淋浴。"},
    {speaker:"Student B",en:"We can also use LED lighting.",cn:"用LED灯。"},
    {speaker:"Student B",en:"We should always unplug our computers and TVs.",cn:"每次拔掉电脑电视插头。"},
    {speaker:"Student B",en:"We should use air conditioners less.",cn:"少用空调。"}
  ]}
];

var allDialogues = extra.dialogues.concat([u3, u4, u5, u6]);

var enhanced = d.UNITS.map(function(unit, i) {
  unit.grammar = extra.grammar[i] || null;
  unit.dialogues = allDialogues[i] || [];
  return unit;
});

var out = "// ===================================\n// 佘老师个人教学资料 - 六年级上册\n// 词汇+记忆锦囊+课文+对话剧场+语法小课堂\n// ===================================\n\nvar UNITS = " + JSON.stringify(enhanced, null, 2) + ";\n\nvar IRREGULAR_VERBS = " + JSON.stringify(d.IRREGULAR_VERBS, null, 2) + ";\n\nmodule.exports = { UNITS: UNITS, IRREGULAR_VERBS: IRREGULAR_VERBS };\n";
fs.writeFileSync("./data.js", out, "utf8");
console.log("Done! Units:", enhanced.length);
enhanced.forEach(function(u, i) { console.log("U" + (i+1) + ": grammar=" + (u.grammar ? u.grammar.title : "none") + " dialogues=" + u.dialogues.length); });
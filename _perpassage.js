const fs = require("fs");
const d = require("./data.js");

const pe = {
  u1: [
    { summary: "作者参观井冈山革命博物馆，听了红军故事，深受鼓舞推荐大家前往。",
      vocab: [{en:"museum",phonetic:"mjuːˈziːəm",cn:"博物馆"},{en:"volunteer",phonetic:"ˌvɒlənˈtɪə",cn:"志愿者"},{en:"inspiring",phonetic:"ɪnˈspaɪərɪŋ",cn:"鼓舞人心的"},{en:"must-see",phonetic:"mʌst siː",cn:"必看"}],
      highlights: [
        {en:"The volunteers told great stories about the Red Army.",cn:"志愿者讲了关于红军的精彩故事。",why:"told great stories 比 said 更生动"},
        {en:"The stories were really inspiring. I learnt a lot.",cn:"故事真鼓舞人心，学到很多。",why:"inspiring + learnt a lot 表达感受和收获"}
      ]},
    { summary: "作者爬井冈山拍竹林瀑布，品尝南瓜汤红米饭，交通方便想再去。",
      vocab: [{en:"bamboo forest",phonetic:"bæmˈbuː ˈfɒrɪst",cn:"竹林"},{en:"waterfall",phonetic:"ˈwɔːtəfɔːl",cn:"瀑布"},{en:"pumpkin soup",phonetic:"ˈpʌmpkɪn suːp",cn:"南瓜汤"},{en:"restaurant",phonetic:"ˈrestrɒnt",cn:"餐厅"}],
      highlights: [
        {en:"We climbed the Jinggang Mountains and took many photos of the bamboo forest and beautiful waterfalls.",cn:"爬井冈山拍了竹林瀑布照片。",why:"climbed + took 并列动作画面感强"},
        {en:"I want to go there again!",cn:"我想再去一次！",why:"简洁结尾表达喜爱"}
      ]}
  ],
  u2: [
    { summary: "端午节看龙舟赛，龙舟像彩龙，鼓手敲鼓划手齐划，最喜欢的队赢了好开心。",
      vocab: [{en:"dragon boat",phonetic:"ˈdræɡən bəʊt",cn:"龙舟"},{en:"drummer",phonetic:"ˈdrʌmə",cn:"鼓手"},{en:"rower",phonetic:"ˈrəʊə",cn:"划手"},{en:"exciting",phonetic:"ɪkˈsaɪtɪŋ",cn:"激动人心的"}],
      highlights: [
        {en:"The boats looked like long dragons painted in red, yellow and green.",cn:"龙舟像涂着红黄绿色的长龙。",why:"looked like 比喻+颜色词画面满分"},
        {en:"I love this festival because we all get together and have a great time.",cn:"我爱这节日因为大家聚一起很开心。",why:"because 引出原因万能句"}
      ]}
  ],
  u3: [
    { summary: "丽华写信关心生病小明，给四条健康建议：多吃蔬果、多喝温水、充足睡眠、适度运动。",
      vocab: [{en:"feel well",phonetic:"fiːl wel",cn:"身体好"},{en:"vitamin",phonetic:"ˈvɪtəmɪn",cn:"维生素"},{en:"enough",phonetic:"ɪˈnʌf",cn:"足够的"},{en:"light exercise",phonetic:"laɪt ˈeksəsaɪz",cn:"轻度运动"}],
      highlights: [
        {en:"Don't worry too much. The doctor will help you get better soon.",cn:"别太担心医生会帮你很快好起来。",why:"安慰别人的好句子"},
        {en:"They are full of vitamins.",cn:"它们富含维生素。",why:"be full of 比 have 更生动"},
        {en:"Your body needs rest to get strong again.",cn:"身体需要休息来恢复。",why:"need...to... 万能句型"}
      ]}
  ],
  u4: [
    { summary: "三条聪明花钱建议：先存后花、做计划、货比三家，鼓励从小培养理财能力。",
      vocab: [{en:"pocket money",phonetic:"ˈpɒkɪt ˈmʌni",cn:"零花钱"},{en:"save",phonetic:"seɪv",cn:"储蓄"},{en:"compare",phonetic:"kəmˈpeə",cn:"比较"},{en:"skill",phonetic:"skɪl",cn:"技能"}],
      highlights: [
        {en:"Save before you spend.",cn:"先存后花。",why:"四个词的理财金句"},
        {en:"Over time, it will grow into a big amount!",cn:"时间久了积少成多！",why:"over time + grow into 形象"},
        {en:"Every small action counts.",cn:"每个小行动都重要。",why:"every...counts 万能呼吁句"}
      ]}
  ],
  u5: [
    { summary: "航天员王伟介绍太空站生活：早起做实验，吃太空食品，每天锻炼两小时，从太空看地球很美。",
      vocab: [{en:"space station",phonetic:"speɪs ˈsteɪʃn",cn:"空间站"},{en:"experiment",phonetic:"ɪkˈsperɪmənt",cn:"实验"},{en:"rise",phonetic:"raɪz",cn:"升起"},{en:"ocean",phonetic:"ˈəʊʃn",cn:"海洋"}],
      highlights: [
        {en:"The Sun rises 16 times a day in space!",cn:"太空中太阳一天升起16次！",why:"惊人事实开篇抓眼球"},
        {en:"The Earth looks so beautiful from here.",cn:"地球从这儿看太美了。",why:"颜色词排比满分写景"}
      ]}
  ],
  u6: [
    { summary: "呼吁节约能源：在家关灯、缩短淋浴、拔插头，多用太阳能风能水能。",
      vocab: [{en:"run out",phonetic:"rʌn aʊt",cn:"耗尽"},{en:"coal",phonetic:"kəʊl",cn:"煤"},{en:"solar power",phonetic:"ˈsəʊlə ˈpaʊə",cn:"太阳能"},{en:"action",phonetic:"ˈækʃn",cn:"行动"}],
      highlights: [
        {en:"Many of our energy sources are running out.",cn:"很多能源正在耗尽。",why:"run out 比 finish 更地道"},
        {en:"These sources will never run out and they are clean.",cn:"这些能源用不完而且很清洁。",why:"never+and 并列说服句式"},
        {en:"Every small action counts.",cn:"每个小行动都重要。",why:"简洁有力的呼吁"}
      ]}
  ]
};

d.UNITS.forEach(function(unit, i) {
  var key = "u" + (i+1);
  if (unit.reading && unit.reading.passages && pe[key]) {
    unit.reading.passages.forEach(function(p, j) {
      if (pe[key][j]) {
        p.summary = pe[key][j].summary;
        p.vocab = pe[key][j].vocab;
        p.highlights = pe[key][j].highlights;
      }
    });
    delete unit.reading.summary;
    delete unit.reading.vocab;
    delete unit.reading.highlights;
  }
});

var out = "// ===================================\n// 佘老师个人教学资料\n// ===================================\n\nvar UNITS = " + JSON.stringify(d.UNITS, null, 2) + ";\n\nvar IRREGULAR_VERBS = " + JSON.stringify(d.IRREGULAR_VERBS, null, 2) + ";\n\nmodule.exports = { UNITS: UNITS, IRREGULAR_VERBS: IRREGULAR_VERBS };\n";
fs.writeFileSync("./data.js", out, "utf8");
console.log("Done!");
d.UNITS.forEach(function(u,i) {
  u.reading.passages.forEach(function(p,j) {
    console.log("U"+(i+1)+" P"+(j+1)+": summary="+(p.summary?"ok":"X")+" vocab="+(p.vocab?p.vocab.length:0)+" highlights="+(p.highlights?p.highlights.length:0));
  });
});
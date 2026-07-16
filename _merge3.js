const fs = require("fs");
const d = require("./data.js");
const extra = JSON.parse(fs.readFileSync("./_extra2.json", "utf8"));

var enhanced = d.UNITS.map(function(unit, i) {
  unit.coreQuestion = extra.coreQuestions[i];
  unit.letsLearn = extra.letsLearn[i];
  unit.reading = extra.readings[i];
  return unit;
});

var out = "// ===================================\n// 佘老师个人教学资料 - 六年级上册\n// 词汇+句子+课文(对话+阅读+语法) 全配齐\n// ===================================\n\nvar UNITS = " + JSON.stringify(enhanced, null, 2) + ";\n\nvar IRREGULAR_VERBS = " + JSON.stringify(d.IRREGULAR_VERBS, null, 2) + ";\n\nmodule.exports = { UNITS: UNITS, IRREGULAR_VERBS: IRREGULAR_VERBS };\n";
fs.writeFileSync("./data.js", out, "utf8");
console.log("Done! Units:", enhanced.length);
enhanced.forEach(function(u, i) {
  console.log("U"+(i+1)+": reading=" + (u.reading ? u.reading.cnTitle : "none") + " letsLearn=" + u.letsLearn.length + " items");
});
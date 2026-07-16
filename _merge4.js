const fs = require("fs");
const d = require("./data.js");
const enrich = JSON.parse(fs.readFileSync("./_enrich.json", "utf8")).readingEnrich;

d.UNITS.forEach(function(unit, i) {
  if (unit.reading && enrich[i]) {
    unit.reading.summary = enrich[i].summary;
    unit.reading.vocab = enrich[i].vocab;
    unit.reading.highlights = enrich[i].highlights;
  }
});

var out = "// ===================================\n// 佘老师个人教学资料 - 六年级上册\n// ===================================\n\nvar UNITS = " + JSON.stringify(d.UNITS, null, 2) + ";\n\nvar IRREGULAR_VERBS = " + JSON.stringify(d.IRREGULAR_VERBS, null, 2) + ";\n\nmodule.exports = { UNITS: UNITS, IRREGULAR_VERBS: IRREGULAR_VERBS };\n";
fs.writeFileSync("./data.js", out, "utf8");
console.log("Enriched! Units:", d.UNITS.length);
d.UNITS.forEach(function(u, i) {
  console.log("U"+(i+1)+": summary="+(u.reading.summary?"ok":"MISS")+" vocab="+(u.reading.vocab?u.reading.vocab.length:0)+" highlights="+(u.reading.highlights?u.reading.highlights.length:0));
});
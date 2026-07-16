// ===================================
// pages/detail/detail.js
// 核心功能页逻辑：Tab切换、发音、意群展开
// ===================================
const { UNITS } = require('../../data.js');

Page({
  data: {
    unit: null,
    activeTab: 'words',
    expandedIdx: -1,
    mnemonicOpenIdx: -1
  },

  audioCtx: null,

  onLoad(options) {
    const unitId = options.unitId;
    const unit = UNITS.find(u => u.id === unitId);
    if (unit) {
      // 预处理对话角色名
      if (unit.dialogues) {
        unit.dialogues.forEach(function(d) {
          d.speakersStr = d.speakers.join('  &  ');
        });
        if (unit.reading && unit.reading.passages) {
          unit.reading.passages.forEach(function(p) {
            var sents = p.text.match(/[^.!?]+[.!?]+/g) || [p.text];
            p.sentences = sents.map(function(s) { return s.trim(); });
            p.starsStr = p.stars > 0 ? new Array(p.stars + 1).join('★') : '';
          });
        }
      }
      this.setData({ unit });
      wx.setNavigationBarTitle({ title: unit.title + ' ' + unit.subtitle });
    } else {
      wx.showToast({ title: '单元未找到', icon: 'error' });
    }
  },


  // ---- 格式化对话角色名 ----
  formatSpeakers(arr) {
    return arr ? arr.join(' & ') : '';
  },

  onUnload() {
    if (this.audioCtx) {
      this.audioCtx.destroy();
      this.audioCtx = null;
    }
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab, expandedIdx: -1, mnemonicOpenIdx: -1 });
  },

  // ---- 词汇发音 ----
  playWord(e) {
    var text = e.currentTarget.dataset.text;
    this._playAudio(text);
    wx.showToast({ title: '🔊 发音中', icon: 'none', duration: 800 });
  },

  // ---- 课文整句发音 ----
  playSentence(e) {
    var text = e.currentTarget.dataset.text;
    this._playAudio(text);
    wx.showToast({ title: '🔊 朗读中', icon: 'none', duration: 800 });
  },

  // ---- 记忆锦囊展开 / 收起 ----
  toggleMnemonic(e) {
    var widx = e.currentTarget.dataset.widx;
    this.setData({ mnemonicOpenIdx: this.data.mnemonicOpenIdx === widx ? -1 : widx });
  },

  // ---- 课文句子展开 / 收起 ----
  toggleExpand(e) {
    var idx = e.currentTarget.dataset.idx;
    this.setData({
      expandedIdx: this.data.expandedIdx === idx ? -1 : idx
    });
  }
});
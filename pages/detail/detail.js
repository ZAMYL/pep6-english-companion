// ===================================
// pages/detail/detail.js
// 核心功能页逻辑：Tab切换、发音、意群展开
// ===================================
const { UNITS } = require('../../data.js');

Page({
  data: {
    unit: null,
    activeTab: 'words',
    expandedIdx: -1
  },

  audioCtx: null,

  onLoad(options) {
    const unitId = options.unitId;
    const unit = UNITS.find(u => u.id === unitId);
    if (unit) {
      this.setData({ unit });
      wx.setNavigationBarTitle({ title: unit.title + ' ' + unit.subtitle });
    } else {
      wx.showToast({ title: '单元未找到', icon: 'error' });
    }
  },

  onUnload() {
    if (this.audioCtx) {
      this.audioCtx.destroy();
      this.audioCtx = null;
    }
  },

  // ---- Tab 切换 ----
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab, expandedIdx: -1 });
  },

  // ---- 词汇发音 ----
  playWord(e) {
    const text = e.currentTarget.dataset.text;
    this._playAudio(text);
    wx.showToast({ title: '正在发音...', icon: 'none', duration: 800 });
  },

  // ---- 课文整句发音 ----
  playSentence(e) {
    const text = e.currentTarget.dataset.text;
    this._playAudio(text);
    wx.showToast({ title: '正在朗读...', icon: 'none', duration: 800 });
  },

  // ---- 意群片段发音 ----
  playChunk(e) {
    const text = e.currentTarget.dataset.text;
    this._playAudio(text);
  },

  // ---- 内部：有道 TTS 播放 ----
  _playAudio(text) {
    if (this.audioCtx) {
      this.audioCtx.stop();
      this.audioCtx.destroy();
    }
    const url = 'https://dict.youdao.com/dictvoice?type=1&audio=' + encodeURIComponent(text);
    const audio = wx.createInnerAudioContext();
    audio.src = url;
    audio.play();
    audio.onEnded(() => {
      audio.destroy();
      if (this.audioCtx === audio) this.audioCtx = null;
    });
    audio.onError((err) => {
      console.error('音频播放失败:', err);
      wx.showToast({ title: '发音失败，请重试', icon: 'none' });
      audio.destroy();
      if (this.audioCtx === audio) this.audioCtx = null;
    });
    this.audioCtx = audio;
  },

  // ---- 课文句子展开 / 收起 ----
  toggleExpand(e) {
    const idx = e.currentTarget.dataset.idx;
    this.setData({
      expandedIdx: this.data.expandedIdx === idx ? -1 : idx
    });
  }
});
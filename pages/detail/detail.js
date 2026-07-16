// ===================================
// pages/detail/detail.js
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
      if (unit.dialogues) {
        unit.dialogues.forEach(function(d) {
          d.speakersStr = d.speakers.join('  &  ');
        });
      }
      if (unit.reading && unit.reading.passages) {
        unit.reading.passages.forEach(function(p) {
          var sents = p.text.match(/[^.!?]+[.!?]+/g) || [p.text];
          p.sentences = sents.map(function(s) { return s.trim(); });
          p.starsStr = p.stars > 0 ? new Array(p.stars + 1).join('★') : '';
        });
      }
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

  switchTab(e) {
    var tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab, expandedIdx: -1, mnemonicOpenIdx: -1 });
  },

  playWord(e) {
    this._playAudio(e.currentTarget.dataset.text);
  },

  playSentence(e) {
    this._playAudio(e.currentTarget.dataset.text);
  },

  _playAudio(text) {
    if (!text) return;
    var clean = text.replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'").trim();
    if (clean.length > 200) clean = clean.substring(0, 200).replace(/\s+\S*$/, '');

    if (this.audioCtx) {
      try { this.audioCtx.stop(); } catch (e) {}
      try { this.audioCtx.destroy(); } catch (e) {}
      this.audioCtx = null;
    }

    var audio = wx.createInnerAudioContext();
    audio.src = 'https://dict.youdao.com/dictvoice?type=1&audio=' + encodeURIComponent(clean);
    audio.obeyMuteSwitch = false;

    audio.onError(function(err) {
      wx.showToast({ title: '发音失败', icon: 'none', duration: 1000 });
      try { audio.destroy(); } catch (e) {}
      if (this.audioCtx === audio) this.audioCtx = null;
    }.bind(this));

    audio.onEnded(function() {
      try { audio.destroy(); } catch (e) {}
      if (this.audioCtx === audio) this.audioCtx = null;
    }.bind(this));

    audio.play();
    this.audioCtx = audio;
  },

  toggleMnemonic(e) {
    var widx = e.currentTarget.dataset.widx;
    this.setData({ mnemonicOpenIdx: this.data.mnemonicOpenIdx === widx ? -1 : widx });
  },

  toggleExpand(e) {
    var idx = e.currentTarget.dataset.idx;
    this.setData({ expandedIdx: this.data.expandedIdx === idx ? -1 : idx });
  }
});
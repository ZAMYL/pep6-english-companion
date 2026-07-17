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
          p.starsStr = p.stars > 0 ? new Array(p.stars + 1).join('★') : '';
          if (!p.sentences || p.sentences.length === 0) {
            var enSents = p.text.match(/[^.!?]+[.!?]+/g) || [p.text];
            enSents = enSents.map(function(s) { return s.trim(); });
            var cnSents = p.cn ? p.cn.match(/[^。！？]+[。！？]+/g) : null;
            if (!cnSents || cnSents.length === 0) cnSents = [p.cn || ''];
            cnSents = cnSents.map(function(s) { return s.trim(); });
            p.sentences = enSents.map(function(en, i) {
              return { en: en, cn: cnSents[i] || '' };
            });
          }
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
    var clean = text.replace(/[.,!?;:'"()\-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (clean.length > 180) clean = clean.substring(0, 180).replace(/\s+\S*$/, '');
    if (!clean) return;

    if (this.audioCtx) {
      try { this.audioCtx.stop(); } catch (e) {}
      try { this.audioCtx.destroy(); } catch (e) {}
      this.audioCtx = null;
    }

    var audio = wx.createInnerAudioContext();
    audio.src = 'https://dict.youdao.com/dictvoice?le=en&type=1&audio=' + encodeURIComponent(clean);
    audio.obeyMuteSwitch = false;

    audio.onError(function(err) {
      console.error('TTS error:', clean.substring(0, 30), err.errMsg);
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

  onCatTap() {
    var msgs = [
      '🐱 喵~ 选个单元开始吧！',
      '⭐ 今天也要加油哦！',
      '📚 学习使我快乐！',
      '💚 喵呜~ 你好棒！',
      '☀️ 每天进步一点点~'
    ];
    wx.showToast({ title: msgs[Math.floor(Math.random()*msgs.length)], icon: 'none', duration: 1800 });
  },

  toggleExpand(e) {
    var idx = e.currentTarget.dataset.idx;
    this.setData({ expandedIdx: this.data.expandedIdx === idx ? -1 : idx });
  }
});
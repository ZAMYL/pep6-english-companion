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

  // ---- 内部：有道 TTS 播放 ----
  _playAudio(text) {
    if (!text) return;

    var clean = text
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[;；]/g, ',')
      .trim();

    // 超长截断
    if (clean.length > 200) {
      clean = clean.substring(0, 200).replace(/\s+\S*$/, '');
    }

    // 停掉旧音频
    if (this.audioCtx) {
      try { this.audioCtx.stop(); } catch (e) {}
      try { this.audioCtx.destroy(); } catch (e) {}
      this.audioCtx = null;
    }

    var url = 'https://dict.youdao.com/dictvoice?type=1&audio=' + encodeURIComponent(clean);
    console.log('[TTS]', clean.substring(0, 40));

    var audio = wx.createInnerAudioContext();
    audio.src = url;
    audio.obeyMuteSwitch = false;

    audio.onError((err) => {
      console.error('[TTS] 播放失败 errCode=' + (err ? err.errCode : '?'));

      // 域名拦截
      if (err && err.errCode === 10001) {
        wx.showToast({ title: '请在详情-本地设置中勾选"不校验合法域名"', icon: 'none', duration: 2500 });
      } else {
        wx.showToast({ title: '发音失败，请重试', icon: 'none', duration: 1200 });
      }

      try { audio.destroy(); } catch (e) {}
      if (this.audioCtx === audio) this.audioCtx = null;
    });

    audio.onEnded(() => {
      try { audio.destroy(); } catch (e) {}
      if (this.audioCtx === audio) this.audioCtx = null;
    });

    audio.play();
    this.audioCtx = audio;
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
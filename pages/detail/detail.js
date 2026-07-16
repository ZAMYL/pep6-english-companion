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
  _playingToast: null,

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

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab, expandedIdx: -1 });
  },

  playWord(e) {
    const text = e.currentTarget.dataset.text;
    this._playAudio(text, '词汇');
  },

  playSentence(e) {
    const text = e.currentTarget.dataset.text;
    this._playAudio(text, '句子');
  },

  playChunk(e) {
    const text = e.currentTarget.dataset.text;
    this._playAudio(text, '');
  },

  // ---- 内部：有道 TTS 播放 ----
  _playAudio(text, label) {
    if (!text) return;

    // 清理文本：去掉特殊引号、多余符号，避免 URL 编码问题
    var clean = text
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[;；]/g, ',')
      .trim();

    // 文本太长时分段（有道单次限制约 200 字符）
    var maxLen = 180;
    if (clean.length > maxLen) {
      clean = clean.substring(0, maxLen).replace(/\s+\S*$/, '');
    }

    // 停掉旧音频
    if (this.audioCtx) {
      try { this.audioCtx.stop(); } catch (e) {}
      try { this.audioCtx.destroy(); } catch (e) {}
      this.audioCtx = null;
    }

    var url = 'https://dict.youdao.com/dictvoice?type=1&audio=' + encodeURIComponent(clean);
    console.log('[TTS]', url);

    var audio = wx.createInnerAudioContext();
    audio.src = url;
    audio.obeyMuteSwitch = false;

    // 播放提示
    if (label) {
      wx.showToast({ title: '正在朗读' + label + '...', icon: 'none', duration: 600 });
    }

    audio.onCanplay(() => {
      audio.play();
    });

    audio.onPlay(() => {
      console.log('[TTS] playing');
    });

    audio.onEnded(() => {
      console.log('[TTS] ended');
      try { audio.destroy(); } catch (e) {}
      if (this.audioCtx === audio) this.audioCtx = null;
    });

    audio.onError((err) => {
      console.error('[TTS] error:', JSON.stringify(err));
      var msg = '发音失败';
      if (err && err.errCode === 10001) {
        msg = '请关闭开发者工具中的"不校验合法域名"开关';
      }
      wx.showToast({ title: msg, icon: 'none', duration: 1500 });
      try { audio.destroy(); } catch (e) {}
      if (this.audioCtx === audio) this.audioCtx = null;
    });

    // 直接播放（有 onCanplay 兜底）
    audio.play();
    this.audioCtx = audio;
  },

  toggleExpand(e) {
    const idx = e.currentTarget.dataset.idx;
    this.setData({
      expandedIdx: this.data.expandedIdx === idx ? -1 : idx
    });
  }
});
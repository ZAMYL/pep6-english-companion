// ===================================
// pages/index/index.js
// 单元选择页逻辑
// ===================================
const { UNITS } = require('../../data.js');

Page({
  data: {
    units: UNITS
  },

  onLoad() {
    console.log('首页加载完成，共 ' + UNITS.length + ' 个单元');
  },

  // 点击卡片跳转到详情页
  goDetail(e) {
    const unitId = e.currentTarget.dataset.unitid;
    wx.navigateTo({
      url: '/pages/detail/detail?unitId=' + unitId
    });
  }
});

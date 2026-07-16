const fs = require('fs');
const w = fs.readFileSync('./pages/detail/detail.wxml', 'utf-8');

// Positions
const tb = w.indexOf('<view class="tab-bar tab-bar-four">');
const tbe = w.indexOf('</view>', tb) + 7;
const rs = w.indexOf('4. 阅读篇章');
const br = w.lastIndexOf('</view>', rs);
const oh = w.indexOf('<view class="empty-hint" wx:if="{{!unit.coreQuestion}}">');
const oe = w.indexOf('</view>', oh) + 7;

// New tab bar
const newBar = [
  '<view class="tab-bar tab-bar-five">',
  '    <view class="tab-item {{activeTab === \'words\' ? \'tab-active\' : \'\'}}" bindtap="switchTab" data-tab="words">词汇</view>',
  '    <view class="tab-item {{activeTab === \'sentences\' ? \'tab-active\' : \'\'}}" bindtap="switchTab" data-tab="sentences">句子</view>',
  '    <view class="tab-item {{activeTab === \'dialogues\' ? \'tab-active\' : \'\'}}" bindtap="switchTab" data-tab="dialogues">课文</view>',
  '    <view class="tab-item {{activeTab === \'reading\' ? \'tab-active\' : \'\'}}" bindtap="switchTab" data-tab="reading">阅读</view>',
  '    <view class="tab-item {{activeTab === \'grammar\' ? \'tab-active\' : \'\'}}" bindtap="switchTab" data-tab="grammar">语法</view>',
  '  </view>'
].join('\r\n');

// Assemble
const result =
  w.substring(0, tb) +
  newBar +
  w.substring(tbe, br + 7) +
  '\r\n  </view>\r\n\r\n  <!-- ====== 阅读 Tab ====== -->\r\n  <view class="tab-content" wx:if="{{activeTab === \'reading\'}}">\r\n' +
  w.substring(br + 7, oh) +
  '\r\n    <view class="empty-hint" wx:if="{{!unit.reading}}">暂无阅读内容</view>\r\n  </view>' +
  w.substring(oe);

const ov = (result.match(/<view\b/g) || []).length;
const cv = (result.match(/<\/view>/g) || []).length;
console.log('Views: ' + ov + '/' + cv + ' ' + (ov === cv ? 'OK' : 'FAIL'));
console.log('p1+p2+newBar: ' + ((w.substring(0, tb) + 'BAR' + w.substring(tbe, br + 7)).match(/<view\b/g)||[]).length + '/' + ((w.substring(0, tb) + 'BAR' + w.substring(tbe, br + 7)).match(/<\/view>/g)||[]).length);console.log('Reading content: ' + (w.substring(br + 7, oh).match(/<view\b/g)||[]).length + '/' + (w.substring(br + 7, oh).match(/<\/view>/g)||[]).length));console.log('Grammar tail: ' + (w.substring(oe).match(/<view\b/g)||[]).length + '/' + (w.substring(oe).match(/<\/view>/g)||[]).length));if (ov === cv) fs.writeFileSync('./pages/detail/detail.wxml', result);
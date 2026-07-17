import os, re

BASE = r"D:\wxxcx\xzlpep6"

def read(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

def write(path, content):
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

# === 1. app.wxss ===
app = read(os.path.join(BASE, "app.wxss"))
# Add pink/purple vars after orange
app = app.replace(
    "--orange: #F5A66E;",
    "--orange: #F5A66E;\n  --pink: #F2A7B3;\n  --pink-pale: #FDF0F3;\n  --purple: #C4A7E7;\n  --purple-pale: #F3EDFA;"
)
# Change gradient
app = app.replace(
    "background: linear-gradient(135deg, var(--green-pale) 0%, var(--blue-pale) 100%);",
    "background: linear-gradient(180deg, #F0F7F4 0%, #F5F0F7 50%, #F0F4F8 100%);"
)
# Add cat animation before end
app = app.rstrip() + """

/* 小猫咪弹跳动画 */
@keyframes catBounce {
  0%, 100% { transform: translateY(0) rotate(-5deg); }
  25% { transform: translateY(-12rpx) rotate(0deg); }
  50% { transform: translateY(0) rotate(5deg); }
  75% { transform: translateY(-6rpx) rotate(0deg); }
}
"""
write(os.path.join(BASE, "app.wxss"), app)
print("1. app.wxss done")

# === 2. index.wxss ===
idx_css = read(os.path.join(BASE, "pages", "index", "index.wxss"))
# Card border-radius
idx_css = idx_css.replace("border-radius: 24rpx;", "border-radius: 32rpx;")
# Add cat CSS
idx_css = idx_css.rstrip() + """

/* 小猫咪 */
.cat-mascot {
  position: fixed; bottom: 130rpx; right: 24rpx;
  width: 72rpx; height: 72rpx; font-size: 52rpx;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #FFF5F5, #FFE8EC);
  border-radius: 50%;
  box-shadow: 0 4rpx 20rpx rgba(242,167,179,0.25);
  z-index: 999;
  animation: catBounce 3s ease-in-out infinite;
}
.cat-mascot:active { transform: scale(1.2) rotate(10deg); }
"""
write(os.path.join(BASE, "pages", "index", "index.wxss"), idx_css)
print("2. index.wxss done")

# === 3. detail.wxss ===
det_css = read(os.path.join(BASE, "pages", "detail", "detail.wxss"))
# Tab bar capsule
det_css = det_css.replace("border-radius: 20rpx; padding: 6rpx; margin-bottom: 28rpx; box-shadow: 0 4rpx 16rpx rgba(126,200,160,0.10);",
                           "border-radius: 36rpx; padding: 6rpx; margin-bottom: 28rpx; box-shadow: 0 4rpx 16rpx rgba(126,200,160,0.10);")
det_css = det_css.replace("border-radius: 16rpx; }  /* tab item */",
                           "border-radius: 32rpx; }  /* tab item */")
# Actually the tab-item line is different, let me find it
det_css = det_css.replace(
    ".tab-item { flex: 1; text-align: center; padding: 20rpx 0; font-size: 28rpx; font-weight: 600; color: #9AAA9C; border-radius: 16rpx; }",
    ".tab-item { flex: 1; text-align: center; padding: 20rpx 0; font-size: 28rpx; font-weight: 600; color: #9AAA9C; border-radius: 32rpx; }"
)
# Word card
det_css = det_css.replace(
    ".word-card { background: #FFFFFF; border-radius: 20rpx;",
    ".word-card { background: #FFFFFF; border-radius: 28rpx 6rpx 28rpx 6rpx; margin-right: 14rpx;"
)
# Mnemonic box
det_css = det_css.replace(
    "border-radius: 16rpx; border: 1rpx solid #F5E1CC;",
    "border-radius: 20rpx 20rpx 6rpx 20rpx; border: 1rpx solid #F5E1CC;"
)
# Section badge
det_css = det_css.replace(
    ".section-badge { font-size: 24rpx; font-weight: 700; color: #7EC8A0; background: #E8F5EC; display: inline-block; padding: 8rpx 18rpx; border-radius: 20rpx; margin-bottom: 18rpx; }",
    ".section-badge { font-size: 24rpx; font-weight: 700; color: #7EC8A0; background: #E8F5EC; display: inline-block; padding: 8rpx 18rpx; border-radius: 20rpx 20rpx 4rpx 20rpx; margin-bottom: 18rpx; }"
)
# Dialogue set
det_css = det_css.replace(
    ".dialogue-set { margin-bottom: 36rpx; background: #FFFFFF; border-radius: 18rpx;",
    ".dialogue-set { margin-bottom: 36rpx; background: #FFFFFF; border-radius: 28rpx 28rpx 8rpx 28rpx;"
)
# Dialogue speakers
det_css = det_css.replace(
    ".dialogue-speakers { font-size: 24rpx; color: #3D4F3F; background: #E8F5EC; padding: 8rpx 24rpx; border-radius: 20rpx; font-weight: 700; }",
    ".dialogue-speakers { font-size: 24rpx; color: #3D4F3F; background: #E8F5EC; padding: 8rpx 24rpx; border-radius: 20rpx 20rpx 4rpx 20rpx; font-weight: 700; }"
)
# Dialogue line
det_css = det_css.replace(
    ".dialogue-line { display: flex; align-items: flex-start; padding: 20rpx 18rpx; margin-bottom: 12rpx; background: #FFFFFF; border-radius: 16rpx;",
    ".dialogue-line { display: flex; align-items: flex-start; padding: 20rpx 18rpx; margin-bottom: 12rpx; background: #FFFFFF; border-radius: 18rpx 18rpx 4rpx 18rpx;"
)
# Reading passage
det_css = det_css.replace(
    ".reading-passage { background: #FFFFFF; border-radius: 20rpx;",
    ".reading-passage { background: #FFFFFF; border-radius: 24rpx 24rpx 8rpx 24rpx;"
)
# Reading summary
det_css = det_css.replace(
    ".reading-summary { background: #FFFDF5; border-radius: 14rpx;",
    ".reading-summary { background: #FFFDF5; border-radius: 6rpx 20rpx 6rpx 20rpx;"
)
# Good sentences
det_css = det_css.replace(
    ".rh-item { padding: 16rpx 20rpx; margin-bottom: 10rpx; background: #FFFDF5; border-radius: 12rpx;",
    ".rh-item { padding: 16rpx 20rpx; margin-bottom: 10rpx; background: #FFFDF5; border-radius: 4rpx 18rpx 4rpx 18rpx;"
)
# Writing tip
det_css = det_css.replace(
    ".writing-tip { margin-top: 16rpx; padding: 18rpx 22rpx; background: #E8F5EC; border-radius: 14rpx; }",
    ".writing-tip { margin-top: 16rpx; padding: 18rpx 22rpx; background: #E8F5EC; border-radius: 20rpx 20rpx 6rpx 20rpx; }"
)
# Grammar card
det_css = det_css.replace(
    ".grammar-card { background: #FFFFFF; border-radius: 20rpx;",
    ".grammar-card { background: #FFFFFF; border-radius: 24rpx 24rpx 8rpx 24rpx;"
)
# Add cat CSS
det_css = det_css.rstrip() + """

/* 小猫咪 */
.cat-mascot {
  position: fixed; bottom: 160rpx; right: 24rpx;
  width: 72rpx; height: 72rpx; font-size: 52rpx;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #FFF5F5, #FFE8EC);
  border-radius: 50%;
  box-shadow: 0 4rpx 20rpx rgba(242,167,179,0.25);
  z-index: 999;
  animation: catBounce 3s ease-in-out infinite;
}
.cat-mascot:active { transform: scale(1.2) rotate(10deg); }
"""
write(os.path.join(BASE, "pages", "detail", "detail.wxss"), det_css)
print("3. detail.wxss done")

# === 4. WXML: add cat ===
for page in ["index", "detail"]:
    wxml = read(os.path.join(BASE, "pages", page, page + ".wxml"))
    wxml = wxml.replace(
        "</view>\n",
        '  <view class="cat-mascot" bindtap="onCatTap">🐱</view>\n</view>\n',
        1  # only last occurrence
    )
    # Better approach: add before last </view>
    lines = wxml.split("\n")
    # Find the last </view> (closing container)
    for i in range(len(lines) - 1, -1, -1):
        if lines[i].strip() == "</view>":
            lines.insert(i, '  <view class="cat-mascot" bindtap="onCatTap">🐱</view>')
            break
    wxml = "\n".join(lines)
    write(os.path.join(BASE, "pages", page, page + ".wxml"), wxml)
    print(f"4{page}. {page}.wxml cat added")

# === 5. JS: add onCatTap ===
# index.js
idx_js = read(os.path.join(BASE, "pages", "index", "index.js"))
idx_js = idx_js.replace(
    "  goDetail(e) {\n    const unitId = e.currentTarget.dataset.unitid;\n    wx.navigateTo({\n      url: '/pages/detail/detail?unitId=' + unitId\n    });\n  }\n});",
    "  goDetail(e) {\n    const unitId = e.currentTarget.dataset.unitid;\n    wx.navigateTo({\n      url: '/pages/detail/detail?unitId=' + unitId\n    });\n  },\n\n  onCatTap() {\n    var msgs = [\"喵~ 加油！\", \"你真棒！\", \"再读一遍吧~\", \"英语越来越好了！\", \"喵呜~ 休息一下？\"];\n    wx.showToast({ title: msgs[Math.floor(Math.random()*msgs.length)], icon: \"none\", duration: 1500 });\n  },\n});"
)
write(os.path.join(BASE, "pages", "index", "index.js"), idx_js)
print("5. index.js done")

# detail.js
det_js = read(os.path.join(BASE, "pages", "detail", "detail.js"))
det_js = det_js.replace(
    "\n  toggleExpand(e) {",
    "\n  onCatTap() {\n    var msgs = [\"喵~ 加油！\", \"你真棒！\", \"再读一遍吧~\", \"英语越来越好了！\", \"喵呜~ 休息一下？\"];\n    wx.showToast({ title: msgs[Math.floor(Math.random()*msgs.length)], icon: \"none\", duration: 1500 });\n  },\n\n  toggleExpand(e) {"
)
write(os.path.join(BASE, "pages", "detail", "detail.js"), det_js)
print("6. detail.js done")

print("=== ALL DONE ===")

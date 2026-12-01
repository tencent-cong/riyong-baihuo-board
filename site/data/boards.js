/* 集中榜单（选品榜单页顶部 banner 承接）
 * 日常更新：新一期榜单 HTML 放到 site/boards/ 下，在 items 最前面追加一条即可；
 * banner 自动展示第一条为「最新一期」，其余进入「往期榜单」。
 * thumbs 填商品名，缩略图按商品名从公共商品图底池（product-assets.js）调取。
 */
window.BOARDS_DATA = {
  "label": "集中榜单",
  "items": [
    {
      "id": "2026-11-30_cid-hot",
      "title": "日百家纺CID爆品榜",
      "subtitle": "年货节好物推荐",
      "period": "11月下",
      "date": "2026-11-30",
      "link": "CID链路 · 京东/拼多多",
      "href": "boards/2026-11-30_cid-hot.html",
      "source": "爆品榜-11月下",
      "stats": [
        { "k": "商品数", "v": "32款" },
        { "k": "场景数", "v": "5大场景" },
        { "k": "最高CVR", "v": "19.6%" },
        { "k": "最高ROI", "v": "2.80" },
        { "k": "客单价", "v": "¥7.9-89.9" }
      ],
      "scenes": [
        { "icon": "🧧", "name": "新年氛围", "count": 10 },
        { "icon": "🧹", "name": "清洁收纳", "count": 6 },
        { "icon": "🔥", "name": "暖冬养生", "count": 6 },
        { "icon": "🪷", "name": "长线稳定", "count": 6 },
        { "icon": "🌱", "name": "阳台种植", "count": 4 }
      ],
      "thumbs": ["招财进宝冰箱贴", "天官赐福门贴", "中国结装饰灯", "千鸟格收纳盒", "保暖护膝", "五路财神摆件"]
    }
  ]
};

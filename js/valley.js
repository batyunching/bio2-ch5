/* =========================================================
   黏土守護谷地圖（首頁）— 全部原創、程式繪製
   一張地圖放進多種生態系：高山、丘陵、森林、草原、沙漠、池塘、溪流、溼地、河口、紅樹林、沙灘、海洋。
   VALLEY.svg(healed) 回傳整張地圖：每個學習站還沒完成時，該站的東西是灰暗、受損的樣子；
   完成後恢復色彩，小動物也會回來（定格動畫風擺動）。
   healed = { intro:true, '5-1':false, '5-2':false, '5-3':false, summary:false }
   座標：viewBox 0 0 1600 1000（地圖 16:10）
   學習站位置（index.html）：巡守站(256,300)、5-1(608,620)、5-2(992,340)、5-3(1280,700)、瞭望台(1376,220)
   ========================================================= */
(function(){
  'use strict';
  var H = 'url(#vh)';
  function C(x, y, r, col){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + H + '"/>'; }
  function E(x, y, rx, ry, col){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + col + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + H + '"/>'; }
  function P(d, col){ return '<path d="' + d + '" fill="' + col + '"/><path d="' + d + '" fill="' + H + '"/>'; }
  function F(d, col){ return '<path d="' + d + '" fill="' + col + '"/>'; }
  function L(d, col, w){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function at(x, y, s, inner, anim, delay){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + (anim ? '<g class="va"' + (delay != null ? ' style="animation-delay:' + delay + 's"' : '') + '>' + inner + '</g>' : inner) + '</g>'; }
  function emo(x, y, size, g, anim, delay){ return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="middle"' + (anim ? ' class="va"' + (delay != null ? ' style="animation-delay:' + delay + 's"' : '') : '') + '>' + g + '</text>'; }
  function shadow(rx){ return E(0, 2, rx, rx * .26, 'rgba(47,74,34,.22)'); }
  /* 植物與小物件 */
  function tree(col){ return shadow(30) + P('M-6 0 Q-4 -26 -5 -40 L5 -40 Q4 -26 6 0Z', '#8A5A3B') + C(-18, -50, 21, col) + C(18, -52, 21, col) + C(0, -72, 26, col); }
  function pine(col){ return shadow(22) + P('M-4 0 L-4 -14 L4 -14 L4 0Z', '#7A4E33') + P('M0 -84 L20 -50 L10 -50 L26 -22 L-26 -22 L-10 -50 L-20 -50Z', col); }
  function palm(){ return shadow(22) + L('M0 0 Q6 -40 -2 -78', '#A4703F', 9) + P('M-2 -78 Q-40 -88 -54 -64 Q-30 -78 -2 -76Z M-2 -78 Q36 -92 52 -66 Q28 -80 -2 -76Z M-2 -80 Q-14 -108 -40 -104 Q-16 -96 -2 -80Z M-2 -80 Q16 -108 40 -102 Q14 -96 -2 -80Z', '#5FA35A'); }
  function stump(){ return shadow(22) + P('M-14 0 L-12 -16 Q0 -21 12 -16 L14 0Z', '#8A6A50') + E(0, -16, 12, 4, '#C9A57E'); }
  function cactus(){ return shadow(18) + P('M-7 0 L-7 -58 Q0 -68 7 -58 L7 0Z', '#5F9E54') + P('M-7 -30 L-18 -30 Q-24 -30 -24 -38 L-24 -48 Q-19 -54 -15 -48 L-15 -38 L-7 -38Z', '#5F9E54') + P('M7 -38 L17 -38 Q23 -38 23 -46 L23 -54 Q18 -60 14 -54 L14 -46 L7 -46Z', '#5F9E54') + C(0, -64, 4, '#F28CA8'); }
  function reed(x, y){ return L('M' + x + ' ' + y + ' Q' + (x - 3) + ' ' + (y - 26) + ' ' + (x + 2) + ' ' + (y - 48), '#6E9A4A', 4) + E(x + 2, y - 52, 4, 10, '#8A5A3B'); }
  function tuft(x, y, col){ return L('M' + (x - 8) + ' ' + y + ' L' + (x - 12) + ' ' + (y - 14) + ' M' + x + ' ' + y + ' L' + x + ' ' + (y - 18) + ' M' + (x + 8) + ' ' + y + ' L' + (x + 12) + ' ' + (y - 14), col || '#6E9A4A', 4); }
  function flower(x, y, col){ return C(x, y, 6, col) + C(x, y, 2.5, '#F6C945'); }
  function mangrove(){ return shadow(26) + L('M-16 0 Q-14 -14 -4 -22 M16 0 Q14 -14 4 -22 M0 0 L0 -22', '#7A4E33', 5) + C(-14, -36, 16, '#3F8A4B') + C(14, -38, 16, '#3F8A4B') + C(0, -52, 18, '#4E9C55'); }
  function fish(col, flip){ return '<g transform="scale(' + (flip ? -1 : 1) + ' 1)">' + E(0, 0, 20, 10, col) + P('M16 0 L32 -10 L32 10Z', col) + '<circle cx="-10" cy="-2" r="2.4" fill="#2B1D14"/></g>'; }
  function crab(){ return E(0, 0, 16, 11, '#E0604E') + L('M-14 -4 Q-26 -16 -20 -22 M14 -4 Q26 -16 20 -22', '#E0604E', 5) + C(-20, -22, 5, '#E0604E') + C(20, -22, 5, '#E0604E') + '<circle cx="-5" cy="-8" r="2" fill="#2B1D14"/><circle cx="5" cy="-8" r="2" fill="#2B1D14"/>'; }
  function house(col, roof){ return shadow(36) + P('M-28 0 L-28 -36 L28 -36 L28 0Z', col) + P('M-36 -34 L0 -64 L36 -34Z', roof) + P('M-7 0 L-7 -18 L7 -18 L7 0Z', '#8A5A3B') + '<rect x="12" y="-30" width="10" height="10" rx="2" fill="#CFE6F2"/>'; }
  function animal(body, ear){ return shadow(16) + C(0, -16, 16, body) + C(-11, -30, 6, ear || body) + C(11, -30, 6, ear || body) + '<circle cx="-5" cy="-18" r="2.4" fill="#2B1D14"/><circle cx="5" cy="-18" r="2.4" fill="#2B1D14"/>'; }
  /* 生態系名牌：黏土小木牌 */
  function sign(x, y, t){ var w = 22 + t.length * 22; return '<g class="eco-tag" transform="translate(' + x + ' ' + y + ')">' + L('M0 4 L0 30', '#7A4E33', 5) + P('M' + (-w / 2) + ' -18 Q' + (-w / 2) + ' -24 ' + (-w / 2 + 6) + ' -24 L' + (w / 2 - 6) + ' -24 Q' + (w / 2) + ' -24 ' + (w / 2) + ' -18 L' + (w / 2) + ' 2 Q' + (w / 2) + ' 8 ' + (w / 2 - 6) + ' 8 L' + (-w / 2 + 6) + ' 8 Q' + (-w / 2) + ' 8 ' + (-w / 2) + ' 2Z', '#F7E7C6') + '<text x="0" y="-1" text-anchor="middle" font-size="21" font-weight="700" fill="#5A3E2B" font-family="Zen Maru Gothic, Noto Sans TC, sans-serif">' + t + '</text></g>'; }
  function gray(on, inner){ return on ? '<g>' + inner + '</g>' : '<g filter="url(#vgray)" opacity=".8">' + inner + '</g>'; }

  function svg(h){
    h = h || {};
    var s = '<svg class="mapbg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<radialGradient id="vh" cx="34%" cy="26%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b2416" stop-opacity=".18"/></radialGradient>' +
      '<linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE0F2"/><stop offset="1" stop-color="#E8F4F2"/></linearGradient>' +
      '<linearGradient id="vsea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7CC3DA"/><stop offset="1" stop-color="#3F8FB8"/></linearGradient>' +
      '<filter id="vgray"><feColorMatrix type="saturate" values=".12"/></filter>' +
      '<filter id="vw"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="12"/></filter>' +
      '<style>.va{ animation:vbob 1.4s steps(7) infinite; transform-box:fill-box; transform-origin:50% 100%; } @keyframes vbob{ 0%,100%{ transform:translateY(0) rotate(-2deg); } 50%{ transform:translateY(-6px) rotate(2deg); } } .vw2{ animation:vwave 2.4s steps(6) infinite; } @keyframes vwave{ 50%{ transform:translateX(14px); } } @media (prefers-reduced-motion:reduce){ .va, .vw2{ animation:none; } }</style></defs>';

    /* ── 天空、雲、太陽 ── */
    s += '<rect width="1600" height="1000" fill="url(#vsky)"/>' + C(110, 90, 46, '#FCE38A');
    s += '<g opacity=".9">' + C(420, 90, 26, '#fff') + C(450, 80, 32, '#fff') + C(484, 92, 24, '#fff') + C(900, 70, 22, '#fff') + C(926, 62, 28, '#fff') + C(956, 72, 20, '#fff') + '</g>';

    /* ── 高山（後排，有雪頂）── */
    s += '<g filter="url(#vw)">' + P('M380 330 L560 110 L700 280 L840 150 L1010 320 L1160 120 L1300 250 L1400 70 L1560 260 L1640 230 L1640 380 L380 380Z', '#8FB39A') +
      P('M510 170 L560 110 L610 170 L585 162 L560 180 L535 162Z M800 200 L840 150 L880 200 L860 194 L840 208 L820 194Z M1115 175 L1160 120 L1205 175 L1180 168 L1160 184 L1140 168Z M1350 130 L1400 70 L1452 130 L1426 122 L1400 140 L1376 122Z', '#F7F4EC') + '</g>';
    /* 高山針葉林與高山草原（右上瞭望台旁） */
    [[1250, 300, 1], [1290, 318, .85], [1480, 300, .95], [1520, 322, .8], [1440, 330, .75], [1200, 330, .8]].forEach(function(t){ s += at(t[0], t[1], t[2], pine('#3E7A52')); });
    s += flower(1330, 300, '#B79CE0') + flower(1460, 270, '#F2A65A') + flower(1270, 270, '#F6F2E8');

    /* ── 丘陵（左上，梯田茶園）── */
    s += '<g filter="url(#vw)">' + P('M-40 250 Q90 170 230 230 Q340 170 470 250 Q520 300 520 400 L-40 420Z', '#A6CF7E') + '</g>';
    s += L('M10 300 Q120 260 230 300 M20 340 Q140 300 260 336 M300 290 Q380 262 460 300 M300 330 Q390 300 480 340', '#7FB060', 6);

    /* ── 低地大地 ── */
    s += '<g filter="url(#vw)">' + P('M-40 380 Q300 330 620 360 Q900 330 1200 370 Q1420 360 1640 380 L1640 1040 L-40 1040Z', '#B9D99A') + '</g>';

    /* ── 草原（中間，給 5-2 小鎮周圍）── */
    s += '<g filter="url(#vw)">' + P('M720 420 Q900 380 1140 410 Q1220 470 1180 560 Q1000 600 820 580 Q700 540 720 420Z', '#CFE39A') + '</g>';
    [[760, 470], [820, 540], [900, 560], [1080, 560], [1150, 500], [960, 530], [1040, 450]].forEach(function(p){ s += tuft(p[0], p[1], '#8BAE52'); });
    s += flower(870, 500, '#F28CA8') + flower(1110, 540, '#F6C945') + flower(1000, 570, '#B79CE0') + flower(790, 520, '#F2A65A');
    s += at(860, 520, .9, animal('#C9925C', '#A4703F'), true, .3) + emo(1130, 470, 34, '🐄');

    /* ── 沙漠（左下）── */
    s += '<g filter="url(#vw)">' + P('M-40 690 Q120 650 280 700 Q360 760 330 860 Q300 1000 260 1040 L-40 1040Z', '#EBCB8B') + '</g>';
    s += L('M10 760 Q90 730 170 760 M40 840 Q140 806 240 846 M20 930 Q110 900 200 930', '#D4AD68', 5);
    s += at(90, 820, 1, cactus()) + at(230, 900, .8, cactus()) + at(170, 990, .9, cactus()) + emo(70, 960, 34, '🦎', true, .6) + emo(250, 790, 32, '🐪');

    /* ── 溪流：高山 → 森林 → 池塘旁 → 溼地 → 河口 → 海洋 ── */
    var river = 'M700 290 Q640 380 560 430 Q470 490 520 560 Q600 640 760 690 Q900 740 1040 760 Q1180 780 1300 850 Q1380 900 1470 900';
    s += L(river, '#5FA7D3', 44) + L(river, '#A9D6EC', 14);
    s += emo(700, 712, 26, '🐟', true, .2);

    /* ── 池塘（溪流旁）── */
    s += E(400, 520, 92, 40, '#5FA7D3') + E(400, 518, 76, 30, '#8FCBE5');
    s += E(370, 512, 14, 6, '#5E9A55') + E(420, 526, 12, 5, '#5E9A55') + C(372, 508, 5, '#F6C945') + reed(320, 540) + reed(334, 548) + reed(480, 536);
    s += emo(440, 512, 26, '🐸', true, .5) + emo(352, 490, 22, '🦆');

    /* ── 海洋與沙灘（右下）── */
    s += '<g filter="url(#vw)">' + P('M1640 470 Q1470 520 1430 640 Q1400 760 1250 860 Q1120 950 1080 1040 L1640 1040Z', '#F1DDA8') + '</g>';
    s += '<g filter="url(#vw)">' + P('M1640 520 Q1500 560 1470 660 Q1440 780 1300 890 Q1200 960 1170 1040 L1640 1040Z', 'url(#vsea)') + '</g>';
    s += '<g class="vw2">' + L('M1520 640 q14 -10 28 0 q14 10 28 0 M1480 760 q14 -10 28 0 q14 10 28 0 M1400 940 q14 -10 28 0 q14 10 28 0 M1550 860 q14 -10 28 0 q14 10 28 0', '#E6F5FA', 5) + '</g>';
    s += at(1540, 720, 1, fish('#F2A65A'), true, .1) + at(1460, 980, .9, fish('#F6C945', true), true, .7) + emo(1560, 960, 52, '🐋', true, .3) + emo(1400, 1000, 36, '🪸') + emo(1560, 650, 32, '🐢', true, .9);
    s += at(1180, 960, .9, palm()) + at(1060, 1000, .8, palm());

    /* ── 河口紅樹林（溪流出海口）── */
    s += at(1360, 846, .85, mangrove()) + at(1420, 870, .75, mangrove()) + at(1330, 900, .7, mangrove());
    s += at(1270, 900, .8, crab(), true, .4) + emo(1450, 840, 30, '🦩');

    /* ── 開場：巡守站（丘陵上） ── */
    s += gray(h.intro, at(256, 330, 1.3, shadow(56) + P('M-46 0 L-46 -46 L46 -46 L46 0Z', '#D9A066') + P('M-60 -42 L0 -90 L60 -42Z', '#7FB77E') + P('M-11 0 L-11 -26 L11 -26 L11 0Z', '#8A5A3B') + L('M64 0 L64 -84', '#8A5A3B', 6) + P('M64 -84 L110 -71 L64 -58Z', '#F2A65A')) +
      (h.intro ? at(360, 360, 1, animal('#3A3536', '#2E2A2B'), true, .2) : ''));
    s += at(90, 330, .9, tree('#6FAF5C')) + at(140, 300, .7, tree('#86BE6A'));

    /* ── 5-1 多樣森林（闊葉林＋針葉林混合）── */
    var forest = '';
    [[470, 700, '#5E9A55', 0], [540, 760, '#7FB77E', 1], [690, 640, '#4E8C40', 0], [430, 800, '#6FAF5C', 2], [720, 780, '#8BBF6A', 0], [600, 830, '#5E9A55', 1], [790, 690, '#3E7A52', 2], [370, 700, '#4E8C40', 1], [500, 880, '#3E7A52', 2], [680, 880, '#6FAF5C', 0]].forEach(function(t, i){
      var healthy = h['5-1'] || i % 2 === 0;
      forest += at(t[0], t[1], 1.05, healthy ? (t[3] === 2 ? pine(t[2]) : tree(t[2])) : stump());
    });
    forest += emo(760, 840, 28, '🍄');
    if(h['5-1']) forest += at(560, 900, 1, animal('#A8916F'), true, .1) + at(400, 880, .8, animal('#D9A066'), true, .5) + emo(640, 700, 38, '🦋', true) + emo(480, 640, 30, '🐦', true, .8);
    s += gray(h['5-1'], forest);

    /* ── 5-2 危機小鎮（草原北邊）：道路、房子；未修復時有黑煙 ── */
    var town = L('M780 410 Q980 380 1180 420', '#8C8C8C', 26) + L('M780 410 Q980 380 1180 420', '#F7F1E4', 3);
    [[880, 380, '#F3E8D2', '#E07A6B'], [1000, 362, '#F6D9D0', '#C25E50'], [1110, 386, '#E9E1D6', '#E07A6B']].forEach(function(b){ town += at(b[0], b[1], .95, house(b[2], b[3])); });
    if(h['5-2']) town += at(980, 470, 1.5, P('M-50 0 Q0 -24 50 0 Z', '#7FB77E') + L('M-40 0 L-40 18 M40 0 L40 18', '#8A5A3B', 6)) + at(980, 470, .85, animal('#A8916F'), true, .3) + emo(1190, 350, 32, '🌙');
    else town += '<g opacity=".7">' + C(920, 280, 24, '#777') + C(956, 252, 32, '#666') + C(1004, 236, 26, '#777') + '</g>';
    s += gray(h['5-2'], town);

    /* ── 5-3 守護溼地（溪流下游、海邊）── */
    var wet = E(1220, 740, 190, 74, '#7FBFD8') + E(1220, 740, 150, 52, '#A9D6EC');
    [[1080, 720], [1104, 730], [1350, 712], [1366, 724], [1150, 790], [1300, 790]].forEach(function(p){ wet += reed(p[0], p[1]); });
    [[1160, 730], [1260, 760], [1320, 726], [1200, 772]].forEach(function(p, i){ wet += h['5-3'] || i < 1 ? E(p[0], p[1], 30, 10, '#6FAF5C') + (h['5-3'] ? C(p[0] + 6, p[1] - 8, 10, '#F6C945') : '') : emo(p[0], p[1] + 10, 30, '🗑️'); });
    if(h['5-3']) wet += emo(1360, 680, 50, '🦢', true) + emo(1100, 690, 40, '🐸', true, .4) + emo(1180, 690, 34, '🐦', true, .8);
    s += gray(h['5-3'], wet);

    /* ── 山頂瞭望台（高山） ── */
    s += gray(h.summary, at(1376, 250, 1.1, L('M-30 0 L-10 -80 M30 0 L10 -80', '#8A5A3B', 8) + P('M-40 -80 L40 -80 L40 -100 L-40 -100Z', '#D9A066') + P('M-30 -100 L0 -130 L30 -100Z', '#9A6BC2')) + (h.summary ? emo(1450, 150, 44, '⭐', true) : ''));
    s += emo(1240, 200, 30, '🦅', true, .6);

    /* ── 生態系名牌 ── */
    s += sign(1060, 196, '高山') + sign(110, 240, '丘陵') + sign(330, 640, '森林') + sign(1180, 600, '草原') + sign(150, 700, '沙漠') +
      sign(300, 460, '池塘') + sign(600, 470, '溪流') + sign(1040, 690, '溼地') + sign(1200, 860, '河口') + sign(1530, 560, '海洋');
    return s + '</svg>';
  }
  window.VALLEY = { svg:svg };
})();

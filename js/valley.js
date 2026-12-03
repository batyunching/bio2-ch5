/* =========================================================
   黏土守護谷地圖（首頁）— 全部原創、程式繪製
   VALLEY.svg(healed) 回傳整張地圖：每一區還沒完成時是灰暗、受損的樣子，
   完成後恢復色彩，小動物也會回來（定格動畫風擺動）。
   healed = { intro:true, '5-1':false, '5-2':false, '5-3':false, summary:false }
   座標：viewBox 0 0 1600 1000（地圖 16:10）
   ========================================================= */
(function(){
  'use strict';
  var H = 'url(#vh)';
  function C(x, y, r, col){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + H + '"/>'; }
  function E(x, y, rx, ry, col){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + col + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + H + '"/>'; }
  function P(d, col){ return '<path d="' + d + '" fill="' + col + '"/><path d="' + d + '" fill="' + H + '"/>'; }
  function L(d, col, w){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function at(x, y, s, inner, anim, delay){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + (anim ? '<g class="va"' + (delay != null ? ' style="animation-delay:' + delay + 's"' : '') + '>' + inner + '</g>' : inner) + '</g>'; }
  function tree(col){ return E(0, 2, 34, 9, 'rgba(47,74,34,.25)') + P('M-7 0 Q-5 -30 -6 -46 L6 -46 Q5 -30 7 0Z', '#8A5A3B') + C(-21, -58, 24, col) + C(21, -60, 24, col) + C(0, -84, 30, col); }
  function stump(){ return E(0, 2, 26, 7, 'rgba(0,0,0,.2)') + P('M-16 0 L-14 -18 Q0 -24 14 -18 L16 0Z', '#8A6A50') + E(0, -18, 14, 5, '#C9A57E'); }
  function house(col, roof){ return E(0, 2, 40, 9, 'rgba(0,0,0,.2)') + P('M-30 0 L-30 -40 L30 -40 L30 0Z', col) + P('M-38 -38 L0 -70 L38 -38Z', roof) + P('M-8 0 L-8 -20 L8 -20 L8 0Z', '#8A5A3B') + '<rect x="14" y="-32" width="10" height="10" rx="2" fill="#CFE6F2"/>'; }
  function animal(body, ear){ return E(0, 2, 18, 5, 'rgba(0,0,0,.2)') + C(0, -16, 16, body) + C(-11, -30, 6, ear || body) + C(11, -30, 6, ear || body) + '<circle cx="-5" cy="-18" r="2.4" fill="#2B1D14"/><circle cx="5" cy="-18" r="2.4" fill="#2B1D14"/>'; }
  function gray(on, inner){ return on ? '<g>' + inner + '</g>' : '<g filter="url(#vgray)" opacity=".85">' + inner + '</g>'; }

  function svg(h){
    h = h || {};
    var s = '<svg class="mapbg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<radialGradient id="vh" cx="34%" cy="26%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b2416" stop-opacity=".18"/></radialGradient>' +
      '<filter id="vgray"><feColorMatrix type="saturate" values=".12"/></filter>' +
      '<filter id="vw"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>' +
      '<style>.va{ animation:vbob 1.4s steps(7) infinite; transform-box:fill-box; transform-origin:50% 100%; } @keyframes vbob{ 0%,100%{ transform:translateY(0) rotate(-2deg); } 50%{ transform:translateY(-6px) rotate(2deg); } } @media (prefers-reduced-motion:reduce){ .va{ animation:none; } }</style></defs>';
    /* 天空與遠山 */
    s += '<rect width="1600" height="1000" fill="#CFE6F2"/>';
    s += '<g filter="url(#vw)">' + P('M-40 420 L200 150 L380 360 L560 120 L760 380 L980 170 L1180 360 L1360 80 L1640 420Z', '#A9C9A0') + P('M120 230 L200 150 L270 230Z M500 190 L560 120 L620 190Z M1300 150 L1360 80 L1420 150Z', '#F7F1E4') + '</g>';
    /* 谷地大地 */
    s += '<g filter="url(#vw)">' + P('M-40 380 Q400 300 800 360 Q1200 300 1640 380 L1640 1040 L-40 1040Z', '#B9D99A') + '</g>';
    /* 溪流：從山上流到右下溼地 */
    s += L('M560 360 Q520 470 640 540 Q780 620 760 720 Q740 820 980 860 Q1180 890 1300 820', '#79B4D9', 46) + L('M560 360 Q520 470 640 540 Q780 620 760 720 Q740 820 980 860 Q1180 890 1300 820', '#A9D6EC', 14);

    /* 開場：巡守站（左上） */
    s += gray(h.intro, at(250, 430, 1.4, P('M-50 0 L-50 -50 L50 -50 L50 0Z', '#D9A066') + P('M-64 -46 L0 -96 L64 -46Z', '#7FB77E') + P('M-12 0 L-12 -28 L12 -28 L12 0Z', '#8A5A3B') + L('M70 0 L70 -90', '#8A5A3B', 6) + P('M70 -90 L120 -76 L70 -62Z', '#F2A65A')) +
      (h.intro ? at(370, 450, 1, animal('#3A3536', '#2E2A2B'), true, .2) : ''));
    /* 5-1 多樣森林（左下） */
    var forest = '';
    [[420, 760, '#5E9A55'], [520, 820, '#7FB77E'], [610, 760, '#4E8C40'], [330, 840, '#6FAF5C'], [700, 840, '#8BBF6A'], [470, 900, '#5E9A55']].forEach(function(t, i){
      forest += at(t[0], t[1], 1.15, h['5-1'] || i % 2 === 0 ? tree(t[2]) : stump());
    });
    if(h['5-1']) forest += at(560, 920, 1, animal('#A8916F'), true, .1) + at(390, 930, .8, animal('#D9A066'), true, .5) + '<text x="640" y="700" font-size="40" class="va">🦋</text>';
    s += gray(h['5-1'], forest);
    /* 5-2 危機小鎮（中上）：道路、房子；未修復時有黑煙 */
    var town = L('M760 470 Q960 440 1160 480', '#8C8C8C', 30) + L('M760 470 Q960 440 1160 480', '#F7F1E4', 3);
    [[860, 430, '#F3E8D2', '#E07A6B'], [980, 410, '#F6D9D0', '#C25E50'], [1100, 440, '#E9E1D6', '#E07A6B']].forEach(function(b){ town += at(b[0], b[1], 1, house(b[2], b[3])); });
    if(h['5-2']) town += at(960, 520, 1.6, P('M-50 0 Q0 -24 50 0 Z', '#7FB77E') + L('M-40 0 L-40 18 M40 0 L40 18', '#8A5A3B', 6)) + at(960, 520, .9, animal('#A8916F'), true, .3) + '<text x="1180" y="400" font-size="34">🌙</text>';
    else town += '<g opacity=".7">' + C(900, 330, 26, '#777') + C(940, 300, 34, '#666') + C(990, 280, 28, '#777') + '</g>';
    s += gray(h['5-2'], town);
    /* 5-3 守護溼地（右下） */
    var wet = E(1240, 800, 220, 90, '#8CC7DF') + E(1240, 800, 170, 62, '#A9D6EC');
    [[1160, 780], [1260, 820], [1330, 770], [1210, 840]].forEach(function(p, i){ wet += h['5-3'] || i < 1 ? E(p[0], p[1], 34, 12, '#6FAF5C') + (h['5-3'] ? C(p[0] + 6, p[1] - 10, 11, '#F6C945') : '') : '<text x="' + p[0] + '" y="' + p[1] + '" font-size="34">🗑️</text>'; });
    if(h['5-3']) wet += '<text x="1350" y="720" font-size="56" class="va">🦢</text><text x="1100" y="720" font-size="44" class="va" style="animation-delay:.4s">🐸</text>';
    s += gray(h['5-3'], wet);
    /* 山頂瞭望台（右上） */
    s += gray(h.summary, at(1380, 250, 1.2, L('M-30 0 L-10 -80 M30 0 L10 -80', '#8A5A3B', 8) + P('M-40 -80 L40 -80 L40 -100 L-40 -100Z', '#D9A066') + P('M-30 -100 L0 -130 L30 -100Z', '#9A6BC2')) + (h.summary ? '<text x="1440" y="170" font-size="44" class="va">⭐</text>' : ''));
    return s + '</svg>';
  }
  window.VALLEY = { svg:svg };
})();

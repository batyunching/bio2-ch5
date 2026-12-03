/* 題目用的自繪圖（本站原創 SVG，依題意重新繪製，未使用書本圖片） */
(function(){
  'use strict';
  var F = 'font-family="Zen Maru Gothic, Noto Sans TC, sans-serif"';
  function node(x, y, t, c){ return '<g><ellipse cx="' + x + '" cy="' + y + '" rx="' + (14 + t.length * 9) + '" ry="20" fill="' + c + '" stroke="#4A3426" stroke-width="2"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#4A3426" ' + F + '>' + t + '</text></g>'; }
  function ln(x1, y1, x2, y2){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#4A3426" stroke-width="2.4" marker-end="url(#fw)"/>'; }
  window.FIGS = {
    /* 海域食物網：箭頭由「被吃的」指向「吃的」 */
    web: (function(){
      var N = { '藻類':[230, 270, '#B7E38F'], '貝類':[110, 185, '#F3E8D2'], '小魚':[350, 185, '#CFE6F2'], '海星':[60, 95, '#F6C9BF'], '章魚':[195, 100, '#E9C9F0'], '大魚':[345, 100, '#9ED3DF'], '海鷗':[270, 28, '#FFFFFF'] };
      var E = [['藻類','貝類'],['藻類','小魚'],['貝類','海星'],['貝類','章魚'],['小魚','大魚'],['章魚','大魚'],['大魚','海鷗']];
      function arr(a, b){ var A = N[a], B = N[b], dx = B[0] - A[0], dy = B[1] - A[1], d = Math.sqrt(dx * dx + dy * dy), k1 = 30 / d, k2 = 32 / d;
        return ln(A[0] + dx * k1, A[1] + dy * k1, B[0] - dx * k2, B[1] - dy * k2); }
      return '<svg viewBox="0 0 460 310" role="img" aria-label="食物網：藻類被貝類和小魚吃；貝類被海星和章魚吃；小魚和章魚被大魚吃；大魚被海鷗吃">' +
        '<defs><marker id="fw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#4A3426"/></marker></defs>' +
        E.map(function(e){ return arr(e[0], e[1]); }).join('') + Object.keys(N).map(function(k){ return node(N[k][0], N[k][1], k, N[k][2]); }).join('') +
        '<text x="10" y="304" font-size="13" fill="#8A6E58" ' + F + '>箭頭由「被吃的生物」指向「吃牠的生物」</text></svg>';
    })()
  };
})();

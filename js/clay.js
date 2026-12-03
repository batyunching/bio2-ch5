/* =========================================================
   下冊第5章 生物多樣性與生態保育｜黏土守護谷 — 原創黏土素材（CLAY）
   全部角色與圖案都是本站原創、用程式繪製的 SVG，沒有使用任何外部圖片或既有作品角色。
   角色：糰糰熊（巡守隊長）、石小虎（生態偵探）、藻藻（水域小醫生）、萍萍（保育小隊長）
   用法：CLAY.svg('bear', 120, { mood:'happy' })   mood：happy／wow／sad／think
         CLAY.svg('zao', 80, { murky:true })       藻藻變成混濁綠（優養化）
         CLAY.token('🐟', 64, '#79B4D9')           黏土圓章（生物小圖示）
   ========================================================= */
(function(){
  'use strict';
  var uid = 0;
  function nid(p){ uid++; return p + uid; }

  /* 共用 defs：黏土邊緣微微不規則＋亮面陰影 */
  function defs(id){
    return '<defs>' +
      '<filter id="' + id + 'w" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="' + (uid % 9 + 1) + '"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>' +
      '<radialGradient id="' + id + 'h" cx="34%" cy="26%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b2416" stop-opacity=".22"/></radialGradient>' +
      '</defs>';
  }
  function shade(d, id){ return '<path d="' + d + '" fill="url(#' + id + 'h)"/>'; }
  function shadow(cx, cy, rx){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .16) + '" fill="#4A3426" opacity=".18"/>'; }
  /* 指紋：幾條淡淡的弧線，像手捏過的痕跡 */
  function thumb(cx, cy, r, col){
    var s = '';
    for(var i = 0; i < 4; i++){ var rr = r - i * r / 4.2; s += '<path d="M' + (cx - rr) + ' ' + cy + ' a' + rr + ' ' + rr * .78 + ' 0 0 1 ' + rr * 2 + ' 0" fill="none" stroke="' + (col || '#000') + '" stroke-opacity=".10" stroke-width="1.6" stroke-linecap="round"/>'; }
    return s;
  }
  function eyes(x1, x2, y, mood, s, col){
    s = s || 1; col = col || '#2B1D14';
    if(mood === 'happy') return '<path d="M' + (x1 - 6 * s) + ' ' + y + ' q' + 6 * s + ' ' + (-7 * s) + ' ' + 12 * s + ' 0 M' + (x2 - 6 * s) + ' ' + y + ' q' + 6 * s + ' ' + (-7 * s) + ' ' + 12 * s + ' 0" stroke="' + col + '" stroke-width="' + 3.2 * s + '" fill="none" stroke-linecap="round"/>';
    if(mood === 'sad') return '<ellipse cx="' + x1 + '" cy="' + (y + 2) + '" rx="' + 4.5 * s + '" ry="' + 5 * s + '" fill="' + col + '"/><ellipse cx="' + x2 + '" cy="' + (y + 2) + '" rx="' + 4.5 * s + '" ry="' + 5 * s + '" fill="' + col + '"/><path d="M' + (x1 - 7 * s) + ' ' + (y - 9 * s) + ' l' + 10 * s + ' ' + 3 * s + ' M' + (x2 + 7 * s) + ' ' + (y - 9 * s) + ' l' + (-10 * s) + ' ' + 3 * s + '" stroke="' + col + '" stroke-width="' + 2.4 * s + '" stroke-linecap="round"/>';
    var r = mood === 'wow' ? 7 : 6;
    return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="' + r * s + '" ry="' + (r + 1.5) * s + '" fill="' + col + '"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="' + r * s + '" ry="' + (r + 1.5) * s + '" fill="' + col + '"/>' +
      '<circle cx="' + (x1 + 2 * s) + '" cy="' + (y - 3 * s) + '" r="' + 2.3 * s + '" fill="#fff"/><circle cx="' + (x2 + 2 * s) + '" cy="' + (y - 3 * s) + '" r="' + 2.3 * s + '" fill="#fff"/>';
  }
  function mouth(cx, y, mood, s){
    s = s || 1;
    if(mood === 'wow') return '<ellipse cx="' + cx + '" cy="' + (y + 3) + '" rx="' + 6 * s + '" ry="' + 7 * s + '" fill="#7A2E24"/>';
    if(mood === 'sad') return '<path d="M' + (cx - 8 * s) + ' ' + (y + 6) + ' q' + 8 * s + ' ' + (-8 * s) + ' ' + 16 * s + ' 0" stroke="#2B1D14" stroke-width="' + 3 * s + '" fill="none" stroke-linecap="round"/>';
    if(mood === 'think') return '<path d="M' + (cx - 7 * s) + ' ' + (y + 3) + ' h' + 14 * s + '" stroke="#2B1D14" stroke-width="' + 3 * s + '" stroke-linecap="round"/>';
    return '<path d="M' + (cx - 10 * s) + ' ' + y + ' q' + 10 * s + ' ' + 11 * s + ' ' + 20 * s + ' 0" stroke="#2B1D14" stroke-width="' + 3 * s + '" fill="#C2413A" stroke-linecap="round"/>';
  }
  function cheeks(x1, x2, y, col){ return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="7" ry="4.5" fill="' + (col || '#F28C7C') + '" opacity=".55"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="7" ry="4.5" fill="' + (col || '#F28C7C') + '" opacity=".55"/>'; }
  function wrap(size, inner, label, vb){
    return '<svg class="clay-svg" viewBox="' + (vb || '0 0 120 120') + '" width="' + size + '" height="' + size + '" role="img" aria-label="' + label + '">' + inner + '</svg>';
  }

  var ART = {
    /* 糰糰熊：圓滾滾的黑色黏土小熊，胸前一塊捏上去的米色 V 字，頭戴樹葉巡守帽 */
    bear: function(o){
      var id = nid('b'), m = o.mood || 'happy', body = 'M60 30 C92 28 106 52 104 78 C102 102 84 112 60 112 C36 112 16 102 16 78 C16 52 28 32 60 30Z';
      return defs(id) + shadow(60, 115, 42) +
        '<g filter="url(#' + id + 'w)">' +
        '<circle cx="26" cy="36" r="13" fill="#2E2A2B"/><circle cx="94" cy="36" r="13" fill="#2E2A2B"/><circle cx="26" cy="36" r="6" fill="#8C7A6E"/><circle cx="94" cy="36" r="6" fill="#8C7A6E"/>' +
        '<ellipse cx="36" cy="110" rx="13" ry="7" fill="#262223"/><ellipse cx="84" cy="110" rx="13" ry="7" fill="#262223"/>' +
        '<path d="' + body + '" fill="#3A3536"/>' + shade(body, id) +
        '<path d="M34 86 Q46 98 60 104 Q74 98 86 86 Q78 84 74 88 Q66 94 60 96 Q54 94 46 88 Q42 84 34 86Z" fill="#F1E2C4"/>' +
        thumb(60, 60, 18, '#fff') +
        '<ellipse cx="60" cy="70" rx="17" ry="12" fill="#C9A98A"/>' +
        '<path d="M22 44 Q60 2 98 44 Q60 32 22 44Z" fill="#7FB77E"/><path d="M60 12 q4 -10 14 -10 q-4 10 -14 10Z" fill="#5E9A55"/><path d="M20 46 q40 -16 80 0" stroke="#5E9A55" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '</g>' + eyes(46, 74, 56, m, 1, '#fff') +
        '<ellipse cx="60" cy="66" rx="6" ry="4.5" fill="#2B1D14"/>' + mouth(60, 72, m, .8) + cheeks(36, 84, 66, '#E99A8C');
    },
    /* 石小虎：灰褐色黏土小貓，額頭兩條白線、耳後白斑，身上有捏出來的小斑點，背著偵探小背包 */
    tiger: function(o){
      var id = nid('h'), m = o.mood || 'happy', body = 'M60 30 C90 28 104 50 102 78 C100 102 82 112 60 112 C38 112 18 102 18 78 C18 50 30 32 60 30Z';
      return defs(id) + shadow(60, 115, 40) +
        '<g filter="url(#' + id + 'w)">' +
        '<path d="M100 96 q20 -6 14 -26 q-2 -6 -6 -4" stroke="#9A8468" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M108 74 l4 -6 M112 84 l6 -3" stroke="#5E4B3A" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="88" y="58" width="22" height="30" rx="8" fill="#E07A6B"/><rect x="92" y="64" width="14" height="8" rx="3" fill="#C25E50"/>' +
        '<path d="M26 42 L30 12 L52 34Z" fill="#9A8468"/><path d="M94 42 L90 12 L68 34Z" fill="#9A8468"/>' +
        '<path d="M31 30 l3 -12 l9 10z" fill="#F7EEDD"/><path d="M89 30 l-3 -12 l-9 10z" fill="#F7EEDD"/>' +
        '<path d="' + body + '" fill="#A8916F"/>' + shade(body, id) + thumb(60, 100, 20, '#3b2416') +
        '<ellipse cx="38" cy="96" rx="3.5" ry="3" fill="#5E4B3A"/><ellipse cx="80" cy="98" rx="3.5" ry="3" fill="#5E4B3A"/><ellipse cx="48" cy="104" rx="3" ry="2.6" fill="#5E4B3A"/><ellipse cx="72" cy="88" rx="3" ry="2.6" fill="#5E4B3A"/>' +
        '<path d="M53 34 q-2 10 0 18 M67 34 q2 10 0 18" stroke="#F7EEDD" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="60" cy="74" rx="16" ry="11" fill="#EFE3CC"/>' +
        '<ellipse cx="36" cy="110" rx="11" ry="6" fill="#8B7558"/><ellipse cx="82" cy="110" rx="11" ry="6" fill="#8B7558"/>' +
        '</g>' + eyes(45, 75, 60, m) +
        '<path d="M56 68 h8 l-4 4z" fill="#C25E50"/>' + mouth(60, 76, m, .7) +
        '<path d="M30 70 h-14 M30 76 h-13 M90 70 h14 M90 76 h13" stroke="#5E4B3A" stroke-width="1.6" stroke-linecap="round"/>';
    },
    /* 藻藻：一團會變色的水滴黏土，健康時是透亮水藍，優養化時變成混濁的綠 */
    zao: function(o){
      var id = nid('z'), m = o.mood || 'happy', murky = !!o.murky, col = murky ? '#7E9A3E' : '#79B4D9', dk = murky ? '#566B26' : '#4C8DB5';
      var body = 'M60 12 C72 34 102 56 102 82 C102 102 84 114 60 114 C36 114 18 102 18 82 C18 56 48 34 60 12Z';
      return defs(id) + shadow(60, 116, 38) +
        '<g filter="url(#' + id + 'w)">' +
        '<path d="' + body + '" fill="' + col + '"/>' + shade(body, id) + thumb(60, 102, 20, dk) +
        (murky ? '<circle cx="36" cy="78" r="5" fill="#5D7A22" opacity=".7"/><circle cx="82" cy="92" r="6" fill="#5D7A22" opacity=".7"/><circle cx="70" cy="50" r="4" fill="#5D7A22" opacity=".7"/><path d="M30 96 q6 -8 12 0 M74 70 q5 -7 10 0" stroke="#4A6118" stroke-width="3" fill="none"/>' :
          '<path d="M44 40 q6 -8 10 -4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="40" cy="52" r="3" fill="#fff" opacity=".6"/>') +
        '<path d="M22 86 q-12 -2 -12 -14" stroke="' + col + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M98 86 q12 -2 12 -14" stroke="' + col + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '</g>' + eyes(48, 72, 74, murky && m === 'happy' ? 'sad' : m, .9) + mouth(60, 88, murky && m === 'happy' ? 'sad' : m, .8) + cheeks(38, 82, 88, murky ? '#B7A04A' : '#F28C7C');
    },
    /* 萍萍：黃色萍蓬草花朵造型的小精靈，花心是她的臉，圓圓的浮葉是她的裙子 */
    ping: function(o){
      var id = nid('p'), m = o.mood || 'happy', petals = '', i;
      for(i = 0; i < 6; i++){ var a = i * 60 - 90, rad = a * Math.PI / 180, x = 60 + Math.cos(rad) * 30, y = 52 + Math.sin(rad) * 30; petals += '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="13" fill="#F6C945" transform="rotate(' + (a + 90) + ' ' + x + ' ' + y + ')"/>'; }
      var skirt = 'M14 96 C14 80 36 74 60 74 C84 74 106 80 106 96 C106 110 84 116 60 116 C36 116 14 110 14 96Z';
      return defs(id) + shadow(60, 117, 44) +
        '<g filter="url(#' + id + 'w)">' +
        '<path d="' + skirt + '" fill="#6FAF5C"/>' + shade(skirt, id) + '<path d="M60 116 L60 92 L72 86" stroke="#4E8C40" stroke-width="3" fill="none" stroke-linecap="round"/>' + thumb(60, 104, 18, '#1f4a17') +
        petals + '<circle cx="60" cy="52" r="24" fill="#FBE08A"/>' + shade('M36 52 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0', id) +
        '<circle cx="60" cy="30" r="7" fill="#E2773F"/><circle cx="60" cy="30" r="3" fill="#B9532A"/>' +
        '</g>' + eyes(50, 70, 52, m, .8) + mouth(60, 62, m, .65) + cheeks(44, 76, 61, '#F2A07C');
    },
    /* 小道具 */
    dog: function(o){
      var id = nid('d'), m = o.mood || 'happy', body = 'M60 34 C88 32 102 54 100 80 C98 102 82 112 60 112 C38 112 22 102 20 80 C18 54 32 36 60 34Z';
      return defs(id) + shadow(60, 115, 38) + '<g filter="url(#' + id + 'w)">' +
        '<path d="M24 40 Q8 58 20 80 Q30 66 34 48Z" fill="#8A5A3B"/><path d="M96 40 Q112 58 100 80 Q90 66 86 48Z" fill="#8A5A3B"/>' +
        '<path d="' + body + '" fill="#D9A066"/>' + shade(body, id) + thumb(60, 100, 18, '#4a2b14') +
        '<ellipse cx="60" cy="76" rx="18" ry="13" fill="#F3DDB8"/><rect x="34" y="92" width="52" height="10" rx="5" fill="#79B4D9"/><circle cx="60" cy="102" r="6" fill="#F2A65A"/></g>' +
        eyes(46, 74, 60, m) + '<ellipse cx="60" cy="72" rx="7" ry="5" fill="#2B1D14"/>' + mouth(60, 78, m, .7);
    },
    valley: function(){ var id = nid('v'), d = 'M8 84 C8 62 30 50 60 52 C90 50 112 62 112 84 C112 100 90 108 60 108 C30 108 8 100 8 84Z';
      return defs(id) + '<g filter="url(#' + id + 'w)"><path d="M10 72 L38 28 L62 60 L84 34 L112 72Z" fill="#8BB98A"/><path d="M30 41 L38 28 L46 40Z M78 42 L84 34 L90 42Z" fill="#F7F1E4"/><path d="' + d + '" fill="#A8D08D"/>' + shade(d, id) +
        '<path d="M14 92 Q50 78 66 90 T112 86" stroke="#79B4D9" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M30 76 C30 62 36 56 40 56 C44 56 50 62 50 76Z" fill="#5E9A55"/><circle cx="86" cy="74" r="7" fill="#3A3536"/><circle cx="81" cy="69" r="3" fill="#3A3536"/><circle cx="91" cy="69" r="3" fill="#3A3536"/></g>'; },
    jar: function(o){ var id = nid('r'), d = 'M30 34 H90 C96 50 100 70 96 92 C94 104 84 110 60 110 C36 110 26 104 24 92 C20 70 24 50 30 34Z';
      return defs(id) + shadow(60, 113, 38) + '<g filter="url(#' + id + 'w)"><path d="' + d + '" fill="' + (o.color || '#E9C9A0') + '"/>' + shade(d, id) + '<rect x="26" y="22" width="68" height="16" rx="7" fill="#B98A5E"/>' + thumb(60, 92, 18, '#4a2b14') + '</g>' +
        (o.text ? '<text x="60" y="84" text-anchor="middle" font-size="' + (o.text.length > 2 ? 15 : 22) + '" font-weight="700" fill="#4A3426" font-family="Zen Maru Gothic, Noto Sans TC, sans-serif">' + o.text + '</text>' : ''); },
    medal: function(o){ var id = nid('m'), c = o.color || '#7FB77E';
      return defs(id) + '<g filter="url(#' + id + 'w)"><path d="M40 8 L52 46 L36 50Z M80 8 L68 46 L84 50Z" fill="#79B4D9"/><circle cx="60" cy="72" r="38" fill="' + c + '"/>' + shade('M22 72 a38 38 0 1 0 76 0 a38 38 0 1 0 -76 0', id) + thumb(60, 84, 22, '#000') + '</g>' +
        '<text x="60" y="82" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" font-family="Zen Maru Gothic, Noto Sans TC, sans-serif">' + (o.text || '★') + '</text>'; }
  };
  var LABELS = { bear:'糰糰熊', tiger:'石小虎', zao:'藻藻', ping:'萍萍', dog:'檢疫犬', valley:'黏土守護谷', jar:'黏土罐', medal:'黏土徽章' };

  function svg(name, size, o){
    o = o || {}; var f = ART[name]; if(!f) return '';
    return wrap(size || 100, f(o), o.label || LABELS[name] || name);
  }

  /* 黏土圓章：一顆捏扁的彩色黏土＋生物小圖示（emoji） */
  function token(glyph, size, color, label){
    var id = nid('k'), d = 'M60 10 C92 9 110 30 110 60 C110 92 90 110 60 110 C28 111 10 90 10 60 C10 30 30 11 60 10Z';
    return wrap(size || 64, defs(id) + '<g filter="url(#' + id + 'w)"><path d="' + d + '" fill="' + (color || '#EFE3CF') + '"/>' + shade(d, id) + thumb(60, 86, 26, '#000') + '</g>' +
      '<text x="60" y="78" text-anchor="middle" font-size="54" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">' + glyph + '</text>', label || '');
  }

  window.CLAY = { svg:svg, token:token, names:LABELS };
})();

/* =========================================================
   學習站課程頁（unit5-1.html～unit5-3.html 共用）
   頁面：<body data-page="unit" data-unit="5-1" data-root="./">
   區塊：① 小短劇 ② 重點卡 ③ 互動圖解 ④ 小練習 ⑤ 遊戲
   自學模式：依序解鎖（可按「我想先看看」跳過）；授課模式：全部打開、一格一格播放、重點卡挖空
   ========================================================= */
(function(){
  'use strict';
  var unit = document.body.getAttribute('data-unit'), U = C5.UNITS[unit], L = LESSONS[unit], $ = C5.$;
  document.body.style.setProperty('--uc', U.color); document.body.style.setProperty('--uc-d', U.dark);
  window.TEACH_TIP = L.tip;
  var main = $('main');

  /* ---------- 頁首 ---------- */
  var others = Object.keys(C5.UNITS).filter(function(k){ return k !== unit; });
  var gameCards = U.games.map(function(id){ var g = GAME.info(id); return '<div class="card tint mt"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="bob">' + CLAY.token(g.glyph, 84, g.color) + '</span><div style="flex:1;min-width:220px"><h3 style="margin:0">' + g.name + '</h3><p style="margin:.3em 0">' + g.how + '</p><span class="dim">個人最高分：' + BOARD.best(g.id) + '</span></div><a class="btn" href="games/' + g.href + '">▶ 開始玩</a></div></div>'; }).join('');
  main.innerHTML =
    '<section class="card mt"><div class="unit-hero"><span class="stop">' + CLAY.svg(U.who, 120, { mood:'happy' }) + '</span><div>' +
      '<span class="code">' + unit + '｜課本 ' + U.pages + '</span><h1 style="margin:.2em 0">' + U.place + '</h1><h2 class="dim" style="font-size:1.1rem;margin:0 0 .4em">' + U.name + '</h2><p>' + L.intro + '</p>' +
      '<ul class="steps" id="steps"></ul></div></div></section>' +
    sec(1, '小短劇', '<div class="theater"><div class="frames" id="frames"></div><div class="btns mt" style="justify-content:center"><button class="btn blue teach-only" id="nextFrame" type="button" style="display:none">▶ 下一格</button><button class="btn yellow" id="dramaDone" type="button">👏 看完了</button></div></div>', 'drama') +
    sec(2, '重點卡', '<p class="tip self-only">點一下卡片翻面，全部翻過就完成這一步。</p><p class="tip teach-only">授課模式：卡片背面的關鍵字先遮住，點黑色色塊才會顯示，可以先請同學猜。</p><div class="flips" id="flips"></div>', 'cards') +
    sec(3, '互動圖解', '<div id="lab"></div>', 'lab') +
    sec(4, '小練習', '<p class="tip">隨機抽 ' + L.pick + ' 題，全部作答完成這一步。答錯的題目會收進錯題罐。</p><div id="pq"></div><div class="btns mt"><button class="btn ghost" id="pqAgain" type="button">🔄 換一組題目</button></div>', 'practice') +
    sec(5, '遊戲', '<p class="tip">玩任一款遊戲（得分大於 0）就完成這一步。</p>' + gameCards, 'game') +
    '<section class="mt2 center"><div class="btns" style="justify-content:center">' + others.map(function(k){ var o = C5.UNITS[k]; return '<a class="btn ghost sm" href="' + o.page + '">' + k + ' ' + o.place + '</a>'; }).join('') + '<a class="btn sm" href="index.html">🏞 回地圖</a></div></section>';

  function sec(n, title, body, id){ return '<section class="card mt2 sec" id="s-' + id + '"><div class="sec-title"><span class="n">' + n + '</span><h2 style="margin:0">' + title + '</h2></div><div class="mt">' + body + '<div class="lock-veil"><span>🔒</span><span class="lv-t"></span><button type="button" class="btn sm ghost lv-skip">我想先看看</button></div></div></section>'; }
  function stepName(id){ return C5.STEPS.filter(function(s){ return s.id === id; })[0].name; }
  function paintSteps(){
    $('steps').innerHTML = C5.STEPS.map(function(s){ var d = C5.progress.has(unit, s.id); return '<li><a href="#s-' + s.id + '" class="' + (d ? 'done' : '') + '">' + (d ? '✔ ' : '○ ') + s.name + '</a></li>'; }).join('');
    paintLocks();
  }
  /* 依序解鎖：重點卡←小短劇；互動圖解、小練習←重點卡；遊戲←小練習 */
  var NEED = { cards:'drama', lab:'cards', practice:'cards', game:'practice' }, skipped = {};
  function paintLocks(){
    Object.keys(NEED).forEach(function(id){
      var s = $('s-' + id); if(!s) return;
      var lock = !C5.teach.on() && !C5.progress.has(unit, NEED[id]) && !skipped[id];
      s.classList.toggle('locked', lock);
      s.querySelector('.lv-t').textContent = '先完成上一步「' + stepName(NEED[id]) + '」再來吧！';
    });
  }
  document.querySelectorAll('.lv-skip').forEach(function(b){ b.addEventListener('click', function(){ var id = b.closest('.sec').id.slice(2); skipped[id] = 1; paintLocks(); }); });
  function done(step, msg){ if(C5.progress.mark(unit, step)){ C5.toast('完成「' + stepName(step) + '」' + (msg || '')); } paintSteps(); }
  paintSteps();
  /* 遊戲連結：在單元頁點進遊戲時，回來就會看到「遊戲」步驟（由遊戲結束畫面標記） */

  /* ---------- ① 小短劇：自學＝逐格自動出現；授課＝老師按「下一格」 ---------- */
  var fr = $('frames'), shown = 0;
  function drama(){
    fr.innerHTML = ''; shown = 0;
    var teach = C5.teach.on();
    $('nextFrame').style.display = teach ? '' : 'none';
    L.drama.forEach(function(d, i){
      var f = document.createElement('div'); f.className = 'frame pop-in'; f.style.animationDelay = teach ? '0s' : (i * .35) + 's';
      f.innerHTML = '<span class="fno">第 ' + (i + 1) + ' 格</span><span class="stop">' + CLAY.svg(d.who, 70, { mood:d.mood, murky:d.murky }) + '</span><b>' + C5.WHO[d.who] + '</b><p>' + d.t + '</p>';
      if(teach && i > 0) f.hidden = true;
      fr.appendChild(f);
    });
    shown = teach ? 1 : L.drama.length;
  }
  $('nextFrame').addEventListener('click', function(){ var f = fr.children[shown]; if(f){ f.hidden = false; shown++; C5.sound.play('pop'); } if(shown >= L.drama.length) this.style.display = 'none'; });
  $('dramaDone').addEventListener('click', function(){ C5.squish(this); done('drama'); });
  drama();

  /* ---------- ② 重點卡 ---------- */
  var flipped = {};
  function cards(){
    var teach = C5.teach.on();
    $('flips').innerHTML = L.cards.map(function(c, i){
      var back = teach ? c.b.replace(/<b>/g, '<b class="mask" role="button" tabindex="0" title="點一下顯示">') : c.b;
      return '<div class="flip" role="button" tabindex="0" data-i="' + i + '" aria-label="重點卡：' + c.t + '，點一下翻面"><div class="in"><div class="f"><span class="big">' + c.t + '</span><small>課本 ' + c.s + '｜點我翻面</small></div><div class="b">' + back + '</div></div></div>';
    }).join('');
    $('flips').querySelectorAll('.flip').forEach(function(b){
      function flip(e){
        var m = e.target.closest && e.target.closest('.mask');
        if(m && b.classList.contains('on')){ m.classList.add('open'); C5.sound.play('sel'); return; }
        b.classList.toggle('on'); C5.sound.play('pop'); flipped[b.getAttribute('data-i')] = 1;
        if(Object.keys(flipped).length === L.cards.length) done('cards');
      }
      b.addEventListener('click', flip);
      b.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); flip(e); } });
    });
  }
  cards();

  /* ---------- ④ 小練習 ---------- */
  function practice(){
    var box = $('pq'); box.innerHTML = '';
    var ids = C5.shuffle(L.practice).slice(0, L.pick), answered = 0, right = 0;
    ids.forEach(function(id, k){
      QK.render(box, QK.byId(id), { num:k + 1, src:'practice-' + unit, onAnswer:function(ok){
        answered++; if(ok) right++;
        if(answered === ids.length){ done('practice', '：答對 ' + right + ' / ' + ids.length); C5.talk(box.appendChild(document.createElement('div')), [{ who:right >= ids.length - 1 ? 'bear' : 'ping', mood:right >= ids.length - 1 ? 'wow' : 'think', t:'這組答對 <b>' + right + ' / ' + ids.length + '</b> 題。' + (right >= ids.length - 1 ? '太棒了，去玩遊戲吧！' : '可以回去翻翻重點卡，再換一組題目試試。') }]); }
      } });
    });
  }
  practice();
  $('pqAgain').addEventListener('click', practice);

  /* 切換自學／授課模式時，重畫會受影響的區塊 */
  document.addEventListener('c5-mode', function(){ drama(); cards(); practice(); paintLocks(); });

  /* ---------- ③ 互動圖解（每個學習站不同） ---------- */
  var LAB = {
    '5-1': function(el){
      var LV = [
        { k:'遺傳多樣性', g:['🐱','🐈','🐈‍⬛','🐱'], c:['#F2C9A0','#E8B27A','#9C8C80','#F7E0C2'], d:'同一窩小貓毛色各不相同：<b>同種個體間</b>基因與遺傳特徵的差異。' },
        { k:'物種多樣性', g:['🐻','🦌','🐦','🦋','🐸','🌳','🍄','🐍'], c:['#CFE8C4','#F3E8D2','#D3EAF0','#F6D9D0'], d:'一片森林裡住著許多不同種的生物：<b>生物種類的多寡</b>。' },
        { k:'生態系多樣性', g:['🌲','🏞️','🌾','🏖️','🪸'], c:['#CFE8C4','#D3EAF0','#F6E2B3','#F3E8D2'], d:'森林、溪流、草原、沙灘、珊瑚礁：<b>棲地與生物群集種類</b>的變化。' }
      ];
      el.innerHTML = '<h3>🔍 糰糰熊的放大鏡：三個層次</h3><div class="mode" id="lvBtns">' + LV.map(function(l, i){ return '<button type="button" data-i="' + i + '">' + l.k + '</button>'; }).join('') + '</div>' +
        '<div class="stage mt" style="min-height:150px"><div id="lvShow" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center"></div><p class="center mt" id="lvTxt"></p></div>' +
        '<h3 class="mt2">🌾 稻田病害實驗：哪一塊田比較能撐過去？</h3><p class="tip">甲田只種一個品種，乙田混種四個品種。按「病害來襲」看看結果。</p>' +
        '<div class="grid2"><div class="stage" style="min-height:0"><b>甲田：單一品種</b><div id="fieldA" class="field"></div></div><div class="stage" style="min-height:0"><b>乙田：多個品種</b><div id="fieldB" class="field"></div></div></div>' +
        '<div class="btns mt"><button class="btn rose" id="blight" type="button">🦠 病害來襲</button><button class="btn ghost sm" id="replant" type="button">🔄 重新種</button></div><p class="mt" id="fieldTxt"></p>';
      function show(i){
        el.querySelectorAll('#lvBtns button').forEach(function(b, k){ b.classList.toggle('on', k === i); });
        $('lvShow').innerHTML = LV[i].g.map(function(g, k){ return '<span class="pop-in" style="animation-delay:' + k * .06 + 's">' + CLAY.token(g, 62, LV[i].c[k % LV[i].c.length]) + '</span>'; }).join('');
        $('lvTxt').innerHTML = '<b>' + LV[i].k + '</b>：' + LV[i].d;
      }
      el.querySelectorAll('#lvBtns button').forEach(function(b){ b.addEventListener('click', function(){ show(+b.getAttribute('data-i')); C5.sound.play('pop'); }); });
      show(0);
      var COL = ['#C9D96B','#E3C25A','#9CC56B','#D9A85A'];
      function plant(){
        $('fieldA').innerHTML = Array(16).join('.').split('.').map(function(){ return '<span class="rice" data-v="0" style="background:' + COL[0] + '">🌾</span>'; }).join('');
        $('fieldB').innerHTML = Array(16).join('.').split('.').map(function(_, i){ var v = i % 4; return '<span class="rice" data-v="' + v + '" style="background:' + COL[v] + '">🌾</span>'; }).join('');
        $('fieldTxt').innerHTML = '';
      }
      plant();
      $('replant').addEventListener('click', plant);
      $('blight').addEventListener('click', function(){
        /* 這種病害只會感染「品種 0」，其他品種剛好有抗病基因 */
        el.querySelectorAll('.rice').forEach(function(r, k){ setTimeout(function(){ if(r.getAttribute('data-v') === '0'){ r.textContent = '🥀'; r.style.background = '#B9A58E'; } }, (k % 16) * 60); });
        C5.sound.play('ng');
        setTimeout(function(){ $('fieldTxt').innerHTML = '甲田全部枯萎，乙田只倒下四分之一。<b>遺傳多樣性高</b>，環境改變時比較可能有個體存活下來，族群就不容易滅亡。'; }, 1100);
      });
    },
    '5-2': function(el){
      var EU = [
        { t:'健康的池塘：陽光照進水裡，水草行光合作用，水中氧氣充足。', w:'#79B4D9', a:0, f:3, o:95 },
        { t:'① 肥料、動物排泄物、清潔劑隨廢水流進池塘，帶來大量養分。', w:'#79B4D9', a:2, f:3, o:90 },
        { t:'② 藻類、藍菌得到大量養分，族群<b>急速成長</b>，水面變得綠油油。', w:'#7FA94A', a:10, f:3, o:80 },
        { t:'③ 藻類<b>遮住陽光</b>，水中生產者無法好好行光合作用。', w:'#6B8A34', a:16, f:3, o:55 },
        { t:'④ 水中<b>含氧量降低</b>，魚和許多生物缺氧死亡。', w:'#5F7A2C', a:16, f:1, o:25 },
        { t:'⑤ 微生物分解生物遺骸時，又<b>消耗大量氧氣</b>。看起來綠意盎然，其實已不適合大多數生物生存，這就是<b>優養化</b>。', w:'#55682A', a:14, f:0, o:10 }
      ];
      var CH = [
        { n:'浮游藻類', g:'🌿', c:'#B7E38F' }, { n:'磷蝦', g:'🦐', c:'#F6D9D0' }, { n:'魚類', g:'🐟', c:'#CFE6F2' }, { n:'海豹', g:'🦭', c:'#E9E1D6' }, { n:'北極熊', g:'🐻‍❄️', c:'#F3F3F3' }
      ];
      var INV = [
        { n:'綠鬣蜥', g:'🦎', c:'#9CC56B', b:'寵物被棄養或逃逸。啃食農作物、在河岸挖洞，破壞堤岸。' },
        { n:'琵琶鼠魚', g:'🐟', c:'#9C8C80', b:'水族寵物被放生。適應力強，與本土魚類競爭，在河岸挖洞。' },
        { n:'荔枝椿象', g:'🐞', c:'#E3B94C', b:'意外引進。吸食荔枝、龍眼的嫩芽與果實汁液，造成落花落果。' },
        { n:'福壽螺', g:'🐌', c:'#F2B7A8', b:'曾被引進當食用螺。啃食水稻幼嫩部分，造成稻作歉收；卵塊是粉紅色。' },
        { n:'布袋蓮', g:'🪷', c:'#B9A0D9', b:'引進當觀賞植物。繁殖快，覆蓋水面，阻塞水道、使水中缺氧。' },
        { n:'日本菟絲子', g:'🌱', c:'#F2D36B', b:'寄生性藤蔓，纏繞在植物上吸取養分，使被纏繞的植物衰弱死亡。' }
      ];
      el.innerHTML = '<h3>🧪 藻藻的池塘：優養化一步一步看</h3><p class="tip">按「下一步」播放（授課時可以邊講邊按）。</p>' +
        '<div class="grid2"><div class="pond" id="pond" aria-hidden="true"></div><div><div id="euTxt" class="card soft" style="min-height:110px"></div><div class="meter mt"><span>溶氧</span><span class="mt-t"><span class="mt-f" id="o2" style="background:var(--lake)"></span></span><b id="o2v"></b></div>' +
        '<div class="btns mt"><button class="btn blue" id="euNext" type="button">▶ 下一步</button><button class="btn ghost sm" id="euReset" type="button">🔄 重來</button></div></div></div>' +
        '<h3 class="mt2">🛗 生物放大作用：毒素沿著食物鏈往上爬</h3><p class="tip">紅點代表<b>無法或不易代謝</b>的物質（例如汞、殺蟲劑）。每一層要吃很多下一層的生物，紅點就一層層累積。按每一層看看。</p>' +
        '<div class="chain" id="chain"></div><p class="mt" id="chTxt"></p>' +
        '<h3 class="mt2">📇 臺灣外來入侵種圖鑑</h3><p class="tip">點卡片看牠們怎麼來、造成什麼問題。</p><div class="flips" id="invFlips"></div>' +
        '<h3 class="mt2">🏭 三種汙染對生物的影響</h3><div class="tbl-wrap"><table class="tbl"><tr><th>空氣汙染</th><th>水汙染</th><th>土壤汙染</th></tr><tr><td>工廠、車輛排放廢氣，危害呼吸系統；過多溫室氣體造成暖化。</td><td>工業廢水含重金屬、家庭廢水造成優養化，水中生物死亡。</td><td>農藥、廢棄物滲入土壤，被植物吸收後進入食物鏈。</td></tr></table></div>';
      var step = 0;
      function pond(){
        var e = EU[step], h = '<div class="water" style="background:' + e.w + '"></div><div class="sun">☀️</div>';
        for(var i = 0; i < e.a; i++) h += '<span class="algae" style="left:' + (4 + (i * 37) % 90) + '%;top:' + (6 + (i * 13) % 20) + '%">🟢</span>';
        for(var j = 0; j < 3; j++) h += '<span class="fish' + (j >= e.f ? ' dead' : '') + '" style="left:' + (18 + j * 26) + '%;top:' + (52 + j * 9) + '%">🐟</span>';
        h += '<span class="weed" style="left:12%">🌿</span><span class="weed" style="left:70%">🌿</span><span class="zao-in">' + CLAY.svg('zao', 70, { murky:step >= 2, mood:step >= 4 ? 'sad' : 'happy' }) + '</span>';
        $('pond').innerHTML = h; $('euTxt').innerHTML = e.t; $('o2').style.width = e.o + '%'; $('o2v').textContent = e.o + '%';
        $('euNext').disabled = step >= EU.length - 1;
      }
      $('euNext').addEventListener('click', function(){ if(step < EU.length - 1){ step++; pond(); C5.sound.play(step >= 4 ? 'ng' : 'pop'); } });
      $('euReset').addEventListener('click', function(){ step = 0; pond(); });
      pond();
      var lv = 0;
      $('chain').innerHTML = CH.map(function(c, i){ return (i ? '<span class="ch-arrow">→</span>' : '') + '<button type="button" class="ch-node" data-i="' + i + '">' + CLAY.token(c.g, 60, c.c) + '<span>' + c.n + '</span><span class="dots" id="dots' + i + '"></span></button>'; }).join('');
      var DOTS = [1, 3, 8, 20, 50];
      $('chain').querySelectorAll('.ch-node').forEach(function(b){ b.addEventListener('click', function(){
        var i = +b.getAttribute('data-i');
        for(var k = 0; k <= i; k++){ var n = DOTS[k]; $('dots' + k).innerHTML = n > 12 ? '<i></i>'.repeat(12) + '<small>×' + n + '</small>' : '<i></i>'.repeat(n); }
        C5.squish(b); C5.sound.play('pop');
        $('chTxt').innerHTML = i === 0 ? '浮游藻類從海水中吸收了一點點毒素。' : i === 4 ? '最高階的北極熊體內濃度最高！可能導致<b>生殖力降低、器官病變，甚至死亡</b>，也破壞食物鏈與生態平衡。' : CH[i].n + '吃下很多' + CH[i - 1].n + '，毒素排不掉，愈積愈多。';
      }); });
      $('invFlips').innerHTML = INV.map(function(v){ return '<button type="button" class="flip"><div class="in"><div class="f">' + CLAY.token(v.g, 70, v.c) + '<span class="big">' + v.n + '</span><small>點我翻面</small></div><div class="b"><b>' + v.n + '</b><br>' + v.b + '</div></div></button>'; }).join('');
      $('invFlips').querySelectorAll('.flip').forEach(function(b){ b.addEventListener('click', function(){ b.classList.toggle('on'); C5.sound.play('pop'); }); });
    },
    '5-3': function(el){
      var PA = [
        { k:'自然保留區', law:'文化資產保存法', ex:'挖子尾自然保留區（新北市）', f:'保護珍貴的自然生態與地景，<b>通常不對外開放</b>。', g:'🔒', c:'#B9A0D9' },
        { k:'自然保護區', law:'森林法', ex:'大武臺灣油杉自然保護區（臺東縣）', f:'持續做生態資源的調查與保護，推廣生態保育。', g:'🌲', c:'#9CC56B' },
        { k:'國家公園', law:'國家公園法', ex:'雪霸國家公園', f:'可供<b>休閒、教育</b>；部分區域劃為保護區不開放。', g:'⛰️', c:'#79B4D9' },
        { k:'野生動物保護區／重要棲息環境', law:'野生動物保育法', ex:'觀新藻礁生態系野生動物保護區、雙鬼湖野生動物重要棲息環境', f:'區內<b>禁止捕獵、採摘</b>等行為。', g:'🦌', c:'#F2A65A' }
      ];
      var TL = [
        { y:1971, n:'拉姆薩公約', d:'保護與合理利用<b>溼地</b>（例：四草溼地與黑面琵鷺）', g:'🦢' },
        { y:1975, n:'華盛頓公約', d:'管制<b>瀕危野生動植物</b>的國際貿易（例：穿山甲）', g:'🦔' },
        { y:1987, n:'蒙特婁議定書', d:'減少<b>氟氯碳化物</b>，保護臭氧層', g:'🛡️' },
        { y:1992, n:'生物多樣性公約', d:'保育、<b>永續利用</b>、公平分享（例：保護雨林）', g:'🌳' },
        { y:1994, n:'聯合國氣候變化綱要公約', d:'穩定大氣中<b>溫室氣體</b>濃度', g:'🌡️' }
      ];
      el.innerHTML = '<h3>🗺 四類保護區：點一點看法源</h3><div class="pa-grid" id="paGrid"></div><div class="card soft mt" id="paShow"><p class="dim">點上面的保護區類型。</p></div>' +
        '<h3 class="mt2">🗳 保育兩難：如果你是鎮民</h3><p>鎮上計畫在石虎常出沒的山坡地蓋一座大型公園，可以帶來遊客和工作機會，但開發區和石虎棲地重疊。你支持哪一個方案？</p><div id="dilemma"></div>' +
        '<h3 class="mt2">🕰 國際公約時間軸</h3><p class="tip">按「下一個」依年代出現；授課時可以先讓同學猜下一個是什麼。</p><div class="timeline" id="tl"></div><div class="btns mt"><button class="btn" id="tlNext" type="button">▶ 下一個</button><button class="btn ghost sm" id="tlAll" type="button">全部顯示</button></div>';
      $('paGrid').innerHTML = PA.map(function(p, i){ return '<button type="button" class="pa" data-i="' + i + '" style="--pc:' + p.c + '">' + CLAY.token(p.g, 56, p.c) + '<span>' + p.k + '</span></button>'; }).join('');
      $('paGrid').querySelectorAll('.pa').forEach(function(b){ b.addEventListener('click', function(){
        var p = PA[+b.getAttribute('data-i')];
        $('paGrid').querySelectorAll('.pa').forEach(function(x){ x.classList.toggle('on', x === b); });
        $('paShow').innerHTML = '<h3 style="margin:0">' + p.k + '</h3><p style="margin:.4em 0">法源：<b>' + p.law + '</b></p><p style="margin:.4em 0">' + p.f + '</p><p class="dim" style="margin:0">例：' + p.ex + '</p>';
        C5.squish(b); C5.sound.play('pop');
      }); });
      C5.poll('dilemma', { id:'tiger-park', q:'你支持哪一個方案？', o:['照原計畫開發','換地點開發，保留石虎棲地','縮小規模並設生態廊道、動物通道','先做公民科學調查再決定','完全不開發'] });
      var ti = 0;
      function tl(n){ ti = n; $('tl').innerHTML = TL.slice(0, ti).map(function(t){ return '<div class="tl-it pop-in"><span class="tl-y">' + t.y + '</span>' + CLAY.token(t.g, 50, '#F3E8D2') + '<div><b>' + t.n + '</b><br><span>' + t.d + '</span></div></div>'; }).join('') || '<p class="dim">按「下一個」開始。</p>'; $('tlNext').disabled = ti >= TL.length; }
      $('tlNext').addEventListener('click', function(){ tl(Math.min(TL.length, ti + 1)); C5.sound.play('pop'); });
      $('tlAll').addEventListener('click', function(){ tl(TL.length); });
      tl(0);
    }
  };
  LAB[unit]($('lab'));
})();

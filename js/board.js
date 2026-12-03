/* =========================================================
   巡守隊訓練場：班級排行榜＋遊戲共用小工具（BOARD、GAME）
   雲端：leaderboards/b2ch5-<遊戲>/<班級>/<班級-座號> = { s:分數, at:時間 }
   沒登入（例如在自己電腦雙擊開啟）時只記錄個人最高分。
   ========================================================= */
(function(){
  'use strict';
  function acct(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.user ? BIO_ACCOUNT : null; }
  function db(){ return window.firebase && firebase.database ? firebase.database() : null; }
  function ready(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.ready ? BIO_ACCOUNT.ready.catch(function(){}) : Promise.resolve(); }

  var BOARD = {
    best: function(game){ return C5.store.get('best-' + game, 0); },
    submit: function(game, score){
      score = Math.max(0, Math.min(9999, Math.round(score)));
      var prev = BOARD.best(game), isNew = score > prev;
      if(isNew) C5.store.set('best-' + game, score);
      var plays = C5.store.get('plays', {}); plays[game] = (plays[game] || 0) + 1; C5.store.set('plays', plays);
      return ready().then(function(){
        var A = acct(), D = db(); if(!A || !A.sid || !D || !isNew) return isNew;
        var cls = A.sid.split('-')[0];
        return D.ref('leaderboards/b2ch5-' + game + '/' + cls + '/' + A.sid).set({ s:score, at:firebase.database.ServerValue.TIMESTAMP }).then(function(){ return isNew; }, function(){ return isNew; });
      });
    },
    top: function(game, el){
      el.innerHTML = '<li class="dim">讀取中…</li>';
      return ready().then(function(){
        var A = acct(), D = db(), cls = A && A.sid ? A.sid.split('-')[0] : '';
        if(!A || !D || !cls){ el.innerHTML = '<li class="dim">登入學生帳號後，就能看到全班排行榜。你的最高分：<b>' + BOARD.best(game) + '</b></li>'; return; }
        return D.ref('leaderboards/b2ch5-' + game + '/' + cls).orderByChild('s').limitToLast(10).get().then(function(s){
          var v = s.val() || {}, ids = Object.keys(v).sort(function(a, b){ return v[b].s - v[a].s; });
          el.innerHTML = ids.length ? ids.map(function(id, i){ var me = A.sid === id; return '<li' + (me ? ' class="me"' : '') + '><span>' + (i === 0 ? '👑 ' : (i + 1) + '. ') + parseInt(id.split('-')[1], 10) + ' 號' + (me ? '（我）' : '') + '</span><b>' + v[id].s + '</b></li>'; }).join('') : '<li class="dim">還沒有人上榜，快來當第一名！</li>';
        }, function(){ el.innerHTML = '<li class="dim">排行榜暫時讀不到（請老師確認資料庫規則）。</li>'; });
      });
    }
  };

  /* 遊戲清單（訓練場入口頁、課程頁、徽章都用這份） */
  var GAMES = [
    { id:'sort',    unit:'5-1', href:'sort.html',    name:'三層次黏土分裝機', sub:'5-1 生物多樣性的三個層次', badge:'g-sort',    who:'bear',  glyph:'🧺', color:'#7FB77E', how:'輸送帶送來一張張情境卡，趁它掉下去之前丟進「遺傳」「物種」「生態系」三個黏土罐，再比比看哪裡的多樣性比較高。' },
    { id:'tiger',   unit:'5-2', href:'tiger.html',   name:'石小虎的回家路',   sub:'5-2 環境的過度開發', badge:'g-tiger',   who:'tiger', glyph:'🐾', color:'#A8916F', how:'當鎮長蓋房子，也要讓石小虎平安回家：小心棲地破碎化、路殺、光害和窗殺，用有限的經費放對友善設施。' },
    { id:'pond',    unit:'5-2', href:'pond.html',    name:'藻藻池塘急診室',   sub:'5-2 汙染、優養化、生物放大作用', badge:'g-pond',    who:'zao',   glyph:'💧', color:'#79B4D9', how:'排出優養化的發生順序、開處方救活池塘；再搭上「毒素電梯」，預測毒素在食物鏈每一層的累積。' },
    { id:'border',  unit:'5-2', href:'border.html',  name:'邊境守門犬',       sub:'5-2 外來入侵種、生物資源的過度利用', badge:'g-border',  who:'dog',   glyph:'🧳', color:'#D9A066', how:'當機場的黏土檢疫犬，聞出外來種與違法野生動物製品；再到野外把入侵種找出來移除。' },
    { id:'council', unit:'5-3', href:'council.html', name:'守護谷議事廳',     sub:'5-3 保護區、公民行動、國際公約', badge:'g-council', who:'ping',  glyph:'🏛️', color:'#E2A93C', how:'當議員面對三個開發案，讓生態、經濟、民意三個量表都保持在綠區；再配對國際公約、分類 5R 購物籃。' }
  ];
  function gameInfo(id){ return GAMES.filter(function(g){ return g.id === id; })[0]; }

  /* 遊戲結束：送分數、發徽章、顯示排行榜 */
  function finish(opt){
    var g = gameInfo(opt.game), score = Math.round(opt.score), el = opt.el;
    var badge = C5.badges.info(g.badge), pass = !opt.practice && (opt.pass != null ? opt.pass : score >= 100);
    var earned = pass && C5.badges.add(g.badge, badge.name);
    if(opt.practice) opt.msg = (opt.msg || '') + '<br><span class="dim">練習模式不上排行榜、不發徽章。準備好了就切換到「挑戰模式」吧！</span>';
    if(score > 0 || pass) C5.progress.mark(g.unit, 'game');
    el.hidden = false;
    el.innerHTML = '<div class="card mt"><div class="end-card"><div class="end-score center"><span class="dim">本回合分數</span><b>' + score + '</b><span class="dim" id="endBest"></span></div>' +
      '<div><div id="endTalk"></div>' + (opt.extra || '') +
      '<div class="btns mt"><button class="btn" id="endAgain" type="button">▶ 再玩一次</button><a class="btn ghost" href="index.html">◀ 回訓練場</a><a class="btn ghost" href="../' + C5.UNITS[g.unit].page + '">📘 回 ' + g.unit + ' ' + C5.UNITS[g.unit].place + '</a></div></div>' +
      (pass || C5.badges.has(g.badge) ? '<div class="end-badge"><span class="pop-in" style="display:inline-block">' + CLAY.svg('medal', 96, { color:badge.color, text:badge.text }) + '</span>' + badge.name + '</div>' : '') + '</div></div>';
    C5.talk(el.querySelector('#endTalk'), [{ who:opt.who || g.who, mood:pass ? 'wow' : 'happy', t:(opt.msg || '') + (earned ? '<br><b>啵！得到「' + badge.name + '」黏土徽章！</b>' : (!pass && !C5.badges.has(g.badge) ? '<br>' + (opt.passHint || '拿到 100 分以上') + '就能得到「' + badge.name + '」。' : '')) }]);
    el.querySelector('#endAgain').addEventListener('click', function(){ el.hidden = true; if(opt.again) opt.again(); window.scrollTo({ top:0, behavior:'smooth' }); });
    C5.sound.play(pass ? 'win' : 'ok');
    if(opt.practice){ el.querySelector('#endBest').textContent = '練習模式'; el.scrollIntoView({ behavior:'smooth', block:'start' }); return; }
    BOARD.submit(g.id, score).then(function(isNew){
      var b = el.querySelector('#endBest'); if(b) b.innerHTML = isNew ? '🎉 新的個人紀錄！' : '個人最高分：' + BOARD.best(g.id);
      if(opt.board) BOARD.top(g.id, opt.board);
    });
    el.scrollIntoView({ behavior:'smooth', block:'start' });
  }

  /* 遊戲頁頂端：標題、說明、排行榜 */
  function hero(el, id, extra){
    var g = gameInfo(id);
    el.innerHTML = '<section class="card mt"><div class="game-hero"><span class="gh-ic stop">' + CLAY.svg(g.who, 96, { mood:'wow' }) + '</span>' +
      '<div><span class="gh-code">巡守隊訓練場｜' + g.sub + '</span><h1>' + g.name + '</h1><p>' + (extra || g.how) + '</p></div>' +
      '<div class="gh-board"><h3>🏅 班級排行榜</h3><ol class="board" id="lb"></ol></div></div></section>';
    BOARD.top(id, el.querySelector('#lb'));
    return el.querySelector('#lb');
  }

  /* 練習／挑戰模式切換：練習模式有提示、不計分；挑戰模式計分上排行榜 */
  function mode(el, onChange){
    var m = C5.store.get('mode', 'challenge');
    el.innerHTML = '<div class="mode" role="group" aria-label="遊戲模式"><button type="button" data-m="practice">🧸 練習模式（有提示、不計分）</button><button type="button" data-m="challenge">🏆 挑戰模式（計分、上排行榜）</button></div>';
    function paint(){ el.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-m') === m); b.setAttribute('aria-pressed', b.getAttribute('data-m') === m); }); }
    el.querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){ m = b.getAttribute('data-m'); C5.store.set('mode', m); paint(); if(onChange) onChange(m); }); });
    paint();
    return { get:function(){ return m; }, practice:function(){ return m === 'practice'; } };
  }

  window.BOARD = BOARD;
  window.GAME = { list:GAMES, info:gameInfo, finish:finish, hero:hero, mode:mode };
})();

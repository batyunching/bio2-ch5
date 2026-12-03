/* =========================================================
   下冊第5章 生物多樣性與生態保育｜黏土守護谷 — 共用程式（C5）
   每個頁面：<body data-page="home" data-root="./">（games/ 內的頁面 data-root="../"）
   帳號與雲端同步由總入口的 account.js 負責（data-chapter="b2ch5" data-prefix="b2ch5."）
   另含：授課模式（老師投影用）、課堂即時投票、深色模式
   ========================================================= */
(function(){
  'use strict';
  var PORTAL_URL = 'https://batyunching.github.io/bio/';

  /* ★ 首頁的學生使用教學影片：影片做好後，把 YouTube 影片 ID 填在這裡。空白時首頁會顯示「影片準備中」。 */
  var VIDEO_ID = '';

  /* ---------- 三個學習站：自然 下冊 第5章 生物多樣性與生態保育 ---------- */
  var UNITS = {
    '5-1': { n:1, name:'生物多樣性',           place:'多樣森林', page:'unit5-1.html', who:'bear',  pages:'P.154～155', color:'var(--u1)', dark:'var(--u1d)', hex:'#7FB77E', games:['sort'],                    medal:'森林徽章' },
    '5-2': { n:2, name:'生物多樣性面臨的危機與衝擊', place:'危機小鎮', page:'unit5-2.html', who:'tiger', pages:'P.156～163', color:'var(--u2)', dark:'var(--u2d)', hex:'#E07A6B', games:['tiger','pond','border'], medal:'小鎮徽章' },
    '5-3': { n:3, name:'生態保育與永續',       place:'守護溼地', page:'unit5-3.html', who:'ping',  pages:'P.164～173', color:'var(--u3)', dark:'var(--u3d)', hex:'#79B4D9', games:['council'],                 medal:'溼地徽章' }
  };
  var STEPS = [
    { id:'drama',    name:'小短劇' },
    { id:'cards',    name:'重點卡' },
    { id:'practice', name:'小練習' },
    { id:'game',     name:'遊戲' }
  ];
  var WHO = { bear:'糰糰熊', tiger:'石小虎', zao:'藻藻', ping:'萍萍', dog:'守門犬' };

  /* ---------- localStorage（b2ch5. 開頭的資料會由 account.js 同步到雲端） ---------- */
  var PREFIX = 'b2ch5.';
  var store = {
    get: function(key, fallback){
      try{ var v = localStorage.getItem(PREFIX + key); return v === null ? fallback : JSON.parse(v); }
      catch(e){ return fallback; }
    },
    set: function(key, val){ try{ localStorage.setItem(PREFIX + key, JSON.stringify(val)); return true; }catch(e){ return false; } },
    remove: function(key){ try{ localStorage.removeItem(PREFIX + key); }catch(e){} }
  };
  /* 只存在這台裝置、不上傳雲端的設定（深色模式、授課模式） */
  var local = {
    get: function(key, fallback){ try{ var v = localStorage.getItem('bio2ch5-ui.' + key); return v === null ? fallback : JSON.parse(v); }catch(e){ return fallback; } },
    set: function(key, val){ try{ localStorage.setItem('bio2ch5-ui.' + key, JSON.stringify(val)); }catch(e){} }
  };

  /* ---------- 學習進度：每個學習站 4 個步驟 ---------- */
  var progress = {
    all: function(){ return store.get('steps', {}); },
    mark: function(unit, step){
      var p = progress.all(), l = p[unit] || [];
      if(l.indexOf(step) >= 0) return false;
      l.push(step); p[unit] = l; store.set('steps', p);
      if(UNITS[unit] && l.length === STEPS.length){ badges.add('unit-' + unit, UNITS[unit].medal); }
      return true;
    },
    has: function(unit, step){ return (progress.all()[unit] || []).indexOf(step) >= 0; },
    unit: function(unit){ return { done:(progress.all()[unit] || []).length, total:STEPS.length }; },
    total: function(){ var d = 0; Object.keys(UNITS).forEach(function(u){ d += progress.unit(u).done; }); return { done:d, total:Object.keys(UNITS).length * STEPS.length }; }
  };

  /* ---------- 黏土徽章（14 枚） ---------- */
  var BADGE_LIST = [
    { id:'intro',     name:'巡守隊員證', how:'看完開場小劇場並投票', color:'#3A3536', text:'熊' },
    { id:'unit-5-1',  name:'森林徽章',   how:'5-1 四個步驟都完成', color:'#7FB77E', text:'樣' },
    { id:'unit-5-2',  name:'小鎮徽章',   how:'5-2 四個步驟都完成', color:'#E07A6B', text:'危' },
    { id:'unit-5-3',  name:'溼地徽章',   how:'5-3 四個步驟都完成', color:'#79B4D9', text:'護' },
    { id:'g-sort',    name:'分裝達人',   how:'三層次黏土分裝機 100 分以上', color:'#5E9A55', text:'分' },
    { id:'g-tiger',   name:'友善鎮長',   how:'石小虎的回家路 200 分以上', color:'#A8916F', text:'虎' },
    { id:'g-pond',    name:'池塘醫生',   how:'藻藻池塘急診室 100 分以上', color:'#4C8DB5', text:'藻' },
    { id:'g-border',  name:'金牌守門犬', how:'邊境守門犬 100 分以上', color:'#D9A066', text:'檢' },
    { id:'g-council', name:'智慧議員',   how:'守護谷議事廳 100 分以上', color:'#E2A93C', text:'議' },
    { id:'summary',   name:'整理高手',   how:'把重點整理心智圖全部展開', color:'#9A6BC2', text:'整' },
    { id:'parks',     name:'公園收藏家', how:'集滿 9 座國家公園黏土章', color:'#4E8C40', text:'園' },
    { id:'quiz',      name:'闖關勇士',   how:'闖關總複習答對 80% 以上', color:'#C2413A', text:'闖' },
    { id:'mender',    name:'錯題清道夫', how:'在錯題罐重練答對 5 題', color:'#7D6A5C', text:'罐' },
    { id:'poll',      name:'公民發聲',   how:'完成 2 次課堂投票', color:'#F2A65A', text:'票' }
  ];
  var badges = {
    list: function(){ return store.get('badges', []); },
    has: function(id){ return badges.list().indexOf(id) >= 0; },
    add: function(id, name){
      var l = badges.list(); if(l.indexOf(id) >= 0) return false;
      l.push(id); store.set('badges', l); sound.play('win');
      setTimeout(function(){ toast('啵！得到黏土徽章：' + name); }, 700);
      return true;
    },
    info: function(id){ return BADGE_LIST.filter(function(b){ return b.id === id; })[0]; }
  };

  /* ---------- 作答紀錄與錯題罐 ---------- */
  function record(qid, unit, correct, src){
    var a = store.get('answers', []);
    a.push({ q:qid || '', u:unit || '', ok:correct ? 1 : 0, s:src || '', t:Date.now() });
    if(a.length > 500) a = a.slice(a.length - 500);
    store.set('answers', a);
    var m = store.get('mastery', {}), r = m[unit] || { n:0, ok:0 };
    r.n++; if(correct) r.ok++; m[unit] = r; store.set('mastery', m);
  }
  var wrongJar = {
    list: function(){ return store.get('wrongjar', []); },
    add: function(id){ var l = wrongJar.list(); if(l.indexOf(id) < 0){ l.push(id); store.set('wrongjar', l); } },
    remove: function(id){ store.set('wrongjar', wrongJar.list().filter(function(x){ return x !== id; })); }
  };

  /* ---------- 原創黏土音效（瀏覽器即時合成，預設關閉）：「啵」「噗」「咕溜」 ---------- */
  var actx = null;
  var sound = {
    on: function(){ return store.get('sound', false); },
    toggle: function(){ store.set('sound', !sound.on()); paintSound(); toast(sound.on() ? '🔊 黏土音效開啟' : '🔇 黏土音效關閉'); if(sound.on()) sound.play('pop'); },
    play: function(kind){
      if(!sound.on()) return;
      try{
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if(actx.state === 'suspended') actx.resume();
        var t = actx.currentTime;
        var seq = { pop:[[520, 260, .09]], ok:[[440, 660, .08],[660, 990, .12]], ng:[[220, 140, .22]], squish:[[300, 120, .12]], win:[[523, 784, .1],[659, 988, .1],[784, 1318, .22]], sel:[[700, 500, .05]], tick:[[900, 880, .03]] }[kind] || [[440, 300, .06]];
        seq.forEach(function(n){
          var o = actx.createOscillator(), g = actx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(n[0], t); o.frequency.exponentialRampToValueAtTime(n[1], t + n[2]);
          g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + n[2]);
          o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + n[2] + .03); t += n[2] * .8;
        });
      }catch(e){}
    }
  };
  function paintSound(){ document.querySelectorAll('.sound-btn').forEach(function(b){ b.setAttribute('aria-pressed', sound.on()); b.textContent = sound.on() ? '🔊 音效' : '🔇 音效'; }); }

  /* ---------- 小工具 ---------- */
  function $(id){ return document.getElementById(id); }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  var toastTimer = 0;
  function toast(msg){
    var t = document.querySelector('.toast');
    if(!t){ t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; t.classList.remove('pop-in'); void t.offsetWidth; t.classList.add('pop-in');
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.hidden = true; }, 2600);
  }
  /* 角色對話：lines = [{ who:'bear', mood:'happy', t:'文字（可含 HTML）', r:true, murky:false }] */
  function talk(el, lines){
    if(typeof el === 'string') el = $(el);
    if(!el) return;
    el.classList.add('talk');
    el.innerHTML = lines.map(function(l){
      return '<div class="line' + (l.r ? ' r' : '') + '"><div class="who"><span class="stop">' + CLAY.svg(l.who, 72, { mood:l.mood, murky:l.murky }) + '</span>' + (WHO[l.who] || '') + '</div><div class="say">' + l.t + '</div></div>';
    }).join('');
  }
  function squish(el){ el.classList.remove('squash'); void el.offsetWidth; el.classList.add('squash'); }
  function acct(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.user ? BIO_ACCOUNT : null; }
  function ready(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.ready ? BIO_ACCOUNT.ready.catch(function(){}) : Promise.resolve(); }

  /* ---------- 授課模式：老師投影用（大字、全部步驟打開、答案由老師公布） ---------- */
  var teach = {
    /* 老師帳號或在自己電腦開檔案（備課）時，才看得到切換按鈕 */
    allowed: function(){ var A = window.BIO_ACCOUNT; return !A || !A.online || !!A.isTeacher; },
    on: function(){ return teach.allowed() && local.get('teach', false); },
    set: function(v){ local.set('teach', !!v); apply(); toast(v ? '👩‍🏫 已切換到授課模式（大字、答案由老師公布）' : '🧒 已切換到自學模式'); document.dispatchEvent(new CustomEvent('c5-mode')); }
  };
  function apply(){
    var on = teach.on();
    document.body.classList.toggle('teach', on);
    document.querySelectorAll('.teach-btn').forEach(function(b){ b.hidden = !teach.allowed(); b.setAttribute('aria-pressed', on); b.textContent = on ? '👩‍🏫 授課模式' : '🧒 自學模式'; });
    var tools = $('teachTools'); if(tools) tools.hidden = !on;
    var tipBtn = $('tipBtn'); if(tipBtn) tipBtn.hidden = !on || !window.TEACH_TIP;
  }

  /* 授課小工具：計時器、抽座號、分組計分 */
  function teachTools(){
    var box = document.createElement('div'); box.id = 'teachTools'; box.className = 'teach-tools'; box.hidden = true;
    box.innerHTML = '<button type="button" class="tt-head" aria-expanded="false">🧰 授課小工具</button><div class="tt-body" hidden>' +
      '<div class="tt-row"><b>⏱ 計時</b><button type="button" data-t="30">30 秒</button><button type="button" data-t="60">1 分</button><button type="button" data-t="180">3 分</button><span class="tt-clock" id="ttClock">--</span></div>' +
      '<div class="tt-row"><b>🎲 抽座號</b> 1～<input type="number" id="ttMax" min="2" max="60" value="' + local.get('seatMax', 30) + '" aria-label="最大座號"><button type="button" id="ttPick">抽！</button><span class="tt-clock" id="ttSeat">--</span></div>' +
      '<div class="tt-row tt-groups" id="ttGroups"></div><button type="button" id="ttReset" class="tt-small">分數歸零</button></div>';
    document.body.appendChild(box);
    var head = box.querySelector('.tt-head'), body = box.querySelector('.tt-body');
    head.addEventListener('click', function(){ body.hidden = !body.hidden; head.setAttribute('aria-expanded', !body.hidden); });
    var timer = 0;
    box.querySelectorAll('[data-t]').forEach(function(b){ b.addEventListener('click', function(){
      var left = +b.getAttribute('data-t'); clearInterval(timer);
      function paint(){ $('ttClock').textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2); }
      paint();
      timer = setInterval(function(){ left--; paint(); if(left <= 5 && left > 0) sound.play('tick'); if(left <= 0){ clearInterval(timer); $('ttClock').textContent = '⏰ 時間到'; sound.play('win'); toast('⏰ 時間到！'); } }, 1000);
    }); });
    $('ttPick').addEventListener('click', function(){
      var max = Math.max(2, Math.min(60, +$('ttMax').value || 30)); local.set('seatMax', max);
      var k = 0, el = $('ttSeat'), spin = setInterval(function(){ el.textContent = 1 + Math.floor(Math.random() * max) + ' 號'; if(++k > 12){ clearInterval(spin); squish(el); sound.play('pop'); } }, 70);
    });
    var G = ['第1組','第2組','第3組','第4組'], cols = ['#7FB77E','#E07A6B','#79B4D9','#F2A65A'];
    function groups(){
      var sc = local.get('groupScore', [0, 0, 0, 0]);
      $('ttGroups').innerHTML = '<b>🏁 分組計分</b>' + G.map(function(g, i){ return '<span class="tt-g" style="--gc:' + cols[i] + '">' + g + ' <b>' + sc[i] + '</b><button type="button" data-g="' + i + '" data-d="1" aria-label="' + g + '加一分">＋</button><button type="button" data-g="' + i + '" data-d="-1" aria-label="' + g + '減一分">－</button></span>'; }).join('');
      $('ttGroups').querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){ var s = local.get('groupScore', [0, 0, 0, 0]), i = +b.getAttribute('data-g'); s[i] = Math.max(0, s[i] + +b.getAttribute('data-d')); local.set('groupScore', s); sound.play('pop'); groups(); }); });
    }
    groups();
    $('ttReset').addEventListener('click', function(){ local.set('groupScore', [0, 0, 0, 0]); groups(); });

    /* 每頁的教學提示（頁面設定 window.TEACH_TIP） */
    var tip = document.createElement('button'); tip.type = 'button'; tip.id = 'tipBtn'; tip.className = 'tip-btn'; tip.hidden = true; tip.textContent = '📋 教學提示';
    document.body.appendChild(tip);
    tip.addEventListener('click', function(){
      var d = $('tipDrawer');
      if(!d){ d = document.createElement('aside'); d.id = 'tipDrawer'; d.className = 'tip-drawer card'; d.setAttribute('aria-label', '教學提示'); document.body.appendChild(d); }
      d.innerHTML = '<button type="button" class="btn sm ghost" style="float:right" id="tipClose">✕ 關閉</button><h3>📋 教學提示</h3>' + (window.TEACH_TIP || '');
      d.hidden = false; $('tipClose').addEventListener('click', function(){ d.hidden = true; });
    });
  }

  /* ---------- 課堂即時投票：polls-b2ch5/<題目>/<班級>/<班級-座號> = 選項編號 ---------- */
  function poll(el, opt){
    /* opt = { id:'bear', q:'題目', o:['選項'...], multi:false, onVote:function(){} } */
    if(typeof el === 'string') el = $(el);
    var mine = store.get('poll-' + opt.id, null);
    el.innerHTML = '<div class="poll card soft"><div class="poll-q"><b>🗳 課堂投票</b>　' + opt.q + '</div>' +
      '<div class="poll-opts">' + opt.o.map(function(o, i){ return '<button type="button" class="opt" data-i="' + i + '">' + o + '</button>'; }).join('') + '</div>' +
      '<div class="btns mt"><button type="button" class="btn sm" id="' + opt.id + 'Send">送出我的選擇</button><button type="button" class="btn sm ghost" id="' + opt.id + 'Refresh">🔄 看全班結果</button>' +
      '<span class="poll-cls" hidden>班級 <input id="' + opt.id + 'Cls" size="5" inputmode="numeric" aria-label="要看的班級"></span></div><div class="poll-res mt" id="' + opt.id + 'Res"></div></div>';
    var sel = mine ? mine.slice() : [];
    function paintSel(){ el.querySelectorAll('.poll-opts .opt').forEach(function(b){ b.classList.toggle('sel', sel.indexOf(+b.getAttribute('data-i')) >= 0); }); }
    el.querySelectorAll('.poll-opts .opt').forEach(function(b){ b.addEventListener('click', function(){
      var i = +b.getAttribute('data-i'), k = sel.indexOf(i);
      if(opt.multi){ if(k >= 0) sel.splice(k, 1); else sel.push(i); } else sel = [i];
      sound.play('sel'); paintSel();
    }); });
    paintSel();
    var clsIn = $(opt.id + 'Cls');
    ready().then(function(){ var A = acct(); if(A && A.isTeacher){ el.querySelector('.poll-cls').hidden = false; clsIn.value = store.get('teacherCls', ''); } });
    function clsOf(){ var A = acct(); if(A && A.sid) return A.sid.split('-')[0]; return (clsIn.value || '').trim(); }
    function show(){
      var res = $(opt.id + 'Res'), A = acct(), cls = clsOf();
      function bars(counts, total, note){
        res.innerHTML = '<div class="poll-bars">' + opt.o.map(function(o, i){ var n = counts[i] || 0, p = total ? Math.round(n / total * 100) : 0; return '<div class="pb"><span class="pb-l">' + o + '</span><span class="pb-t"><span class="pb-f" style="width:' + p + '%"></span></span><b>' + n + ' 人</b></div>'; }).join('') + '</div><p class="tip">' + note + '</p>';
      }
      if(!A || !window.firebase || !cls){
        var c = {}; sel.forEach(function(i){ c[i] = 1; });
        bars(c, sel.length ? 1 : 0, A && A.isTeacher ? '請輸入班級再按「看全班結果」。' : '目前沒有登入，只顯示你自己的選擇。上線登入後就能看到全班統計。');
        return;
      }
      if(A.isTeacher) store.set('teacherCls', cls);
      res.innerHTML = '<p class="dim">讀取中…</p>';
      firebase.database().ref('polls-b2ch5/' + opt.id + '/' + cls).get().then(function(s){
        var v = s.val() || {}, counts = {}, people = Object.keys(v).length;
        Object.keys(v).forEach(function(k){ String(v[k]).split(',').forEach(function(i){ if(i !== '') counts[+i] = (counts[+i] || 0) + 1; }); });
        bars(counts, people, cls + ' 班已有 <b>' + people + '</b> 人投票' + (opt.multi ? '（可複選）' : '') + '。');
      }, function(){ res.innerHTML = '<p class="dim">投票結果暫時讀不到（請老師確認資料庫規則）。</p>'; });
    }
    $(opt.id + 'Send').addEventListener('click', function(){
      if(!sel.length){ toast('先點選一個選項喔'); return; }
      store.set('poll-' + opt.id, sel.slice());
      var voted = store.get('polls', []); if(voted.indexOf(opt.id) < 0){ voted.push(opt.id); store.set('polls', voted); }
      if(voted.length >= 2) badges.add('poll', '公民發聲');
      squish(this); sound.play('ok');
      var A = acct();
      if(A && A.sid && window.firebase){
        var cls = A.sid.split('-')[0];
        firebase.database().ref('polls-b2ch5/' + opt.id + '/' + cls + '/' + A.sid).set(sel.slice().sort().join(',')).then(function(){ toast('已送出！'); show(); }, function(){ toast('送出失敗，請老師確認資料庫規則'); show(); });
      } else { toast('已記下你的選擇'); show(); }
      if(opt.onVote) opt.onVote(sel);
    });
    $(opt.id + 'Refresh').addEventListener('click', show);
    if(mine) show();
  }

  /* ---------- 深色模式 ---------- */
  function applyTheme(){ var d = local.get('dark', null); if(d === null) d = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches; document.documentElement.classList.toggle('dark', !!d); document.querySelectorAll('.theme-btn').forEach(function(b){ b.textContent = d ? '☀️' : '🌙'; b.setAttribute('aria-label', d ? '切換成淺色' : '切換成深色'); }); }
  applyTheme();

  /* ---------- 頂端導覽列 ---------- */
  function header(){
    var b = document.body, page = b.getAttribute('data-page') || '', root = b.getAttribute('data-root') || './';
    var links = [
      ['home', 'index.html', '🏞 守護谷'],
      ['games', 'games/index.html', '🎮 訓練場'],
      ['summary', 'summary.html', '🧠 重點整理'],
      ['quiz', 'quiz.html', '🏆 總複習'],
      ['jar', 'mistakes.html', '🫙 錯題罐']
    ];
    var bar = document.createElement('header'); bar.className = 'topbar';
    bar.innerHTML = '<div class="wrap"><a class="brand" href="' + root + 'index.html">' + CLAY.svg('valley', 44) + '<span>黏土守護谷<small>下冊 第5章 生物多樣性與生態保育</small></span></a>' +
      '<nav class="nav" aria-label="主選單">' + links.map(function(l){ return '<a href="' + root + l[1] + '"' + (page === l[0] ? ' class="on" aria-current="page"' : '') + '>' + l[2] + '</a>'; }).join('') +
      '<button type="button" class="icon-btn teach-btn" hidden aria-pressed="false">🧒 自學模式</button>' +
      '<button type="button" class="icon-btn sound-btn" aria-pressed="false">🔇 音效</button><button type="button" class="icon-btn theme-btn">🌙</button></nav></div>';
    b.insertBefore(bar, b.firstChild);
    bar.querySelector('.sound-btn').addEventListener('click', sound.toggle);
    bar.querySelector('.theme-btn').addEventListener('click', function(){ local.set('dark', !document.documentElement.classList.contains('dark')); applyTheme(); });
    bar.querySelector('.teach-btn').addEventListener('click', function(){ teach.set(!teach.on()); });
    paintSound(); applyTheme();
    var f = document.createElement('footer'); f.className = 'foot wrap';
    f.innerHTML = '黏土守護谷｜國中自然 生物 下冊 第5章｜角色與圖案皆為本站原創 ・ <a href="' + PORTAL_URL + '">回生物學習網站總入口</a>';
    b.appendChild(f);
    teachTools();
    apply();
    /* 老師帳號第一次進來：預設授課模式 */
    ready().then(function(){ var A = window.BIO_ACCOUNT; if(A && A.isTeacher && !local.get('teachInit', false)){ local.set('teachInit', true); local.set('teach', true); document.dispatchEvent(new CustomEvent('c5-mode')); } apply(); });
    /* 所有黏土按鈕：按下去「噗」一下 */
    document.addEventListener('pointerdown', function(e){ var t = e.target.closest && e.target.closest('.btn, .opt, .chip'); if(t){ sound.play('squish'); } });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', header); else header();

  window.C5 = {
    PORTAL_URL:PORTAL_URL, VIDEO_ID:VIDEO_ID, UNITS:UNITS, STEPS:STEPS, WHO:WHO, BADGE_LIST:BADGE_LIST,
    store:store, local:local, progress:progress, badges:badges, record:record, wrongJar:wrongJar, sound:sound, teach:teach, poll:poll,
    $:$, shuffle:shuffle, esc:esc, toast:toast, talk:talk, squish:squish, acct:acct, ready:ready
  };
})();

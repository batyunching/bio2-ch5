/* =========================================================
   題目元件（QK）：課程小練習、闖關總複習、錯題罐共用
   QK.byId(id)、QK.render(el, q, opt)  opt.onAnswer(ok, q)、opt.src、opt.num
   授課模式：學生（全班）先想、老師按「公布答案」才揭曉；可開 20 秒倒數
   ========================================================= */
(function(){
  'use strict';
  var MAP = {};
  (window.QUESTIONS || []).forEach(function(q){ MAP[q.id] = q; });
  var LV = { 1:'基礎', 2:'進階', 3:'素養' };

  function byId(id){ return MAP[id]; }
  function render(el, q, opt){
    opt = opt || {};
    var order = q.keep ? q.o.map(function(_, i){ return i; }) : C5.shuffle(q.o.map(function(_, i){ return i; }));
    var box = document.createElement('div'); box.className = 'q';
    box.innerHTML = (q.set ? '<p class="dim" style="font-size:.92rem;background:var(--bg);border-radius:12px;padding:8px 12px">' + q.set + '</p>' : '') +
      '<div class="qt">' + (opt.num ? opt.num + '. ' : '') + '<span class="tag">' + q.u + '｜' + LV[q.lv] + (q.src === '練習本' ? '｜練習本' : '') + '</span>' + q.q + '</div>' +
      (q.fig && window.FIGS && FIGS[q.fig] ? '<div class="qfig">' + FIGS[q.fig] + '</div>' : '') +
      '<div class="opts">' + order.map(function(i, k){ return '<button type="button" class="opt" data-i="' + i + '">(' + 'ABCD'.charAt(k) + ') ' + q.o[i] + '</button>'; }).join('') + '</div>' +
      '<div class="ans"></div>';
    el.appendChild(box);
    var done = false, teachMode = C5.teach.on() && !opt.noTeach, picked = null;
    if(teachMode){
      var bar = document.createElement('div'); bar.className = 'reveal-bar';
      bar.innerHTML = '<span class="dim">👩‍🏫 全班舉手：先讓同學想一想，再點全班選的選項，最後公布答案。</span><button type="button" class="btn sm yellow cd-go">⏱ 倒數 20 秒</button><span class="cd"></span><button type="button" class="btn sm green rv-go">✅ 公布答案</button>';
      box.querySelector('.ans').before(bar);
      var cdT = 0;
      bar.querySelector('.cd-go').addEventListener('click', function(){ var n = 20, cd = bar.querySelector('.cd'); clearInterval(cdT); cd.textContent = n; cdT = setInterval(function(){ n--; cd.textContent = n > 0 ? n : '⏰'; if(n <= 3 && n > 0) C5.sound.play('tick'); if(n <= 0) clearInterval(cdT); }, 1000); });
      bar.querySelector('.rv-go').addEventListener('click', function(){ clearInterval(cdT); bar.remove(); reveal(picked || box.querySelector('.opt[data-i="0"]'), !picked); });
    }
    box.querySelectorAll('.opt').forEach(function(b){
      b.addEventListener('click', function(){
        if(done) return;
        if(teachMode){ picked = b; box.querySelectorAll('.opt').forEach(function(x){ x.classList.toggle('sel', x === b); }); C5.sound.play('sel'); return; }
        reveal(b, false);
      });
    });
    function reveal(b, noPick){
        if(done) return; done = true;
        var ok = b.getAttribute('data-i') === '0';
        box.querySelectorAll('.opt').forEach(function(x){ x.classList.remove('sel'); });
        box.querySelectorAll('.opt').forEach(function(x){ x.disabled = true; if(x.getAttribute('data-i') === '0') x.classList.add('ok'); });
        if(!ok){ b.classList.add('ng'); box.classList.add('shake'); if(!teachMode) C5.wrongJar.add(q.id); }
        C5.sound.play(ok ? 'ok' : 'ng');
        if(!teachMode) C5.record(q.id, q.u, ok, opt.src || '');
        var who = ok ? 'bear' : 'zao';
        box.querySelector('.ans').innerHTML = '<div class="explain pop-in">' + CLAY.svg(who, 54, { mood:ok ? 'wow' : 'think' }) + '<div><b>' + (noPick ? '正確答案已標成綠色。' : ok ? '答對了！' : '再想想～正確答案已標成綠色。') + '</b> ' + q.e + (q.p ? ' <span class="dim">（課本 ' + q.p + '）</span>' : '') + (ok || teachMode ? '' : '<br><span class="dim">這題已收進「錯題罐」，之後可以重練。</span>') + '</div></div>';
        if(opt.onAnswer) opt.onAnswer(ok, q);
    }
    return box;
  }
  window.QK = { byId:byId, render:render, all:window.QUESTIONS || [], LV:LV };
})();

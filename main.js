/* =========================================================
   我们的 2026 · 交互逻辑
   内容全部来自 content.js，这里只负责渲染与动效。
   ========================================================= */
(function () {
  'use strict';

  var C = window.CONTENT || {};
  var M = C.meta || {};

  /* 声音：content.js 的 meta.sound 改成 false 可整体关闭 */
  var SOUND = M.sound !== false;
  function sfx(name) { if (SOUND && window.AUDIO) window.AUDIO.sfx(name); }

  /* 媒体注册表：任何带 data-mi 的元素点击后都会进入大图 */
  var MEDIA = [];

  /* ---------- 工具函数 ---------- */
  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* 把 {{占位}} 渲染成高亮标记；换成真实内容后自动消失 */
  function ph(s) {
    return esc(s).replace(/\{\{(.+?)\}\}/g, '<span class="ph">$1</span>');
  }

  /* 照片字段既可以写字符串 "a.jpg"，也可以写 { src:"a.jpg", video:"a.mp4" } */
  function norm(p) {
    if (!p) return { src: '', video: '' };
    if (typeof p === 'string') return { src: p, video: '' };
    return { src: p.src || '', video: p.video || '' };
  }

  function makePh(label, cls, ratio) {
    return '<div class="ph-img ' + (cls || '') + '"' +
      (ratio ? ' style="aspect-ratio:' + ratio + '"' : '') + '>' +
      '<span>' + esc(label) + '</span><em>待放入</em></div>';
  }

  function imgHTML(src, label, cls, ratio) {
    if (!src) return makePh(label, cls, ratio);
    return '<img class="' + (cls || '') + '" data-src="' + esc(src) + '"' +
      ' data-label="' + esc(label) + '"' +
      (ratio ? ' data-ratio="' + ratio + '"' : '') +
      ' alt="' + esc(label) + '" loading="lazy">';
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function reg(src, video, cap, date, label) {
    MEDIA.push({ src: src || '', video: video || '', cap: cap || '', date: date || '', label: label || '' });
    return MEDIA.length - 1;
  }

  function liveBadge(video) {
    return video ? '<span class="live-badge">LIVE</span>' : '';
  }

  /* 图片加载失败时降级成占位框 */
  function bindImages(root) {
    var els = (root || document).querySelectorAll('img[data-src]');
    if (!els.length) return;

    function attach(el) {
      if (el.getAttribute('data-loaded')) return;
      el.setAttribute('data-loaded', '1');
      var failed = false;
      function fail() {
        if (failed) return;
        failed = true;
        var box = document.createElement('div');
        box.innerHTML = makePh(el.getAttribute('data-label'), el.className, el.getAttribute('data-ratio'));
        if (el.parentNode) el.parentNode.replaceChild(box.firstChild, el);
      }
      el.addEventListener('error', fail);
      el.src = el.getAttribute('data-src');
    }

    // 不支持 IntersectionObserver 的旧浏览器：直接全部加载
    if (!('IntersectionObserver' in window)) {
      els.forEach(attach);
      return;
    }

    // 真懒加载：只有滚动到附近才发起请求，避免一次性并发 200+ 张图把带宽挤爆
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        attach(en.target);
      });
    }, { rootMargin: '600px 0px' });   // 提前 600px 开始加载，滚动时不至于看到白块

    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 渲染 ---------- */
  function renderCover() {
    var cv = C.cover || {};
    $('coverTitle').innerHTML = ph(cv.title || '我们的 2026');
    $('coverSub').innerHTML = ph(cv.sub);
    $('coverQuote').innerHTML = ph(cv.quote);
    $('coverBtn').textContent = cv.button || '开启回忆';
    $('coverRange').innerHTML = ph(cv.dateRange);
  }

  function renderQuotes() {
    var q = C.quotes || {};
    for (var i = 1; i <= 7; i++) {
      var el = $('quote' + i);
      if (el) el.innerHTML = ph(q['ch' + i]);
    }
  }

  /* "2026-05-13" → 本地零点。直接 new Date("2026-05-13") 会按 UTC 解析，东八区会差 8 小时 */
  function parseDay(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(s || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(s);
  }
  function midnight(x) { return new Date(x.getFullYear(), x.getMonth(), x.getDate()); }

  /* 过了多少天（起始日不算第 1 天）：这样 08.21 正好第 100 天、11.29 正好第 200 天，和纪念日卡片对得上 */
  function daysBetween(from, to) {
    return Math.max(0, Math.round((midnight(to) - midnight(from)) / 86400000));
  }

  /* 一行天数：标签 + 数字 + 天 */
  function dayLine(label, n) {
    return '<p class="cnt-line"><span class="cnt-label">' + label + '</span>' +
      '<b class="cnt-num">' + n + '</b><span class="cnt-unit">天</span></p>';
  }

  function renderCounter() {
    var d = parseDay(M.startDate);          // 在一起：从 05.13 算
    var meet = parseDay(M.meetDate);        // 相遇：从 04.17 算
    var hasMeet = !isNaN(meet.getTime());
    var html;
    if (isNaN(d.getTime())) {
      html = '<div class="big">—<small>天</small></div>' +
        '<div class="sub">' + ph('在 content.js 填好 startDate 后，这里会自动算天数') + '</div>';
    } else {
      // 两个起点各算各的：在一起从 05.13 算，相遇从 04.17 算
      var today = new Date();
      html = dayLine('我们在一起', daysBetween(d, today));
      if (hasMeet) html += dayLine('我们相遇', daysBetween(meet, today));
    }
    $('counter').innerHTML = html;

    var st = C.stats;
    if (st && (st.trips || st.meals || st.photos)) {
      // 数值长短不一（8 / 数不清 / 内存告急）：字数多的自动挂 long / xlong，字号收一点
      var stat = function (value, label) {
        var v = String(value == null ? '' : value);
        var cls = v.length >= 4 ? 'xlong' : (v.length >= 3 ? 'long' : '');
        return '<div><b' + (cls ? ' class="' + cls + '"' : '') + '>' + ph(v) + '</b>' +
          '<span>' + esc(label) + '</span></div>';
      };
      $('stats').innerHTML =
        stat(st.trips, st.tripsLabel || '次旅行') +
        stat(st.meals, st.mealsLabel || '顿饭') +
        stat(st.photos, st.photosLabel || '张照片');
    }
  }

  /* 序章里的文字版时间轴：点标题可跳到对应事件卡片 */
  function renderMiniTimeline() {
    var list = C.timeline || [];
    var groups = {};
    list.forEach(function (it) {
      var m = pad2(parseInt(it.month, 10) || 1);
      (groups[m] = groups[m] || []).push(it);
    });
    var html = Object.keys(groups).sort().map(function (m) {
      var items = groups[m].map(function (it) {
        return '<button class="tl-row" data-target="' + esc(it.target || '') + '">' +
          '<span class="tl-date">' + ph(it.date) + '</span>' +
          '<span class="tl-title">' + ph(it.title) + '</span>' +
          '</button>';
      }).join('');
      return '<div class="tl-mgroup"><div class="tl-month"><b>' + m + '</b> 月</div>' + items + '</div>';
    }).join('');
    var box = $('tlMini');
    box.innerHTML = html;
    box.addEventListener('click', function (e) {
      var row = e.target.closest('.tl-row');
      if (!row) return;
      var t = document.getElementById(row.getAttribute('data-target'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* 事件卡片：日期 + 标题 + 一句话 + 该文件夹里的全部照片 */
  function renderEvents(elId, list, prefix) {
    var html = (list || []).map(function (ev, i) {
      var photos = (ev.photos || []).map(function (raw, j) {
        var p = norm(raw);
        var label = prefix + ' ' + pad2(i + 1) + '-' + (j + 1);
        return '<div class="zoom" data-mi="' + reg(p.src, p.video, ev.title, ev.date, label) + '">' +
          imgHTML(p.src, label, '', '4 / 3') + liveBadge(p.video) + '</div>';
      }).join('');
      var n = (ev.photos || []).length;
      var cls = n <= 1 ? 'n1' : (n === 2 ? 'n2' : 'n3');
      // 配了 audio 的事件卡：滑到这一屏开始放歌（开始后不会自动停），并显示那句歌词
      var lyric = '';
      if (ev.audio || ev.lyric) {
        lyric = '<p class="ev-lyric">' +
          '<span class="ev-note">♪</span>' +
          (ev.audioTitle ? '<span class="ev-song">' + ph(ev.audioTitle) + '</span>' : '') +
          (ev.lyric ? '<span class="ev-words">' + ph(ev.lyric) + '</span>' : '') +
          '</p>';
      }
      return '<article class="ev-card reveal' + (ev.big ? ' big' : '') + '"' +
        (ev.id ? ' id="' + esc(ev.id) + '"' : '') +
        (ev.audio ? ' data-audio="' + esc(ev.audio) + '"' : '') +
        (ev.audioTitle ? ' data-title="' + esc(ev.audioTitle) + '"' : '') + '>' +
        '<div class="ev-head">' +
        '<span class="ev-date">' + ph(ev.date) + '</span>' +
        '<h3 class="ev-title">' + ph(ev.title) + '</h3>' +
        '</div>' +
        '<p class="ev-desc">' + ph(ev.desc) + '</p>' +
        lyric +
        '<div class="ev-photos ' + cls + '">' + photos + '</div>' +
        '</article>';
    }).join('');
    $(elId).innerHTML = html;
  }

  /* ---------- 事件卡配歌：滑到这一屏开始放歌，开始后不会自动停；右下角悬浮球可暂停 / 继续 ---------- */
  function initEventAudio() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.ev-card[data-audio]'));
    var a = $('evAudio');
    var ball = $('songBall'), ballText = $('songBallText'), ballBar = $('songBallBar');
    if (!cards.length || !a) return;

    var current = null, wasOn = false;

    function setMusicUI(on) {
      var btn = $('bgmBtn');
      if (btn) { btn.classList.toggle('playing', !!on); btn.classList.toggle('off', !on); }
    }
    function duck() {                              // 背景音乐先让位
      var bgm = $('bgm');
      if (M.bgm && bgm && bgm.src) { wasOn = !bgm.paused; bgm.pause(); }
      else if (SOUND && window.AUDIO) { wasOn = window.AUDIO.music.isOn(); if (wasOn) window.AUDIO.music.stop(); }
      setMusicUI(false);
    }
    function restore() {                           // 暂停 / 播完之后再放回来
      if (!wasOn) return;
      wasOn = false;
      var bgm = $('bgm');
      if (M.bgm && bgm && bgm.src) { var p = bgm.play(); if (p && p.catch) p.catch(function () {}); }
      else if (SOUND && window.AUDIO) { window.AUDIO.music.start(); }
      setMusicUI(true);
    }

    /* 悬浮球：点一下暂停，再点继续 */
    function paintBall() {
      if (!ball || !current) return;
      var paused = a.paused;
      ball.classList.toggle('playing', !paused);
      ball.classList.toggle('paused', paused);
      ball.setAttribute('aria-label', paused ? '继续播放' : '暂停播放');
      if (ballBar && a.duration > 0) {
        ballBar.style.transform = 'scaleX(' + Math.min(1, a.currentTime / a.duration) + ')';
      }
    }
    function showBall(card) {
      if (!ball) return;
      ballText.textContent = card.getAttribute('data-title') || '配乐';
      ball.hidden = false;
      ball.classList.add('show');
      paintBall();
    }
    function hideBall() {
      if (!ball) return;
      ball.classList.remove('show', 'playing', 'paused');
      ball.hidden = true;
    }

    function play(card) {
      if (current === card) { if (a.paused || a.ended) resume(); return; }
      if (current) stop(current);
      current = card;
      card.setAttribute('data-started', '1');
      card.classList.remove('need-tap', 'no-audio');
      a.src = card.getAttribute('data-audio');
      a.volume = 0.85;
      duck();
      var p = a.play();
      if (p && p.then) {
        p.then(function () { card.classList.add('playing'); showBall(card); })
         .catch(function () {
           if (a.error || a.networkState === 3) { card.classList.add('no-audio'); restore(); return; }  // 文件不在
           card.classList.add('need-tap');         // 浏览器拦了自动播放：点一下歌词就播
           restore();
         });
      } else {
        card.classList.add('playing');
        showBall(card);
      }
    }

    function pause() {
      if (!current || a.paused) return;
      a.pause();
      current.classList.remove('playing');
      restore();
      paintBall();
    }
    function resume() {
      if (!current) return;
      if (a.ended) a.currentTime = 0;             // 播完了再点：从头再来一遍
      showBall(current);
      duck();
      var p = a.play();
      if (p && p.then) {
        p.then(function () {
          current.classList.add('playing');
          current.classList.remove('need-tap');
          paintBall();
        }).catch(function () {});
      }
      paintBall();
    }
    function stop(card) {
      if (current !== card) return;
      current = null;
      a.pause();
      card.classList.remove('playing', 'need-tap');
      hideBall();
      restore();
    }

    a.addEventListener('error', function () {
      if (!current) return;
      current.classList.add('no-audio');
      current.classList.remove('playing', 'need-tap');
      hideBall();
      restore();
    });
    a.addEventListener('ended', function () {
      if (current) current.classList.remove('playing');
      hideBall();
      restore();
    });
    ['play', 'pause', 'timeupdate'].forEach(function (ev) { a.addEventListener(ev, paintBall); });

    if (ball) {
      ball.addEventListener('click', function () {
        if (!current) return;
        if (a.paused || a.ended) resume(); else pause();
      });
    }

    cards.forEach(function (card) {
      var line = card.querySelector('.ev-lyric');
      if (!line) return;
      line.addEventListener('click', function () {   // 点歌词也能播 / 继续
        if (current !== card) { play(card); return; }
        if (a.paused || a.ended) resume();
      });
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (list) {
        list.forEach(function (en) {
          if (!en.isIntersecting || en.intersectionRatio < 0.55) return;
          var card = en.target;
          if (card.getAttribute('data-started')) return;   // 放过一次就不再自动重播（用户可能自己按了暂停）
          play(card);
        });
      }, { threshold: [0, 0.55] });
      cards.forEach(function (c) { io.observe(c); });
    }
  }

  function renderDaily() {
    var html = (C.daily || []).map(function (d, i) {
      var p = norm(d.photo);
      var label = '幸福日常 ' + pad2(i + 1);
      var text = (d.text || '').trim();          // 留空则只显示照片，不留空位
      return '<div class="daily-card reveal zoom" data-mi="' + reg(p.src, p.video, text, '', label) + '">' +
        imgHTML(p.src, label, '', '1 / 1') + liveBadge(p.video) +
        (text ? '<p>' + ph(text) + '</p>' : '') + '</div>';
    }).join('');
    $('daily').innerHTML = html;
  }

  function polaroidHTML(item, label, rot) {
    var p = norm(item);
    var cap = (item.caption || '').trim();
    return '<figure class="polaroid zoom" style="--r:' + rot + 'deg"' +
      // 照片墙不显示日期：卡片和点开的大图都不带（content.js 里的 date 字段留着，想恢复很容易）
      ' data-mi="' + reg(p.src, p.video, cap, '', label) + '"' +
      ' data-tag="' + esc(item.tag || '') + '">' +
      imgHTML(p.src, label, '', '4 / 5') + liveBadge(p.video) +
      // 没有说明文字就不留空条，卡片只剩照片 + 白边
      (cap ? '<figcaption class="cap">' + ph(cap) + '</figcaption>' : '') +
      '</figure>';
  }

  function renderWall() {
    var wall = C.wall || [];
    var tags = ['全部'];
    wall.forEach(function (w) { if (w.tag && tags.indexOf(w.tag) === -1) tags.push(w.tag); });

    $('tags').innerHTML = tags.map(function (t, i) {
      return '<button class="' + (i === 0 ? 'on' : '') + '" data-tag="' + esc(t) + '">' + esc(t) + '</button>';
    }).join('');

    $('wall').innerHTML = wall.map(function (w, i) {
      var rot = ((i * 37) % 7 - 3) * 0.9;   // -2.7° ~ 2.7° 的轻微错落
      return polaroidHTML(w, '照片墙 ' + pad2(i + 1), rot.toFixed(1));
    }).join('');

    $('tags').addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var tag = btn.getAttribute('data-tag');
      this.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === btn); });
      $('wall').querySelectorAll('.polaroid').forEach(function (p) {
        var show = tag === '全部' || p.getAttribute('data-tag') === tag;
        p.classList.toggle('hide', !show);
      });
    });
  }

  function renderCompare() {
    var cp = C.compare || {};
    var noteEl = $('compareNote');
    if (!cp.first && !cp.latest) {
      $('compare').innerHTML = '';
      if (noteEl) noteEl.hidden = true;
      return;
    }
    var a = cp.first || {}, b = cp.latest || {};
    $('compare').innerHTML =
      polaroidHTML(a, '第一张合影', -2.5) +
      '<span class="arrow">→</span>' +
      polaroidHTML(b, '最近一张合影', 2.5);

    // 两张合影之间的总结语：留空则整行隐藏，不留空位
    var note = (cp.note || '').trim();
    if (noteEl) {
      noteEl.innerHTML = note ? ph(note) : '';
      noteEl.hidden = !note;
    }
  }

  /* 信的一段文字 → HTML：~~划掉~~ 变删除线，{{占位}} 变高亮；ci 传入时只渲染前 ci 个字（打字机用） */
  function letterHTML(full, ci) {
    var text = ci == null ? full : full.slice(0, ci);
    if (ci != null && /~$/.test(text) && !/~~$/.test(text)) text = text.slice(0, -1);   // 半个 ~~ 标记不显示
    var out = '', i = 0;
    while (i < text.length) {
      var open = text.indexOf('~~', i);
      if (open < 0) { out += esc(text.slice(i)); break; }
      out += esc(text.slice(i, open));
      var close = text.indexOf('~~', open + 2);
      if (close < 0) { out += esc(text.slice(open + 2)); break; }   // 还没写完的删除线：先按普通文字显示，不露出 ~~
      out += '<span class="strike">' + esc(text.slice(open + 2, close)) + '</span>';
      i = close + 2;
    }
    return out.replace(/\{\{(.+?)\}\}/g, '<span class="ph">$1</span>');
  }

  function renderLetter() {
    var L = C.letter || {};
    // 正文：优先用 body 数组（一行一段），兼容旧的 p1~p4；greeting 是称呼
    var ps = [];
    if (L.greeting) ps.push(L.greeting);
    (L.body || [L.p1, L.p2, L.p3, L.p4]).forEach(function (p) { if (p) ps.push(p); });
    $('letterBody').innerHTML = ps.map(function (p) {
      return '<p data-full="' + esc(p) + '"></p>';
    }).join('');
    $('letterSign').innerHTML = ph(L.sign);

    // 附言：写在落款下面的一行小字
    var psEl = $('letterPs');
    if (psEl) {
      psEl.innerHTML = L.ps ? ph(L.ps) : '';
      psEl.hidden = !L.ps;
    }

    // 信封上的字（正文在拆开前完全不可见）
    var to = $('envTo'), from = $('envFrom'), seal = $('envSeal'), tip = $('envTip');
    if (to) to.innerHTML = 'To · ' + ph(L.to || M.gfName || '');
    if (from) from.innerHTML = 'From · ' + ph(L.from || M.myName || '');
    if (seal) seal.textContent = L.seal || '';
    if (tip) tip.innerHTML = ph(L.tip || '');
    var back = $('letterClose');
    if (back) back.textContent = L.back || '把信放回信封';
  }

  /* 她自己写的愿望：读本地存储，兼容旧的单条 {text, done} */
  function readSelfWishes() {
    var out = [];
    try {
      var raw = JSON.parse(localStorage.getItem('our2026_wishes_self_v1') || '[]');
      if (raw && !Array.isArray(raw)) raw = [raw];
      (raw || []).forEach(function (r) {
        if (r && typeof r === 'object') out.push({ text: r.text || '', done: !!r.done });
      });
    } catch (e) {}
    return out;
  }

  function renderWishes() {
    var key = 'our2026_wishes_v1';
    var selfKey = 'our2026_wishes_self_v1';
    var saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { saved = []; }
    var S = C.wishesSelf || {};

    var ul = $('wishes');
    ul.innerHTML = (C.wishes || []).map(function (w, i) {
      var icon = '', text = w;                       // 兼容两种写法：纯文字 / { icon, text }
      if (w && typeof w === 'object') { icon = w.icon || ''; text = w.text || ''; }
      return '<li data-i="' + i + '" class="' + (saved[i] ? 'done' : '') + '">' +
        '<span class="box">✓</span>' +
        (icon ? '<span class="wi" aria-hidden="true">' + esc(icon) + '</span>' : '') +
        '<span class="txt">' + ph(text) + '</span></li>';
    }).join('');

    /* ---- 她自己写的部分：写完一行，下面自动再留一个空行 ---- */
    var mine = readSelfWishes();

    function saveSelf() {
      try { localStorage.setItem(selfKey, JSON.stringify(mine)); } catch (err) { /* 无痕模式下忽略 */ }
    }

    function rowHTML(item, idx) {
      var ph2 = item.text ? '' : (mine.length ? (S.placeholderMore || '再写一条…') : (S.placeholder || '这一行留给你，写一个你的愿望'));
      return '<li class="self' + (item.text ? '' : ' empty') + (item.text && item.done ? ' done' : '') + '" data-self="' + idx + '">' +
        '<span class="box">✓</span>' +
        '<span class="wi" aria-hidden="true">' + esc(S.icon || '✍️') + '</span>' +
        '<input class="self-input" type="text" maxlength="40" autocomplete="off" enterkeyhint="done"' +
        ' placeholder="' + esc(ph2) + '" value="' + esc(item.text) + '" aria-label="写下你的愿望">' +
        (item.text ? '<button class="self-del" type="button" aria-label="删除这一条">×</button>' : '') +
        '</li>';
    }

    function makeRow(item, idx) {
      var d = document.createElement('div');
      d.innerHTML = rowHTML(item, idx);
      return d.firstChild;
    }

    function renderSelf() {
      ul.querySelectorAll('li[data-self]').forEach(function (n) { n.parentNode.removeChild(n); });
      mine.concat([{ text: '', done: false }]).forEach(function (it, i) { ul.appendChild(makeRow(it, i)); });
    }
    renderSelf();

    ul.addEventListener('input', function (e) {
      var inp = e.target;
      if (!inp.classList || !inp.classList.contains('self-input')) return;
      var li = inp.closest('li'), idx = +li.getAttribute('data-self');
      var text = inp.value.trim();

      if (idx < mine.length) {                       // 改已有的一条
        mine[idx].text = text;
        if (!text) mine[idx].done = false;
        li.classList.toggle('empty', !text);
        li.classList.toggle('done', !!text && mine[idx].done);
      } else if (text) {                             // 在空行里开始写 → 变成正式的一条
        mine.push({ text: text, done: false });
        li.classList.remove('empty');
        li.setAttribute('data-self', mine.length - 1);
        var del = document.createElement('button');
        del.className = 'self-del';
        del.type = 'button';
        del.setAttribute('aria-label', '删除这一条');
        del.textContent = '×';
        li.appendChild(del);
        ul.appendChild(makeRow({ text: '', done: false }, mine.length));   // 下面再留一个空行
      }
      saveSelf();
    });

    ul.addEventListener('focusout', function (e) {
      var inp = e.target;
      if (!inp.classList || !inp.classList.contains('self-input')) return;
      var li = inp.closest('li'), rows = ul.querySelectorAll('li[data-self]');
      if (!inp.value.trim() && rows.length > 1 && li !== rows[rows.length - 1]) {
        var idx = +li.getAttribute('data-self');
        if (idx < mine.length) mine.splice(idx, 1);   // 清空的中途行：直接收掉
        li.parentNode.removeChild(li);
        saveSelf();
        renderSelf();
      }
    });

    ul.addEventListener('click', function (e) {
      var li = e.target.closest('li');
      if (!li) return;

      if (li.hasAttribute('data-self')) {
        var idx = +li.getAttribute('data-self');
        var inp = li.querySelector('.self-input');

        if (e.target.classList.contains('self-del')) {           // 删除这一条
          if (idx < mine.length) mine.splice(idx, 1);
          saveSelf();
          renderSelf();
          return;
        }
        if (e.target.classList.contains('box')) {                 // 只有点勾选框才打勾
          if (!inp.value.trim()) { inp.focus(); return; }
          if (idx >= mine.length) return;
          mine[idx].done = !mine[idx].done;
          li.classList.toggle('done', mine[idx].done);
          sfx('wish');
          saveSelf();
          return;
        }
        if (e.target !== inp) inp.focus();                        // 点这一行空白处：聚焦输入
        return;
      }

      li.classList.toggle('done');
      sfx('wish');
      var arr = [];
      ul.querySelectorAll('li:not([data-self])').forEach(function (x) { arr.push(x.classList.contains('done')); });
      try { localStorage.setItem(key, JSON.stringify(arr)); } catch (err) { /* 无痕模式下忽略 */ }
    });
  }

  /* ---------- 愿望单：生成图片 + 文字，方便她转发 ---------- */
  function wishData() {
    var fixed = (C.wishes || []).map(function (w) {
      var icon = '', text = w;
      if (w && typeof w === 'object') { icon = w.icon || ''; text = w.text || ''; }
      return { icon: icon, text: text, done: false };
    });
    try {
      var saved = JSON.parse(localStorage.getItem('our2026_wishes_v1') || '[]');
      fixed.forEach(function (w, i) { w.done = !!saved[i]; });
    } catch (e) {}
    var mine = readSelfWishes().filter(function (w) { return (w.text || '').trim(); });
    return { fixed: fixed, mine: mine };
  }

  function wishText() {
    var D = wishData(), out = [];
    // 两人并列出现时，我的名字写成 meta.myNamePair（睿睿），和她对称
    var pair = M.myNamePair || M.myName || '睿睿', her = M.gfName || '雪雪';
    out.push('我们的 2027 · 愿望清单');
    out.push('');
    out.push('【' + pair + '写下的】');
    D.fixed.forEach(function (w) { out.push((w.done ? '☑ ' : '☐ ') + w.text); });
    out.push('');
    out.push('【' + her + '写下的】');
    if (D.mine.length) D.mine.forEach(function (w) { out.push((w.done ? '☑ ' : '☐ ') + w.text); });
    else out.push('（还没写）');
    out.push('');
    out.push('—— 2026 · ' + her + ' & ' + pair);
    return out.join('\n');
  }

  function wishCanvas() {
    var D = wishData();
    var W = 750, pad = 56, lineH = 56, box = 30;
    var serif = '"Songti SC","Noto Serif SC","Source Han Serif SC","STSong","SimSun",serif';
    var sans = '-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
    var bodyFont = '30px ' + sans;
    var maxW = W - pad * 2 - box - 16 - 46;

    var cv = document.createElement('canvas');
    var g = cv.getContext('2d');

    function wrap(text) {
      g.font = bodyFont;
      var lines = [], cur = '';
      for (var i = 0; i < text.length; i++) {
        var t = cur + text[i];
        if (cur && g.measureText(t).width > maxW) { lines.push(cur); cur = text[i]; }
        else cur = t;
      }
      if (cur) lines.push(cur);
      return lines.length ? lines : [''];
    }

    var blocks = [];
    var pair = M.myNamePair || M.myName || '睿睿', her = M.gfName || '雪雪';
    blocks.push({ type: 'title', text: pair + '写下的' });
    D.fixed.forEach(function (w) { blocks.push({ type: 'item', lines: wrap(w.text), done: w.done, icon: w.icon }); });
    blocks.push({ type: 'title', text: her + '写下的' });
    if (D.mine.length) D.mine.forEach(function (w) { blocks.push({ type: 'item', lines: wrap(w.text), done: w.done, icon: '✍️' }); });
    else blocks.push({ type: 'empty', text: '（还没写）' });

    var H = 250;
    blocks.forEach(function (b) {
      if (b.type === 'title') H += 76;
      else if (b.type === 'item') H += b.lines.length * lineH + 14;
      else H += 60;
    });
    H += 130;

    cv.width = W;
    cv.height = H;                     // 尺寸一变，画布状态会重置，下面重新设字体
    g = cv.getContext('2d');

    // 纸
    g.fillStyle = '#FDF8F3';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#EFE2D6';
    g.lineWidth = 2;
    g.strokeRect(20, 20, W - 40, H - 40);

    g.textBaseline = 'top';
    g.textAlign = 'center';
    g.fillStyle = '#8A6A5A';
    g.font = '600 46px ' + serif;
    g.fillText('我们的 2027', W / 2, 66);
    g.fillStyle = '#D9B88F';
    g.font = '26px ' + sans;
    g.fillText('愿 望 清 单', W / 2, 130);
    g.font = '22px ' + sans;
    g.fillText('✦', W / 2, 176);

    g.textAlign = 'left';
    var y = 250;
    blocks.forEach(function (b) {
      if (b.type === 'title') {
        g.font = '600 26px ' + serif;
        g.fillStyle = '#C97A7A';
        g.fillText(b.text, pad, y + 16);
        var tw = g.measureText(b.text).width;
        g.strokeStyle = 'rgba(217,184,143,.6)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(pad + tw + 16, y + 34);
        g.lineTo(W - pad, y + 34);
        g.stroke();
        y += 76;
      } else if (b.type === 'item') {
        var bx = pad, by = y + 8;
        g.lineWidth = 2;
        g.strokeStyle = b.done ? '#E8A0A0' : '#D9B88F';
        if (b.done) { g.fillStyle = '#E8A0A0'; g.fillRect(bx, by, box, box); }
        g.strokeRect(bx, by, box, box);
        if (b.done) {
          g.fillStyle = '#FFFFFF';
          g.font = '22px ' + sans;
          g.fillText('✓', bx + 6, by + 3);
        }
        var x = bx + box + 16;
        if (b.icon) {
          g.font = '28px ' + sans;
          g.fillStyle = '#4A3B34';
          g.fillText(b.icon, x, y + 6);
          x += 46;
        }
        g.font = bodyFont;
        g.fillStyle = b.done ? '#B9A79C' : '#4A3B34';
        b.lines.forEach(function (ln, i) {
          var ty = y + 6 + i * lineH;
          g.fillText(ln, x, ty);
          if (b.done) {                          // 划掉
            g.strokeStyle = '#B9A79C';
            g.lineWidth = 1.5;
            g.beginPath();
            g.moveTo(x, ty + 22);
            g.lineTo(x + g.measureText(ln).width, ty + 22);
            g.stroke();
          }
        });
        y += b.lines.length * lineH + 14;
      } else {
        g.font = '26px ' + sans;
        g.fillStyle = '#C4B3A8';
        g.fillText(b.text, pad, y + 10);
        y += 60;
      }
    });

    g.textAlign = 'right';
    g.fillStyle = '#8A6A5A';
    g.font = '26px ' + serif;
    g.fillText('2026 · ' + her + ' & ' + pair, W - pad, H - 92);
    g.fillStyle = '#D9B88F';
    g.font = '20px ' + sans;
    g.fillText('还有好多想要一起做的事', W - pad, H - 52);

    return cv;
  }

  function initWishCard() {
    var btn = $('wishSave'), modal = $('wishCard');
    if (!btn || !modal) return;

    btn.addEventListener('click', function () {
      var cv = wishCanvas();
      function show(url) {
        $('wcImg').src = url;
        $('wcText').value = wishText();
        $('wcText').hidden = true;
        $('wcCopy').textContent = '复制文字';
        modal.hidden = false;
        sfx('wish');
      }
      if (cv.toBlob) {
        cv.toBlob(function (b) { show(b ? URL.createObjectURL(b) : cv.toDataURL('image/png')); }, 'image/png');
      } else {
        show(cv.toDataURL('image/png'));
      }
    });

    function shut() { modal.hidden = true; }
    $('wcClose').addEventListener('click', shut);
    $('wcDone').addEventListener('click', shut);
    modal.addEventListener('click', function (e) { if (e.target === modal) shut(); });

    $('wcCopy').addEventListener('click', function () {
      var ta = $('wcText'), self = this, ok = false;
      ta.value = wishText();
      try {
        ta.hidden = false;
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        ok = document.execCommand('copy');
      } catch (e) {}
      if (ok) { ta.hidden = true; self.textContent = '已复制 ✓'; }
      else { self.textContent = '请长按下方文字复制'; }
    });
  }

  function renderEnding() {
    var E = C.ending || {};
    $('endingTitle').innerHTML = ph(E.title);
    $('endingSub').innerHTML = ph(E.sub);
    $('eggText').innerHTML = ph(E.egg);
    document.querySelector('.ending-foot').innerHTML =
      '2026 · ' + ph(M.gfName) + ' &amp; ' + ph(M.myNamePair || M.myName);
  }

  /* ---------- 星空 ---------- */
  function fillStars(box, count, extra) {
    if (!box) return;
    var html = '';
    for (var i = 0; i < count; i++) {
      var size = (Math.random() * 2.2 + 0.8).toFixed(1);
      var left = (Math.random() * 100).toFixed(1);
      var top = (Math.random() * (extra || 100)).toFixed(1);
      var delay = (Math.random() * 3.2).toFixed(2);
      var dur = (2.6 + Math.random() * 2.4).toFixed(2);
      html += '<i style="left:' + left + '%;top:' + top + '%;width:' + size + 'px;height:' + size +
        'px;animation-delay:' + delay + 's;animation-duration:' + dur + 's"></i>';
    }
    box.innerHTML = html;
  }

  /* ---------- 封面开启 ---------- */
  function initCover() {
    var cover = $('cover'), btn = $('coverBtn');
    function open() {
      if (cover.classList.contains('opened')) return;
      cover.classList.add('opened');
      document.body.classList.remove('locked');
      document.getElementById('dots').classList.add('show');
      sfx('cover');
      playBgm();          // meta.bgm 配了音频文件就播文件
      startMusic();       // 没配文件就用代码合成的背景音乐
      setTimeout(function () { cover.style.display = 'none'; }, 950);
    }
    btn.addEventListener('click', open);
    cover.addEventListener('click', function (e) { if (e.target === cover) open(); });
  }

  /* ---------- 进度条 + 章节圆点 ---------- */
  function initNav() {
    var sections = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
    var dots = $('dots');
    dots.innerHTML = sections.map(function (s) {
      return '<button data-target="' + s.id + '" aria-label="' + esc(s.getAttribute('data-nav')) + '">' +
        '<span>' + esc(s.getAttribute('data-nav')) + '</span></button>';
    }).join('');

    dots.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var t = document.getElementById(b.getAttribute('data-target'));
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    });

    var bar = $('progressBar'), ticking = false;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      bar.style.width = (Math.min(Math.max(p, 0), 1) * 100).toFixed(2) + '%';

      var cur = sections[0];
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = s;
      });
      dots.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('on', cur && b.getAttribute('data-target') === cur.id);
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 滚动淡入 ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 大图（照片 / 实况视频） ---------- */
  function initLightbox() {
    var lb = $('lightbox'), wrap = $('lbImgWrap'), cap = $('lbCap');
    var list = [], idx = 0, vid = null;

    function collect() {
      list = Array.prototype.slice.call(document.querySelectorAll('[data-mi]'))
        .filter(function (el) { return el.offsetParent !== null; })
        .map(function (el) { return { el: el, m: MEDIA[+el.getAttribute('data-mi')] }; });
    }

    function stopVideo() {
      if (vid) { try { vid.pause(); } catch (e) { /* ignore */ } vid = null; }
    }

    function show(i) {
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      var m = list[idx].m;
      stopVideo();
      wrap.innerHTML = '';
      if (m.video) {                       // 实况照片：直接播放视频（保留原声）
        vid = document.createElement('video');
        vid.src = m.video;
        if (m.src) vid.poster = m.src;
        vid.controls = true;
        vid.autoplay = true;
        vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.setAttribute('webkit-playsinline', '');
        wrap.appendChild(vid);
        var pr = vid.play();
        if (pr && pr.catch) pr.catch(function () { /* 需要用户点一下播放键 */ });
      } else if (m.src) {
        var im = document.createElement('img');
        im.alt = m.label;
        im.onerror = function () { wrap.innerHTML = makePh(m.label, '', ''); };
        im.src = m.src;
        wrap.appendChild(im);
      } else {
        wrap.innerHTML = makePh(m.label, '', '');
      }
      cap.innerHTML = ph(m.cap) + (m.date ? '<small>' + ph(m.date) + '</small>' : '');
    }

    function open(el) {
      collect();
      var i = -1;
      list.forEach(function (x, k) { if (x.el === el) i = k; });
      if (i < 0) return;
      show(i);
      lb.hidden = false;
    }

    function close() {
      stopVideo();
      lb.hidden = true;
      wrap.innerHTML = '';
    }

    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-mi]');
      if (t && !e.target.closest('.lightbox')) open(t);
    });
    $('lbClose').addEventListener('click', close);
    $('lbPrev').addEventListener('click', function () { show(idx - 1); });
    $('lbNext').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });

    var sx = 0;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) show(dx > 0 ? idx - 1 : idx + 1);
    }, { passive: true });
  }

  /* ---------- 信：打字机（由信封拆开后触发） ---------- */
  function initLetter() {
    var box = $('letterBody');
    var paras = Array.prototype.slice.call(box.querySelectorAll('p'));
    var sign = $('letterSign'), skipBtn = $('letterSkip'), psEl = $('letterPs');
    var started = false, stopped = false, i = 0, ci = 0;
    var token = 0;                            // 每次重置都换号，作废还在排队的打字步骤

    function finish() {
      sign.classList.add('done');
      if (psEl) psEl.classList.add('done');   // 附言跟着落款一起出现
      skipBtn.style.display = 'none';
    }
    function step(t) {
      if (stopped || t !== token) return;
      if (i >= paras.length) { finish(); return; }
      var p = paras[i], full = p.getAttribute('data-full') || '';
      if (/\{\{/.test(full)) {                 // 含占位的段落直接整段淡入
        p.innerHTML = letterHTML(full);
        p.classList.add('done');
        i++; ci = 0;
        setTimeout(function () { step(t); }, 320);
        return;
      }
      if (ci === 0) p.classList.add('typing');
      if (ci < full.length) {
        p.innerHTML = letterHTML(full, ++ci);
        sfx('type');
        setTimeout(function () { step(t); }, 42);
      } else {
        p.classList.remove('typing');
        p.classList.add('done');
        i++; ci = 0;
        setTimeout(function () { step(t); }, 380);
      }
    }
    function start() {
      if (started) return;
      started = true;
      var t = ++token;
      step(t);
    }
    /* 放回信封时清空，下次拆开重新逐字写一遍 */
    function reset() {
      token++;
      started = false; stopped = false; i = 0; ci = 0;
      paras.forEach(function (p) {
        p.textContent = '';
        p.classList.remove('typing', 'done');
      });
      sign.classList.remove('done');
      if (psEl) psEl.classList.remove('done');
      skipBtn.style.display = '';
    }
    skipBtn.addEventListener('click', function () {
      stopped = true;
      paras.forEach(function (p) {
        p.innerHTML = letterHTML(p.getAttribute('data-full'));
        p.classList.add('done');
      });
      finish();
    });

    return { start: start, reset: reset };
  }

  /* ---------- 信封：点火漆 → 封盖翻开 → 信纸升起 → 开始写字（可再放回去） ---------- */
  function initEnvelope(letterCtl) {
    var env = $('envelope'), letter = $('letter'), tip = $('envTip'), backBtn = $('letterClose');
    if (!env || !letter) { letterCtl.start(); return; }

    var opened = false, busy = false;

    function open() {
      if (opened || busy) return;
      opened = true; busy = true;
      sfx('seal');                            // 火漆弹开
      env.classList.add('opening');           // 火漆弹开 + 封盖上翻
      setTimeout(function () { sfx('flap'); }, 160);
      if (tip) tip.classList.add('fade');
      setTimeout(function () {                 // 信纸从信封里升起
        letter.hidden = false;
        letter.classList.add('rise');
        env.classList.add('gone');
        sfx('paper');
      }, 780);
      setTimeout(function () {                 // 信封收起，把信纸让到前面
        env.classList.add('collapse');
        if (tip) tip.classList.add('collapse');
      }, 1500);
      setTimeout(function () {                 // 全部落定后再开始写字
        env.hidden = true;
        if (tip) tip.hidden = true;
        if (backBtn) backBtn.hidden = false;
        letterCtl.start();
        busy = false;
      }, 2200);
    }

    function close() {
      if (!opened || busy) return;
      busy = true;
      if (backBtn) backBtn.hidden = true;
      sfx('paper');                           // 信纸滑回信封
      letter.classList.add('closing');         // 信纸滑回信封
      setTimeout(function () {
        letter.hidden = true;
        letter.classList.remove('rise', 'closing');
        letterCtl.reset();
        env.hidden = false;
        void env.offsetHeight;                 // 强制回流，保证信封能过渡回来
        env.classList.remove('collapse', 'gone');
        if (tip) {
          tip.hidden = false;
          tip.classList.remove('collapse', 'fade');
        }
      }, 520);
      setTimeout(function () {
        env.classList.remove('opening');       // 封盖合上、火漆复原
        sfx('flap');
        opened = false; busy = false;
      }, 950);
    }

    env.addEventListener('click', open);
    env.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
    if (backBtn) backBtn.addEventListener('click', close);
  }

  /* ---------- 双击/连点飘爱心 ---------- */
  function initHearts() {
    var box = $('hearts'), last = 0;
    function pop(x, y) {
      var h = document.createElement('span');
      h.className = 'heart';
      h.textContent = '♥';
      h.style.left = x + 'px';
      h.style.top = y + 'px';
      box.appendChild(h);
      sfx('heart');
      setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 1500);
    }
    document.addEventListener('dblclick', function (e) { pop(e.clientX, e.clientY); });
    document.addEventListener('touchend', function (e) {
      var now = Date.now();
      if (now - last < 300) {
        var t = e.changedTouches[0];
        pop(t.clientX, t.clientY);
      }
      last = now;
    }, { passive: true });
  }

  /* ---------- 结尾彩蛋烟花 ---------- */
  var fw = (function () {
    var cv = $('fireworks'), ctx = cv.getContext('2d');
    var W = 0, H = 0, parts = [], running = false, timer = null;
    function resize() { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
    function burst(x, y) {
      var hue = 335 + Math.random() * 40, n = 48;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2, s = 1.4 + Math.random() * 3.2;
        parts.push({
          x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          life: 1, decay: 0.012 + Math.random() * 0.014, hue: hue, r: 1.4 + Math.random() * 1.6
        });
      }
    }
    function loop() {
      ctx.clearRect(0, 0, W, H);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.vx *= 0.985; p.life -= p.decay;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = 'hsl(' + p.hue + ',85%,74%)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (parts.length) requestAnimationFrame(loop);
      else { running = false; ctx.clearRect(0, 0, W, H); }
    }
    function launch() {
      resize();
      var n = 8, k = 0;
      clearInterval(timer);
      timer = setInterval(function () {
        burst(W * (0.2 + Math.random() * 0.6), H * (0.15 + Math.random() * 0.4));
        if (k % 2 === 0) sfx('firework');          // 隔一发响一次，不吵
        if (++k >= n) clearInterval(timer);
      }, 320);
      if (!running) { running = true; requestAnimationFrame(loop); }
    }
    window.addEventListener('resize', resize);
    resize();
    return { launch: launch };
  })();

  function initEnding() {
    $('eggStar').addEventListener('click', function () {
      sfx('star');
      fw.launch();
      $('eggText').classList.add('show');
    });
    $('againBtn').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 背景音乐（文件） ---------- */
  var bgmReady = false;
  function playBgm() {
    if (!M.bgm || bgmReady) return;
    var a = $('bgm'), btn = $('bgmBtn');
    a.src = M.bgm;
    a.volume = 0.5;
    btn.hidden = false;
    bgmReady = true;
    a.play().then(function () {
      btn.classList.add('playing');
    }).catch(function () {
      btn.classList.add('off');
    });
    btn.addEventListener('click', function () {
      if (a.paused) { a.play(); btn.classList.remove('off'); btn.classList.add('playing'); }
      else { a.pause(); btn.classList.remove('playing'); btn.classList.add('off'); }
    });
  }

  /* ---------- 背景音乐（代码合成，没配文件时用） ---------- */
  function startMusic() {
    if (M.bgm || !SOUND || !window.AUDIO) return;
    if (!window.AUDIO.music.start()) return;
    var btn = $('bgmBtn');
    btn.hidden = false;
    btn.classList.add('playing');
    btn.addEventListener('click', function () {
      if (window.AUDIO.music.isOn()) {
        window.AUDIO.music.stop();
        btn.classList.remove('playing');
        btn.classList.add('off');
      } else {
        window.AUDIO.music.start();
        btn.classList.remove('off');
        btn.classList.add('playing');
      }
    });
  }

  /* ---------- 入口：点亮日历上「一切开始的那一天」（0417 → 4 月 17 日，第一次相遇那天） ---------- */
  function initLock() {
    var LK = C.lock || {};
    var code = String(LK.code || '').trim();
    var lock = $('lock');
    if (!lock) return;
    var mm = /^(\d{2})(\d{2})$/.exec(code);
    var month = mm ? +mm[1] : 0, day = mm ? +mm[2] : 0;
    if (!month || month > 12 || !day || day > 31) { lock.hidden = true; return; }

    // 同一会话里点亮过一次就不再重复问（关掉页面重开还会再问）
    var KEY = 'our2026_unlocked_v1';
    try {
      if (sessionStorage.getItem(KEY) === code) { lock.hidden = true; return; }
    } catch (e) {}

    var year = +LK.year || +(String(M.startDate || '').slice(0, 4)) || 2026;
    var cal = $('lockCal'), grid = $('calGrid'), ok = $('lockOk'), msg = $('lockMsg');
    var title = $('lockTitle'), line = $('lockLine'), hint = $('lockHint');

    title.innerHTML = ph(LK.title || ''); title.hidden = !LK.title;
    line.innerHTML = ph(LK.line || ''); line.hidden = !LK.line;
    if (LK.hint) hint.innerHTML = ph(LK.hint); else hint.hidden = true;
    $('calMonth').textContent = LK.month || (year + ' 年 ' + month + ' 月');
    $('lockDate').textContent = LK.unlocked || '';
    $('lockNote').innerHTML = ph(LK.unlockedNote || '');

    // 周一起始：先算这个月 1 号前面要空几格
    var lead = (new Date(year, month - 1, 1).getDay() + 6) % 7;
    var total = new Date(year, month, 0).getDate();
    var html = '';
    for (var i = 0; i < lead; i++) html += '<span class="cal-gap"></span>';
    for (var d = 1; d <= total; d++) {
      html += '<button type="button" class="cal-day" data-d="' + d + '" aria-label="' + month + ' 月 ' + d + ' 日">' + d + '</button>';
    }
    grid.innerHTML = html;

    lock.hidden = false;

    var fails = 0, busy = false;

    grid.addEventListener('click', function (e) {
      var t = e.target;
      var b = t && t.closest ? t.closest('.cal-day') : (t && t.classList && t.classList.contains('cal-day') ? t : null);
      if (!b || busy || b.disabled) return;
      if (+b.getAttribute('data-d') === day) { unlock(b); return; }

      // 不是这一天：格子暗下去，轻轻晃一下
      fails++;
      sfx('wrong');
      b.disabled = true;
      b.classList.add('wrong');
      msg.textContent = LK.wrong || '不是这一天～';
      // 找了半天还没找到：让正确答案自己轻轻亮一下，不靠文字提示
      if (fails >= (+LK.nudgeAfter || 5)) {
        var right = grid.querySelector('.cal-day[data-d="' + day + '"]');
        if (right) right.classList.add('nudge');
      }
    });

    function unlock(btn) {
      busy = true;
      try { sessionStorage.setItem(KEY, code); } catch (e) {}
      sfx('unlock');
      btn.classList.remove('nudge');         // 去掉呼吸提示，免得盖住点亮后的颜色
      btn.classList.add('right');            // 这一天亮起来，其余日子都暗下去
      cal.classList.add('lit');
      msg.textContent = '';
      setTimeout(function () {              // 日历化成那天的日期和那句话
        cal.classList.add('out');
        ok.hidden = false;
      }, 950);
      setTimeout(function () { lock.classList.add('fade'); }, 2500);
      setTimeout(function () { lock.hidden = true; }, 3300);
    }
  }

  /* ---------- 隐藏彩蛋：事故档案 ---------- */
  function renderAccident() {
    var A = C.accident;
    if (!A) return;
    $('endingHint').innerHTML = ph(A.hint || '');
    $('accNo').textContent = A.no || '';
    $('accTitle').innerHTML = ph(A.title || '');
    $('accSub').innerHTML = ph(A.subtitle || '');
    $('accCases').innerHTML = (A.cases || []).map(function (c, i) {
      var photos = (c.photos || []).map(function (raw) {
        var p = norm(raw);
        return '<div class="zoom" data-mi="' + reg(p.src, p.video, c.title, c.date, '事故档案 ' + (i + 1)) + '">' +
          imgHTML(p.src, '事故档案 ' + (i + 1), '', '4 / 3') + '</div>';
      }).join('');
      // 细节字段都是可选的：不填就不显示，卷宗只留案件名 + 日期 + 现场照片
      var fields = '';
      if (c.type || c.story || c.verdict || c.result) {
        fields = '<dl class="acc-fields">' +
          (c.type ? '<dt>事故类型</dt><dd>' + ph(c.type) + '</dd>' : '') +
          (c.story ? '<dt>经过</dt><dd>' + ph(c.story) + '</dd>' : '') +
          (c.verdict ? '<dt>责任认定</dt><dd>' + ph(c.verdict) + '</dd>' : '') +
          (c.result ? '<dt>处理结果</dt><dd>' + ph(c.result) + '</dd>' : '') +
          '</dl>';
      }
      return '<section class="acc-case">' +
        '<div class="acc-case-head">' +
        '<span class="acc-case-no">' + esc(c.no || '') + '</span>' +
        '<span class="acc-case-date">' + ph(c.date) + '</span>' +
        '</div>' +
        '<h3 class="acc-case-title">' + ph(c.title) + '</h3>' +
        '<div class="acc-photos">' + photos + '</div>' +
        fields +
        '</section>';
    }).join('');
    var P = A.promise || {};
    $('accPromise').innerHTML =
      '<p class="acc-promise-title">' + ph(P.title || '保证书') + '</p>' +
      '<p class="acc-promise-text">' + ph(P.text) + '</p>' +
      '<p class="acc-promise-sign">' + ph(P.signer) + '　监督人：' + ph(P.supervisor) + '</p>';
    $('accStamp').textContent = A.stamp || '';
    $('accStampBtn').textContent = A.stampButton || '';
    // 结论那句是可选的：content.js 里不填 closing 就不显示（不留空白）
    var closing = $('accClosing');
    if (closing) { closing.innerHTML = ph(A.closing || ''); closing.hidden = !A.closing; }
  }

  function initAccident() {
    var A = C.accident;
    if (!A) return;
    var foot = $('endingFoot'), toast = $('accToast'), modal = $('accident');
    var need = A.taps || 3, count = 0, timer = null, stamped = false;

    function say(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('show'); }, 1500);
    }

    foot.addEventListener('click', function () {
      count++;
      var left = need - count;
      sfx('key');
      if (left > 0) {
        say((A.tapHint || '再点 {n} 次').replace('{n}', left));
        return;
      }
      count = 0;
      modal.hidden = false;
      sfx('dossier');
    });

    $('accClose').addEventListener('click', function () { modal.hidden = true; });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.hidden = true; });

    $('accStampBtn').addEventListener('click', function () {
      if (stamped) return;
      stamped = true;
      sfx('stamp');
      $('accStamp').classList.add('on');
      this.textContent = A.stampDone || '';
      this.classList.add('done');
    });
  }

  /* ---------- 启动 ---------- */
  function boot() {
    renderCover();
    renderQuotes();
    renderCounter();
    renderMiniTimeline();
    renderEvents('special', C.specialDays, '一些特殊日子');
    renderEvents('art', C.art, '艺术细菌');
    renderEvents('trips', C.trips, '逃离北京');
    renderDaily();
    renderWall();
    renderCompare();
    renderLetter();
    renderWishes();
    renderEnding();
    renderAccident();

    fillStars($('stars'), 56, 92);
    fillStars($('starsEnd'), 46, 96);
    bindImages(document);

    initCover();
    initNav();
    initReveal();
    initLightbox();
    var letterCtl = initLetter();
    initEnvelope(letterCtl);
    initHearts();
    initEnding();
    initAccident();
    initWishCard();
    initEventAudio();
    initLock();

    // 浏览器要求音频必须在用户手势里启动：第一次点击 / 按键时解锁
    ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (ev) {
      document.addEventListener(ev, function () {
        if (SOUND && window.AUDIO) window.AUDIO.init();
      }, { once: true, capture: true, passive: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

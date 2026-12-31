/* =========================================================
   我们的 2026 · 声音（全部用代码合成，不需要任何音频文件）
   ---------------------------------------------------------
   · 背景音乐：柔和铺底和弦 + 八音盒旋律，自动循环（Cmaj7 → Am7 → Fmaj7 → G6）
   · 音效：按键 / 输错 / 解锁 / 封面开启 / 火漆 / 信封 / 信纸 / 打字 /
           打勾 / 星星 / 烟花 / 卷宗 / 盖章 / 爱心
   · 想换成自己的歌：把音频文件放进 music/，在 content.js 的 meta.bgm 填路径，
     页面会优先播放你的文件（此时不再播放合成音乐）。
   · 想整体关掉声音：content.js 的 meta.sound 改成 false。
   ========================================================= */
(function () {
  'use strict';

  var ctx = null, master = null, musicBus = null, musicIn = null, sfxBus = null;
  var musicOn = false, musicTimer = null, chordIdx = 0, lastType = 0;
  var CHORD_SEC = 6;

  /* ---------- 初始化（必须在用户点击/按键之后才能出声） ---------- */
  function ensure() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try { ctx = new AC(); } catch (e) { ctx = null; return false; }

    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);

    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.55;
    sfxBus.connect(master);

    // 音乐总线：低通滤掉毛刺 + 一点延迟做出空间感
    musicBus = ctx.createGain();
    musicBus.gain.value = 0.0001;
    musicBus.connect(master);

    musicIn = ctx.createGain();
    var lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2600;
    var delay = ctx.createDelay(1);
    delay.delayTime.value = 0.32;
    var fb = ctx.createGain();
    fb.gain.value = 0.28;
    var wet = ctx.createGain();
    wet.gain.value = 0.32;
    musicIn.connect(lp);
    lp.connect(musicBus);
    lp.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(wet);
    wet.connect(musicBus);

    return true;
  }

  function resume() {
    if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
  }

  /* ---------- 两个基本发声器 ---------- */
  // 音：{ f, f2(滑音终点), type, dur, vol, attack, delay, bus }
  function tone(o) {
    var t = ctx.currentTime + (o.delay || 0);
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(o.vol == null ? 0.12 : o.vol, t + (o.attack || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    osc.connect(g);
    g.connect(o.bus || sfxBus);
    osc.start(t);
    osc.stop(t + o.dur + 0.05);
  }

  // 噪：模拟纸声、风声、烟花、盖章 { type(滤波器), f, f2, q, dur, vol, attack, delay, bus }
  var noiseBuf = null;
  function noise(o) {
    if (!noiseBuf) {
      var len = Math.floor(ctx.sampleRate * 1.2);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    var t = ctx.currentTime + (o.delay || 0);
    var src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    var flt = ctx.createBiquadFilter();
    flt.type = o.type || 'bandpass';
    flt.frequency.setValueAtTime(o.f || 1200, t);
    if (o.f2) flt.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
    flt.Q.value = o.q || 0.9;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(o.vol || 0.12, t + (o.attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(o.bus || sfxBus);
    src.start(t, Math.random() * 0.4);
    src.stop(t + o.dur + 0.05);
  }

  /* ---------- 音效表 ---------- */
  var SFX = {
    key: function () {                       // 锁屏按下一个数字
      tone({ f: 1320, f2: 990, dur: 0.06, vol: 0.07 });
      noise({ type: 'highpass', f: 4000, dur: 0.03, vol: 0.03 });
    },
    wrong: function () {                     // 输错
      tone({ f: 196, f2: 165, dur: 0.16, vol: 0.11, type: 'triangle' });
      tone({ f: 174, f2: 147, dur: 0.2, vol: 0.09, type: 'triangle', delay: 0.12 });
    },
    unlock: function () {                    // 解锁：锁舌"咔" + 三个上行音
      noise({ type: 'lowpass', f: 500, dur: 0.08, vol: 0.12 });
      tone({ f: 784, dur: 0.9, vol: 0.11, delay: 0.08 });
      tone({ f: 1175, dur: 1.1, vol: 0.1, delay: 0.26 });
      tone({ f: 1568, dur: 1.4, vol: 0.075, delay: 0.44 });
    },
    cover: function () {                     // 封面开启：一阵风 + 渐亮的和弦
      noise({ type: 'bandpass', f: 500, f2: 2600, dur: 1.0, vol: 0.085, q: 0.7 });
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        tone({ f: f, dur: 2.2, vol: 0.055, attack: 0.35, delay: 0.15 + i * 0.12 });
      });
    },
    seal: function () {                      // 火漆弹开
      noise({ type: 'bandpass', f: 1900, dur: 0.1, vol: 0.14, q: 1.2 });
      tone({ f: 320, f2: 210, dur: 0.12, vol: 0.08, type: 'triangle' });
    },
    flap: function () {                      // 信封封盖翻开 / 合上
      noise({ type: 'bandpass', f: 900, f2: 2200, dur: 0.55, vol: 0.08, q: 0.6, attack: 0.05 });
    },
    paper: function () {                     // 信纸抽出 / 滑回
      noise({ type: 'highpass', f: 2200, f2: 3400, dur: 0.7, vol: 0.05, attack: 0.08 });
    },
    type: function () {                      // 打字（限流，别太吵）
      var now = Date.now();
      if (now - lastType < 110) return;
      lastType = now;
      noise({ type: 'bandpass', f: 2600 + Math.random() * 900, dur: 0.035, vol: 0.035, q: 2 });
    },
    wish: function () {                      // 愿望打勾
      tone({ f: 1046.5, dur: 0.5, vol: 0.09 });
      tone({ f: 1568, dur: 0.7, vol: 0.07, delay: 0.09 });
    },
    star: function () {                      // 点最后一颗星
      [1568, 2093, 2637, 3136].forEach(function (f, i) {
        tone({ f: f, dur: 0.6, vol: 0.05, delay: i * 0.07 });
      });
    },
    firework: function () {                  // 烟花：闷响 + 噼啪
      noise({ type: 'lowpass', f: 420, f2: 90, dur: 0.5, vol: 0.12, attack: 0.02 });
      for (var i = 0; i < 5; i++) {
        noise({ type: 'highpass', f: 5000, dur: 0.05, vol: 0.028, delay: 0.12 + Math.random() * 0.35 });
      }
    },
    dossier: function () {                   // 事故卷宗展开
      noise({ type: 'bandpass', f: 1400, f2: 2600, dur: 0.5, vol: 0.07, q: 0.7, attack: 0.05 });
      tone({ f: 196, dur: 0.7, vol: 0.06, type: 'triangle', delay: 0.1 });
    },
    stamp: function () {                     // 盖章
      tone({ f: 130, f2: 55, dur: 0.22, vol: 0.28, type: 'triangle' });
      noise({ type: 'lowpass', f: 700, dur: 0.14, vol: 0.15 });
    },
    heart: function () {                     // 双击飘爱心
      tone({ f: 988, f2: 1319, dur: 0.12, vol: 0.045 });
    }
  };

  /* ---------- 背景音乐：铺底和弦 + 八音盒 ---------- */
  var CHORDS = [
    [261.63, 329.63, 392.00, 493.88],   // Cmaj7
    [220.00, 261.63, 329.63, 392.00],   // Am7
    [174.61, 220.00, 261.63, 349.23],   // Fmaj7
    [196.00, 246.94, 293.66, 392.00]    // G6
  ];

  function pad(f, t, dur, vol) {
    var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o1.type = 'sine';
    o2.type = 'triangle';
    o1.frequency.value = f;
    o2.frequency.value = f * 1.004;                 // 轻微失谐，声音更暖
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 1.8);
    g.gain.setValueAtTime(vol, t + dur - 2.2);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.6);
    o1.connect(g);
    o2.connect(g);
    g.connect(musicIn);
    o1.start(t); o2.start(t);
    o1.stop(t + dur + 0.7); o2.stop(t + dur + 0.7);
  }

  function bell(f, t, vol) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator();
    var g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    o2.type = 'sine';
    o2.frequency.value = f * 2.01;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    g2.gain.value = 0.25;
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(musicIn);
    o.start(t); o2.start(t);
    o.stop(t + 1.7); o2.stop(t + 1.7);
  }

  function playChord() {
    if (!musicOn || !ctx) return;
    var ch = CHORDS[chordIdx % CHORDS.length], t0 = ctx.currentTime + 0.06;
    ch.forEach(function (f) { pad(f / 2, t0, CHORD_SEC, 0.05); });     // 低八度铺底
    for (var s = 0; s < 8; s++) {                                      // 八音盒：随机留白
      if (s !== 0 && Math.random() < 0.4) continue;
      var f = ch[(s + chordIdx) % ch.length] * (s % 4 === 3 ? 4 : 2);
      bell(f, t0 + s * 0.75, 0.045 + Math.random() * 0.02);
    }
    chordIdx++;
    musicTimer = setTimeout(playChord, CHORD_SEC * 1000);
  }

  function musicStart() {
    if (!ensure()) return false;
    resume();
    if (musicOn) return true;
    musicOn = true;
    var t = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(t);
    musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), t);
    musicBus.gain.linearRampToValueAtTime(0.55, t + 2.5);               // 慢慢淡入
    playChord();
    return true;
  }

  function musicStop() {
    if (!ctx || !musicOn) return;
    musicOn = false;
    clearTimeout(musicTimer);
    var t = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(t);
    musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), t);
    musicBus.gain.linearRampToValueAtTime(0.0001, t + 1.2);
  }

  /* ---------- 对外接口 ---------- */
  window.AUDIO = {
    init: function () { return ensure() && (resume(), true); },
    sfx: function (name) {
      if (!ensure()) return;
      resume();
      var f = SFX[name];
      if (f) { try { f(); } catch (e) {} }
    },
    music: {
      start: musicStart,
      stop: musicStop,
      isOn: function () { return musicOn; }
    }
  };
})();

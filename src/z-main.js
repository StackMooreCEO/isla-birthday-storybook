/* =====================================================================
   START-UP
===================================================================== */
function boot() {
  App.cv = $('#cv'); App.g = App.cv.getContext('2d'); App.fcv = $('#fx'); App.fg = App.fcv.getContext('2d');
  App.intro = { opened: false, open: 0, tune: false, boomed: false };
  GLX.init(); bindInput();
  $('#bHome').onclick = () => { Snd.init(); sfx.tap(); openMenu(); };
  $('#bBook').onclick = () => { Snd.init(); sfx.tap(); openAlbum(); };
  $('#bGem').onclick = () => { Snd.init(); sfx.tap(); openTreasures(); };
  $('#bDress').onclick = () => { Snd.init(); sfx.tap(); Voice.stop(); openCreator(null, { edit: true }); };
  $('#bRead').onclick = () => { Snd.init(); G.opts.read = !G.opts.read; syncHud(); Store.save(); if (G.opts.read && App.S && App.S.told) Voice.say(App.S.told); else Voice.stop(); };
  $('#bMusic').onclick = () => { Snd.init(); G.opts.music = !G.opts.music; Snd.apply(); syncHud(); Store.save(); };
  $('#bFull').onclick = () => { Snd.init(); toggleFull(); };
  $('#pSay').onclick = () => { Snd.init(); if (App.S && App.S.told) Voice.say(App.S.told, true); };
  syncHud();
  let rt; const onSize = () => { clearTimeout(rt); rt = setTimeout(resize, 160); };
  window.addEventListener('resize', onSize); window.addEventListener('orientationchange', onSize);
  resize();
  // hidden helper for grown-ups testing a page:  index.html#page=cavern  (add &all for every friend)
  const m = /page=(\w+)/.exec(location.hash);
  if (m && Scenes[m[1]] && Scenes[m[1]].world) {
    if (!G.run) newStory(G.cur == null ? 0 : G.cur); if (!G.look) G.look = defaultLook(); R = G.run;
    if (/all/.test(location.hash)) { R.friends = FRIEND_IDS.slice(); for (const k of ['honey', 'snowflake', 'stardust', 'cheese', 'gumdrop']) R.items[k] = 1; }
    App.intro.boomed = true; enterPage(m[1]);
  } else enterPage('_gift');
  if (/debug/.test(location.hash)) { const dv = el('pre'); dv.style.cssText = 'position:fixed;z-index:99;left:8px;top:80px;background:#fff;color:#000;font:12px monospace;padding:6px;max-width:90vw;white-space:pre-wrap'; dv.textContent = 'GL ok=' + GLX.ok + ' progs=' + Object.keys(GLX.progs).join(',') + '\n' + GLX.log.join('\n'); document.body.appendChild(dv);
    const S = App.S; if (GLX.ok && S.def.shader) { try { const ok = GLX.draw(S.def.shader, S.def.uniforms(S, 2), 2, 0.016), gl = GLX.gl, px = new Uint8Array(4); let s = ' draw=' + ok + ' err=' + gl.getError() + ' size=' + GLX.cv.width + 'x' + GLX.cv.height + ' px:'; for (const [fx, fy] of [[0.5, 0.5], [0.2, 0.3], [0.8, 0.7], [0.5, 0.9]]) { gl.readPixels((GLX.cv.width * fx) | 0, (GLX.cv.height * fy) | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); s += ' [' + Array.from(px).join(',') + ']'; } dv.textContent += s; const im = new Image(); im.src = GLX.cv.toDataURL(); im.style.cssText = 'position:fixed;z-index:98;right:8px;top:80px;width:62vw;border:3px solid #fff'; document.body.appendChild(im); } catch (e) { dv.textContent += ' EXC ' + e.message; } } }
  requestAnimationFrame(frame);
}
boot();

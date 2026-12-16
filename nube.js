/* Gemelo Digital CD · acceso libre: sin cuentas, guardado automático en este navegador */
(function () {
  "use strict";
  const KEY = "gemelo_cd_estado_v1";
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let lastJson = null, timer = null, lastSaved = null, ready = false;

  /* ---------- estilos ---------- */
  const css = document.createElement("style");
  css.textContent = `
  .nb-user{display:flex;align-items:center;gap:8px;padding:4px 4px 4px 10px;border:1px solid var(--line);border-radius:10px;font-size:12px;min-width:0}
  .nb-user .nb-st{display:flex;align-items:center;gap:5px;color:var(--muted);white-space:nowrap}
  .nb-user .nb-st i{width:7px;height:7px;border-radius:50%;background:var(--ok)}
  .nb-user .nb-st.saving i{background:var(--warn)} .nb-user .nb-st.err i{background:var(--crit)}
  @media (max-width:980px){.nb-user .nb-txt{display:none}}`;
  document.head.appendChild(css);

  /* ---------- estado de guardado ---------- */
  const chip = document.createElement("div");
  chip.className = "nb-user"; chip.hidden = true;
  const topr = $(".topr"); if (topr) topr.prepend(chip);
  const hhmm = d => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  function setStatus(kind, txt) {
    chip.hidden = false;
    chip.innerHTML = `<span class="nb-st ${kind}" title="Tus cambios se guardan solos en este navegador"><i></i><span class="nb-txt">${esc(txt)}</span></span>
      <button class="btn sm" data-nb="reset" title="Borrar tus cambios y volver a los datos de ejemplo">Empezar de cero</button>`;
  }
  chip.addEventListener("click", e => {
    const b = e.target.closest("[data-nb]"); if (!b) return;
    if (b.dataset.nb === "reset") {
      if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "¿Seguro? Tocá de nuevo"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = "Empezar de cero"; } }, 4000); return; }
      try { localStorage.removeItem(KEY); } catch (e) { }
      lastJson = null; location.reload();
    }
  });

  /* ---------- guardar y cargar ---------- */
  function save() {
    if (!ready) return;
    let json;
    try { json = JSON.stringify(GD.getState()); } catch (e) { console.error(e); return; }
    if (json === lastJson) return;
    try {
      localStorage.setItem(KEY, json);
      lastJson = json; lastSaved = new Date(); setStatus("", "Guardado " + hhmm(lastSaved));
    } catch (e) {
      // sin espacio o almacenamiento bloqueado (modo incógnito): la página sigue funcionando sin guardar
      setStatus("err", "No se pudo guardar en este navegador");
    }
  }
  function load() {
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
    if (raw) {
      try { GD.setState(JSON.parse(raw)); lastJson = raw; GD.toast("Se recuperaron tus cambios guardados en este navegador."); }
      catch (e) { console.error(e); GD.toast("No se pudieron aplicar tus cambios guardados: arrancás con datos de ejemplo."); }
    }
    try { if (!lastJson) lastJson = JSON.stringify(GD.getState()); } catch (e) { }
    setStatus("", raw ? "Cambios guardados" : "Se guarda solo");
  }

  /* ---------- arranque ---------- */
  function start() {
    if (!window.GD) return setTimeout(start, 200);
    load(); ready = true;
    timer = setInterval(save, 15000);
    addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });
    addEventListener("pagehide", save);
  }
  start();
})();

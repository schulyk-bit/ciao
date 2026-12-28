(() => {
  if (window.__uakinoKeyDiagInstalled) return;
  window.__uakinoKeyDiagInstalled = true;

  function show(message) {
    try {
      let box = document.getElementById("uakino-key-diag");
      if (!box) {
        box = document.createElement("div");
        box.id = "uakino-key-diag";
        box.style.cssText = "position:fixed;left:10%;right:10%;bottom:8%;z-index:999999;background:rgba(0,0,0,.92);color:#fff;border:2px solid #55b8ff;border-radius:8px;padding:18px;text-align:center;font: bold 22px Arial;pointer-events:none;";
        document.body.appendChild(box);
      }
      box.textContent = message;
      if (window.__uakinoKeyDiagTimer) clearTimeout(window.__uakinoKeyDiagTimer);
      window.__uakinoKeyDiagTimer = setTimeout(() => {
        const node = document.getElementById("uakino-key-diag");
        if (node) node.remove();
      }, 2500);
    } catch (e) {}
  }

  function onKey(event) {
    const key = event.key || "";
    const code = event.keyCode || event.which || 0;
    if (key === "ArrowLeft" || code === 37) show("ДІАГНОСТИКА: отримано ВЛІВО (" + key + " / " + code + ")");
    if (key === "ArrowRight" || code === 39) show("ДІАГНОСТИКА: отримано ВПРАВО (" + key + " / " + code + ")");
  }

  document.addEventListener("keydown", onKey, true);
  window.addEventListener("keydown", onKey, true);
  show("Діагностика клавіш увімкнена. Відкрий каталог UAKino і натисни ВЛІВО або ВПРАВО.");
})();
// Keep links shared before the migration to static directories on this project's origin.
(() => {
  const base = new URL(".", document.currentScript.src);
  const old = { "#privacy": "privacy", "#terms": "terms", "#email": "email-policy" };
  function migrate() {
    const hash = location.hash;
    const path = old[hash] || (hash.startsWith("#/") ? hash.slice(2).split(/[?#]/, 1)[0] : "");
    if (!path || !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?$/.test(path)) return;
    const destination = new URL(path.replace(/\/?$/, "/"), base);
    if (destination.origin === location.origin && destination.pathname.startsWith(base.pathname)) {
      location.replace(destination.href);
    }
  }
  migrate();
  window.addEventListener("hashchange", migrate);
})();

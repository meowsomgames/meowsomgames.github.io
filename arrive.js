// Runs first on every page of the new address. The old address sends a player's saves along in the link (#save=...);
// they are put into this browser once, and only when the link really came from the old address.
(() => {
  const OLD = 'https://ispirity-hub.github.io', DONE = 'meowsomMoved', m = location.hash.match(/^#save=([\w-]+)$/); if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  if (!document.referrer.startsWith(OLD + '/')) return;
  try {
    if (localStorage.getItem(DONE)) return;
    const box = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
    // how far a save has come: when both addresses have one, the further one stays
    const FAR = { 'catDelivery1': s => s.hearts, 'meowsom-cafe-v1': s => s.total, 'bobsCozyRoom.v1': s => s.playSec }, far = (k, v) => { try { return +FAR[k](JSON.parse(v)) || 0; } catch (e) { return -1; } };
    for (const k in FAR) if (typeof box[k] === 'string' && far(k, box[k]) >= 0 && far(k, box[k]) > far(k, localStorage.getItem(k))) localStorage.setItem(k, box[k]);
    if (box.catDeliveryMuted === '1' && localStorage.getItem('catDeliveryMuted') === null) localStorage.setItem('catDeliveryMuted', '1');
    localStorage.setItem(DONE, '1');
  } catch (e) {}
})();

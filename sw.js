/* Uzair Traders - service worker: app turant khulti hai (saved copy), peeche se update hoti rehti hai */
const V = "uzair-20261220", SHELL = ["./", "index.html", "style.css?v=20261203", "products.js?v=20261203", "app.js?v=20261203", "manifest.json", "icon-192.png", "icon-512.png", "logo.jpg", "nizwa-banner.jpg"], THUMBS = ["images/p17.webp", "images/p18.webp", "images/p19.webp", "images/p20.webp", "images/p21.webp", "images/p22.webp", "images/p23.webp", "images/p24.webp", "images/p25.webp", "images/p26.webp", "images/p27.webp", "images/p28.webp", "images/p29.webp", "images/p30.webp", "images/p31.webp", "images/p32.webp", "images/p33.webp", "images/p34.webp", "images/p35.webp", "images/p36.webp", "images/p37.webp", "images/p38.webp", "images/p39.webp", "images/p40.webp", "images/p41.webp", "images/p42.webp", "images/p43.webp", "images/p44.webp", "images/p45.webp", "images/p46.webp", "images/p47.webp", "images/p48.webp", "images/p49.webp", "images/p50.webp", "images/p51.webp", "images/p52.webp", "images/p53.webp", "images/p54.webp", "images/p55.webp", "images/p56.webp", "images/p57.webp", "images/p58.webp", "images/p59.webp", "images/p60.webp", "images/p61.webp", "images/p62.webp", "images/p63.webp", "images/p64.webp", "images/p65.webp", "images/p66.webp", "images/p67.webp", "images/p68.webp", "images/p69.webp", "images/p70.webp", "images/p71.webp", "images/p72.webp", "images/p73.webp", "images/p74.webp", "images/p75.webp", "images/p76.webp", "images/p77.webp", "images/p78.webp", "images/p79.webp", "images/p80.webp", "images/p81.webp", "images/p82.webp", "images/p83.webp", "images/p84.webp", "images/p85.webp", "images/p86.webp", "images/p87.webp", "images/p88.webp", "images/p89.webp", "images/p90.webp", "images/p91.webp", "images/p92.webp", "images/p93.webp", "images/p94.webp", "images/p95.webp", "images/p96.webp", "images/p97.webp", "images/p98.webp", "images/p99.webp", "images/p100.webp", "images/p101.webp", "images/p102.webp", "images/p103.webp", "images/p104.webp", "images/p105.webp", "images/p106.webp", "images/p107.webp", "images/p108.webp", "images/p109.webp", "images/p110.webp", "images/p111.webp", "images/p112.webp", "images/p113.webp", "images/p114.webp", "images/p115.webp", "images/p116.webp", "images/p117.webp", "images/p118.webp", "images/p119.webp", "images/p120.webp", "images/p121.webp", "images/p122.webp", "images/p123.webp", "images/p124.webp", "images/p125.webp", "images/p126.webp", "images/p127.webp", "images/p128.webp", "images/p129.webp", "images/p130.webp", "images/p131.webp", "images/p132.webp", "images/p133.webp", "images/p134.webp", "images/p135.webp", "images/p136.webp", "images/p137.webp", "images/p138.webp", "images/p139.webp", "images/p140.webp", "images/p141.webp"];
/* Install: sab-kuch-ya-kuch-nahi. Agar internet beech mein chala jaye to naya version install hi nahi hota aur purana chalta rehta hai (purani saved files nahi mitten) */
async function put(c, u){
  for (let t = 0; t < 3; t++){
    try { const r = await fetch(u, { cache: "reload" }); if (r.ok){ await c.put(u, r); return; } if (r.status === 404 || r.status === 410) return; } catch (e) {}
  }
  throw new Error("download nahi hua: " + u);
}
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(async c => {
  await Promise.all(SHELL.map(u => put(c, u)));
  for (let i = 0; i < THUMBS.length; i += 10) await Promise.all(THUMBS.slice(i, i + 10).map(u => put(c, u)));
}).catch(async err => { await caches.delete(V); throw err; })); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* Video offline: saved poori file se "Range" (aage peeche karna) wali request ka jawab */
async function videoResp(r){
  const c = await caches.open(V), hit = (await c.match(r.url)) || (await caches.match(r.url));
  if (!hit) return fetch(r);
  const rg = /bytes=(\d*)-(\d*)/.exec(r.headers.get("range") || "");
  if (!rg) return hit;
  const blob = await hit.blob(), size = blob.size;
  let start = rg[1] === "" ? Math.max(0, size - parseInt(rg[2], 10)) : parseInt(rg[1], 10);
  let end = rg[1] === "" || rg[2] === "" ? size - 1 : Math.min(parseInt(rg[2], 10), size - 1);
  if (start > end || start >= size) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
  return new Response(blob.slice(start, end + 1), { status: 206, headers: { "Content-Type": "video/mp4", "Content-Range": "bytes " + start + "-" + end + "/" + size, "Content-Length": String(end - start + 1) } });
}
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  if (/\.mp4$/.test(u.pathname)) { e.respondWith(videoResp(r)); return; }
  if (r.headers.has("range")) return;
  const img = /\.(webp|jpe?g|png)$/.test(u.pathname);
  e.respondWith(caches.open(V).then(async c => {
    const nav = !img && r.mode === "navigate";
    const hit = (await c.match(r, { ignoreSearch: nav })) || (await caches.match(r, { ignoreSearch: nav }));
    const net = fetch(r).then(res => { if (res && res.ok && !res.redirected) c.put(r, res.clone()); return res; }).catch(() => null);
    if (hit) { if (!img) e.waitUntil(net); return hit; }
    return (await net) || (await c.match("index.html")) || (await caches.match("index.html")) || Response.error();
  }));
});

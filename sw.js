/* Offline support: keeps the app and its notes available without internet.
   Change VERSION whenever you update any file so devices pick up the new copy. */
const VERSION = "lesson-ladder-v117";
const SHELL = ["./","./index.html","./styles.css","./config.js","./content.js","./content-extra.js","./content-grade7.js","./content-grade7-history.js","./content-grade7-maths-a.js","./content-grade7-maths-b.js","./content-grade7-geo.js","./content-grade7-ns-a.js","./content-grade7-ns-b.js","./content-grade7-ns.js","./content-g8-maths.js","./content-g8-ns.js","./content-g8-t4.js","./content-g9-maths.js","./content-g9-ns-a.js","./content-g9-ns-b.js","./content-g89-ss.js","./content-g9-t4.js","./content-g7-eng.js","./content-g7-afr.js","./content-g7-lo.js","./content-g7-ems.js","./content-g7-tech.js","./content-g7-arts.js","./content-g7-his-t4.js","./notes-core.js","./notes-g7-ss.js","./notes-g7-his-a.js","./notes-g7-his-b.js","./notes-g8-his.js","./notes-g9-his.js","./notes-g8-geo.js","./notes-g9-geo.js","./notes-g4-math.js","./notes-g5-math.js","./notes-g6-math.js","./notes-g4-nst.js","./notes-g5-nst.js","./notes-g6-nst.js","./notes-g4-ss.js","./notes-g5-ss.js","./notes-g6-ss.js","./notes-g4-eng.js","./notes-g5-eng.js","./notes-g6-eng.js","./notes-g4-afr.js","./notes-g5-afr.js","./notes-g6-afr.js","./notes-g4-ls.js","./notes-g5-ls.js","./notes-g6-ls.js","./content-g11-math.js","./content-g11-phys.js","./content-g11-lifesci.js","./content-g11-eng.js","./content-g11-acc.js","./content-g11-bus.js","./content-g11-econ.js","./content-g11-his.js","./content-g11-geo.js","./content-g11-lo.js","./content-g11-mlit.js","./content-g11-afr.js","./content-g12-math.js","./content-g12-phys.js","./content-g12-lifesci.js","./content-g12-eng.js","./content-g12-acc.js","./content-g12-bus.js","./content-g12-econ.js","./content-g12-his.js","./content-g12-geo.js","./content-g12-lo.js","./content-g12-mlit.js","./content-g12-afr.js","./content-g8-eng.js","./content-g9-eng.js","./content-g8-afr.js","./content-g9-afr.js","./content-g89-lo.js","./content-g89-ems.js","./content-g89-tech.js","./content-g89-arts.js","./content-g1.js","./content-g2.js","./content-g3.js","./curriculum.js","./lessons-lib.js","./lesson-g7-his.js","./tests-g7.js","./tests-g7b.js","./tests-g8.js","./tests-g8b.js","./tests-g9.js","./tests-g9b.js","./tests-g7-geo.js","./tests-g7-his-exam.js","./content-g10-lib.js","./content-g10-math.js","./content-g10-phys.js","./content-g10-lifesci.js","./content-g10-eng.js","./content-g10-acc.js","./content-g10-bus.js","./content-g10-econ.js","./content-g10-his.js","./content-g10-geo.js","./content-g10-lo.js","./content-g10-mlit.js","./content-g10-afr.js","./tests-g10.js","./content-ip-lib.js","./content-g4-math.js","./content-g4-nst.js","./content-g4-his.js","./content-g4-geo.js","./content-g4-eng.js","./content-g4-afr.js","./content-g4-ls.js","./content-g5-math.js","./content-g5-nst.js","./content-g5-his.js","./content-g5-geo.js","./content-g5-eng.js","./content-g5-afr.js","./content-g5-ls.js","./content-g6-math.js","./content-g6-nst.js","./content-g6-his.js","./content-g6-geo.js","./content-g6-eng.js","./content-g6-afr.js","./content-g6-ls.js","./app.js","./teach.js","./writing.js","./manifest.webmanifest",
  "./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];
const LIBS = ["firebase-app-compat.js","firebase-auth-compat.js","firebase-firestore-compat.js"]
  .map(f=>"https://www.gstatic.com/firebasejs/10.12.2/"+f);

self.addEventListener("install", e=>{
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL).then(()=>Promise.all(LIBS.map(u=>c.add(u).catch(()=>{}))))));
  self.skipWaiting();
});
self.addEventListener("activate", e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", e=>{
  const req = e.request; if(req.method!=="GET") return;
  const url = new URL(req.url);
  const isShell = url.origin===location.origin;
  const isCachedLib = url.href.startsWith("https://www.gstatic.com/firebasejs/") || url.host.endsWith("fonts.googleapis.com") || url.host.endsWith("fonts.gstatic.com");
  if(url.pathname.endsWith(".apk")) return;   // the Android app download is never cached
  if(!isShell && !isCachedLib) return;   // Firebase data requests go straight to the network
  // network first for the app's own files (so updates arrive), cache first for libraries and fonts
  if(isShell){
    e.respondWith(fetch(req, {cache:"no-cache"}).then(res=>{ const copy=res.clone(); caches.open(VERSION).then(c=>c.put(req,copy)); return res; })
      .catch(()=>caches.match(req).then(r=>r || caches.match("./index.html"))));
  } else {
    e.respondWith(caches.match(req).then(r=>r || fetch(req).then(res=>{ const copy=res.clone(); caches.open(VERSION).then(c=>c.put(req,copy)); return res; })));
  }
});

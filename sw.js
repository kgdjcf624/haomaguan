/* 号码管在线版 Service Worker：离线打开 + OTA 新版缓存
   发布新版时三处一起改：index.html 的 APP_VERSION、version.json 的 version、这里的 VERSION */
const VERSION = "1.0.0";
const CACHE = "haomaguan-v" + VERSION;
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // 外部 CDN 等不拦截
  const isVersion = url.pathname.endsWith("/version.json");
  const isNav = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  if (isVersion || isNav) {
    // network-first：优先拿新版，网络失败用缓存（version.json 无缓存则报错，页面静默）
    e.respondWith(
      fetch(req).then((res) => {
        if (isNav && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy));
        }
        return res;
      }).catch(() => isNav ? caches.match("./index.html") : Promise.reject(new Error("offline")))
    );
    return;
  }
  // 其余同源资源 cache-first，顺手更新缓存
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

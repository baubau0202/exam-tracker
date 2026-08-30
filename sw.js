const CACHE = 'exam-tracker-v12';
const ASSETS = [
  './',
  './index.html',
  './notes-l.js?v=2',
  './notes-m.js?v=3',
  './notes-e.js',
  './assets/linear/vector-subspace.svg',
  './assets/linear/span-independence.svg',
  './assets/linear/basis-coordinates.svg',
  './assets/linear/four-subspaces.svg',
  './assets/linear/direct-sum.svg',
  './assets/linear/linear-map.svg',
  './assets/linear/eigenspace.svg',
  './assets/linear/jordan-chain.svg',
  './assets/linear/projection.svg',
  './assets/linear/svd.svg',
  './assets/linear/phase-portrait.svg',
  './assets/electronics/ch01_thevenin_norton.webp',
  './assets/electronics/ch02_device_structure.webp',
  './assets/electronics/ch03_rectifier.webp',
  './assets/electronics/ch04_bjt_amplifier.webp',
  './assets/electronics/ch05_fet_amplifier.webp',
  './assets/electronics/ch05_mosfet_regions_visual.png',
  './assets/electronics/ch06_differential_pair.webp',
  './assets/electronics/ch07_ic_amplifier.webp',
  './assets/electronics/ch08_frequency_response.webp',
  './assets/electronics/ch09_feedback_topologies.webp',
  './assets/electronics/ch10_opamp_application.webp',
  './assets/electronics/ch11_opamp_internal.webp',
  './assets/electronics/ch12_output_stage.webp',
  './assets/electronics/ch13_active_filter.webp',
  './assets/electronics/ch14_signal_generator.webp',
  './assets/electronics/ch15_cmos_logic.webp',
  './assets/electronics/ch16_sram_cell.webp',
  'https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/katex.min.css',
  'https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/katex.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/contrib/auto-render.min.js',
  'https://cdn.jsdelivr.net/npm/marked@12.0.0/marked.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Gemini API — always network
  if (e.request.url.includes('generativelanguage.googleapis.com')) return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res.ok && e.request.method === 'GET') {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
    })
  );
});

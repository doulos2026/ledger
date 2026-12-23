// 앱 설치용 최소 서비스 워커 (내용은 항상 웹앱에서 새로 받아 옴 — 아무것도 저장하지 않음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

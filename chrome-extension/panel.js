/* 사이드 패널·팝업: 배포된 우선심사 길라잡이 사이트를 iframe으로 띄우고, 배경 스크립트가 남긴 검색어를 전달한다.
   사이트를 고치면 확장에도 바로 반영된다(첫 방문 뒤에는 사이트의 서비스 워커로 오프라인에서도 열림). */
const SITE = 'https://todayplus.github.io/priority-review-guide/';
const SITE_ORIGIN = new URL(SITE).origin;
const frame = document.getElementById('site');
let frameReady = false;
let lastAt = 0;

function siteUrl(q) {
  return SITE + (q ? '?q=' + encodeURIComponent(q) : '');
}

// 사이트 안의 bridge.js(콘텐츠 스크립트)에 검색어 전달
function sendSearch(q) {
  if (frameReady && frame.contentWindow) {
    frame.contentWindow.postMessage({ type: 'prg-ext-search', q }, SITE_ORIGIN);
  } else {
    frame.src = siteUrl(q);
  }
}

async function takePending() {
  const { pendingQuery } = await chrome.storage.session.get('pendingQuery');
  if (pendingQuery && pendingQuery.at > lastAt && Date.now() - pendingQuery.at < 60000) {
    lastAt = pendingQuery.at;
    await chrome.storage.session.remove('pendingQuery');
    return pendingQuery.q;
  }
  return '';
}

(async () => {
  const q = await takePending();
  frame.addEventListener('load', () => { frameReady = true; });
  frame.src = siteUrl(q);
})();

// 패널이 열려 있는 동안 새로 들어온 검색어
chrome.storage.onChanged.addListener(async (changes, area) => {
  if (area !== 'session' || !changes.pendingQuery || !changes.pendingQuery.newValue) return;
  const q = await takePending();
  if (q) sendSearch(q);
});

document.getElementById('reload').addEventListener('click', () => {
  frameReady = false;
  frame.src = SITE + '?r=' + Date.now();
});
document.getElementById('openTab').addEventListener('click', () => {
  chrome.tabs.create({ url: SITE });
});

const offline = document.getElementById('offline');
const syncOnline = () => { offline.hidden = navigator.onLine; };
addEventListener('online', syncOnline);
addEventListener('offline', syncOnline);
syncOnline();

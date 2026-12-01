/* 우선심사 길라잡이 사이트 안에서 실행되는 콘텐츠 스크립트.
   · 주소의 ?q=검색어 또는 사이드 패널·팝업이 보낸 메시지를 받아 사이트의 '문서 검색' 창을 열고 검색한다.
   · 사이트 코드는 건드리지 않는다: 검색 버튼(#searchBtn)을 눌러 검색 창을 열고, 검색창(#searchInput)에
     글자를 넣은 뒤 input 이벤트를 보내 사이트의 doSearch()가 돌게 한다. */
(() => {
  const EXT_ORIGIN = 'chrome-extension://' + chrome.runtime.id;
  let waiting = null;

  function apply(q) {
    q = String(q || '').trim();
    if (!q) return;
    const run = () => {
      const input = document.getElementById('searchInput');
      const wrap = document.getElementById('searchWrap');
      if (!input || !wrap) return false;
      if (!wrap.classList.contains('on')) {
        const btn = document.getElementById('searchBtn');
        if (btn) btn.click();
        else { wrap.classList.add('on'); wrap.setAttribute('aria-hidden', 'false'); }
      }
      input.value = q;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    };
    if (run()) return;
    if (waiting) waiting.disconnect();
    waiting = new MutationObserver(() => {
      if (run()) { waiting.disconnect(); waiting = null; }
    });
    waiting.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => { if (waiting) { waiting.disconnect(); waiting = null; } }, 60 * 1000);
  }

  // 1) 주소창(prg 검색)·새 탭으로 열린 경우: ?q=  (사이트는 #/... 해시로 화면을 바꾸므로 해시는 그대로 둔다)
  const params = new URLSearchParams(location.search);
  const q = params.get('q');
  if (q) {
    params.delete('q');
    const rest = params.toString();
    history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    apply(q);
  }

  // 2) 사이드 패널·팝업이 열려 있는 동안 보낸 검색어 (확장 프로그램 자신이 보낸 메시지만 받음)
  window.addEventListener('message', (e) => {
    if (e.origin !== EXT_ORIGIN || !e.data || e.data.type !== 'prg-ext-search') return;
    apply(e.data.q);
  });
})();

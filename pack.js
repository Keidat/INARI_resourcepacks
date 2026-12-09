'use strict';
(async () => {
 const notice = document.querySelector('#notice');
 try {
  const response = await fetch('pack-info.json', {cache:'no-cache'});
  if (!response.ok) throw new Error('팩 정보 파일을 불러오지 못했습니다.');
  const info = await response.json();
  const url = new URL(info.file, new URL('.', location.href)).href;
  document.querySelector('#pack-url').value = url;
  document.querySelector('#sha1').value = info.sha1;
  document.querySelector('#config').textContent = `resource-pack:\n  enabled: true\n  url: "${url}"\n  sha1: "${info.sha1}"`;
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol !== 'https:') {
   notice.hidden = false;
   notice.textContent = '미리보기 주소입니다. 실제 서버에는 GitHub Pages의 공개 HTTPS 주소에서 복사한 설정을 사용하세요.';
  }
 } catch (error) {
  notice.hidden = false;
  notice.textContent = '설정을 불러오지 못했습니다. 파일을 GitHub Pages에 게시한 뒤 페이지를 열어주세요.';
  document.querySelector('#config').textContent = '팩 정보 로드 실패';
 }
 for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
   const source = document.getElementById(button.dataset.copy);
   const text = source.value ?? source.textContent;
   const status = document.querySelector('#copy-status');
   try { await navigator.clipboard.writeText(text); status.textContent = '복사했습니다.'; }
   catch (_) {
    if (source.select) source.select();
    else { const range = document.createRange(); range.selectNodeContents(source); const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range); }
    status.textContent = '자동 복사를 사용할 수 없습니다. 선택된 내용을 Ctrl+C 또는 복사 메뉴로 복사하세요.';
   }
  });
 }
})();

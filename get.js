// صفحة كيو آر التنزيل: التطبيق بينزل لوحده مرة واحدة، والصفحة بتفضل قدامه بالخطوات.
(function () {
  'use strict';
  const again = document.getElementById('again');
  if (!/Android/.test(navigator.userAgent)) {
    document.getElementById('title').textContent = 'التطبيق لموبايلات أندرويد بس';
    document.getElementById('steps').remove();
    again.remove();
    return;
  }
  // المتصفح ممكن يفتح الصفحة من الأول لما يرجعلها بعد التسطيب.
  try { if (sessionStorage.getItem('started')) return; sessionStorage.setItem('started', '1'); } catch { /* متصفح قافل الحفظ */ }
  setTimeout(() => { location.href = again.href; }, 600);
})();

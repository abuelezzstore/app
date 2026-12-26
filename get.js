// صفحة كيو آر التنزيل: على الأندرويد التطبيق بينزل لوحده مرة واحدة، والصفحة بتفضل قدامه بالخطوات. والأيفون بيروح لصفحته.
(function () {
  'use strict';
  const again = document.getElementById('again'), isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (isApple) return location.replace('https://abuelezzstore.github.io/app/iphone/');
  if (!/Android/.test(navigator.userAgent)) {
    document.getElementById('title').textContent = 'افتح الرابط ده من موبايلك. التطبيق لأندرويد وأيفون.';
    document.getElementById('steps').remove();
    again.remove();
    return;
  }
  // المتصفح ممكن يفتح الصفحة من الأول لما يرجعلها بعد التسطيب.
  try { if (sessionStorage.getItem('started')) return; sessionStorage.setItem('started', '1'); } catch { /* متصفح قافل الحفظ */ }
  setTimeout(() => { location.href = again.href; }, 600);
})();

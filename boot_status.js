// Local startup feedback only. Never writes to storage or resets child progress.
(() => {
  const panel = document.getElementById('namnam_boot');
  const status = document.getElementById('namnam_boot_status');
  const retry = document.getElementById('namnam_boot_retry');
  let english = false;
  try { english = JSON.parse(localStorage.getItem('flutter.language')) === 'en'; } catch {}
  panel.dir = english ? 'ltr' : 'rtl';
  document.getElementById('namnam_boot_title').textContent = english ? 'Namnam' : 'نم نم';
  status.textContent = english ? 'Getting your adventure ready…' : 'نجهّز مغامرتك…';
  retry.textContent = english ? 'Try again' : 'حاول مرة أخرى';
  let ready = false;
  const timer = setTimeout(() => {
    if (ready) return;
    status.textContent = english ? 'Loading is taking a little longer.' : 'التحميل يحتاج وقتًا أطول قليلًا.';
    retry.hidden = false;
  }, 15000);
  function complete() {
    if (ready) return;
    ready = true;
    clearTimeout(timer);
    panel.remove();
  }
  function fail() {
    if (ready) return;
    clearTimeout(timer);
    status.textContent = english ? 'We could not start the adventure. Please try again.' : 'تعذّر بدء المغامرة. حاول مرة أخرى.';
    retry.hidden = false;
  }
  retry.onclick = () => location.reload();
  window.addEventListener('flutter-first-frame', complete, {once: true});
  window.addEventListener('error', fail);
  window.addEventListener('unhandledrejection', fail);
  window.namnamBoot = {complete, fail};
})();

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
    slow();
  }, 15000);
  function slow() { if (panel.classList) panel.classList.add('namnam_slow'); }
  function complete() {
    if (ready) return;
    ready = true;
    clearTimeout(timer);
    panel.remove();
  }
  function fail() {
    if (ready) return;
    clearTimeout(timer);
    slow();
    status.textContent = english ? 'We could not start the adventure. Please try again.' : 'تعذّر بدء المغامرة. حاول مرة أخرى.';
    retry.hidden = false;
  }
  retry.onclick = () => location.reload();
  // The welcome page takes over from this same scene and calls complete()
  // once its pictures are ready; other first screens are revealed shortly after.
  window.addEventListener('flutter-first-frame', () => { if (!ready) setTimeout(complete, 2500); }, {once: true});
  window.addEventListener('error', fail);
  window.addEventListener('unhandledrejection', fail);
  window.namnamBoot = {complete, fail, showing: () => !ready};
})();

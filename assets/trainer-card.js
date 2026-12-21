/* "Join as a trainer" card, with a student row (practice exam + practice home, both no signup). A small card at the bottom-left of every public page.
   Left side on purpose: the Tello button and her hello bubble live bottom-right.
   Closing it hides it for 14 days on this device. Not shown on the pages that
   already are the trainer pitch. The link is the real trainer sign-up. */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/+$/, '') + '/';
  if (/^\/(for-trainers|partners|affiliates|partner-kit|partner-tools|classroom|ai-instructor|share-kit|app-analytics)\//.test(path)) return;
  var KEY = 't22_trainer_card_closed';
  try { var t = Number(localStorage.getItem(KEY) || 0); if (t && Date.now() - t < 14 * 86400000) return; } catch (e) {}
  var css = document.createElement('style');
  css.textContent =
    '.t22tc{position:fixed;left:12px;bottom:16px;z-index:55;width:min(236px,calc(100vw - 196px));min-width:168px;background:#f9f5ed;color:#123a30;border:1px solid rgba(232,162,61,.65);border-radius:14px;box-shadow:0 10px 26px rgba(0,0,0,.2);padding:.7rem .8rem .75rem;font:500 .8rem/1.35 "Public Sans",system-ui,sans-serif}' +
    '.t22tc b{display:block;font-size:.88rem;margin:0 1.2rem .15rem 0}' +
    '.t22tc a.go{display:inline-block;margin-top:.45rem;background:#123a30;color:#f9f5ed;text-decoration:none;font-weight:700;font-size:.82rem;padding:.42rem .75rem;border-radius:999px}' +
    '.t22tc .stu{margin-top:.6rem;padding-top:.55rem;border-top:1px solid rgba(18,58,48,.18)}.t22tc .stu b{margin-right:0}.t22tc a.go.alt{background:none;color:#123a30;border:1.5px solid #123a30;padding:.34rem .7rem}.t22tc button{position:absolute;top:2px;right:2px;width:32px;height:32px;border:0;background:none;color:#123a30;font-size:1.1rem;line-height:1;cursor:pointer}' +
    '@media print{.t22tc{display:none}}';
  document.head.appendChild(css);
  var d = document.createElement('div');
  d.className = 't22tc';
  d.setAttribute('role', 'complementary');
  d.setAttribute('aria-label', 'For trainers and students');
  var onExam = /^\/exam-practice\//.test(path);
  d.innerHTML = '<b>CDSS-approved trainer?</b>A free practice class and your own page for your students.<br>' +
    '<a class="go" href="https://title22.app/?trainer=1&utm_source=site-card#signup">Join as a trainer</a>' +
    '<div class="stu"><b>Studying to get certified?</b>A free practice exam, and a practice home to try. No account needed.<br>' +
    (onExam ? '' : '<a class="go" href="/exam-practice/">Take the practice exam</a> ') +
    '<a class="go alt" href="https://title22.app/?demo=1&tour=1&utm_source=site-card">Try the practice home</a></div>' +
    '<button type="button" aria-label="Close">\u00d7</button>';
  d.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    if (d.parentNode) d.parentNode.removeChild(d);
  });
  // Wait until Tello's hello bubble has gone (she hides it after 9 s), so the two
  // never sit on top of each other on a phone.
  function add() { setTimeout(function () { document.body.appendChild(d); }, 9600); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

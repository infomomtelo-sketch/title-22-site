/* Small tabbed card at the bottom-left of every public page: Owners / Students / Trainers.
   One pitch shows at a time so the card stays short on a phone. The first tab depends on the
   page (practice-exam page opens on Students, everything else on Owners).
   Left side on purpose: the Tello button and her hello bubble live bottom-right.
   Closing it hides it for 14 days on this device. Not shown on the pages that already are
   the trainer pitch. Every link is real and none needs a signup first except the trainer one. */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/+$/, '') + '/';
  if (/^\/(for-trainers|partners|affiliates|partner-kit|partner-tools|classroom|ai-instructor|share-kit|app-analytics)\//.test(path)) return;
  var KEY = 't22_trainer_card_closed';
  try { var t = Number(localStorage.getItem(KEY) || 0); if (t && Date.now() - t < 14 * 86400000) return; } catch (e) {}
  var onExam = /^\/exam-practice\//.test(path);
  var onPricing = /^\/pricing\//.test(path);
  var css = document.createElement('style');
  css.textContent =
    '.t22tc{position:fixed;left:12px;bottom:16px;z-index:55;width:min(250px,calc(100vw - 196px));min-width:176px;background:#f9f5ed;color:#123a30;border:1px solid rgba(232,162,61,.65);border-radius:14px;box-shadow:0 10px 26px rgba(0,0,0,.2);padding:.45rem .8rem .75rem;font:500 .8rem/1.35 "Public Sans",system-ui,sans-serif}' +
    '.t22tc .tabs{display:flex;gap:.15rem;margin:0 0 .45rem -.25rem}' +
    '.t22tc .tabs button{position:static;width:auto;height:auto;border:0;background:none;color:#123a30;opacity:.6;font:700 .74rem/1 "Public Sans",system-ui,sans-serif;padding:.5rem .4rem;min-height:36px;cursor:pointer;border-bottom:2px solid transparent}' +
    '.t22tc .tabs button[aria-selected="true"]{opacity:1;border-bottom-color:#e8a33d}' +
    '.t22tc b{display:block;font-size:.88rem;margin:0 0 .15rem}' +
    '.t22tc a.go{display:inline-block;margin:.45rem .3rem 0 0;background:#123a30;color:#f9f5ed;text-decoration:none;font-weight:700;font-size:.82rem;padding:.42rem .75rem;border-radius:999px}' +
    '.t22tc a.go.alt{background:none;color:#123a30;border:1.5px solid #123a30;padding:.34rem .7rem}' +
    '.t22tc button.x{position:absolute;top:-12px;right:-8px;width:32px;height:32px;border:1px solid rgba(232,162,61,.65);border-radius:50%;background:#f9f5ed;color:#123a30;font-size:1.1rem;line-height:1;cursor:pointer;opacity:1;box-shadow:0 2px 6px rgba(0,0,0,.15)}' +
    '.t22tc [hidden]{display:none}' +
    '@media print{.t22tc{display:none}}';
  document.head.appendChild(css);

  var panels = {
    owners:
      '<b>Run a care home?</b>CDSS-approved staff training (Community Training Connection) is included in the packages. Optional add-ons like MAR + ADL. First home free.<br>' +
      (onPricing
        ? '<a class="go" href="https://title22.app/?src=site-card-owner">Start free</a>'
        : '<a class="go" href="/pricing/">Training and pricing</a>') +
      '<a class="go alt" href="https://title22-addon-pay.pages.dev/">Add-ons</a>',
    students:
      '<b>Studying to get certified?</b>A free practice exam, and a practice home to try. No account needed.<br>' +
      (onExam ? '' : '<a class="go" href="/exam-practice/">Practice exam</a>') +
      '<a class="go alt" href="https://title22.app/?demo=1&tour=1&utm_source=site-card">Practice home</a>',
    trainers:
      '<b>CDSS-approved trainer?</b>A free practice class and your own page for your students.<br>' +
      '<a class="go" href="https://title22.app/?trainer=1&utm_source=site-card#signup">Join as a trainer</a>'
  };
  var order = ['owners', 'students', 'trainers'];
  var label = { owners: 'Owners', students: 'Students', trainers: 'Trainers' };
  var first = onExam ? 'students' : 'owners';

  var d = document.createElement('div');
  d.className = 't22tc';
  d.setAttribute('role', 'complementary');
  d.setAttribute('aria-label', 'For owners, students and trainers');
  var h = '<div class="tabs" role="tablist">';
  order.forEach(function (k) { h += '<button type="button" role="tab" data-k="' + k + '" aria-selected="' + (k === first) + '">' + label[k] + '</button>'; });
  h += '</div>';
  order.forEach(function (k) { h += '<div class="pn" role="tabpanel" data-k="' + k + '"' + (k === first ? '' : ' hidden') + '>' + panels[k] + '</div>'; });
  h += '<button type="button" class="x" aria-label="Close">\u00d7</button>';
  d.innerHTML = h;

  d.addEventListener('click', function (e) {
    var tb = e.target.closest && e.target.closest('.tabs button');
    if (tb) {
      var k = tb.getAttribute('data-k');
      [].forEach.call(d.querySelectorAll('.tabs button'), function (b) { b.setAttribute('aria-selected', String(b === tb)); });
      [].forEach.call(d.querySelectorAll('.pn'), function (p) { p.hidden = p.getAttribute('data-k') !== k; });
      return;
    }
    if (e.target.closest && e.target.closest('button.x')) {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (er) {}
      if (d.parentNode) d.parentNode.removeChild(d);
    }
  });
  // Wait until Tello's hello bubble has gone (she hides it after 9 s), so the two
  // never sit on top of each other on a phone.
  function add() { setTimeout(function () { document.body.appendChild(d); }, 9600); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

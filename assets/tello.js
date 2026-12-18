/* Tello on the website. Speaks only when tapped (browsers block autoplay with sound, and it would drive people away).
   Voice: Kokoro af_heart, the same voice as the Tello video. Text of every line is shown too, for people with the sound off. */
(function () {
  'use strict';
  var LINES = {"home": "Hi, I'm Tello. Title22 keeps your staff files, training and clearances current, and shows you what DSS will ask for before they do. Try it free for 30 days. No card.", "features": "Hi, I'm Tello. Here's what Title22 does: staff files, training hours, clearances, and a readiness checklist with your own dates. And every morning, I tell you what needs attention.", "pricing": "Hi, I'm Tello. Your first home is free — no clock, no card — and it stays free. When you need staff training, the packages are $29 a month for one home, $79 for two to five, or $139 for six or more — and staff training is included in every package.", "pilot": "Hi, I'm Tello. Run more than one home? Put two of them in Title22 for 30 days. On day one and day thirty, I put every home on one screen, so you can compare.", "security": "Hi, I'm Tello. Title22 holds no resident health information. No resident records, no medications, no MAR. So there's nothing to breach, and no business associate agreement to sign.", "for-trainers": "Hi, I'm Tello. If you teach RCFE or ARF courses, your students get a 90-day trial through your link, and you earn 20% of every paid month.", "affiliates": "Hi, I'm Tello. Know care home owners? Share your link. They get a longer free trial, and you earn on every paid month they stay.", "partners": "Hi, I'm Tello. Trainers, affiliates and graduates can all partner with Title22. Your code gives people a longer trial, and you earn on paid subscriptions.", "partner-kit": "Hi, I'm Tello. Type your code once, and every image, slide and post on this page gets your own link and QR code.", "videos": "Hi, I'm Tello. No reading needed. Every video here is narrated and has captions. Tap one to play.", "faq": "Hi, I'm Tello. Short answers first: your first home is free — no clock, no card — and it stays free. Packages with staff training are $29 a month for one home, $79 for two to five, $139 for six or more. Every new account gets 30 days of full access, no card needed, and no resident health information. Tap any question to open it.", "about": "Hi, I'm Tello. Title22 was built from real facility operations, with requirements guided by a certified California RCFE administrator.", "score": "Hi, I'm Tello. Nine quick questions, and you'll see where your home stands before a DSS visit.", "demo": "Hi, I'm Tello. This is the real app, with a practice home and invented staff. Nothing here is a real person.", "walkthrough": "Hi, I'm Tello. This walkthrough shows how Title22 works, step by step, using a practice home.", "blog": "Hi, I'm Tello. These guides cover DSS visits and Title 22 rules, in plain words.", "follow": "Hi, I'm Tello. Follow Title22 for short how-to videos and DSS readiness tips.", "contact": "Hi, I'm Tello. Questions? Email hello@title-22.com. A real person answers.", "default": "Hi, I'm Tello, the assistant inside Title22. Want the short version? Tap Watch, or start a free 30-day trial. No card.", "tile-staff": "Every caregiver gets one record: hire date, role, training hours, and documents. No more digging through binders.", "tile-alerts": "I watch every CPR, First Aid, TB, LiveScan and administrator date. Before one lapses, I tell you whose it is, and when.", "tile-checklist": "Your checklist lists the facility and staff requirements, with your own dates against them. Overdue items go to the top, and your readiness score climbs as you work.", "tile-tello": "That's me. Every morning, I give you a plain-language briefing: what's overdue, what's expiring, and what to do first. I never give medical or dosage advice.", "tile-roles": "No shared logins. Everyone gets their own: administrator, supervisor, in-house caregiver, caregiver, or read-only for an inspector. Each role sees only what it needs.", "tile-homes": "Run more than one home? Switch between them from one account, and each home's records stay separate. Try two homes free for 30 days.", "who-owners": "If you run a care home, start the free trial. A practice home is ready the moment you sign up, so you can look around before adding your own staff.", "who-trainers": "If you teach administrator courses, your students get a 90-day trial through your link, and you earn 20% of every paid month.", "who-affiliates": "If you know care home owners, share your link. They get a longer trial, and you earn on every paid month they stay. Just say you earn a commission.", "feat-training": "For an RCFE, I track each caregiver's forty hours of initial training and twenty hours every year, with the dementia hours counted on their own, plus the administrator's forty hours every two years. You'll see who is short, and on what.", "feat-vault": "Keep facility and staff documents in one place: licenses, policies, TB clearances and certificates. Resident documents are not accepted, by design.", "feat-incidents": "Log falls and other incidents with the time, and who reported them. No resident health information is attached: just what happened, when, and what was done.", "tr-students": "Your students sign up through your own link. They get a free trial, usually 90 days instead of 30. No card, and no code to type.", "tr-commission": "When a home from your link starts paying, you earn 20% of their plan, every month they stay. The Title22 team pays you directly. Just tell students you earn a commission.", "tr-classroom": "Sign up as a trainer and answer five short questions. You get a free classroom account that never expires, with a practice home of invented staff. Your class link is ready right away: students tap it and land in your class. You can write short lessons with questions, see which questions your class missed, and Tello can help draft them. Lesson answers are practice only. They never make a training record.", "tr-course": "Keep teaching your own approved course. Title22 is just the practice lab, and the place the record lands.", "af-share": "Make your own link below. Your name works as the code. Every signup through it is tracked to you from the first click.", "af-trial": "People who use your link get a longer free trial than the usual 30 days. No card, and nothing to cancel.", "af-earn": "When a home from your link starts paying, you earn a share of every month they stay. Email the Title22 team to agree your rate before you share.", "af-disclose": "When you share, say you earn a commission. It's required, and it keeps your word worth something.", "pt-graduate": "Took the course and run a home now? You can still refer others. Administrators trust other administrators. Same code, same terms.", "pp-sample": "First, we show your leadership a sample home in the sandbox: overdue items and expired certifications, beside the same home with everything closed. Nobody logs into anything of yours.", "pp-homes": "Then your team adds one or two homes and works in Title22 for 30 days, beside what you already use. No card, and nothing to cancel.", "pp-compare": "On day 1 and day 30, I put every home on one screen, lowest first. Compare the two briefings, and decide.", "ab-why": "Title22 comes from day-to-day work in licensed six-bed care homes in Fresno. It's the tool the people on shift wanted: one place for the records an analyst checks.", "ab-rules": "What I flag comes from the Title 22 regulations, with requirements guided by a certified California RCFE administrator. Nothing is invented by the AI.", "ab-who": "Title22 is small, independent and self-funded. That means fast fixes from real feedback, and a focus on care homes only."};
  var APP = 'https://title22.app/?src=tello-web';
  var ASK = 'https://title22.app/tello?src=site-tello';
  // Fresh player per tap (fixed 2026-11-16): the old shared player, created at
  // page load with its src swapped per tap, stalled in WebKit — the speaking
  // state latched and the clip never played through. A player created inside
  // the tap, with the clip URL up front, plays reliably.
  var audio = null;
  var current = null;
  function stopAll() { if (audio) { try { audio.pause(); } catch (e) {} audio = null; } document.querySelectorAll('.speaking').forEach(function (el) { el.classList.remove('speaking'); }); }
  function speak(key, btn) {
    if (current === key && audio && !audio.paused) { stopAll(); current = null; return; }
    stopAll(); current = key;
    audio = new Audio('/assets/tello/' + key + '.mp3');
    audio.addEventListener('ended', function () { stopAll(); current = null; });
    if (btn) btn.classList.add('speaking'); fab.classList.add('speaking');
    var p = audio.play(); if (p && p.catch) p.catch(function () { stopAll(); });
    try { if (window.gtag) window.gtag('event', 'tello_speak', { line: key }); } catch (e) {}
  }

  // Which line for this page
  var path = location.pathname.replace(/^\/+|\/+$/g, '');
  var first = path.split('/')[0] || 'home';
  var key = LINES[first] ? first : (first === 'blog' ? 'blog' : 'default');

  // Floating button + card
  var fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'tlo-fab'; fab.setAttribute('aria-label', 'Tello, the Title22 assistant: tap to hear');
  fab.innerHTML = '<span class="tlo-av" aria-hidden="true"></span><span>Hear Tello</span>';
  // Arrival (Part 4): she waves once on load, then settles into the idle
  // motion (CSS). Visual only — no sound, no chat opened, no background work.
  fab.classList.add('tlo-arrive');
  setTimeout(function () { fab.classList.remove('tlo-arrive'); }, 1800);
  // One-line greeting beside the fab on arrival. Tapping it opens the card,
  // same as tapping Tello. It hides when the card opens, and a few seconds
  // after arrival, so it never sits over the page's main action.
  var hi = document.createElement('button');
  hi.type = 'button'; hi.className = 'tlo-hi';
  hi.textContent = "Hi, I'm Tello. I help care homes stay ready.";
  hi.setAttribute('aria-label', 'Tello: Hi, I help care homes stay ready. Tap to open the chat.');
  var hiTimer = setTimeout(function () { hi.classList.add('tlo-hi-off'); }, 9000);
  function hideHi() { clearTimeout(hiTimer); hi.classList.add('tlo-hi-off'); }
  var card = document.createElement('div');
  card.className = 'tlo-card'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Tello');
  card.innerHTML = '<button type="button" class="tlo-x" aria-label="Close">×</button>' +
    '<div class="tlo-h"><span class="tlo-av" aria-hidden="true"></span><div><b>Tello</b><small>Title22 \u00b7 AI assistant</small></div></div>' +
    // "Ask Tello" opens her chat on title22.app/tello, which talks to visitors
    // with no account (2026-09-29, the owner: let people ask before signing up).
    '<p></p><div class="tlo-row"><button type="button" class="tlo-play">Play again</button><a class="tlo-open" href="' + ASK + '">Ask Tello a question</a></div>' +
    '<div class="tlo-row" style="margin-top:.5rem"><a class="tlo-trial" href="' + APP + '">Start the 30-day free trial</a></div>' +
    '<div class="tlo-note" style="margin-top:.5rem">No account needed to ask.</div>' +
    '<div class="tlo-note">AI voice. Tello never gives medical or dosage advice.</div>' +
    // One Tello (decided 2026-11-12): the place decides the job, no chooser.
    // A discreet owner path only — small text link, not a button.
    '<a class="tlo-owner" href="https://title22.app/tello">I\'m the owner</a>';
  card.querySelector('p').textContent = LINES[key];
  document.body.appendChild(card); document.body.appendChild(hi); document.body.appendChild(fab);
  function openCard() { hideHi(); fab.classList.remove('tlo-arrive'); card.classList.add('show'); speak(key, null); }
  fab.addEventListener('click', openCard);
  hi.addEventListener('click', openCard);
  card.querySelector('.tlo-play').addEventListener('click', function () { speak(key, null); });
  card.querySelector('.tlo-x').addEventListener('click', function () { card.classList.remove('show'); stopAll(); current = null; });

  // "Tello explains" buttons on cards: <button class="tlo-say" data-tello="tile-staff">
  document.querySelectorAll('[data-tello]').forEach(function (b) {
    var k = b.getAttribute('data-tello'); if (!LINES[k]) return;
    var cap = document.createElement('div'); cap.className = 'tlo-capt'; cap.textContent = LINES[k];
    b.insertAdjacentElement('afterend', cap);
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); cap.classList.add('show'); speak(k, b); });
  });
})();

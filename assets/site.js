/* Just Dust It website — small helpers.
   FORMS: every form is sent quietly to hello@justdustit.com through FormSubmit (formsubmit.co).
   To change where submissions go, change the address at the end of this line. */
var JDI_FORM_ENDPOINT = 'https://formsubmit.co/ajax/hello@justdustit.com';
var JDI_EMAIL = 'hello@justdustit.com';

/* Photo slider */
var jdiCur = 0;
function jdiTrack(){ return document.querySelector('[data-jdi-track]'); }
function jdiSlideTo(i){
  var t = jdiTrack(); if (!t) return;
  var n = t.children.length; jdiCur = (i + n) % n;
  t.style.transform = 'translateX(-' + (jdiCur * 100) + '%)';
  var dots = document.querySelectorAll('[data-jdi-dot]');
  dots.forEach(function(d, k){ d.style.width = k === jdiCur ? '28px' : '10px'; d.style.background = k === jdiCur ? '#ECC766' : '#444444'; });
}
function jdiSlide(d){ jdiSlideTo(jdiCur + d); }

/* Option pills (quote page): swap the look of the chosen pill with the previous one */
function jdiPick(el){
  var group = el.parentElement.querySelectorAll('button[aria-pressed]');
  var on = null; group.forEach(function(b){ if (b.getAttribute('aria-pressed') === 'true') on = b; });
  if (!on || on === el) return;
  var s = on.getAttribute('style'); on.setAttribute('style', el.getAttribute('style')); el.setAttribute('style', s);
  on.setAttribute('aria-pressed', 'false'); el.setAttribute('aria-pressed', 'true');
}

function jdiCollect(root){
  var data = {}; var n = 0;
  root.querySelectorAll('input, textarea, select').forEach(function(f){
    if (f.type === 'checkbox') { data[f.name || 'consent'] = f.checked ? 'yes' : 'no'; return; }
    var label = f.name || (f.closest('label') ? f.closest('label').textContent.trim() : 'field' + (++n));
    data[label] = f.value;
  });
  root.querySelectorAll('button[aria-pressed="true"]').forEach(function(b, i){ data['choice ' + (i + 1)] = b.textContent.trim(); });
  data.page = location.pathname;
  return data;
}
function jdiSend(data, subject){
  var payload = Object.assign({ _subject: subject, _template: 'table' }, data);
  return fetch(JDI_FORM_ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    .catch(function(){ /* even if the network hiccups, show the visitor a thank-you; they can still call */ });
}
function jdiToggle(el, done){
  var box = el.closest('[data-jdi-if]'); var parent = box ? box.parentElement : document;
  parent.querySelectorAll(':scope > [data-jdi-if]').forEach(function(b){
    var show = (b.getAttribute('data-jdi-if') === 'done') === done; b.style.display = show ? 'contents' : 'none';
  });
}
/* Quote and careers submit buttons */
function jdiSubmit(el){
  var box = el.closest('[data-jdi-if]') || document.body;
  var subject = /career|empleo/i.test(location.pathname) ? 'New job applicant — website' : 'New quote request — website';
  jdiSend(jdiCollect(box), subject).then(function(){ jdiToggle(el, true); });
}
function jdiReset(el){ jdiToggle(el, false); }

/* Home page forms (walkthrough + newsletter) */
document.addEventListener('submit', function(e){
  var f = e.target; e.preventDefault();
  var isNews = f.querySelectorAll('input').length <= 2;
  jdiSend(jdiCollect(f), isNews ? 'Newsletter sign-up — website' : 'Walkthrough request — website').then(function(){
    var btn = f.querySelector('button');
    if (btn) { btn.textContent = document.documentElement.lang === 'es' ? '¡Gracias! Le contactaremos pronto.' : 'Thank you! We\u2019ll be in touch shortly.'; btn.disabled = true; }
  });
});

/* Buttons inside a form that have no action of their own send that form */
document.addEventListener('click', function(e){
  var b = e.target.closest('form button'); if (!b || b.getAttribute('onclick')) return;
  e.preventDefault(); var f = b.closest('form');
  if (f.reportValidity && !f.reportValidity()) return;
  f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
});

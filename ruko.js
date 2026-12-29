// js/checks.js and js/links.js are unchanged copies from github.com/Saksham576/ruko
import { check } from './js/checks.js';
const EXAMPLES = [
  ['Digital arrest', 'This is Inspector Sharma, Mumbai Police Crime Branch. A parcel in your name has drugs. You are under digital arrest. Stay on the video call and do not tell anyone.'],
  ['Refund by QR', 'Sir aapka refund ₹4,999 aa gaya hai, QR scan karke UPI PIN daliye, paise aa jayenge'],
  ['बिजली बिल', 'बिजली बिल अपडेट नहीं है, आज रात कनेक्शन काट दिया जाएगा। तुरंत 9876543210 पर कॉल करें'],
  ['An ordinary bill', 'Your electricity bill of ₹1,830 is due on 5 January. Pay in the BESCOM app or at any counter.'],
];
const box = document.getElementById('ruko-text'), out = document.getElementById('ruko-out');
const add = (to, tag, text) => { const n = document.createElement(tag); n.textContent = text; to.append(n); return n; };
function run() {
  const r = check(box.value);
  out.replaceChildren();
  out.dataset.v = r.verdict ?? '';
  if (!r.ok) return add(out, 'p', r.reason);
  add(out, 'h3', r.headline);
  if (r.caution) add(out, 'p', r.caution);
  const list = add(out, 'ul', '');
  for (const f of r.findings) {
    const li = add(list, 'li', '');
    add(li, 'b', f.title);
    for (const m of f.matched ?? []) { add(li, 'mark', m); li.append(' '); }
    add(li, 'p', f.why);
  }
}
for (const [name, text] of EXAMPLES) {
  const b = add(document.getElementById('ruko-eg'), 'button', name);
  b.type = 'button';
  b.addEventListener('click', () => { box.value = text; run(); });
}
document.getElementById('ruko-form').addEventListener('submit', e => { e.preventDefault(); run(); });
box.value = EXAMPLES[0][1];
run();

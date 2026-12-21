// Loader
window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hide'), 1200));

// Nav
const nav = document.getElementById('nav'), menu = document.getElementById('menu');
window.addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 60));
document.getElementById('menuBtn').onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('open'));

// Countdown to 6 March 2027, 10:00 AM IST
const target = new Date('2027-03-06T10:00:00+05:30').getTime();
const pad = n => String(n).padStart(2, '0');
function tick() {
  let diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 864e5); diff %= 864e5;
  const h = Math.floor(diff / 36e5); diff %= 36e5;
  const m = Math.floor(diff / 6e4), s = Math.floor(diff % 6e4 / 1e3);
  document.getElementById('d').textContent = pad(d);
  document.getElementById('h').textContent = pad(h);
  document.getElementById('m').textContent = pad(m);
  document.getElementById('s').textContent = pad(s);
}
tick(); setInterval(tick, 1000);

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.12 + 's';
  io.observe(el);
});

// Lightbox
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
document.querySelectorAll('.gallery figure').forEach(f => f.onclick = () => {
  if (f.classList.contains('noimg')) return;
  lbImg.src = f.dataset.src; lb.classList.add('open');
});
lb.onclick = () => lb.classList.remove('open');

// Falling petals
const cv = document.getElementById('petals'), ctx = cv.getContext('2d');
let W, H, petals = [];
function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
resize(); addEventListener('resize', resize);
const colors = ['#f4b6c2', '#f9d5a7', '#e8cf8a', '#f7a8b8'];
function mk(initial) {
  return { x: Math.random() * W, y: initial ? Math.random() * H : -20, r: 5 + Math.random() * 7,
    vy: .6 + Math.random() * 1.1, vx: -.4 + Math.random() * .8, a: Math.random() * 6.28,
    va: (Math.random() - .5) * .04, c: colors[Math.floor(Math.random() * colors.length)], o: .35 + Math.random() * .4 };
}
const count = innerWidth < 700 ? 14 : 28;
for (let i = 0; i < count; i++) petals.push(mk(true));
(function loop() {
  ctx.clearRect(0, 0, W, H);
  petals.forEach((p, i) => {
    p.y += p.vy; p.x += p.vx + Math.sin(p.y / 40) * .5; p.a += p.va;
    if (p.y > H + 20) petals[i] = mk(false);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = p.o; ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r / 2, 0, 0, 6.28); ctx.fill(); ctx.restore();
  });
  requestAnimationFrame(loop);
})();

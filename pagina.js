(() => {
const H = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* chegada: a linha risca o telhado, ela aparece. Nunca trava a rolagem e nunca passa de 2,4 s */
const im = $('.abre img'), minimo = new Promise(r => setTimeout(r, 1000)), foto = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
Promise.race([Promise.all([minimo, foto]), new Promise(r => setTimeout(r, 2400))]).then(() => H.classList.remove('chega'));

/* as outras fotos so vem depois da abertura: no primeiro toque ou rolagem, ou logo que a pagina termina de carregar */
const vem = () => $$('[data-src]').forEach(i => { if (!i.getAttribute('src')) i.src = i.dataset.src; i.removeAttribute('data-src'); });
['scroll', 'pointerdown', 'touchstart', 'keydown'].forEach(e => addEventListener(e, vem, { once: true, passive: true }));
addEventListener('load', () => setTimeout(vem, 900));

/* uma vez so, quando chega na tela */
const ve = (s, t) => { const o = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); o.unobserve(x.target); } }), { threshold: t }); $$(s).forEach(e => o.observe(e)); };
ve('.guia li', .16); ve('.cenas li', .2); ve('.pares li', .3); ve('.fecho', .3);

/* as frases acendem com a rolagem */
let V = innerHeight; const fr = $$('.le').map(e => { e.innerHTML = e.textContent.trim().split(/\s+/).map(p => `<span>${p}</span>`).join(' '); return { e, s: [...e.children], n: -1, t: 0, h: 1 }; });
function mede() { V = innerHeight; fr.forEach(f => { const r = f.e.getBoundingClientRect(); f.t = r.top + scrollY; f.h = r.height; }); passo(); }
function passo() { const y = scrollY; for (const f of fr) { const k = calmo ? f.s.length : Math.round(Math.max(0, Math.min(1, (y + V * .82 - f.t) / (f.h + V * .22))) * f.s.length); if (k !== f.n) { f.s.forEach((s, i) => s.classList.toggle('on', i < k)); f.n = k; } } }
let ped = 0; addEventListener('scroll', () => { if (!ped) { ped = 1; requestAnimationFrame(() => { ped = 0; passo(); }); } }, { passive: true });
new ResizeObserver(mede).observe(document.body); addEventListener('load', mede);
})();

const get = s => document.querySelector(s);
const getAll = s => document.querySelectorAll(s);

/* ── STYLE ── */
document.head.innerHTML += `<style>
  @keyframes f  { to { opacity:1; transform:translateY(0) }}
  @keyframes b  { 50% { border-color:transparent }}
  @keyframes fl { 50% { transform:translateY(-12px) }}
  .navbar a { opacity:0; transform:translateY(-10px); position:relative; transition:.3s }
  .navbar a::after { content:''; position:absolute; left:0; bottom:-5px; width:0; height:2px; background:#0ef; transition:.3s }
  .navbar a:hover::after, .navbar a.active::after { width:100% }
  .navbar a:hover { color:#0ef }
  .porto-card { opacity:0; transform:translateY(30px); transition:opacity .6s,transform .6s }
  .porto-card.visible { opacity:1; transform:translateY(0) }
  .skill-card { opacity:0; transform:translateY(30px); transition:opacity .5s,transform .5s }
  .skill-card.visible { opacity:1; transform:translateY(0) }
  .skill-card:hover { transform:translateY(-6px) scale(1.04); box-shadow:0 8px 24px rgba(0,239,255,.2) }
</style>`;

/* ── NAVBAR ── */
getAll(".navbar a").forEach((a, i) => {
  setTimeout(() => a.style.animation = "f .6s forwards", 200 + i * 120);
  a.onclick = () => (getAll(".navbar a").forEach(x => x.classList.remove("active")), a.classList.add("active"));
});

/* ── SCROLL ── */
onscroll = () => get(".header").style.background = scrollY > 50 ? "rgba(0,0,0,.85)" : "rgba(0,0,0,.6)";

/* ── TYPEWRITER NAMA ── */
const type = (el, text, speed) => { if(!el) return; el.textContent = ""; el.style.cssText = "border-right:3px solid #0ef"; el.style.animation = "b .7s infinite"; [...text].forEach((c,i) => setTimeout(() => { el.textContent += c; if(i == text.length-1) el.style.cssText += "border:none;animation:none"; }, i*speed)); };

type(get("h1"), "FIRZA", 150);
setTimeout(() => type(get("h2"), "REVADIANTO", 100), 1000);

/* ── SKILL ── */
const K = 2 * Math.PI * 50;
getAll(".fill").forEach(e => { e.style.strokeDasharray = K; e.style.strokeDashoffset = K; });

const skillSec = document.getElementById("skill");
if(skillSec) new IntersectionObserver(([e], o) => {
  if(!e.isIntersecting) return;
  getAll(".skill-card").forEach((c,i) => setTimeout(() => c.classList.add("visible"), i*120)); // Kartu muncul bertahap
  getAll(".fill").forEach((e,i) => setTimeout(() => { e.style.transition = "stroke-dashoffset 1.5s ease"; e.style.strokeDashoffset = K - (e.getAttribute("data-persen")/100)*K; }, i*120)); // Lingkaran terisi
  o.disconnect();
}, {threshold:.2}).observe(skillSec);

/* ── PORTFOLIO ── */
const porto = document.getElementById("portfolio");
if(porto) new IntersectionObserver(([e], o) => {
  if(!e.isIntersecting) return;
  getAll(".porto-card").forEach((c,i) => setTimeout(() => c.classList.add("visible"), i*130));
  o.disconnect();
}, {threshold:.15}).observe(porto);

getAll(".porto-card").forEach(card => {
  const sh = Object.assign(document.createElement("div"), { style:"position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(circle 100px at var(--mx,50%) var(--my,50%),rgba(255,255,255,.07),transparent 70%)" });
  card.appendChild(sh);
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    card.style.cssText = `transition:transform .1s ease;transform:translateY(-8px) scale(1.02) rotateX(${((e.clientY-r.top)/r.height-.5)*-12}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg)`;
    sh.style.setProperty("--mx", (e.clientX-r.left)/r.width*100+"%");
    sh.style.setProperty("--my", (e.clientY-r.top)/r.height*100+"%");
    sh.style.opacity = "1";
  });
  card.addEventListener("mouseleave", () => { card.style.cssText = "transition:transform .5s cubic-bezier(.23,1,.32,1);transform:none"; sh.style.opacity = "0"; });
});
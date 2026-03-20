import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════
   SAHELI ROY — Backend Developer & Innovator
   Premium Glassmorphism · Enterprise AI Theme
   Vercel-ready single-file React + Vite
═══════════════════════════════════════════════════════ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap');

*{margin:0;padding:0;box-sizing:border-box;}
:root{
  --bg1:#0F172A;--bg2:#1E293B;--bg3:#162032;
  --p:#1E3A8A;--b:#06B6D4;--pb:#3B82F6;
  --glass:rgba(255,255,255,0.05);--border:rgba(255,255,255,0.1);
  --border2:rgba(255,255,255,0.06);
  --text:#E2E8F0;--muted:#94A3B8;--bright:#F1F5F9;
  --glow:rgba(6,182,212,0.15);
}
html{scroll-behavior:smooth;}
body{
  background:linear-gradient(135deg,var(--bg1) 0%,var(--bg2) 50%,#1a1040 100%);
  min-height:100vh;color:var(--text);
  font-family:'Inter',sans-serif;overflow-x:hidden;
}
body::before{
  content:'';position:fixed;inset:0;
  background:radial-gradient(ellipse 80% 50% at 20% 20%,rgba(30,58,138,0.2),transparent),
             radial-gradient(ellipse 60% 40% at 80% 80%,rgba(6,182,212,0.08),transparent);
  pointer-events:none;z-index:0;
}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-thumb{background:linear-gradient(var(--p),var(--b));border-radius:99px;}

/* KEYFRAMES */
@keyframes fadeUp{from{opacity:0;transform:translateY(40px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideLeft{from{opacity:0;transform:translateX(-40px);}to{opacity:1;transform:translateX(0);}}
@keyframes slideRight{from{opacity:0;transform:translateX(40px);}to{opacity:1;transform:translateX(0);}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
@keyframes pulse{0%,100%{opacity:0.6;}50%{opacity:1;}}
@keyframes spin{to{transform:rotate(360deg);}}
@keyframes barFill{from{width:0;}to{width:var(--w);}}
@keyframes loaderOut{0%{opacity:1;}100%{opacity:0;pointer-events:none;}}
@keyframes loaderBar{from{width:0%;}to{width:100%;}}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
@keyframes gradientMove{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}
@keyframes scanLine{0%{top:-2px;}100%{top:100%;}}

/* LOADER */
.ld{position:fixed;inset:0;background:var(--bg1);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;}
.ld.out{animation:loaderOut 0.5s 0.1s forwards;}
.ld-title{font-family:'Poppins',sans-serif;font-weight:700;font-size:1.8rem;letter-spacing:0.05em;color:var(--bright);}
.ld-title span{background:linear-gradient(135deg,var(--pb),var(--b));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.ld-track{width:180px;height:2px;background:rgba(255,255,255,0.08);border-radius:99px;overflow:hidden;}
.ld-fill{height:100%;background:linear-gradient(90deg,var(--p),var(--b));animation:loaderBar 1.6s ease forwards;}
.ld-sub{font-size:0.7rem;color:var(--muted);letter-spacing:0.2em;text-transform:uppercase;font-family:'Inter',sans-serif;}

/* SCAN LINE */
.scan{position:fixed;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(6,182,212,0.2),transparent);z-index:50;pointer-events:none;animation:scanLine 10s linear infinite;}

/* NAV */
nav{position:fixed;top:0;left:0;right:0;z-index:100;transition:all 0.4s;}
nav.scrolled{
  background:rgba(15,23,42,0.85);
  backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);
  border-bottom:1px solid var(--border2);
  box-shadow:0 4px 30px rgba(0,0,0,0.3);
}
.nav-in{max-width:1200px;margin:0 auto;padding:18px 48px;display:flex;align-items:center;justify-content:space-between;}
.nav-brand{font-family:'Poppins',sans-serif;font-weight:700;font-size:1.1rem;color:var(--bright);cursor:pointer;letter-spacing:-0.01em;}
.nav-brand span{background:linear-gradient(135deg,var(--pb),var(--b));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.nav-links{display:flex;gap:32px;list-style:none;}
.nav-links a{text-decoration:none;color:var(--muted);font-size:0.82rem;font-weight:500;letter-spacing:0.02em;transition:color 0.3s;}
.nav-links a:hover{color:var(--bright);}
.nav-pill{
  background:linear-gradient(135deg,var(--p),var(--pb));
  color:white;border:none;padding:9px 22px;border-radius:8px;
  font-size:0.8rem;font-weight:600;cursor:pointer;
  font-family:'Inter',sans-serif;letter-spacing:0.02em;
  transition:all 0.3s;
}
.nav-pill:hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(30,58,138,0.4);}

/* SECTION */
section{position:relative;z-index:2;}
.wrap{max-width:1200px;margin:0 auto;padding:0 48px;}
.sec-pad{padding:96px 0;}
.tag{
  display:inline-flex;align-items:center;gap:6px;
  font-size:0.7rem;font-weight:600;letter-spacing:0.2em;
  text-transform:uppercase;color:var(--b);margin-bottom:12px;
}
.tag::before{content:'';width:20px;height:1px;background:var(--b);}
.sec-h{font-family:'Poppins',sans-serif;font-size:clamp(1.8rem,4vw,2.8rem);font-weight:700;letter-spacing:-0.02em;line-height:1.15;margin-bottom:12px;}
.sec-h .g{background:linear-gradient(135deg,var(--pb),var(--b));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.sec-sub{color:var(--muted);font-size:0.95rem;line-height:1.7;font-weight:300;max-width:560px;}

/* GLASS CARD */
.glass{
  background:var(--glass);
  border:1px solid var(--border);
  border-radius:16px;
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  transition:all 0.35s cubic-bezier(0.25,1,0.5,1);
}
.glass:hover{border-color:rgba(6,182,212,0.25);box-shadow:0 8px 40px rgba(6,182,212,0.08);transform:translateY(-4px);}

/* REVEAL */
.rv{opacity:0;transform:translateY(32px);transition:opacity 0.7s ease,transform 0.7s ease;}
.rv.in{opacity:1;transform:none;}
.rl{opacity:0;transform:translateX(-32px);transition:opacity 0.7s ease,transform 0.7s ease;}
.rl.in{opacity:1;transform:none;}
.rr{opacity:0;transform:translateX(32px);transition:opacity 0.7s ease,transform 0.7s ease;}
.rr.in{opacity:1;transform:none;}
.d1{transition-delay:0.1s!important;}.d2{transition-delay:0.2s!important;}
.d3{transition-delay:0.3s!important;}.d4{transition-delay:0.4s!important;}
.d5{transition-delay:0.5s!important;}

/* ── HERO ── */
.hero{min-height:100vh;display:flex;align-items:center;padding-top:80px;overflow:hidden;}
.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;width:100%;}
.hero-eyebrow{display:flex;align-items:center;gap:10px;margin-bottom:20px;}
.eyebrow-dot{width:8px;height:8px;background:var(--b);border-radius:50%;animation:pulse 2s infinite;}
.eyebrow-line{width:36px;height:1px;background:linear-gradient(90deg,var(--b),transparent);}
.eyebrow-txt{font-size:0.72rem;color:var(--b);letter-spacing:0.2em;text-transform:uppercase;font-weight:600;}
.hero-h1{font-family:'Poppins',sans-serif;font-size:clamp(2.2rem,5vw,3.8rem);font-weight:800;line-height:1.05;letter-spacing:-0.02em;margin-bottom:10px;color:var(--bright);}
.hero-role{font-family:'Poppins',sans-serif;font-size:clamp(1rem,2vw,1.4rem);font-weight:500;margin-bottom:20px;}
.hero-role .typed{color:var(--b);}
.hero-tag{color:var(--muted);font-size:0.95rem;line-height:1.7;margin-bottom:36px;font-weight:300;max-width:460px;}
.hero-btns{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:48px;}
.btn-solid{
  background:linear-gradient(135deg,var(--p),var(--pb));
  color:white;border:none;padding:13px 28px;border-radius:10px;
  font-size:0.875rem;font-weight:600;cursor:pointer;
  font-family:'Inter',sans-serif;transition:all 0.3s;
}
.btn-solid:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(30,58,138,0.4);}
.btn-ghost{
  background:transparent;color:var(--text);
  border:1px solid var(--border);padding:13px 28px;border-radius:10px;
  font-size:0.875rem;font-weight:500;cursor:pointer;
  font-family:'Inter',sans-serif;transition:all 0.3s;
  backdrop-filter:blur(10px);
}
.btn-ghost:hover{border-color:var(--b);color:var(--b);transform:translateY(-2px);}
.hero-stats{display:flex;gap:28px;}
.hstat{border-left:2px solid rgba(6,182,212,0.3);padding-left:16px;}
.hstat-n{font-family:'Poppins',sans-serif;font-weight:700;font-size:1.5rem;background:linear-gradient(135deg,var(--pb),var(--b));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hstat-l{font-size:0.72rem;color:var(--muted);margin-top:2px;letter-spacing:0.05em;}

/* hero right — architecture visual */
.hero-visual{position:relative;display:flex;align-items:center;justify-content:center;}
.hv-card{
  background:rgba(255,255,255,0.04);border:1px solid var(--border);
  border-radius:20px;backdrop-filter:blur(20px);
  padding:28px;width:100%;max-width:400px;
  animation:float 6s ease-in-out infinite;
}
.hv-header{display:flex;align-items:center;gap:10px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border2);}
.hv-dots{display:flex;gap:5px;}
.hv-dot{width:9px;height:9px;border-radius:50%;}
.hv-title{font-size:0.72rem;color:var(--muted);font-family:'Inter',sans-serif;letter-spacing:0.05em;margin-left:auto;}
.hv-lines{display:flex;flex-direction:column;gap:10px;}
.hv-line{display:flex;align-items:center;gap:10px;}
.hv-icon{width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;}
.hv-bar-wrap{flex:1;height:6px;background:rgba(255,255,255,0.06);border-radius:99px;overflow:hidden;}
.hv-bar{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--p),var(--b));}
.hv-pct{font-size:0.68rem;color:var(--muted);font-family:'Inter',sans-serif;min-width:28px;text-align:right;}
.hv-badge{
  margin-top:18px;padding:10px 14px;
  background:rgba(6,182,212,0.08);border:1px solid rgba(6,182,212,0.15);
  border-radius:10px;display:flex;align-items:center;gap:8px;
}
.hv-badge-dot{width:6px;height:6px;background:#22c55e;border-radius:50%;animation:pulse 1.5s infinite;}
.hv-badge-txt{font-size:0.72rem;color:var(--b);font-weight:500;}

/* ── ABOUT ── */
.about-grid{display:grid;grid-template-columns:5fr 7fr;gap:64px;align-items:start;}
.about-pillars{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px;}
.pillar{padding:18px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border2);transition:all 0.3s;}
.pillar:hover{border-color:rgba(6,182,212,0.2);background:rgba(6,182,212,0.04);}
.pillar-icon{font-size:1.3rem;margin-bottom:8px;}
.pillar-t{font-weight:600;font-size:0.85rem;margin-bottom:4px;color:var(--bright);}
.pillar-d{font-size:0.75rem;color:var(--muted);line-height:1.5;}
.about-right{}
.about-p{color:var(--muted);font-size:0.95rem;line-height:1.8;margin-bottom:14px;font-weight:300;}
.about-p strong{color:var(--text);}
.about-highlights{display:flex;flex-direction:column;gap:10px;margin-top:24px;}
.hl-row{display:flex;align-items:center;gap:12px;padding:12px 16px;background:rgba(255,255,255,0.03);border:1px solid var(--border2);border-radius:10px;}
.hl-icon{width:32px;height:32px;background:rgba(30,58,138,0.3);border:1px solid rgba(59,130,246,0.2);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.9rem;flex-shrink:0;}
.hl-txt{font-size:0.85rem;color:var(--text);font-weight:400;}

/* ── SKILLS ── */
.skills-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.skill-group{padding:28px;border-radius:16px;}
.sg-head{display:flex;align-items:center;gap:10px;margin-bottom:22px;padding-bottom:14px;border-bottom:1px solid var(--border2);}
.sg-icon{width:32px;height:32px;background:rgba(6,182,212,0.1);border:1px solid rgba(6,182,212,0.15);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.9rem;}
.sg-title{font-weight:600;font-size:0.85rem;color:var(--bright);letter-spacing:0.03em;}
.skill-item{margin-bottom:18px;}
.skill-item:last-child{margin-bottom:0;}
.skill-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;}
.skill-name{font-size:0.85rem;font-weight:500;color:var(--text);display:flex;align-items:center;gap:8px;}
.skill-emoji{font-size:1rem;}
.skill-pct{font-size:0.72rem;color:var(--b);font-weight:600;}
.skill-track{height:4px;background:rgba(255,255,255,0.06);border-radius:99px;overflow:hidden;}
.skill-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--p),var(--b));transition:width 1.4s cubic-bezier(0.25,1,0.5,1);}

/* ── PROJECTS ── */
.proj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
.proj-card{padding:0;border-radius:16px;overflow:hidden;cursor:default;}
.proj-card:hover{transform:translateY(-6px);box-shadow:0 20px 60px rgba(6,182,212,0.1);}
.proj-top{height:160px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;}
.proj-top-inner{position:relative;z-index:2;text-align:center;}
.proj-emoji{font-size:3rem;transition:transform 0.4s;}
.proj-card:hover .proj-emoji{transform:scale(1.15);}
.proj-type{font-size:0.62rem;color:var(--b);font-weight:600;letter-spacing:0.15em;text-transform:uppercase;margin-top:6px;display:block;}
.proj-body{padding:20px;}
.proj-num{font-size:0.65rem;color:var(--muted);margin-bottom:6px;font-family:'Inter',sans-serif;letter-spacing:0.08em;}
.proj-title{font-family:'Poppins',sans-serif;font-weight:700;font-size:1.05rem;margin-bottom:8px;color:var(--bright);}
.proj-desc{font-size:0.82rem;color:var(--muted);line-height:1.6;margin-bottom:14px;font-weight:300;}
.proj-tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;}
.ptag{font-size:0.62rem;background:rgba(30,58,138,0.2);border:1px solid rgba(59,130,246,0.2);color:#93C5FD;padding:3px 9px;border-radius:5px;font-weight:500;letter-spacing:0.04em;}
.proj-actions{display:flex;gap:8px;}
.pa{flex:1;padding:8px;border-radius:8px;font-size:0.75rem;font-weight:500;text-align:center;cursor:pointer;text-decoration:none;transition:all 0.3s;font-family:'Inter',sans-serif;}
.pa-out{background:transparent;border:1px solid var(--border);color:var(--muted);}
.pa-out:hover{border-color:var(--b);color:var(--b);}
.pa-fill{background:linear-gradient(135deg,var(--p),var(--pb));border:none;color:white;}
.pa-fill:hover{opacity:0.85;}

/* ── TIMELINE ── */
.tl{position:relative;padding-left:32px;}
.tl::before{content:'';position:absolute;left:0;top:10px;bottom:0;width:1px;background:linear-gradient(180deg,var(--b),rgba(30,58,138,0.4),transparent);}
.tl-item{position:relative;margin-bottom:36px;}
.tl-item::before{
  content:'';position:absolute;left:-36px;top:8px;
  width:10px;height:10px;border-radius:50%;
  background:linear-gradient(135deg,var(--p),var(--b));
  box-shadow:0 0 14px rgba(6,182,212,0.4);
}
.tl-card{padding:20px;border-radius:12px;}
.tl-year{font-size:0.65rem;color:var(--b);letter-spacing:0.18em;text-transform:uppercase;font-weight:600;margin-bottom:6px;}
.tl-title{font-weight:600;font-size:0.95rem;color:var(--bright);margin-bottom:5px;}
.tl-desc{font-size:0.82rem;color:var(--muted);line-height:1.6;font-weight:300;}
.tl-badge{display:inline-block;font-size:0.6rem;background:rgba(6,182,212,0.08);border:1px solid rgba(6,182,212,0.15);color:var(--b);padding:2px 9px;border-radius:4px;margin-top:8px;font-weight:600;letter-spacing:0.08em;}

/* ── CONTACT ── */
.contact-grid{display:grid;grid-template-columns:5fr 7fr;gap:64px;align-items:start;}
.contact-left h3{font-family:'Poppins',sans-serif;font-size:1.7rem;font-weight:700;line-height:1.3;margin-bottom:16px;color:var(--bright);}
.contact-left h3 span{background:linear-gradient(135deg,var(--pb),var(--b));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.contact-left p{color:var(--muted);font-size:0.9rem;line-height:1.7;font-weight:300;margin-bottom:28px;}
.cinfo{display:flex;flex-direction:column;gap:10px;margin-bottom:28px;}
.ci-row{display:flex;align-items:center;gap:10px;font-size:0.85rem;color:var(--muted);}
.ci-icon{width:32px;height:32px;background:rgba(255,255,255,0.04);border:1px solid var(--border2);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.85rem;flex-shrink:0;}
.socials{display:flex;gap:10px;}
.soc{display:flex;align-items:center;gap:7px;background:rgba(255,255,255,0.04);border:1px solid var(--border);border-radius:8px;padding:9px 16px;color:var(--muted);font-size:0.8rem;text-decoration:none;transition:all 0.3s;cursor:pointer;}
.soc:hover{border-color:var(--b);color:var(--b);background:rgba(6,182,212,0.05);transform:translateY(-2px);}
.form-card{background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:16px;padding:32px;backdrop-filter:blur(20px);}
.fg{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;}
.fg label{font-size:0.7rem;color:var(--muted);letter-spacing:0.1em;text-transform:uppercase;font-weight:500;}
.fi{background:rgba(255,255,255,0.04);border:1px solid var(--border2);border-radius:8px;padding:12px 16px;color:var(--bright);font-size:0.875rem;font-family:'Inter',sans-serif;outline:none;transition:border-color 0.3s;resize:none;width:100%;}
.fi:focus{border-color:rgba(6,182,212,0.4);background:rgba(6,182,212,0.03);}
.fi::placeholder{color:var(--muted);}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.fsub{width:100%;background:linear-gradient(135deg,var(--p),var(--pb));color:white;border:none;padding:13px;border-radius:8px;font-size:0.875rem;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.3s;margin-top:4px;}
.fsub:hover{opacity:0.88;transform:translateY(-1px);box-shadow:0 8px 24px rgba(30,58,138,0.3);}
.success-box{text-align:center;padding:32px;}
.success-box h3{font-family:'Poppins',sans-serif;font-weight:700;margin:12px 0 6px;font-size:1.1rem;}
.success-box p{color:var(--muted);font-size:0.85rem;}

/* FOOTER */
footer{border-top:1px solid var(--border2);padding:24px 48px;display:flex;align-items:center;justify-content:space-between;position:relative;z-index:2;max-width:1200px;margin:0 auto;}
.footer-brand{font-family:'Poppins',sans-serif;font-weight:700;font-size:0.9rem;color:var(--bright);}
.footer-brand span{background:linear-gradient(135deg,var(--pb),var(--b));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.footer-copy{font-size:0.72rem;color:var(--muted);}

@media(max-width:960px){
  .hero-grid,.about-grid,.contact-grid{grid-template-columns:1fr;gap:40px;}
  .hero-visual{display:none;}
  .proj-grid{grid-template-columns:1fr;}
  .skills-grid{grid-template-columns:1fr;}
  .form-row{grid-template-columns:1fr;}
  .nav-links{display:none;}
  .nav-in{padding:16px 24px;}
  .wrap{padding:0 24px;}
  footer{padding:20px 24px;flex-direction:column;gap:8px;text-align:center;}
}
`;

// ── LOADER ────────────────────────────────────────
function Loader({ onDone }) {
  const [done, setDone] = useState(false);
  const barRef = useRef(null);
  useEffect(() => {
    const t1 = setTimeout(() => { if (barRef.current) barRef.current.style.width = "100%"; }, 60);
    const t2 = setTimeout(() => { setDone(true); setTimeout(onDone, 600); }, 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return (
    <div className={`ld ${done ? "out" : ""}`}>
      <div className="ld-title">Saheli <span>Roy</span></div>
      <div className="ld-track"><div className="ld-fill" ref={barRef} /></div>
      <div className="ld-sub">Loading Portfolio</div>
    </div>
  );
}

// ── TYPED ─────────────────────────────────────────
function Typed({ texts }) {
  const [ti, setTi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  const [d, setD] = useState("");
  useEffect(() => {
    const cur = texts[ti];
    let t;
    if (!del) {
      if (ci < cur.length) t = setTimeout(() => { setD(cur.slice(0, ci + 1)); setCi(ci + 1); }, 55);
      else t = setTimeout(() => setDel(true), 2200);
    } else {
      if (ci > 0) t = setTimeout(() => { setD(cur.slice(0, ci - 1)); setCi(ci - 1); }, 28);
      else { setDel(false); setTi((ti + 1) % texts.length); }
    }
    return () => clearTimeout(t);
  }, [ci, del, ti]);
  return <span className="typed">{d}<span style={{ animation: "blink 1s infinite" }}>|</span></span>;
}

// ── NAV ───────────────────────────────────────────
function Nav() {
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const h = () => setSc(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav className={sc ? "scrolled" : ""}>
      <div className="nav-in">
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Saheli <span>Roy</span>
        </div>
        <ul className="nav-links">
          {["about", "skills", "projects", "timeline", "contact"].map(s => (
            <li key={s}><a href={`#${s}`} onClick={e => { e.preventDefault(); go(s); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
          ))}
        </ul>
        <button className="nav-pill" onClick={() => go("contact")}>Let's Connect</button>
      </div>
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────
function Hero() {
  const skillBars = [
    { icon: "🐍", name: "Python", pct: 92, color: "#3B82F6" },
    { icon: "⚡", name: "FastAPI", pct: 88, color: "#06B6D4" },
    { icon: "☕", name: "Java", pct: 82, color: "#8B5CF6" },
    { icon: "🍃", name: "Spring", pct: 79, color: "#10B981" },
  ];
  return (
    <section className="hero" id="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <div className="eyebrow-dot" />
              <div className="eyebrow-line" />
              <span className="eyebrow-txt">Available for opportunities</span>
            </div>
            <h1 className="hero-h1">Hi, I'm<br />Saheli Roy</h1>
            <p className="hero-role">
              <Typed texts={["Backend Developer.", "System Architect.", "API Engineer.", "Startup Founder.", "Innovator."]} />
            </p>
            <p className="hero-tag">
              Building scalable systems and intelligent backend solutions that power real-world applications with performance and precision.
            </p>
            <div className="hero-btns">
              <button className="btn-solid" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                View Projects →
              </button>
              <button className="btn-ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Contact Me
              </button>
            </div>
            <div className="hero-stats">
              {[["3+", "Projects Built"], ["2+", "Years Coding"], ["1", "Startup Founded"]].map(([n, l]) => (
                <div className="hstat" key={l}>
                  <div className="hstat-n">{n}</div>
                  <div className="hstat-l">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hv-card">
              <div className="hv-header">
                <div className="hv-dots">
                  <div className="hv-dot" style={{ background: "#ff5f57" }} />
                  <div className="hv-dot" style={{ background: "#ffbd2e" }} />
                  <div className="hv-dot" style={{ background: "#28c840" }} />
                </div>
                <span className="hv-title">backend_stack.config</span>
              </div>
              <div className="hv-lines">
                {skillBars.map(s => (
                  <div className="hv-line" key={s.name}>
                    <div className="hv-icon" style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>{s.icon}</div>
                    <div className="hv-bar-wrap">
                      <div className="hv-bar" style={{ width: `${s.pct}%`, background: `linear-gradient(90deg, ${s.color}88, ${s.color})` }} />
                    </div>
                    <span className="hv-pct">{s.pct}%</span>
                  </div>
                ))}
              </div>
              <div className="hv-badge">
                <div className="hv-badge-dot" />
                <span className="hv-badge-txt">Systems online · All services running</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── ABOUT ─────────────────────────────────────────
function About() {
  return (
    <section className="sec-pad" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="rl">
            <div className="tag">About</div>
            <h2 className="sec-h">Engineered for <span className="g">Scale</span></h2>
            <div className="about-pillars">
              {[
                ["⚡", "Performance", "High-throughput, low-latency systems designed for real-world scale."],
                ["🏗️", "Architecture", "Clean, modular code following SOLID principles and design patterns."],
                ["🔗", "API Design", "RESTful APIs built for reliability, speed, and developer experience."],
                ["🧠", "AI Integration", "Connecting LLMs to production backend infrastructure seamlessly."],
              ].map(([icon, title, desc]) => (
                <div className="pillar" key={title}>
                  <div className="pillar-icon">{icon}</div>
                  <div className="pillar-t">{title}</div>
                  <div className="pillar-d">{desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rr">
            <div className="about-p">I'm <strong>Saheli Roy</strong>, a Backend Developer & Innovator who builds the <strong>invisible infrastructure</strong> that makes great products possible. I specialize in designing <strong>scalable APIs, distributed architectures,</strong> and high-performance backend systems.</div>
            <div className="about-p">My toolkit spans <strong>Python & FastAPI</strong> for AI-powered backends and <strong>Java & Spring Framework</strong> for enterprise-grade systems — bridging the gap between complex technical requirements and clean, maintainable code.</div>
            <div className="about-p">Beyond code, I <strong>founded Lacteo Krafts</strong>, an eco-friendly startup, proving that my innovation mindset extends far beyond software engineering.</div>
            <div className="about-highlights">
              {[
                ["🎯", "Scalable system design with microservices architecture"],
                ["🔒", "Secure API development with JWT authentication"],
                ["📊", "Performance optimization and database query tuning"],
                ["🚀", "CI/CD pipelines and cloud deployment workflows"],
              ].map(([icon, txt]) => (
                <div className="hl-row" key={txt}>
                  <div className="hl-icon">{icon}</div>
                  <span className="hl-txt">{txt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── SKILLS ────────────────────────────────────────
function Skills() {
  const groups = [
    {
      icon: "💻", title: "Backend Languages",
      skills: [
        { emoji: "🐍", name: "Python", pct: 92 },
        { emoji: "☕", name: "Java", pct: 82 },
      ]
    },
    {
      icon: "⚙️", title: "Frameworks & Tools",
      skills: [
        { emoji: "⚡", name: "FastAPI", pct: 88 },
        { emoji: "🍃", name: "Spring Framework", pct: 79 },
      ]
    }
  ];
  return (
    <section className="sec-pad" id="skills" style={{ background: "rgba(255,255,255,0.01)" }}>
      <div className="wrap">
        <div className="rv" style={{ marginBottom: 48 }}>
          <div className="tag">Skills</div>
          <h2 className="sec-h">Technical <span className="g">Stack</span></h2>
          <p className="sec-sub">Languages and frameworks powering production-grade backend systems.</p>
        </div>
        <div className="skills-grid">
          {groups.map((g, gi) => (
            <div className={`skill-group glass rv d${gi + 1}`} key={g.title}>
              <div className="sg-head">
                <div className="sg-icon">{g.icon}</div>
                <span className="sg-title">{g.title}</span>
              </div>
              {g.skills.map(s => (
                <div className="skill-item" key={s.name}>
                  <div className="skill-top">
                    <span className="skill-name"><span className="skill-emoji">{s.emoji}</span>{s.name}</span>
                    <span className="skill-pct">{s.pct}%</span>
                  </div>
                  <div className="skill-track">
                    <div className="skill-fill" data-w={`${s.pct}%`} style={{ width: "0%" }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── PROJECTS ──────────────────────────────────────
function Projects() {
  const projs = [
    {
      num: "01", type: "AI · Backend Platform", emoji: "🤖",
      bg: "linear-gradient(135deg,rgba(30,58,138,0.4),rgba(6,182,212,0.15))",
      title: "ARIA", desc: "AI-powered complaint intelligence system with robust FastAPI backend, fraud detection pipelines, and real-time LLM integration for Union Bank of India.",
      tags: ["Python", "FastAPI", "Claude AI", "PostgreSQL"], demo: "#", gh: "#"
    },
    {
      num: "02", type: "Computer Vision · Backend", emoji: "🎬",
      bg: "linear-gradient(135deg,rgba(6,182,212,0.2),rgba(30,58,138,0.3))",
      title: "3D Video Generator", desc: "Backend processing system for depth estimation and 3D video transformation. Handles heavy compute workloads via optimized async pipelines.",
      tags: ["Python", "OpenCV", "Depth AI", "REST API"], demo: "#", gh: "#"
    },
    {
      num: "03", type: "Startup · Founder", emoji: "🌿",
      bg: "linear-gradient(135deg,rgba(16,185,129,0.15),rgba(30,58,138,0.3))",
      title: "Lacteo Krafts", desc: "Founded and built an eco-friendly handmade products startup. Managed product development, brand, supply chain, and digital presence from the ground up.",
      tags: ["Entrepreneurship", "Product", "Brand", "E-commerce"], demo: "#", gh: null
    }
  ];
  return (
    <section className="sec-pad" id="projects">
      <div className="wrap">
        <div className="rv" style={{ marginBottom: 48 }}>
          <div className="tag">Projects</div>
          <h2 className="sec-h">What I've <span className="g">Built</span></h2>
          <p className="sec-sub">Production projects across AI platforms, computer vision, and startup ventures.</p>
        </div>
        <div className="proj-grid">
          {projs.map((p, i) => (
            <div className={`proj-card glass rv d${i + 1}`} key={p.title}>
              <div className="proj-top" style={{ background: p.bg }}>
                <div className="proj-top-inner">
                  <div className="proj-emoji">{p.emoji}</div>
                  <span className="proj-type">{p.type}</span>
                </div>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,transparent 50%,rgba(15,23,42,0.6))" }} />
              </div>
              <div className="proj-body">
                <div className="proj-num">{p.num}</div>
                <div className="proj-title">{p.title}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-tags">{p.tags.map(t => <span className="ptag" key={t}>{t}</span>)}</div>
                <div className="proj-actions">
                  {p.gh && <a href={p.gh} className="pa pa-out" target="_blank" rel="noreferrer">GitHub ↗</a>}
                  <a href={p.demo} className="pa pa-fill" target="_blank" rel="noreferrer">Live Demo ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── TIMELINE ──────────────────────────────────────
function Timeline() {
  const items = [
    { year: "2023", title: "Started Backend Engineering Journey", desc: "Deep-dived into Python and backend systems. Built first REST APIs, learned async programming, database design, and clean architecture.", badge: "Learning" },
    { year: "2023", title: "Founded Lacteo Krafts", desc: "Launched an eco-friendly handmade products startup as Founder. Managed branding, product line, supply chain, and customer acquisition from scratch.", badge: "Startup" },
    { year: "2024", title: "Mastered FastAPI & Spring Framework", desc: "Reached production-grade expertise in both Python and Java ecosystems. Built high-performance async APIs and enterprise-grade Spring applications.", badge: "Expert" },
    { year: "2025", title: "ARIA — Backend Architecture for Union Bank", desc: "Designed and built the complete backend for ARIA, an AI-powered complaint intelligence system. Deployed to production on Vercel.", badge: "Shipped" },
    { year: "2025", title: "3D Video Generator Backend", desc: "Built the depth estimation processing pipeline for 3D video conversion — handling heavy compute workloads with optimized async backend services.", badge: "Innovation" },
  ];
  return (
    <section className="sec-pad" id="timeline" style={{ background: "rgba(255,255,255,0.01)" }}>
      <div className="wrap">
        <div className="rv" style={{ marginBottom: 48 }}>
          <div className="tag">Experience</div>
          <h2 className="sec-h">Development <span className="g">Journey</span></h2>
          <p className="sec-sub">Key milestones from first line of code to shipped production systems.</p>
        </div>
        <div className="tl">
          {items.map((it, i) => (
            <div className={`tl-item rv d${(i % 3) + 1}`} key={i}>
              <div className="tl-card glass">
                <div className="tl-year">{it.year}</div>
                <div className="tl-title">{it.title}</div>
                <div className="tl-desc">{it.desc}</div>
                <div className="tl-badge">{it.badge}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CONTACT ───────────────────────────────────────
function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  return (
    <section className="sec-pad" id="contact">
      <div className="wrap">
        <div className="rv" style={{ marginBottom: 48 }}>
          <div className="tag">Contact</div>
          <h2 className="sec-h">Let's <span className="g">Connect</span></h2>
          <p className="sec-sub">Open to backend projects, collaborations, and interesting engineering challenges.</p>
        </div>
        <div className="contact-grid">
          <div className="rl">
            <div className="contact-left">
              <h3>Have a project<br />in mind? <span>Let's build it.</span></h3>
              <p>I'm always looking for interesting backend challenges, AI integration projects, or collaborative opportunities with driven teams and innovative companies.</p>
              <div className="cinfo">
                <div className="ci-row"><div className="ci-icon">📧</div><span>saheli@example.com</span></div>
                <div className="ci-row"><div className="ci-icon">📍</div><span>India</span></div>
                <div className="ci-row"><div className="ci-icon">🕐</div><span>Response within 24 hours</span></div>
              </div>
              <div className="socials">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="soc">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                  GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="soc">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="rr">
            <div className="form-card">
              {sent ? (
                <div className="success-box">
                  <div style={{ fontSize: "2.5rem" }}>✅</div>
                  <h3>Message Sent!</h3>
                  <p style={{ color: "var(--muted)", marginTop: 6 }}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  <button className="fsub" style={{ marginTop: 20 }} onClick={() => setSent(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
                  <div className="form-row">
                    <div className="fg"><label>Name</label><input className="fi" placeholder="Your name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                    <div className="fg"><label>Email</label><input className="fi" type="email" placeholder="your@email.com" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                  </div>
                  <div className="fg"><label>Subject</label><input className="fi" placeholder="Project collaboration..." required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} /></div>
                  <div className="fg"><label>Message</label><textarea className="fi" rows={5} placeholder="Tell me about your project or idea..." required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></div>
                  <button type="submit" className="fsub">Send Message →</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── HOOKS ─────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv,.rl,.rr");
    const obs = new IntersectionObserver(e => e.forEach(en => { if (en.isIntersecting) en.target.classList.add("in"); }), { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}
function useSkillBars() {
  useEffect(() => {
    const bars = document.querySelectorAll(".skill-fill");
    const obs = new IntersectionObserver(e => {
      e.forEach(en => { if (en.isIntersecting) en.target.style.width = en.target.getAttribute("data-w"); });
    }, { threshold: 0.5 });
    bars.forEach(b => { b.style.width = "0%"; obs.observe(b); });
    return () => obs.disconnect();
  });
}

// ── ROOT ──────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  useReveal();
  useSkillBars();
  return (
    <>
      <style>{CSS}</style>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <div className="scan" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <footer>
        <div className="footer-brand">Saheli <span>Roy</span> — Backend Developer & Innovator</div>
        <div className="footer-copy">© {new Date().getFullYear()} · Built with React + Vite · Deployed on Vercel</div>
      </footer>
    </>
  );
}

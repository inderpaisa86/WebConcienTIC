// CSS compartido de las paginas de cursos (texto plano UTF-8).
export const paginaCss = `
:root{--cream:#fff8f0;--sand:#ead4c0;--rose:#f3c8b9;--taupe:#8b7765;--terra:#b9653f;--brown:#63300e;--ink:#3b281c;--sage:#a0a078;--white:#fff;}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--cream);color:var(--ink);font-family:Arial,'DM Sans',sans-serif;line-height:1.6}
a{color:inherit}.wrap{width:min(1120px,92%);margin:auto}
header{padding:18px 0;border-bottom:1px solid #ead8c7;background:#fffaf5}.nav{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}.brand{font-weight:800;color:var(--brown);font-size:1.25rem;letter-spacing:.02em}nav{display:flex;gap:22px;flex-wrap:wrap}nav a{text-decoration:none;font-size:.92rem;color:var(--taupe)}
.hero{padding:60px 0 48px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:42px}.eyebrow{text-transform:uppercase;letter-spacing:.16em;font-size:.75rem;font-weight:700;color:var(--terra)}h1,h2,h3{line-height:1.12;margin:12px 0;color:var(--brown)}h1{font-size:clamp(2.5rem,5vw,4.5rem);font-family:Georgia,serif;font-weight:500}h1 em{font-family:'Brush Script MT',cursive;color:var(--terra);font-weight:400}.hero p{font-size:1.08rem;color:#725b49;max-width:520px}.btn{display:inline-block;padding:13px 22px;border-radius:28px;background:var(--terra);color:white;text-decoration:none;font-weight:700;margin:10px 8px 0 0;box-shadow:0 5px 15px #b9653f30}.btn.secondary{background:transparent;color:var(--brown);border:1px solid var(--sand)}.hero-img{width:100%;max-width:490px;justify-self:center;border-radius:50%;border:8px solid #e4b995;box-shadow:0 12px 40px #74411e20}
section{padding:58px 0}.section-head{text-align:center;max-width:720px;margin:0 auto 30px}.section-head h2{font:500 clamp(2rem,4vw,3rem) Georgia,serif}.section-head p{color:#786451}.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;width:min(100%,1200px);margin-inline:auto;justify-content:center}.tile{background:white;border:1px solid #ead9ca;border-radius:20px;padding:14px;box-shadow:0 8px 24px #5c2d1110;overflow:hidden}.tile img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px}.tile h3{font:500 1.35rem Georgia,serif;margin:15px 4px 7px}.tile p{margin:0 4px 12px;color:#7a6250;font-size:.92rem}.tile a{margin:4px;display:inline-block;color:var(--terra);font-weight:700;text-decoration:none}
.workshops{background:#f7e8dd}.workshop-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}.workshop{display:grid;grid-template-columns:160px 1fr;gap:18px;align-items:center;background:#fffaf5;border:1px solid #ead4c0;border-radius:22px;padding:18px;box-shadow:0 8px 24px #5c2d1110}.workshop .art{height:160px;overflow:hidden;border-radius:16px;background:#f2d4c2;display:grid;place-items:center;font-size:3rem}.workshop img{width:100%;height:100%;object-fit:cover}.pill{display:inline-block;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--terra);font-weight:700}.workshop h3{font:500 1.5rem Georgia,serif;margin:7px 0}.workshop p{margin:0;color:#786451;font-size:.94rem}.cta{text-align:center;background:#fffaf5;border:1px solid var(--sand);border-radius:28px;padding:42px 22px}.cta h2{font:500 clamp(1.8rem,3vw,2.7rem) Georgia,serif}footer{padding:28px 0;text-align:center;color:#8b7765;border-top:1px solid #ead8c7;font-size:.88rem}
@media(max-width:800px){.hero{grid-template-columns:1fr;text-align:center;padding-top:38px}.hero p{margin:auto}.tiles{grid-template-columns:repeat(2,1fr)}.workshop-grid{grid-template-columns:1fr}.hero-img{max-width:380px}}
@media(max-width:520px){nav{gap:12px}.tiles{grid-template-columns:1fr 1fr;gap:10px}.tile{padding:9px;border-radius:14px}.tile h3{font-size:1.1rem}.workshop{grid-template-columns:100px 1fr;padding:12px;gap:12px}.workshop .art{height:110px}.workshop h3{font-size:1.2rem}section{padding:42px 0}}

/* Ajuste visual: fotografía cálida y recortes coherentes entre tarjetas */
img{filter:saturate(.92) sepia(.035) contrast(.99)}
.tile img,.workshop img{object-position:center}
.tile img{aspect-ratio:4/3;object-fit:cover}
.workshop .art{height:190px}
@media(max-width:800px){.workshop .art{height:160px}}

/* Ajuste exclusivo de la sección Comunidad: composición de dos columnas */
#comunidad .community-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:clamp(24px,4vw,64px);max-width:1180px;margin:0 auto;padding:12px 0}
#comunidad .community-visual{display:flex;align-items:center;justify-content:center;min-width:0}
#comunidad .community-visual img{display:block;width:min(100%,500px);height:auto;object-fit:contain;border-radius:50%;filter:saturate(.92);}
#comunidad .community-copy{width:100%;text-align:center;}
@media(max-width:760px){#comunidad .community-grid{grid-template-columns:1fr;gap:24px}#comunidad .community-visual img{width:min(78%,380px)}#comunidad .community-copy{padding:32px 20px}}

/* ===== V6 · Identidad visual El Arte que Conecta =====
   Colores tomados del sitio publicado y del baseline V3. No se usan otros colores.
   fondo #fef8f1 · tarjeta #fefaf6 · borde #e7d9c9 · arena #ead4c0 · rosa #f3c8b9 · fondo sección #f7e8dd
   títulos #5c3316 · texto #726151 · enlaces/tinta #38291e · taupe #8b7765 · terracota #b9653f · salvia #a0a078 */
:root{--bg:#fef8f1;--card:#fefaf6;--line:#e7d9c9;--sand:#ead4c0;--rose:#f3c8b9;--blush:#f7e8dd;
  --title:#5c3316;--text:#726151;--ink:#38291e;--taupe:#8b7765;--terra:#b9653f;--sage:#a0a078;
  --shadow:0 10px 30px rgba(92,51,22,.07);--serif:'Fraunces',Georgia,serif;--sans:'DM Sans',Arial,sans-serif}
body{background:var(--bg);color:var(--ink);font-family:var(--sans)}
h1,h2,h3,.section-head h2,.tile h3,.workshop h3,.cta h2{font-family:var(--serif)!important;color:var(--title);letter-spacing:-.02em}
h1 em,h2 em{font-family:var(--serif)!important;font-style:italic;color:var(--terra);font-weight:400}
.hero p,.section-head p{color:var(--text)}
header{background:var(--card);border-bottom-color:var(--line)}
.brand{color:var(--title);font-family:var(--serif);font-weight:600;letter-spacing:-.01em}
nav a{color:var(--taupe)}nav a.active{color:var(--terra);font-weight:700}
.eyebrow{color:var(--terra)}
.btn{background:var(--terra);box-shadow:var(--shadow)}
.btn.secondary{background:var(--card);color:var(--ink);border:1px solid var(--line)}
.lead-note{font-size:.92rem;color:var(--taupe);margin-top:14px}
.hero .chip{display:inline-block;background:var(--rose);color:var(--title);border-radius:999px;padding:6px 14px;font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px}
.workshops{background:var(--blush)}
img{filter:saturate(.92) sepia(.035) contrast(.99)}

/* Tarjeta fotográfica (mismo lenguaje de las tarjetas "Aprende y crea") */
.photo-card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:14px;box-shadow:var(--shadow)}
.photo-card img{width:100%;height:auto;display:block;border-radius:16px;object-fit:cover}
.hero .photo-card{justify-self:center;width:100%;max-width:540px}
.hero .photo-card img{aspect-ratio:4/3}

/* Aviso superior */
.ribbon{background:var(--rose);color:var(--title);text-align:center;font-size:.86rem;font-weight:700;letter-spacing:.03em;padding:9px 16px}
.ribbon .heart{color:var(--terra)}

/* Oferta */
.offer{background:var(--blush);padding:64px 0}
.offer-card{max-width:760px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:28px;padding:38px clamp(22px,5vw,52px);box-shadow:var(--shadow);text-align:center}
.offer-card h2{font-size:clamp(1.8rem,3.6vw,2.6rem);font-weight:500;margin:8px 0 6px}
.offer .when{display:inline-flex;align-items:center;gap:8px;color:var(--taupe);font-size:.92rem;font-weight:700}
.offer .when::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--sage)}
.price{display:flex;justify-content:center;align-items:baseline;gap:14px;flex-wrap:wrap;margin:18px 0 2px}
.price .old{color:var(--taupe);text-decoration:line-through;font-size:1.15rem}
.price .new{font:500 clamp(2.4rem,6vw,3.4rem)/1 var(--serif);color:var(--title);letter-spacing:-.02em}
.price .tag{background:var(--rose);color:var(--title);border-radius:999px;padding:4px 12px;font-weight:700;font-size:.85rem}
.price-cop{color:var(--ink);margin:6px 0 0}.price-cop strong{color:var(--title)}
.price-note{font-size:.8rem;color:var(--taupe);margin:6px auto 0;max-width:560px}
.coupon{margin:22px auto 4px;max-width:520px;border:1.5px dashed var(--sand);background:var(--bg);border-radius:18px;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;text-align:left}
.coupon small{display:block;color:var(--taupe);font-size:.82rem}
.coupon .code{font:600 1.45rem var(--serif);letter-spacing:.12em;color:var(--title)}
.applied{margin:22px auto 4px;max-width:520px;display:flex;gap:12px;align-items:center;justify-content:center;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:12px 16px;color:var(--text);font-size:.95rem}
.applied b{display:grid;place-items:center;min-width:28px;height:28px;border-radius:50%;background:var(--sage);color:var(--card)}
.copy{border:1px solid var(--terra);background:var(--card);color:var(--terra);border-radius:999px;padding:8px 16px;font-weight:700;cursor:pointer;font-size:.88rem;font-family:var(--sans)}
.copy:hover{background:var(--terra);color:var(--card)}
.countdown{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;align-items:center;margin:16px 0 0;color:var(--taupe);font-size:.9rem}
.countdown span.u{background:var(--blush);border-radius:12px;padding:6px 10px;color:var(--title);font-weight:700}
.countdown b{font:600 1.1rem var(--serif);margin-right:3px}
.offer .btn{margin-top:22px}
.offer .fine{font-size:.85rem;color:var(--taupe);margin:10px 0 0}
.is-ended .promo-only{display:none!important}
.after-promo{display:none}.is-ended .after-promo{display:block}.is-ended span.after-promo{display:inline}

/* Incluye */
.feat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.feat article{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:24px;box-shadow:var(--shadow)}
.feat .ic{width:42px;height:42px;border-radius:50%;background:var(--blush);display:grid;place-items:center;font-size:1.2rem}
.feat h3{font-size:1.3rem;font-weight:500;margin:12px 0 4px}.feat p{margin:0;color:var(--text);font-size:.95rem}

/* Dos columnas foto + texto */
.duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:clamp(24px,4vw,64px)}
.duo.rev .duo-visual{order:2}
.duo h2{font-size:clamp(1.9rem,3.6vw,2.7rem);font-weight:500}
.duo .photo-card img{aspect-ratio:4/5}
.checks{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:10px}
.checks li{padding-left:30px;position:relative;color:var(--text)}
.checks li::before{content:"♥";position:absolute;left:4px;top:0;color:var(--terra);font-size:.9rem}

/* Temario */
.syllabus{display:grid;gap:12px;margin-top:16px}
.syllabus details{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:4px 18px}
.syllabus summary{cursor:pointer;list-style:none;padding:14px 26px 14px 0;font:500 1.15rem var(--serif);color:var(--title);position:relative}
.syllabus summary::-webkit-details-marker{display:none}
.syllabus summary::after{content:"+";position:absolute;right:0;top:8px;font-size:1.5rem;color:var(--terra)}
.syllabus details[open] summary::after{content:"–"}
.syllabus ul{margin:0 0 14px;padding-left:20px;color:var(--text);font-size:.95rem}

/* Proyectos */
.projects{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.project{margin:0;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:10px;box-shadow:var(--shadow)}
.project img{width:100%;height:auto;aspect-ratio:504/630;object-fit:cover;border-radius:14px;display:block}
.project figcaption{font:500 1.05rem var(--serif);text-align:center;padding:10px 4px 4px;color:var(--title)}
.projects.center{display:flex;flex-wrap:wrap;justify-content:center}
.projects.center .project{width:calc(25% - 14px)}
.more{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:26px}
.more span{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:.9rem;color:var(--title)}

/* Video */
.video{max-width:820px;margin:0 auto;border-radius:24px;overflow:hidden;border:14px solid var(--card);outline:1px solid var(--line);box-shadow:var(--shadow);background:var(--ink);aspect-ratio:16/9}
.video iframe{width:100%;height:100%;border:0;display:block}
.video-fallback{text-align:center;font-size:.88rem;color:var(--taupe);margin-top:12px}

/* Testimonios */
.testi{columns:3 280px;column-gap:18px}
.testi figure{break-inside:avoid;margin:0 0 18px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:10px;box-shadow:var(--shadow)}
.testi img{width:100%;height:auto;border-radius:12px;display:block;filter:none}
.testi figcaption{font-size:.85rem;color:var(--taupe);padding:8px 4px 2px}

/* Preguntas */
.faq{display:grid;gap:10px;max-width:820px;margin:0 auto}
.faq details{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:2px 18px}
.faq summary{cursor:pointer;list-style:none;padding:14px 28px 14px 0;font-weight:700;color:var(--ink);position:relative}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";position:absolute;right:0;top:8px;font-size:1.5rem;color:var(--terra)}
.faq details[open] summary::after{content:"–"}
.faq p{margin:0 0 14px;color:var(--text)}

/* Comunidad (sin insignia) */
.cta{background:var(--card);border-color:var(--line)}
.cta p{color:var(--text)}

/* Tarjetas de cursos (mismo diseño de "Aprende y crea") */
.tiles.two{grid-template-columns:repeat(2,minmax(0,1fr));max-width:900px}
.tile{background:var(--card);border-color:var(--line);box-shadow:var(--shadow)}
.tile h3{font-size:1.5rem;font-weight:500;color:var(--title)}
.tile p{color:var(--text)}
.tile a{color:var(--ink)}

.disclosure{font-size:.82rem;color:var(--taupe);max-width:760px;margin:10px auto 0;line-height:1.5;text-align:center}
footer{color:var(--taupe);border-top-color:var(--line)}
.sticky-cta{display:none}

@media(max-width:900px){.projects{grid-template-columns:repeat(2,minmax(0,1fr))}.projects.center .project{width:calc(50% - 9px)}.feat{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){
  .duo{grid-template-columns:1fr}.duo.rev .duo-visual{order:0}.duo .photo-card{max-width:420px;margin:0 auto}
  .feat{grid-template-columns:1fr}.tiles.two{grid-template-columns:1fr}
  .sticky-cta{display:block;position:fixed;left:12px;right:12px;bottom:12px;z-index:50;text-align:center;margin:0!important;box-shadow:0 10px 30px rgba(56,41,30,.3)}
  footer{padding-bottom:90px}
}
@media(max-width:520px){.projects{gap:10px}.projects.center .project{width:calc(50% - 5px)}.project{padding:6px;border-radius:14px}.project figcaption{font-size:.92rem}.coupon{flex-direction:column;align-items:flex-start}}
.testi.chat{columns:4 230px;column-gap:16px}
.testi.chat figure{padding:8px;border-radius:18px}
.testi.chat img{border-radius:12px}
.testi.chat figcaption{text-align:center;font-family:var(--serif);color:var(--title);font-size:.95rem}
@media(max-width:520px){.testi.chat{columns:2 150px;column-gap:10px}.testi.chat figure{margin-bottom:10px}.testi.chat figcaption{font-size:.82rem}}

/* ===== V7 · Escuela (estructura Hotmart mejorada) ===== */
.trust{padding:0;background:var(--card);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.trust-row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 28px;padding:16px 0;font-size:.92rem;color:var(--title);font-weight:500}
.levels{display:grid;grid-template-columns:minmax(0,1fr);gap:22px}.level{min-width:0}
.level{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:22px;box-shadow:var(--shadow)}
.level-head{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;margin-bottom:16px}
.level-num{justify-self:start;background:var(--rose);color:var(--title);border-radius:999px;padding:6px 14px;font-weight:700;font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.level h3{font-size:1.45rem;font-weight:500;margin:0}.level h3 em{font-size:1.2rem}
.level-head p{margin:2px 0 0;color:var(--text);font-size:.95rem}
.arrows{display:flex;gap:8px}
.arrow{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--bg);color:var(--title);font-size:1.4rem;line-height:1;cursor:pointer}
.arrow:hover{background:var(--terra);color:var(--card);border-color:var(--terra)}
.carousel{display:grid;grid-auto-flow:column;grid-auto-columns:calc(25% - 12px);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;padding-bottom:6px}
.slide{margin:0;scroll-snap-align:start}
.slide img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;border-radius:16px;display:block}
.slide figcaption{font:500 1.05rem var(--serif);color:var(--title);text-align:center;padding:8px 0 0}
.fundamentos{margin-top:22px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:6px 20px}
.fundamentos>summary{cursor:pointer;list-style:none;padding:14px 0;font-weight:700;color:var(--terra);text-align:center}
.fundamentos>summary::-webkit-details-marker{display:none}
.fundamentos[open]>summary{border-bottom:1px solid var(--line);margin-bottom:6px}
.fundamentos .syllabus{padding-bottom:16px}
.include-card{max-width:760px;margin:0 auto;background:var(--card);border:1px solid var(--line);border-radius:28px;padding:30px clamp(22px,5vw,48px);box-shadow:var(--shadow);display:grid;gap:22px}
.include-card h2{font-size:clamp(1.5rem,3vw,2rem);font-weight:500;margin:6px 0 0}
.checks.two-col{grid-template-columns:repeat(2,minmax(0,1fr))}
.guarantee{display:flex;gap:16px;align-items:center;background:var(--bg);border:1px dashed var(--sand);border-radius:18px;padding:16px 18px}
.guarantee b{display:grid;place-items:center;min-width:64px;height:64px;border-radius:50%;background:var(--rose);color:var(--title);font:600 1.9rem var(--serif)}
.guarantee strong{color:var(--title);font-family:var(--serif);font-size:1.15rem}.guarantee p{margin:2px 0 0;color:var(--text);font-size:.93rem}
.journey{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.journey article{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:24px;box-shadow:var(--shadow)}
.journey .step{display:inline-block;background:var(--blush);color:var(--terra);border-radius:999px;padding:5px 12px;font-size:.78rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.journey h3{font-size:1.3rem;font-weight:500;margin:12px 0 4px}
@media(max-width:900px){.carousel{grid-auto-columns:calc(42% - 10px)}.journey{grid-template-columns:1fr}}
@media(max-width:620px){.level-head{grid-template-columns:1fr}.arrows{display:none}.carousel{grid-auto-columns:72%}.checks.two-col{grid-template-columns:1fr}.trust-row{justify-content:flex-start;font-size:.86rem}}
`;

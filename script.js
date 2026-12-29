/* ============================================================================
   accordion.sg — site config + shop logic
   EDIT ONLY THIS BLOCK when links / numbers / prices change.
   ========================================================================== */

const SITE = {
  whatsapp: "6591227009",         // A&G Academy WhatsApp (+65 9122 7009)
  email: "hello@accordion.sg",
  libraryUrl: "library.html",      // swap for the real Score Library host when it goes live
  youtube: "https://www.youtube.com/@AlexFarseev"
};

/* Catalogue. Every card has one action: a WhatsApp enquiry with the model, the chosen
   option and the price already written in. There is no online checkout.
     kind      "button" = shop-button.html; anything else = shop-piano.html
     tier      filter group(s), space separated; the first one is the badge unless `badge` is set
     lead      weeks until it is with the customer = supplier estimate + 1 week shipping
               1 = ready to ship, 0 = ask us for the date
     read      Journal articles worth reading first (their titles come from the reading list on the page)
     play      Score Library filter for music that suits the instrument
     variants  label + price; `img` swaps the photo when that option is chosen (B / C button layout)
     options   what the toggles choose: "bass" (default), "voice" or "system"            */
const CATALOGUE = [
  { id:"as-26-48-60-2b", lead:5, img:"as-26-48-60-2b.jpg", brand:"Accordions Singapore", name:"26 / 48–60 / 2 / B", tier:"student",
    origin:"China", keys:"26 treble keys", bass:"48 or 60 bass buttons", reeds:"2 treble reeds · 3 registers",
    blurb:"The lightest instrument we sell. Choose the bass side below: it changes the weight, which matters more than anything else for a small player.",
    read:["accordion-for-kids-when-to-start", "accordion-size-and-weight-guide", "how-to-play-accordion-first-lesson"], play:"grade=2,3&bass=standard",
    variants:[{label:"48 bass", price:1919},
              {label:"60 bass", price:1919}] },

  { id:"as-26-60-2a", lead:5, img:"as-26-60-2a.jpg", brand:"Accordions Singapore", name:"26 / 60 / 2 / A", tier:"student",
    origin:"China", keys:"26 treble keys", bass:"60 bass buttons", reeds:"2 treble reeds · 3 registers",
    blurb:"Small enough for a seven-year-old to hold properly, honest enough to take a Grade 1–3 exam on.",
    read:["accordion-for-kids-when-to-start", "how-to-play-accordion-first-lesson"], play:"grade=2,3&bass=standard",
    variants:[{label:"60 bass", price:1949}] },

  { id:"hohner-bravo-26", lead:4, img:"hohner-bravo-26.jpg", brand:"Hohner", name:"Bravo 26", tier:"student",
    origin:"China", keys:"26 treble keys", bass:"48 or 60 bass buttons", reeds:"2 treble reeds · 3 registers",
    blurb:"Hohner's entry Bravo. Tell us the player's age and height and we'll tell you which bass side to take.",
    read:["hohner-accordions-explained", "accordion-for-kids-when-to-start"], play:"grade=2,3&bass=standard",
    variants:[{label:"48 bass", price:2919},
              {label:"60 bass", price:2919}] },

  { id:"as-34-60-2a", lead:4, img:"as-34-60-2a.jpg", brand:"Accordions Singapore", name:"34 / 60 / 2 / A", tier:"student",
    origin:"China", keys:"34 treble keys", bass:"60 bass buttons", reeds:"2 treble reeds · 3 registers",
    blurb:"Full-length keys on a two-reed body — more range than a 26 without the weight of a three-reed instrument. In red, white, blue or black.",
    read:["accordion-size-and-weight-guide", "accordion-bass-system-stradella-explained"], play:"grade=2,3&bass=standard",
    variants:[{label:"60 bass", price:2489}] },

  { id:"as-30-60-2a", lead:1, img:"as-30-60-2a.jpg", brand:"Accordions Singapore", name:"30 / 60 / 2 / A", tier:"student",
    origin:"Korea", keys:"30 treble keys", bass:"60 bass buttons", reeds:"2 treble reeds · 3 registers",
    blurb:"Korean-built: noticeably quieter action and a rounder tone. Our usual recommendation for an adult beginner. Ready now in blue.",
    read:["learning-accordion-as-an-adult", "from-piano-to-accordion"], play:"grade=2,3&bass=standard",
    variants:[{label:"60 bass", price:2625}] },

  { id:"as-34-60-3a", lead:5, img:"as-34-60-3a.jpg", brand:"Accordions Singapore", name:"34 / 60 / 3 / A", tier:"intermediate",
    origin:"China", keys:"34 treble keys", bass:"60 bass buttons", reeds:"3 treble reeds · 5 registers",
    blurb:"A third reed and five registers — the first instrument that can colour a piece rather than just play it.",
    read:["accordion-registers-explained", "accordion-tuning-musette-dry-swing"], play:"grade=4,5&bass=standard",
    variants:[{label:"60 bass", price:2519}] },

  { id:"as-34-72-3b", lead:5, img:"as-34-72-3b.jpg", brand:"Accordions Singapore", name:"34 / 72 / 3 / B", tier:"intermediate",
    origin:"China", keys:"34 treble keys", bass:"72 bass buttons", reeds:"3 treble reeds · 5 registers",
    blurb:"Twelve extra bass buttons open up the keys most folk and tango arrangements actually sit in.",
    read:["accordion-bass-system-stradella-explained", "circle-of-fifths-explained"], play:"grade=4,5&bass=standard",
    variants:[{label:"72 bass", price:2559}] },

  { id:"hohner-bravo-34-72", lead:1, img:"hohner-bravo-34-72.jpg", brand:"Hohner", name:"Bravo 34 / 72", tier:"intermediate",
    origin:"China", keys:"34 treble keys", bass:"72 bass buttons", reeds:"3 treble reeds · 5 registers · 2 bass registers",
    blurb:"The mid Bravo. Hohner reeds and a proper register set at a price that still makes sense for an exam student. Ready now in red or blue.",
    read:["hohner-accordions-explained", "accordion-registers-explained"], play:"grade=4,5&bass=standard",
    variants:[{label:"72 bass", price:3259}] },

  { id:"as-37-80-3a", lead:1, img:"as-37-80-3a.jpg", brand:"Accordions Singapore", name:"37 / 80 / 3 / A", tier:"intermediate",
    origin:"Korea", keys:"37 treble keys", bass:"80 bass buttons", reeds:"3 treble reeds · 7 registers · 3 bass registers",
    blurb:"Korean-built, seven registers, 80 basses. Close to a full-size instrument but meaningfully lighter to stand with. Ready now in red or white.",
    read:["accordion-registers-explained", "accordion-repertoire-by-grade"], play:"grade=4,5&bass=standard",
    variants:[{label:"80 bass", price:3655}] },

  { id:"hohner-mycolor-34-72", lead:8, img:"hohner-mycolor-34-72.jpg", brand:"Hohner", name:"MyColor 34 / 72", tier:"intermediate",
    origin:"China", keys:"34 treble keys", bass:"72 bass buttons", reeds:"3 treble reeds · 5 registers · 2 bass registers",
    blurb:"The one students actually want to carry to class. Same Hohner voicing, finished in colour.",
    read:["hohner-accordions-explained", "accordion-registers-explained"], play:"grade=4,5&bass=standard",
    variants:[{label:"72 bass", price:3941}] },

  { id:"hohner-bravo-34-80", lead:0, img:"hohner-bravo-34-80.jpg", brand:"Hohner", name:"Bravo 37 / 80–96", tier:"advanced",
    origin:"China", keys:"37 treble keys", bass:"80 or 96 bass buttons", reeds:"3 treble reeds · 7 registers · 3 bass registers",
    blurb:"Seven treble registers and a full bass register set. The step where exam repertoire stops fighting you.",
    read:["accordion-repertoire-by-grade", "hohner-accordions-explained"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"80 bass", price:4157},
              {label:"96 bass", price:4157}] },

  { id:"hohner-bravo-41-120", lead:0, img:"hohner-bravo-41-120.jpg", brand:"Hohner", name:"Bravo 41 / 120", tier:"advanced",
    origin:"China", keys:"41 treble keys", bass:"120 bass buttons", reeds:"3 treble reeds · 7 registers · 3 bass registers",
    blurb:"Full-size, full bass. What you buy once, for conservatory study and paid work.",
    read:["accordion-in-classical-music", "accordion-repertoire-by-grade"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"120 bass", price:4677}] },

  { id:"accomate-orchestra", options:"voice", lead:1, img:"accomate-orchestra.jpg", brand:"Accormate", name:"Orchestra", tier:"orchestra",
    origin:"China", keys:"32 treble keys", bass:"No bass keyboard — built for orchestra playing", reeds:"Reed range (Soprano, Alto, Tenor, Bass) specified at check-in",
    blurb:"An orchestra accordion: treble side only, so it sits inside an ensemble rather than accompanying itself. Tell us which voice you are covering and we set the reed range to match. Ready now in red.",
    read:["how-does-an-accordion-work", "how-to-read-sheet-music-from-scratch"], play:"ensemble=ensemble,trio,quartet,quintet",
    variants:[{label:"Soprano", price:2489},
              {label:"Alto", price:2489},
              {label:"Tenor", price:2489},
              {label:"Bass", price:2489}] },

  { id:"tombo-orchestra", options:"voice", lead:1, img:"tombo-orchestra.jpg", brand:"TOMBO", name:"Orchestra", tier:"orchestra",
    origin:"China", keys:"32 treble keys", bass:"No bass keyboard — built for orchestra playing", reeds:"Reed range (Soprano, Alto, Tenor, Bass) specified at check-in",
    blurb:"The step up in the orchestra range. Same treble-only layout, a firmer action and a tone that carries better across a full section.",
    read:["how-does-an-accordion-work", "how-to-read-sheet-music-from-scratch"], play:"ensemble=ensemble,trio,quartet,quintet",
    variants:[{label:"Soprano", price:3174},
              {label:"Alto", price:3174},
              {label:"Tenor", price:3174},
              {label:"Bass", price:3174}] },

  /* ---------------------------------------------------------- button accordions */
  { id:"btn-62-60-blue", kind:"button", options:"system", lead:1, img:"btn-62-60-blue.jpg", brand:"Accordions Singapore", name:"62 / 60 · five-row", tier:"student",
    origin:"China", keys:"62 treble buttons · 5 rows", bass:"60 bass buttons", reeds:"Ask us for the reed set",
    blurb:"The way in. Five rows under the right hand and a light 60-bass body, so the fingering you learn here carries straight up to a full-size instrument.",
    read:["button-accordion-notes-c-system-b-system", "piano-accordion-vs-button-accordion"], play:"grade=2,3&bass=standard",
    variants:[{label:"B griff", price:1889},{label:"C griff", price:1889, img:"btn-62-60-blue-c.jpg"}] },

  { id:"btn-48-60-blue", kind:"button", options:"system", lead:1, img:"btn-48-60-blue.jpg", brand:"Accordions Singapore", name:"48 / 60 · four-row", tier:"student",
    origin:"China", keys:"48 treble buttons · 4 rows", bass:"60 bass buttons", reeds:"Ask us for the reed set",
    blurb:"Four rows, a metal grille and a compact 60-bass body. Easy to carry to class and quick to get your hand around.",
    read:["button-accordion-notes-c-system-b-system", "how-to-play-accordion-first-lesson"], play:"grade=2,3&bass=standard",
    variants:[{label:"B griff", price:2149},{label:"C griff", price:2149, img:"btn-48-60-blue-c.jpg"}] },

  { id:"btn-62-60-red", kind:"button", options:"system", lead:1, img:"btn-62-60-red.jpg", brand:"Accordions Singapore", name:"62 / 60 · three registers", tier:"intermediate",
    origin:"China", keys:"62 treble buttons · 5 rows", bass:"60 bass buttons", reeds:"3 treble registers",
    blurb:"Three register switches and five rows: enough colour for exam pieces in a body that is still easy to hold. Also comes with a metal grille, in black or red, at the same price. Ask us for photos.",
    read:["button-accordion-notes-c-system-b-system", "accordion-registers-explained"], play:"grade=4,5&bass=standard",
    variants:[{label:"B griff", price:2600},{label:"C griff", price:2600, img:"btn-62-60-red-c.jpg"}] },

  { id:"btn-70-96-120-3", kind:"button", options:"system", lead:4, img:"btn-70-96-120-3.jpg", brand:"Accordions Singapore", name:"70 / 96–120 / 3", tier:"intermediate",
    origin:"China", keys:"70 treble buttons · 5 rows", bass:"96 or 120 bass buttons", reeds:"3 treble reeds",
    blurb:"The full-size step up: three treble reeds and 70 buttons, with 96 or 120 basses at the same price.",
    read:["button-accordion-notes-c-system-b-system", "accordion-bass-system-stradella-explained"], play:"grade=4,5&bass=standard",
    variants:[{label:"B griff", price:3000},{label:"C griff", price:3000, img:"btn-70-96-120-3-c.jpg"}] },

  { id:"hohner-nova-iii-96", kind:"button", options:"system", lead:4, img:"hohner-nova-iii-96.jpg", brand:"Hohner", name:"Nova III 96", tier:"advanced",
    origin:"China", keys:"72 treble buttons · 5 rows", bass:"96 bass buttons", reeds:"3 treble reeds · 5 registers · 3 bass registers",
    blurb:"Hohner's compact 96-bass chromatic: three reeds and five registers at 7.6 kg. In black or white.",
    read:["button-accordion-notes-c-system-b-system", "hohner-accordions-explained"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"B griff", price:5000},{label:"C griff", price:5000}] },

  { id:"btn-kr-71-80-2-black-plain", kind:"button", options:"system", lead:4, img:"btn-kr-71-80-2-black-plain.jpg", brand:"Accomate", name:"71 / 80 / 2 · black, no registers", tier:"intermediate",
    origin:"Korea", keys:"71 treble buttons · 5 rows", bass:"80 bass buttons", reeds:"2 treble reeds · no treble registers · 3 bass registers",
    blurb:"Korean-built in gloss black, with two treble reeds, five rows and 80 basses. There are no register switches on the treble side: one sound, less to think about, and the lowest price of our Accomates.",
    read:["button-accordion-notes-c-system-b-system", "accordion-size-and-weight-guide"], play:"grade=4,5&bass=standard",
    variants:[{label:"B griff", price:3800},{label:"C griff", price:3800, img:"btn-kr-71-80-2-black-plain-c.jpg"}] },

  { id:"btn-kr-71-80-2-black", kind:"button", options:"system", lead:4, img:"btn-kr-71-80-2-black.jpg", brand:"Accomate", name:"71 / 80 / 2 · black", tier:"intermediate",
    origin:"Korea", keys:"71 treble buttons · 5 rows", bass:"80 bass buttons", reeds:"2 treble reeds · 3 registers · 3 bass registers",
    blurb:"Korean-built in gloss black with a cut-out grille. Two treble reeds with three registers, five rows and 80 basses.",
    read:["button-accordion-notes-c-system-b-system", "accordion-registers-explained"], play:"grade=4,5&bass=standard",
    variants:[{label:"B griff", price:4000},{label:"C griff", price:4000, img:"btn-kr-71-80-2-black-c.jpg"}] },

  { id:"btn-kr-71-80-2-white", kind:"button", options:"system", lead:4, img:"btn-kr-71-80-2-white.jpg", brand:"Accomate", name:"71 / 80 / 2 · white", tier:"intermediate",
    origin:"Korea", keys:"71 treble buttons · 5 rows", bass:"80 bass buttons", reeds:"2 treble reeds · 3 registers · 3 bass registers",
    blurb:"The same Korean-built, two-reed 80-bass in white pearl, with white bellows and a cut-out grille over black.",
    read:["button-accordion-notes-c-system-b-system", "accordion-tuning-musette-dry-swing"], play:"grade=4,5&bass=standard",
    variants:[{label:"B griff", price:4000},{label:"C griff", price:4000, img:"btn-kr-71-80-2-white-c.jpg"}] },

  { id:"btn-kr-52-60-white", kind:"button", options:"system", lead:1, img:"btn-kr-52-60-white.jpg", brand:"Accomate", name:"52 / 60 / 2 · white", tier:"intermediate",
    origin:"Korea", keys:"52 treble buttons · 4 rows", bass:"60 bass buttons", reeds:"2 treble reeds · 3 registers",
    blurb:"Korean-built, in white pearl with a cut-out fan grille and matching bellows. Two treble reeds, four rows and 60 basses keep the body compact.",
    read:["button-accordion-notes-c-system-b-system", "accordion-registers-explained"], play:"grade=4,5&bass=standard",
    variants:[{label:"B griff", price:5000, img:"btn-kr-52-60-white-b.jpg"},{label:"C griff", price:5000}] },

  { id:"btn-kr-52-60-red", kind:"button", options:"system", lead:1, img:"btn-kr-52-60-red.jpg", brand:"Accomate", name:"52 / 60 / 2 · red", tier:"intermediate",
    origin:"Korea", keys:"52 treble buttons · 4 rows", bass:"60 bass buttons", reeds:"2 treble reeds · 3 registers",
    blurb:"The same Korean-built, two-reed four-row in red pearl, with red bellows.",
    read:["button-accordion-notes-c-system-b-system", "accordion-tuning-musette-dry-swing"], play:"grade=4,5&bass=standard",
    variants:[{label:"B griff", price:5000, img:"btn-kr-52-60-red-b.jpg"},{label:"C griff", price:5000}] },

  { id:"btn-kr-75-96-white", kind:"button", options:"system", lead:1, img:"btn-kr-75-96-white.jpg", brand:"Accomate", name:"75 / 96 / 2 · white", tier:"advanced",
    origin:"Korea", keys:"75 treble buttons · 5 rows", bass:"96 bass buttons", reeds:"2 treble reeds · 3 registers · 2 bass registers",
    blurb:"Korean-built, with two treble reeds, five rows, 96 basses and two bass registers. White pearl with chrome bars across the grille.",
    read:["button-accordion-notes-c-system-b-system", "what-is-a-bayan"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"B griff", price:5500},{label:"C griff", price:5500, img:"btn-kr-75-96-white-c.jpg"}] },

  { id:"btn-kr-76-96-red", kind:"button", options:"system", lead:1, img:"btn-kr-76-96-red.jpg", brand:"Accomate", name:"76 / 96 / 2 · red", tier:"advanced",
    origin:"Korea", keys:"76 treble buttons · 5 rows", bass:"96 bass buttons", reeds:"2 treble reeds · 3 registers · 2 bass registers",
    blurb:"Korean-built, with two treble reeds, five rows, 96 basses and two bass registers. Red pearl with a sunburst grille.",
    read:["button-accordion-notes-c-system-b-system", "accordion-in-classical-music"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"B griff", price:5500},{label:"C griff", price:5500, img:"btn-kr-76-96-red-c.jpg"}] },

  { id:"btn-kr-71-96-3-black", kind:"button", options:"system", lead:4, img:"btn-kr-71-96-3-black.jpg", brand:"Accomate", name:"71 / 96 / 3 · black", tier:"advanced",
    origin:"Korea", keys:"71 treble buttons · 5 rows", bass:"96 bass buttons", reeds:"3 treble reeds · 7 registers · 5 bass registers",
    blurb:"Korean-built in gloss black, with three treble reeds and seven registers, the widest choice of sounds of our Accomates. Five rows, 96 basses and five bass registers.",
    read:["button-accordion-notes-c-system-b-system", "accordion-registers-explained"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"B griff", price:5500},{label:"C griff", price:5500, img:"btn-kr-71-96-3-black-c.jpg"}] },

  { id:"cooperfisa-armoniosa-96", kind:"button", options:"system", lead:0, img:"cooperfisa-armoniosa-96.jpg", brand:"Cooperfisa", name:"Armoniosa 96", tier:"italian advanced",
    origin:"Italy", keys:"77 treble buttons · 5 rows", bass:"96 bass buttons", reeds:"2 treble reeds · light tremolo",
    blurb:"Italian-built: our top class for build quality. Two treble reeds with a light tremolo, registers at the back, and a blue pearl finish.",
    read:["button-accordion-notes-c-system-b-system", "accordion-tuning-musette-dry-swing", "accordion-care-humidity-singapore"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"B griff", price:6200},{label:"C griff", price:6200, img:"cooperfisa-armoniosa-96-c.jpg"}] },

  { id:"cooperfisa-italia-3", kind:"button", options:"system", lead:0, img:"cooperfisa-italia-3.jpg", brand:"Cooperfisa", name:"67 / 3 · five registers", tier:"italian advanced",
    origin:"Italy", keys:"67 treble buttons · 5 rows", bass:"6-row bass keyboard", reeds:"3 treble reeds · 5 registers",
    blurb:"Italian-built, with a third reed and five registers for more colour. White, with a red-backed grille.",
    read:["button-accordion-notes-c-system-b-system", "accordion-care-humidity-singapore", "accordion-registers-explained"], play:"grade=6,7,8&bass=standard",
    variants:[{label:"B griff", price:9650},{label:"C griff", price:9650}] }
];


/* ------------------------------------------------------------------ helpers */
const IMG_BASE = ((window.ACCSG_PAGE && window.ACCSG_PAGE.root) || "") + "images/products/";  // language pages sit in /<lang>/
const T = (k, fb) => {
  try{
    const L = window.ACCSG_CUR || (document.documentElement.lang||"en").split("-")[0];
    const D = window.ACCSG_I18N || {};
    return (D[L] && D[L][k]) || (D.en && D.en[k]) || fb;
  }catch(e){ return fb; }
};
const waLink = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
const sgd = (n) => n.toLocaleString("en-SG");

window.ACCSG_hydrateWhatsApp = function(){
  document.querySelectorAll("[data-wa]").forEach(a=>{
    a.href = waLink(a.getAttribute("data-wa"));
    a.rel = "noopener"; a.target = "_blank";
  });
};
const hydrateWhatsApp = window.ACCSG_hydrateWhatsApp;

/* --------------------------------------------------------------- shop build */
const TIER = { student:["shop.student","Student"], intermediate:["shop.inter","Intermediate"], advanced:["shop.adv","Advanced & professional"],
               orchestra:["shop.orch","Orchestra"], italian:["shop.italy","Italian · top class"] };
const MADE = { China:["shop.made.cn","made in China"], Korea:["shop.made.kr","made in Korea"], Italy:["shop.made.it","made in Italy"] };
const PICK = { bass:["shop.bass","Choose your bass side"], voice:["shop.voice","Choose your voice"], system:["shop.system","Choose B or C system"] };
const leadText = (n) => n===1 ? T("shop.ready","Ready to ship · about 1 week")
  : n ? T("shop.lead","To order · about {n} weeks").replace("{n}", n)
      : T("shop.leadask","To order · ask us for the delivery date");

/* links from a card into the Journal and the Score Library. Titles (already in the page language)
   and addresses are read from the page's own reading lists: a[data-a="<article>"] */
function readHTML(p){
  const li = (p.read||[]).map(k=>document.querySelector(`a[data-a="${k}"]`)).filter(Boolean)
    .map(a=>`<li><a href="${a.getAttribute("href")}">${a.innerHTML}</a></li>`).join("");
  const play = p.play ? `<a class="play" href="library.html?${p.play}"><span data-k="shop.play" data-fb="Scores to play on it">${T("shop.play","Scores to play on it")}</span></a>` : "";
  return li || play ? `<div class="cardread"><span class="lab" data-k="shop.read" data-fb="Read first">${T("shop.read","Read first")}</span><ul>${li}</ul>${play}</div>` : "";
}

function cardHTML(p){
  const opts = p.variants.map((v,i)=>
    `<button class="opt${i===0?" on":""}" data-i="${i}" type="button">${v.label}</button>`).join("");
  const badge = p.tier.split(" ")[0], button = p.kind==="button";
  const spec = (k,fb,v) => `<li><span data-k="${k}" data-fb="${fb}">${T(k,fb)}</span><span dir="ltr" lang="en">${v}</span></li>`;
  return `<article class="prod${badge==="italian"?" top-class":""}" data-id="${p.id}" data-tier="${p.tier}">
    <div class="top">
      <img class="shot" src="${IMG_BASE}${p.variants[0].img||p.img}" alt="${p.brand} ${p.name} ${button?"button":"piano"} accordion" width="1200" height="840"
          loading="lazy" onerror="this.parentNode.classList.add('noshot');this.remove()">
      <div class="glyph">&#127900;</div>
      <span class="tier">${T(...TIER[badge])}</span>
      <div class="brand">${p.brand} · <span class="made">${T(...MADE[p.origin])}</span></div>
      <h3><bdi dir="ltr">${p.name}</bdi></h3>
    </div>
    <div class="body">
      <p class="blurb" dir="ltr" lang="en">${p.blurb}</p>
      <ul class="specs">
        ${spec("shop.treble","Treble",p.keys)}
        ${spec("shop.basses","Bass side",p.bass)}
        ${spec("shop.reeds","Reeds",p.reeds)}
        ${button ? spec("shop.sys","System","B griff / C griff") : ""}
      </ul>
      ${readHTML(p)}
      ${p.variants.length > 1 ? `<div class="optlabel">${T(...PICK[p.options||"bass"])}</div><div class="opts">${opts}</div>` : ""}
      <div class="lead${p.lead===1?" now":""}">${leadText(p.lead)}</div>
      <div class="priceline"><span class="price">$<span class="pval">${sgd(p.variants[0].price)}</span></span><span class="cur">SGD</span></div>
      <a class="btn enquire" href="#"></a>
      <div class="note"></div>
    </div>
  </article>`;
}

function syncCard(card, p){
  const i = +(card.querySelector(".opt.on")?.dataset.i ?? 0);
  const v = p.variants[i];
  card.querySelector(".pval").textContent = sgd(v.price);
  const shot = card.querySelector(".shot"), src = IMG_BASE + (v.img || p.img);
  if(shot && shot.getAttribute("src") !== src) shot.src = src;
  const label = `${p.brand} ${p.name}${p.variants.length > 1 ? ` (${v.label})` : ""}`;

  /* the only action: a WhatsApp enquiry, pre-filled with the exact model and price */
  const a = card.querySelector(".enquire");
  a.textContent = T("shop.enquire","Enquire on WhatsApp");
  a.href = waLink(`Hi A&G Academy — I'd like to enquire about the ${label} at S$${sgd(v.price)}.`);
  a.target = "_blank"; a.rel = "noopener";
  card.querySelector(".note").textContent = T("shop.free","Free delivery in Singapore");
}

function buildShop(host){
  if(!host) return;
  const list = CATALOGUE.filter(p => (p.kind||"piano") === (host.dataset.kind||"piano"));
  const levels = [...host.querySelectorAll("[data-level]")];       // learning sections, one per grade
  if(levels.length) levels.forEach(l=>{ l.querySelector(".shopgrid").innerHTML = list.filter(p=>p.tier.split(" ")[0]===l.dataset.level).map(cardHTML).join(""); });
  else host.innerHTML = list.map(cardHTML).join("");

  list.forEach(p=>{
    const card = host.querySelector(`[data-id="${p.id}"]`);
    card.querySelectorAll(".opt").forEach(b=>b.addEventListener("click",()=>{
      card.querySelectorAll(".opt").forEach(x=>x.classList.remove("on"));
      b.classList.add("on"); syncCard(card,p);
    }));
    syncCard(card,p);
  });

  const tiers = host.parentNode.querySelector("#tiers,.tiers");
  if(tiers) tiers.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
    tiers.querySelectorAll("button").forEach(x=>x.classList.remove("on"));
    b.classList.add("on");
    const tv = b.dataset.tier;
    host.querySelectorAll(".prod").forEach(c=>{
      c.style.display = (tv==="all" || c.dataset.tier.split(" ").includes(tv)) ? "" : "none";
    });
    levels.forEach(l=>{ l.hidden = ![...l.querySelectorAll(".prod")].some(c=>c.style.display!=="none"); });
  }));

  /* links from articles and the library: ?m=<model id> scrolls to that card, ?tier=<level> filters */
  const q = new URLSearchParams(location.search), m = q.get("m") && host.querySelector(`[data-id="${CSS.escape(q.get("m"))}"]`);
  if(q.get("tier") && tiers){ const b = tiers.querySelector(`[data-tier="${CSS.escape(q.get("tier"))}"]`); if(b){ b.click(); setTimeout(()=>tiers.scrollIntoView({block:"start"}),60); } }
  if(m){ m.classList.add("found"); const go = ()=>m.scrollIntoView({block:"center"}); setTimeout(go,60); addEventListener("load",()=>setTimeout(go,120),{once:true}); }
}

/* ------------------------------------------------- click-to-load YouTube */
function lazyVideos(){
  document.querySelectorAll(".vid[data-yt]").forEach(box=>{
    box.addEventListener("click",()=>{
      const id = box.dataset.yt;
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0"
        title="accordion.sg performance" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
        allowfullscreen></iframe>`;
    });
  });
}

function buildAllShops(){ document.querySelectorAll("#shop,[data-kind]").forEach(h=>{ if(!h.dataset.built){h.dataset.built="1"; buildShop(h);} }); }
function relabelShops(){ document.querySelectorAll("#shop,[data-kind]").forEach(host=>{
  host.querySelectorAll(".prod").forEach(card=>{
    const p = CATALOGUE.find(x=>x.id===card.dataset.id); if(!p) return;
    syncCard(card,p);
    card.querySelector(".tier").textContent = T(...TIER[p.tier.split(" ")[0]]);
    card.querySelector(".made").textContent = T(...MADE[p.origin]);
    card.querySelector(".lead").textContent = leadText(p.lead);
    card.querySelectorAll("[data-k]").forEach(e=>{ e.textContent = T(e.dataset.k, e.dataset.fb); });
    const ol = card.querySelector(".optlabel"); if(ol) ol.textContent = T(...PICK[p.options||"bass"]);
  });
}); }
document.addEventListener("accsg:lang", relabelShops);
document.addEventListener("DOMContentLoaded",()=>{ window.ACCSG_hydrateWhatsApp(); buildAllShops(); lazyVideos(); });

/* blog category filter */
document.addEventListener("DOMContentLoaded",()=>{
  const segs=document.querySelectorAll("#cats,.seg.cats"); if(!segs.length) return;
  const q=new URLSearchParams(location.search).get("c");
  segs.forEach(seg=>{
    /* one .posts grid per language block, so filter them all */
    const posts=seg.parentNode.querySelectorAll("#posts,.posts");
    const apply=(c)=>{ if(!posts.length) return;
      posts.forEach(g=>g.querySelectorAll(".post").forEach(p=>{p.style.display=(c==="all"||p.dataset.cat===c)?"":"none";})); };
    seg.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
      seg.querySelectorAll("button").forEach(x=>x.classList.remove("on"));
      b.classList.add("on"); apply(b.dataset.cat);
      const u=new URL(location.href);
      if(b.dataset.cat==="all") u.searchParams.delete("c"); else u.searchParams.set("c",b.dataset.cat);
      history.replaceState(null,"",u);
    }));
    if(q){const b=seg.querySelector('[data-cat="'+q+'"]'); if(b) b.click();}
  });
});

/* mobile menu */
document.addEventListener("DOMContentLoaded",()=>{
  const b=document.getElementById("burger"), n=document.getElementById("navlinks");
  if(!b||!n) return;
  b.addEventListener("click",()=>{
    const open=n.classList.toggle("open");
    b.classList.toggle("on",open);
    b.setAttribute("aria-expanded",open?"true":"false");
  });
  n.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    n.classList.remove("open"); b.classList.remove("on"); b.setAttribute("aria-expanded","false");
  }));
  /* desktop: if the links + language + "Book us" don't fit on one line (long
     languages, mid widths), fold the header into the burger menu instead of wrapping */
  const nav=document.querySelector(".nav"), first=n.querySelector("a"), cta=n.querySelector(".navcta");
  const fit=()=>{
    if(!nav||!first||!cta) return;
    nav.classList.remove("navfold");
    if(window.innerWidth<=820) return;
    const nr=n.getBoundingClientRect(), wr=nav.querySelector(".wordmark").getBoundingClientRect();
    if(cta.getBoundingClientRect().top-first.getBoundingClientRect().top>8 ||
       (nr.left<wr.right && nr.right>wr.left)){
      nav.classList.add("navfold");
    } else { n.classList.remove("open"); b.classList.remove("on"); b.setAttribute("aria-expanded","false"); }
  };
  fit();
  window.addEventListener("resize",fit);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("load",fit);
});


/* ============================================================================
   Language runtime. Every language is a real static page: English at the root,
   the others in /<lang>/ (built by tools/i18n.py). window.ACCSG_PAGE carries the
   page's language and the URL of this page in every other language; the header
   picker navigates there and remembers the choice. Old ?lang=xx links on English
   URLs are redirected by a small script in each page's <head>.
   Pages without ACCSG_PAGE fall back to the old in-page switching.
   ========================================================================== */
(function(){
  var PAGE   = window.ACCSG_PAGE   || null;
  var I18N   = window.ACCSG_I18N   || {};
  var META   = window.ACCSG_META   || {title:{},desc:{}};
  var LANGS  = window.ACCSG_LANGS  || [["en","en","English"]];
  var ALIAS  = window.ACCSG_ALIAS  || {};        // lang -> lang whose block it shares
  var RELOAD = window.ACCSG_RELOAD_ON_LANG === true;
  var KEYS   = LANGS.map(function(x){return x[0];});
  var CODE   = {}; LANGS.forEach(function(x){CODE[x[0]]=x[1];});
  var KEY    = "accsg.lang";

  function store(v){ try{ localStorage.setItem(KEY,v); }catch(e){} }
  function recall(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }

  function pick(){
    if(PAGE && PAGE.lang) return PAGE.lang;
    var q = new URLSearchParams(location.search).get("lang");
    if(q && KEYS.indexOf(q)>=0) return q;
    var s = recall();
    if(s && KEYS.indexOf(s)>=0) return s;
    var nav = (navigator.languages||[navigator.language||"en"]);
    for(var i=0;i<nav.length;i++){
      var n = String(nav[i]).toLowerCase();
      if(n.indexOf("zh")===0) return KEYS.indexOf("zh")>=0?"zh":"en";
      var base = n.split("-")[0];
      if(KEYS.indexOf(base)>=0) return base;
    }
    return "en";
  }

  function apply(lang, push){
    if(KEYS.indexOf(lang)<0) lang="en";
    var shown = ALIAS[lang] || lang;              // fall back to a shared block
    window.ACCSG_CUR = lang;

    document.documentElement.lang = CODE[lang] || lang;

    /* the visible content block */
    var blocks = document.querySelectorAll(".lx");
    if(blocks.length){
      var hit=false;
      blocks.forEach(function(b){
        var on = b.getAttribute("data-l")===shown;
        b.hidden = !on; if(on) hit=true;
      });
      if(!hit) blocks.forEach(function(b){ b.hidden = b.getAttribute("data-l")!=="en"; });
    }

    /* articles: split the active block into hero (h1+lead) and body */
    if(window.ACCSG_SPLIT_ARTICLE){
      var host=document.getElementById("artbody");
      var act=document.querySelector('.arthead .lx[data-l="'+shown+'"]')||document.querySelector('.arthead .lx');
      if(host&&act){
        host.innerHTML="";
        var kids=[].slice.call(act.children);
        kids.forEach(function(n,i){ if(i>1) host.appendChild(n); });
        act.hidden=false;
      }
    }

    /* chrome: nav, footer, labels */
    var dict = I18N[lang] || I18N.en || {};
    document.querySelectorAll("[data-t]").forEach(function(el){
      var k = el.getAttribute("data-t");
      var v = dict[k] || (I18N.en||{})[k];
      if(v!=null) el.textContent = v;
    });
    /* WhatsApp drafts */
    document.querySelectorAll("[data-wa-t]").forEach(function(el){
      var k = el.getAttribute("data-wa-t");
      var v = dict[k] || (I18N.en||{})[k];
      if(v!=null) el.setAttribute("data-wa", v);
    });
    if(window.ACCSG_hydrateWhatsApp) window.ACCSG_hydrateWhatsApp();

    /* title + description */
    if(META.title && META.title[lang]){
      var d=document.createElement("textarea"); d.innerHTML=META.title[lang];
      document.title = d.value;
    }
    if(META.desc && META.desc[lang]){
      var m=document.querySelector('meta[name="description"]');
      var d2=document.createElement("textarea"); d2.innerHTML=META.desc[lang];
      if(m) m.setAttribute("content", d2.value);
    }

    var sel = document.getElementById("langsel");
    if(sel && sel.value!==lang) sel.value = lang;

    if(!PAGE) store(lang);
    if(push){
      var u = new URL(location.href);
      if(lang==="en") u.searchParams.delete("lang"); else u.searchParams.set("lang",lang);
      history.replaceState(null,"",u);
    }
    document.dispatchEvent(new CustomEvent("accsg:lang",{detail:{lang:lang}}));
  }

  function init(){
    var lang = pick();
    apply(lang, false);
    var sel = document.getElementById("langsel");
    if(sel) sel.addEventListener("change", function(){
      var v = sel.value;
      if(PAGE && PAGE.alt && PAGE.alt[v]){            /* static language pages: go to that version */
        store(v);
        var dest = PAGE.alt[v], gone = false;
        var go = function(){ if(gone) return; gone = true; location.href = dest; };
        try{
          if(window.gtag){
            window.gtag("event","language_switch",{from_language:PAGE.lang,to_language:v,
              page:(location.pathname.split("/").pop()||"index.html").replace(/\.html$/,"")||"index",
              transport_type:"beacon",event_callback:go});
            setTimeout(go, 700);
          } else go();
        }catch(e){ go(); }
        return;
      }
      if(RELOAD){                      /* the Score Library builds itself once */
        store(v);
        var u = new URL(location.href); u.searchParams.set("lang", v);
        location.href = u.toString(); return;
      }
      apply(v, true);
    });
    /* internal links keep the language without needing a query string
       (localStorage carries it), so nothing to rewrite. */
  }

  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init);
  else init();

  window.ACCSG_setLang = function(l){ apply(l,true); };
})();

/* ------------------------------------------------------------- GA4 events
   One listener for every call to action on the site. Events (snake_case):
     KEY EVENTS (mark in GA4 > Admin > Events):
       accordion_enquiry   WhatsApp about buying: a product card's enquiry button, "help me choose"
       lesson_enquiry      WhatsApp to book a (trial) lesson
       concert_enquiry     WhatsApp to book a performance / Trio de Tango / "Book us"
       score_download      a PDF downloaded from the Score Library (fired in scores.js)
     OTHER: score_preview, score_open, score_video, whatsapp_contact, email_click,
            social_click, cta_click (internal links to lessons / shop / trio / library)
   Nothing here sets cookies; it only sends events through the existing gtag. */
(function(){
  function ev(name, p){ try{ if(window.gtag) window.gtag('event', name, p||{}); }catch(e){} }
  window.ACCSG_track = ev;
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/,'') || 'index';
  var LESSON = /lesson|trial|урок|cours|clase|lezione|aula|Unterricht|Probestunde|课|課|レッスン|레슨|kelas|வகுப்பு|บทเรียน|คลาส|bài học|buổi học|pelajaran|पाठ|कक्षा|klase|aralin|leksyon|درس|دروس/i;
  var BUY = /choose an accordion|order the|question about the|accordéon|acordeón|Akkordeon|fisarmonica|acordeão|аккордеон|手风琴|手風琴|アコーディオン|아코디언|akordion|akordeon|akordyon|அக்கார்டியன்|แอคคอร์เดียน|phong cầm|đàn accordion|अकॉर्डियन|أكورديون/i;
  function decodeWa(h){ try{ return decodeURIComponent((h.split('text=')[1]||'').replace(/\+/g,' ')); }catch(e){ return ''; } }
  function prodInfo(a){
    var card = a.closest('.prod'); if(!card) return null;
    var id = card.getAttribute('data-id'); var p = (typeof CATALOGUE!=='undefined') ? CATALOGUE.filter(function(x){return x.id===id;})[0] : null;
    var on = card.querySelector('.opt.on'); var i = on ? +on.getAttribute('data-i') : 0;
    var v = p && p.variants[i];
    return { item_id: id, item_name: p ? (p.brand+' '+p.name+(p.variants.length>1?' ('+v.label+')':'')) : (card.querySelector('h3')||{}).textContent,
             item_brand: p && p.brand, item_variant: v && v.label, price: v && v.price, item_category: card.getAttribute('data-tier') };
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if(!a) return;
    var h = a.getAttribute('href') || '';
    if (a.id === 'accsg-mDl') return;                                     // score_download fires in scores.js
    if (a.id === 'accsg-mOpen') { ev('score_open', {score_title: (document.getElementById('accsg-mTitle')||{}).textContent}); return; }
    if (a.id === 'accsg-ytOpen') { ev('score_video', {score_title: (document.getElementById('accsg-mTitle')||{}).textContent}); return; }
    var pi = prodInfo(a);
    if (pi && a.classList.contains('enquire')) { ev('accordion_enquiry', {enquiry_type:'product', item_name: pi.item_name, value: pi.price, currency:'SGD', items:[pi]}); return; }
    if (/wa\.me|whatsapp/i.test(h)) {
      var msg = decodeWa(h), t = a.getAttribute('data-wa-t') || '';
      var loc = a.closest('header,nav') ? 'header' : (a.closest('footer') ? 'footer' : 'page');
      if (t === 'wa.book') ev('concert_enquiry', {page: page, link_location: loc});
      else if (t === 'wa.enquiry' && page !== 'lessons' && page.indexOf('shop-') !== 0) ev('whatsapp_contact', {page: page, link_location: loc});
      else if (page === 'lessons' || LESSON.test(msg)) ev('lesson_enquiry', {page: page, link_location: loc, instrument: /BASS|bass/.test(msg) ? 'double_bass' : (/ACCORDION|BAYAN/.test(msg) ? 'accordion' : 'any')});
      else if (page.indexOf('shop-') === 0 || BUY.test(msg)) ev('accordion_enquiry', {enquiry_type:'help_choose', page: page, link_location: loc});
      else ev('concert_enquiry', {page: page, link_location: loc});
      return;
    }
    if (/^mailto:/.test(h)) { ev('email_click', {page: page}); return; }
    if (/youtube\.com|instagram\.com|facebook\.com/.test(h)) { ev('social_click', {network: (h.match(/(youtube|instagram|facebook)/)||[])[1], page: page}); return; }
    var c = a.getAttribute('data-cta');
    if (c || /(^|\/)(lessons|shop-piano|shop-button|trio|library)\.html/.test(h)) ev('cta_click', {target: c || h.replace(/\.html.*$/,''), page: page});
  }, true);
})();

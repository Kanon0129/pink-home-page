// Kanon Suzuki home page: banner, pink house and name, sized together to fit any screen.
// On the home page (where the Code block is) it builds the whole page.
// On every other page of kanonsuzuki.com it adds just the banner at the top.
(() => {
const start = () => {
(() => {
  const mount = document.querySelector('.kanon-home');
  if (window.kanonHomeLoaded) return;
  if (!mount && window.top !== window) return; // leave the Squarespace editor alone
  window.kanonHomeLoaded = true;

  // BANNER LINKS, used on every page
  const left = [
    ['Home', '/'],
    ['Not ads', '/its-not-ads'],
    ['Passion projects', '/passion-projects'],
    ['Live work', mount?.dataset.liveWork]
  ];
  const right = [
    ['Email↗', 'mailto:kanonsuzukicreative@gmail.com'],
    ['Insta↗', mount?.dataset.instagram]
  ];
  const cdn = 'https://images.squarespace-cdn.com/content/v1/69f2388046c477302818f3b7/';
  const mark = 'data:image/webp;base64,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'; // KS logo, also in images/ks.webp
  const logo = cdn + '270844d5-48b5-4080-a1b4-ae553b04d7f2/logo.png?format=750w';

  const style = document.createElement('style');
  style.textContent = `
.kh-page{
  --bar:28px;
  --size:.8; /* how big the house is: 1 fills the screen */
 
  --house:max(120px,min(94vw,1700px,calc((100vh - var(--bar) - 92px)/.71)));
  --house:max(120px,min(94vw,1700px,calc((100svh - var(--bar) - 92px)/.71)));
  box-sizing:border-box;width:100%;height:100vh;height:100dvh;overflow:hidden;display:flex;flex-direction:column;background:#fff;color:#000}
.kh-page *,.kh-bar,.kh-bar *{box-sizing:border-box}
.kh-bar{position:relative;z-index:1000;width:100%}
/* a static page: exactly one screen, no scrolling */
html.kh-static,html.kh-static body{height:100%;overflow:hidden!important;overscroll-behavior:none}
.kh-bar{display:flex;flex:none;min-height:28px;background:#000;font:400 clamp(11px,.95vw,15px)/1 var(--body-font-font-family,"IBM Plex Mono"),monospace;letter-spacing:-.04em;text-transform:uppercase}
.kh-bar>*{display:flex;align-items:center;justify-content:center;padding:0 18px;white-space:nowrap;color:#fff!important;text-decoration:none!important;background:none;border:0 solid #fff}
.kh-bar .kh-l{border-right-width:1px}
.kh-bar .kh-r{border-left-width:1px}
.kh-bar .kh-gap{flex:1;padding:0}
.kh-bar .kh-mark img{display:block;width:auto;height:14px;max-width:none;margin:0}
.kh-bar a:hover,.kh-bar a:focus-visible{background:#e9e95d;color:#000!important}
.kh-main{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(28px,9vh,100px);padding:24px 0}
.kh-page .kh-main .ph-house{width:calc(var(--house)*var(--size));flex:none;margin:0}
.kh-name{display:block;width:calc(var(--house)*.334);height:auto}
@media(max-width:700px){
  .kh-page{--bar:68px;--size:.92}
  .kh-name{width:calc(var(--house)*.41)}
  .kh-bar{flex-wrap:wrap;font-size:clamp(10px,3vw,14px)}
  .kh-bar>*{padding:0 6px;min-height:34px}
  .kh-bar .kh-l{flex:1 1 auto}
  .kh-bar .kh-l.kh-last{border-right-width:0}
  .kh-bar .kh-gap{flex:0 0 100%;height:0;min-height:0}
  .kh-bar .kh-r{flex:1 1 auto;border-top:1px solid #fff}
  .kh-bar .kh-r.kh-first{border-left-width:0}
  .kh-bar .kh-mark{flex:0 0 44px}
}
`;
  document.head.append(style);

  const page = document.createElement('div');
  page.className = 'kh-page';
  const bar = document.createElement('nav');
  bar.className = 'kh-bar';
  bar.setAttribute('aria-label', 'Main');
  const word = ([text, link], cls) => {
    // A word with no link yet shows as plain text
    const el = document.createElement(link ? 'a' : 'span');
    if (link) el.href = link;
    if (/^https?:/.test(link || '')) { el.target = '_blank'; el.rel = 'noopener'; }
    el.textContent = text; el.className = cls;
    bar.append(el);
  };
  left.forEach((w, i) => word(w, i === left.length - 1 ? 'kh-l kh-last' : 'kh-l'));
  bar.append(Object.assign(document.createElement('span'), { className: 'kh-gap' }));
  right.forEach((w, i) => word(w, i ? 'kh-r' : 'kh-r kh-first'));
  const s = document.createElement('span');
  s.className = 'kh-r kh-mark';
  s.append(Object.assign(new Image(), { src: mark, alt: 'KS' }));
  bar.append(s);

  if (!mount) { document.body.prepend(bar); return; }

  const main = document.createElement('div');
  main.className = 'kh-main';
  main.append(
    Object.assign(document.createElement('div'), { className: 'ph-house' }),
    Object.assign(new Image(), { className: 'kh-name', src: logo, alt: 'Kanon Suzuki', width: 518, height: 119 })
  );
  page.append(bar, main);

  // On the live site, take over the whole section so nothing can drift or overlap.
  // Inside the Squarespace editor, stay in the block so everything remains editable.
  const section = mount.closest('.page-section');
  if (section && window.top === window) { section.before(page); section.style.display = 'none'; document.documentElement.classList.add('kh-static'); }
  else mount.append(page);
})();

// The pink house
(() => {
  if (window.pinkHouseLoaded || !document.querySelector('.ph-house')) return;
  window.pinkHouseLoaded = true;
  const style = document.createElement('style');
  style.textContent = `
:is(.ph-house,.ph-tag){
  /* On Squarespace this picks up the site's own heading font */
  --font:var(--heading-font-font-family,"nimbus-sans-narrow","Nimbus Sans Narrow"),"Heading stand-in","Arial Narrow",sans-serif;
  --tag-size:14px;
  --tag-text:#000;
  --tag-highlight:#e9e95d;
  --glow:#fff;
  --pulse:2.4s; /* one pulse of the glow, dim to bright and back */
  --fade:.4s; /* how long one image takes to fade into the next */
}
.ph-house{position:relative;margin:0 auto;box-sizing:border-box;container-type:inline-size;aspect-ratio:1250/790;width:min(100%,calc((100vh - 32px)*1250/790),1500px)}
.ph-house img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0;object-fit:fill;opacity:0;pointer-events:none;transition:opacity var(--fade) ease-in-out}
.ph-house img.on{opacity:1}
/* the pink house stays solid underneath while another image fades in or out over it */
.ph-house .ph-home{transition:opacity .2s linear var(--fade)}
.ph-house .ph-home.on{transition:none}
/* the glowing objects */
.ph-object,.ph-room{position:absolute;pointer-events:none}
.ph-object,.ph-room{transition:opacity var(--fade) ease-in-out}
.ph-house .ph-object img{opacity:1;transform:scale(var(--grow))}
.ph-house .ph-object .ph-glow{filter:drop-shadow(0 0 .3cqw var(--glow)) drop-shadow(0 0 .9cqw var(--glow)) drop-shadow(0 0 1.8cqw var(--glow));animation:ph-pulse var(--pulse) ease-in-out infinite}
@keyframes ph-pulse{0%,100%{opacity:.4}50%{opacity:1}}
.ph-room svg{animation:ph-pulse var(--pulse) ease-in-out infinite;display:block;width:100%;height:100%}
.ph-room polygon{fill:none;stroke:var(--glow);stroke-width:3.6cqw;vector-effect:non-scaling-stroke;filter:blur(1.1cqw)}
@media(prefers-reduced-motion:reduce){.ph-house .ph-object .ph-glow,.ph-room svg{animation:none}}
.ph-house.ph-swapped :is(.ph-object,.ph-room){opacity:0}
.ph-house a{position:absolute!important;border:0;background:none;outline:0;-webkit-tap-highlight-color:transparent}
.ph-house a:focus-visible{outline:3px solid #000;outline-offset:3px}
@media(hover:hover){.ph-house a{cursor:none}}
/* bigger tap areas on phones */
@media(pointer:coarse){.ph-house a::after{content:"";position:absolute;inset:-12px}}
.ph-tag{position:fixed;left:0;top:0;z-index:99999;font-family:var(--font);padding:0 .16em;background:linear-gradient(var(--tag-highlight),var(--tag-highlight)) 0 100%/100% calc(100% - .14em) no-repeat;color:var(--tag-text);font-weight:700;font-size:var(--tag-size);line-height:1.3;letter-spacing:-.035em;text-transform:uppercase;white-space:nowrap;pointer-events:none;visibility:hidden}
`;
  document.head.append(style);

  // Where the pictures are: 'username/repository' on GitHub
  const github = 'Kanon0129/pink-home-page';

  // EDIT HERE: name = the text the cursor turns into, link = the page it opens.
  // box = the hover area in the house: left, top, width, height in %.
  // cut = the glowing object, at = where it sits, grow = how much bigger than in the original picture.
  const pages = [
    { name: 'Asics',  link: '/ascics',  image: 'asics-2',  box: [36.2, 30.2, 8.4, 8.6], cut: 'cut-asics', at: [37.6, 33.54, 5.52, 4.68], grow: 1.3 },
    { name: 'Action on Empty Homes', link: '/action-on-empty-homes', image: 'action', box: [64.4, 15.8, 31.0, 22.4], shape: 'polygon(0 0,100% 100%,0 100%)' },
    { name: 'Chinese Tourism Board',  link: '/china-tourist-board',  image: 'china',  box: [28.4, 47.4, 13.6, 18.6], cut: 'cut-china', at: [29.12, 49.87, 12.0, 15.06], grow: 1.08 },
    { name: 'Flake',  link: '/flakes',  image: 'flake-3',  box: [32.8, 75.2, 10.2, 9.6], cut: 'cut-flake', at: [34.32, 78.99, 7.36, 3.8], grow: 1.25 },
    { name: 'Andrex', link: '/loo-roll', image: 'toilet-2', box: [6.0, 80.0, 7.0, 11.0], cut: 'cut-toilet', at: [7.04, 82.78, 4.96, 6.84], grow: 1.4 }
  ];

  const base = `https://cdn.jsdelivr.net/gh/${github}@main/`;
  const file = name => `${base}images/${name}.webp`;
  // Stand-in for Nimbus Sans Narrow, used only if the site's own heading font isn't found
  const font = new FontFace('Heading stand-in', `url(${base}fonts/heading.woff2)`, { weight: '700' });
  document.fonts.add(font); font.load().catch(() => {});

  const house = document.querySelector('.ph-house');
  const label = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'ph-tag', ariaHidden: 'true' }));
  // If a picture isn't found, try the other places it may have been uploaded to
  const raw = `https://raw.githubusercontent.com/${github}/main/`;
  const places = [`${base}images/`, `${raw}images/`, raw, `${raw}upload-to-github/images/`];
  house.addEventListener('error', e => {
    const img = e.target, next = (+img.dataset.place || 0) + 1;
    if (img.tagName !== 'IMG' || !places[next]) return;
    img.dataset.place = next;
    img.src = places[next] + img.src.split('/').pop();
  }, true);
  const home = house.appendChild(Object.assign(new Image(), { className: 'ph-home on', src: file('home'), alt: 'A pink dollhouse, cut away to show its rooms' }));
  let shown = home, active = null, touch = false;

  const place = (x, y) => {
    const w = label.offsetWidth, h = label.offsetHeight;
    x = Math.max(4, Math.min(x - w / 2, innerWidth - w - 4));
    y = Math.max(4, Math.min(y - h / 2, innerHeight - h - 4));
    label.style.transform = `translate(${x}px,${y}px)`;
  };
  const swap = img => { house.classList.toggle('ph-swapped', img !== home); shown.classList.remove('on'); img.classList.add('on'); shown = img; };
  const show = (a, x, y) => {
    active = a; swap(a.picture);
    label.textContent = a.page.name;
    label.style.visibility = 'visible';
    place(x, y);
  };
  const reset = () => { active = null; swap(home); label.style.visibility = 'hidden'; };

  for (const page of pages) {
    const img = new Image();
    img.src = file(page.image); img.alt = '';
    house.append(img);
    const extra = document.createElement('div');
    const at = page.at || page.box;
    ['left', 'top', 'width', 'height'].forEach((k, i) => extra.style[k] = at[i] + '%');
    if (page.cut) {
      extra.className = 'ph-object';
      extra.style.setProperty('--grow', page.grow);
      extra.innerHTML = `<img class="ph-glow" src="${file(page.cut)}" alt=""><img src="${file(page.cut)}" alt="">`;
    } else {
      extra.className = 'ph-room'; extra.style.clipPath = page.shape;
      extra.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="0,0 100,100 0,100"/></svg>';
    }
    house.append(extra);
    const a = document.createElement('a');
    a.href = page.link; a.setAttribute('aria-label', page.name);
    a.page = page; a.picture = img;
    ['left', 'top', 'width', 'height'].forEach((k, i) => a.style[k] = page.box[i] + '%');
    if (page.shape) a.style.clipPath = page.shape;
    const above = () => { const r = a.getBoundingClientRect(); show(a, r.left + r.width / 2, r.top - 24); };

    a.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show(a, e.clientX, e.clientY); });
    a.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') place(e.clientX, e.clientY); });
    a.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') reset(); });
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) above(); });
    a.addEventListener('blur', () => { if (active === a) reset(); });
    // Phones have no hover: first tap shows the picture and name, second tap opens the page.
    a.addEventListener('click', e => { if (touch && active !== a) { e.preventDefault(); above(); } });
    house.append(a);
  }
  addEventListener('pointerdown', e => {
    touch = e.pointerType === 'touch';
    if (touch && active && !e.target.closest('.ph-house a')) reset();
  }, true);
  addEventListener('keydown', () => { touch = false; }, true);
  addEventListener('pageshow', e => { if (e.persisted) reset(); });
})();
};
// If this loads before the page has finished arriving, wait for it
if (document.readyState === 'loading' && !document.querySelector('.kanon-home')) addEventListener('DOMContentLoaded', start);
else start();
})();

// Pink house home page. Loaded by the Code block on kanonsuzuki.com
(() => {
  if (window.pinkHouseLoaded) return;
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
    { name: 'Asics',  link: '/ascics',  image: 'asics',  box: [36.2, 30.2, 8.4, 8.6], cut: 'cut-asics', at: [37.6, 33.54, 5.52, 4.68], grow: 1.3 },
    { name: 'Action on Empty Homes', link: '/action-on-empty-homes', image: 'action', box: [64.4, 15.8, 31.0, 22.4], shape: 'polygon(0 0,100% 100%,0 100%)' },
    { name: 'Chinese Tourism Board',  link: '/china-tourist-board',  image: 'china',  box: [28.4, 47.4, 13.6, 18.6], cut: 'cut-china', at: [29.12, 49.87, 12.0, 15.06], grow: 1.08 },
    { name: 'Flake',  link: '/flakes',  image: 'flake-2',  box: [32.8, 75.2, 10.2, 9.6], cut: 'cut-flake', at: [34.32, 78.99, 7.36, 3.8], grow: 1.25 },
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

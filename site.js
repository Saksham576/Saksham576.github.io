{
  const $ = id => document.getElementById(id);
  const home = $('homepage'), pages = [...document.querySelectorAll('.page')], tabs = [...document.querySelectorAll('.menu .t')];
  const mark = name => tabs.forEach(t => t.hash === '#' + name ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));

  // Films
  const FILMS = [
    ['ubaal', 'Ubaal', '3D film, 15 s'], ['pahar', 'Pahar', '3D film, 18 s'], ['phataka', 'Phataka', 'Vertical 3D ad, 13 s'],
    ['dabba', 'Dabba', 'App film, 15 s'], ['the-847', 'The 8:47 Fast', 'Kinetic type, 16 s'], ['five-logos', 'Five logos, moving', 'Motion design, 16 s'],
  ];
  $('reel').innerHTML = FILMS.map(([id, name, kind]) => `<button type="button" data-film="${id}" data-name="${name}"><div class="f"><video muted loop playsinline preload="none" poster="img/${id}.webp" data-src="vid/${id}.mp4" tabindex="-1" aria-hidden="true"></video></div><b>${name}</b><span>${kind}</span></button>`).join('');
  const player = $('player'), film = player.querySelector('video');
  $('reel').addEventListener('click', e => {
    const b = e.target.closest('[data-film]');
    if (!b) return;
    $('player-name').textContent = b.dataset.name;
    film.src = `films/${b.dataset.film}.mp4`;
    player.showModal();
    film.play().catch(() => {});
  });
  $('player-close').addEventListener('click', () => player.close());
  player.addEventListener('click', e => { if (e.target === player) player.close(); });
  player.addEventListener('close', () => { film.pause(); film.removeAttribute('src'); film.load(); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const loops = new IntersectionObserver(list => list.forEach(({target: v, isIntersecting}) => {
      if (!isIntersecting) return v.pause();
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    }), {threshold: .25});
    document.querySelectorAll('#reel video').forEach(v => loops.observe(v));
  }

  // Which menu item is lit while scrolling the home page
  const PARTS = [['home', 'home'], ['projects', 'projects'], ['films', 'films'], ['about', 'about'], ['education', 'about'], ['contact', 'contact']];
  const light = () => {
    const page = pages.find(p => !p.hidden), line = innerHeight * .4;
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    if (page) return mark(end || $('contact').getBoundingClientRect().top < line ? 'contact' : 'projects');
    mark(end ? 'contact' : PARTS.filter(([id]) => $(id).getBoundingClientRect().top <= line).pop()?.[1] ?? 'home');
  };
  let due = 0;
  addEventListener('scroll', () => { due ||= requestAnimationFrame(() => { due = 0; light(); }); }, {passive: true});

  // Each project is its own view, opened by its #name
  const go = first => {
    const name = location.hash.slice(1), page = pages.find(p => p.id === name), was = pages.find(p => !p.hidden);
    if (name === 'contact') { if (!first) $('contact').scrollIntoView(); return light(); }
    home.hidden = !!page;
    pages.forEach(p => { p.hidden = p !== page; });
    document.title = page ? page.querySelector('h2').textContent + ' by Saksham Tiwari' : 'Saksham Tiwari';
    if (page) {
      scrollTo({top: 0, behavior: 'instant'});
      page.querySelector('h2').focus({preventScroll: true});
    } else if (was || first) {
      const target = name && name !== 'home' && $(name);
      if (target) target.scrollIntoView({behavior: 'instant'});
      else if (was) scrollTo({top: 0, behavior: 'instant'});
    }
    light();
  };
  addEventListener('hashchange', () => go(false));
  // "Home" and repeat taps on the same item still move the page
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash && !a.closest('.page')) {
      e.preventDefault();
      a.hash === '#home' ? scrollTo({top: 0}) : $(a.hash.slice(1)).scrollIntoView();
    }
  });
  go(true);

  $('copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText('saksham90485@gmail.com'); b.textContent = 'Copied'; }
    catch { b.textContent = 'Select the address to copy it'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 2000);
  });
}

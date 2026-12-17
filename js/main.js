/* Lume Nutrição Feminina · v10. Sem bibliotecas: carrossel de depoimentos, imagens das etapas, contagem das credenciais
   e barra fixa no celular. */
(function () {
  // Depoimentos
  var quotes = document.querySelectorAll('.quote');
  var idx = 0;
  var qi = document.getElementById('q-i');
  function show(n) {
    quotes[idx].classList.remove('is-active');
    idx = (n + quotes.length) % quotes.length;
    quotes[idx].classList.add('is-active');
    if (qi) qi.textContent = idx + 1;
  }
  // troca automática a cada 3s; pausa com o mouse ou o foco em cima e recomeça depois de um clique
  var quotesBox = document.querySelector('.quotes');
  var reduceQ = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null;
  function start() { if (!reduceQ && quotes.length > 1) { stop(); timer = setInterval(function () { show(idx + 1); }, 3000); } }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  document.querySelectorAll('[data-q]').forEach(function (b) {
    b.addEventListener('click', function () { show(idx + Number(b.dataset.q)); start(); });
  });
  if (quotesBox) {
    quotesBox.addEventListener('mouseenter', stop);
    quotesBox.addEventListener('mouseleave', start);
    quotesBox.addEventListener('focusin', stop);
    quotesBox.addEventListener('focusout', start);
  }
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  start();

  // Etapas: a imagem à esquerda acompanha a etapa sob o mouse ou o foco
  var steps = document.querySelectorAll('#steps li');
  var shots = document.querySelectorAll('.steps-preview img');
  function setStep(i) {
    steps.forEach(function (s) { s.classList.toggle('is-active', s.dataset.step === String(i)); });
    shots.forEach(function (s) { s.classList.toggle('is-active', s.dataset.step === String(i)); });
  }
  steps.forEach(function (s) {
    s.addEventListener('mouseenter', function () { setStep(s.dataset.step); });
    s.addEventListener('focus', function () { setStep(s.dataset.step); });
  });

  // Credenciais: contagem progressiva até o valor quando a faixa entra na tela
  var counters = document.querySelectorAll('[data-count]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(el, v) {
    var dec = Number(el.dataset.decimals || 0);
    var txt = v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    el.textContent = (el.dataset.prefix || '') + txt + (el.dataset.suffix || '');
  }
  function run(el) {
    var end = Number(el.dataset.count), t0 = null, dur = 1600;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      var dec = Number(el.dataset.decimals || 0);
      var v = dec ? Math.round(end * e * Math.pow(10, dec)) / Math.pow(10, dec) : Math.round(end * e);
      fmt(el, v);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    counters.forEach(function (el) { fmt(el, 0); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io.observe(el); });
  }

  // Títulos: quebra em palavras para a revelação palavra por palavra
  document.querySelectorAll('[data-words]').forEach(function (el) {
    if (el.querySelector('.w')) return;
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true"><span style="transition-delay:' + (i * 0.05).toFixed(2) + 's">' + w + '</span></span>';
    }).join(' ');
  });
  var h1 = document.querySelector('h1[data-words]');
  if (h1) setTimeout(function () { h1.classList.add('is-in'); }, 80);

  // Revelação ao rolar: cada bloco aparece uma vez, quando entra na tela
  var revealEls = document.querySelectorAll('[data-reveal], [data-stagger], [data-reveal-img], [data-words]');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Paralaxe leve nas fotos marcadas com data-parallax
  var px = document.querySelectorAll('[data-parallax]');
  var reduceP = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (px.length && !reduceP) {
    var ticking = false;
    function paint() {
      var vh = window.innerHeight;
      px.forEach(function (f) {
        var r = f.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var k = Number(f.dataset.parallax) || 0.05;
        var shift = ((r.top + r.height / 2) - vh / 2) * -k;
        var img = f.querySelector('img');
        if (img) img.style.translate = '0 ' + shift.toFixed(1) + 'px';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
    window.addEventListener('resize', paint);
    paint();
  }

  // Cabeçalho com sombra depois de rolar
  var head = document.querySelector('.site-head');
  function onScroll() { if (head) head.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Barra fixa no celular depois que o botão da abertura sai da tela
  var bar = document.getElementById('mobile-bar');
  var cta = document.getElementById('hero-cta');
  if (bar && cta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      bar.classList.toggle('is-visible', !e[0].isIntersecting && e[0].boundingClientRect.top < 0);
    }).observe(cta);
  }
})();

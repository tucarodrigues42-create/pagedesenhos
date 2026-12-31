// Leva para o checkout a origem da visita (UTMs do anúncio ou da bio).
const aceitos = ['src', 'sck', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const visita = new URLSearchParams(location.search);
for (const a of document.querySelectorAll('a[data-pos]')) {
  const u = new URL(a.href);
  for (const k of aceitos) if (visita.get(k)) u.searchParams.set(k, visita.get(k));
  a.href = u;
}

// Botão fixo no celular: só aparece quando nenhum outro botão de compra está na tela.
const barra = document.getElementById('barra');
const visiveis = new Set();
const olho = new IntersectionObserver(es => {
  for (const e of es) e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target);
  barra.hidden = visiveis.size > 0;
});
for (const id of ['b1', 'b2', 'b3']) olho.observe(document.getElementById(id));

// Ampliar páginas do livro.
const ver = document.getElementById('ver');
const foto = document.getElementById('foto');
for (const a of document.querySelectorAll('.pg')) {
  a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || !ver.showModal) return;
    e.preventDefault();
    foto.removeAttribute('src');
    foto.src = a.href;
    foto.alt = a.querySelector('img').alt;
    document.getElementById('cap').textContent = a.dataset.cap;
    ver.showModal();
  });
}
ver.addEventListener('click', e => { if (e.target === ver) ver.close(); });

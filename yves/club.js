// Projection des rangées de miroirs sur la sphère.
const ball = document.querySelector('.ball svg');
const svg = 'http://www.w3.org/2000/svg';
function project(row, column) {
  const latitude = row * Math.PI / 18;
  const longitude = column * Math.PI / 20;
  return [50 * Math.cos(latitude) * Math.sin(longitude), 50 * Math.sin(latitude)];
}
for (let row = -9; row < 9; row++) {
  for (let col = -10; col < 10; col++) {
    const tile = document.createElementNS(svg, 'polygon');
    tile.setAttribute('points', [
      project(row, col), project(row, col + 1),
      project(row + 1, col + 1), project(row + 1, col)
    ].join(' '));
    const light = 81 - Math.hypot(row + 3, col + 3) * 4 + Math.random() * 38 - 16;
    tile.setAttribute('fill', 'hsl(' + (col < 1 ? 325 : 218) + ',78%,' + light + '%)');
    tile.setAttribute('stroke', '#2a193e');
    tile.setAttribute('stroke-width', '.55');
    if ((row + col) % 4 === 0) {
      tile.style.animation = 'flash 4s ' + (col - 10) * .2 + 's infinite';
    }
    ball.append(tile);
  }
}
const decor = document.querySelector('.decor');
for (let i = 0; i < 38; i++) {
  const dot = document.createElement('span');
  dot.className = 'glint';
  dot.style.left = (Math.random() * 110 - 10) + '%';
  dot.style.top = (Math.random() * 80 + 5) + '%';
  dot.style.animationDelay = -Math.random() * 6 + 's';
  decor.prepend(dot);
}

const lights = document.getElementById('lights');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function setPause(paused) {
  document.documentElement.classList.toggle('paused', paused);
  document.documentElement.classList.toggle('playing', !paused);
  lights.setAttribute('aria-pressed', String(paused));
  document.getElementById('label').textContent = paused ? 'Animer la scène' : 'Pause lumières';
}
setPause(reduced.matches);
lights.hidden = false;
lights.onclick = () => setPause(lights.getAttribute('aria-pressed') !== 'true');
reduced.addEventListener('change', event => setPause(event.matches));

document.querySelectorAll('details').forEach(track => {
  const path = track.querySelector('a').getAttribute('href');
  const url = 'https://mistertwin.com' + path;
  const actions = track.querySelector('.actions');
  const copy = document.createElement('button');
  copy.textContent = 'Copier le lien';
  copy.setAttribute('aria-live', 'polite');
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      copy.textContent = 'Lien copié ✓';
      setTimeout(() => copy.textContent = 'Copier le lien', 2200);
    } catch {
      window.prompt('Copie ce lien pour le partager', url);
    }
  };
  actions.append(copy);
  if (navigator.share) {
    const share = document.createElement('button');
    share.textContent = 'Partager ↗';
    share.onclick = async () => {
      try {
        await navigator.share({url});
      } catch (error) {
        if (error.name !== 'AbortError') window.prompt('Lien à partager', url);
      }
    };
    actions.append(share);
  }
});

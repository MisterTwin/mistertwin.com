const feedback = document.querySelector('.gift-feedback');
let feedbackTimeout;

function showFeedback(message) {
  clearTimeout(feedbackTimeout);
  feedback.textContent = message;
  feedback.classList.add('is-visible');
  feedbackTimeout = setTimeout(() => {
    feedback.classList.remove('is-visible');
    feedback.textContent = '';
  }, 2600);
}

async function copyPage(url, button) {
  try {
    await navigator.clipboard.writeText(url);
    showFeedback('Lien copié ✓ Tu peux maintenant le coller dans ton message.');
    button.textContent = 'Lien copié ✓';
    return true;
  } catch {
    window.prompt('Copie ce lien pour le partager', url);
    return false;
  }
}

document.querySelectorAll('.gift-card').forEach(card => {
  const pageLink = card.querySelector('.page-link');
  const copyButton = card.querySelector('.copy-link');
  const shareLink = card.querySelector('.share-link');
  const url = new URL(pageLink.getAttribute('href'), 'https://mistertwin.com').href;
  const title = pageLink.firstChild.textContent.trim();
  let resetTimeout;

  async function copy() {
    clearTimeout(resetTimeout);
    const copied = await copyPage(url, copyButton);
    if (copied) {
      resetTimeout = setTimeout(() => {
        copyButton.textContent = 'Copier le lien';
      }, 2400);
    } else {
      copyButton.textContent = 'Copier le lien';
    }
  }

  copyButton.hidden = false;
  copyButton.addEventListener('click', copy);

  if (typeof navigator.share === 'function') {
    shareLink.addEventListener('click', async event => {
      event.preventDefault();
      try {
        await navigator.share({ title, url });
      } catch (error) {
        if (error.name !== 'AbortError') {
          await copy();
        }
      }
    });
  } else {
    shareLink.textContent = 'WhatsApp';
    shareLink.setAttribute('aria-label', `Partager ${title} sur WhatsApp`);
  }
});

const confetti = document.querySelector('.gift-confetti');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let confettiTimeout;

document.querySelector('#ouvrir-cadeau').addEventListener('click', () => {
  if (reducedMotion.matches) return;

  clearTimeout(confettiTimeout);
  const colors = ['#c9a461', '#ffe4a8', '#f5efe6', '#d2a762', '#a16c3b'];
  const pieces = document.createDocumentFragment();

  for (let i = 0; i < 54; i++) {
    const piece = document.createElement('span');
    piece.style.setProperty('--x', `${Math.random() * 100}%`);
    piece.style.setProperty('--size', `${7 + Math.random() * 12}px`);
    piece.style.setProperty('--color', colors[i % colors.length]);
    piece.style.setProperty('--drift', `${Math.random() * 240 - 120}px`);
    piece.style.setProperty('--spin', `${360 + Math.random() * 720}deg`);
    piece.style.setProperty('--duration', `${1.2 + Math.random()}s`);
    piece.style.setProperty('--delay', `${Math.random() * .28}s`);
    pieces.append(piece);
  }

  confetti.replaceChildren(pieces);
  confettiTimeout = setTimeout(() => confetti.replaceChildren(), 2600);
});

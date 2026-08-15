const modal = document.getElementById('letterModal');
const openLetter = document.getElementById('openLetter');
const closeLetter = document.getElementById('closeLetter');
const envelope = document.getElementById('envelope');
const heartButton = document.getElementById('heartButton');
const toast = document.getElementById('toast');

function showLetter() {
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function hideLetter() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
openLetter.addEventListener('click', showLetter);
closeLetter.addEventListener('click', hideLetter);
modal.addEventListener('click', (e) => { if (e.target === modal) hideLetter(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideLetter(); });

envelope.addEventListener('click', () => {
  envelope.classList.toggle('open');
  if (envelope.classList.contains('open')) setTimeout(showLetter, 420);
});

heartButton.addEventListener('click', () => {
  toast.classList.add('show');
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = ['❤️','💗','💕','💖','🥺'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 4) + 's';
    heart.style.fontSize = (14 + Math.random() * 22) + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7500);
  }
  setTimeout(() => toast.classList.remove('show'), 2500);
});

setInterval(() => {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '♡';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (7 + Math.random() * 6) + 's';
  heart.style.fontSize = (12 + Math.random() * 16) + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}, 1100);

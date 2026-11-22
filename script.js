// Spotlight follows the pointer in the hero
const hero = document.querySelector('.hero');
hero.addEventListener('pointermove', (e) => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--x', (e.clientX - r.left) + 'px');
  hero.style.setProperty('--y', (e.clientY - r.top) + 'px');
});

// Scan bar travels with the wordmark reveal
const scan = document.querySelector('.scan');
if (scan && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  scan.animate(
    [{ opacity: 1, insetInlineEnd: '100%' }, { opacity: 1, insetInlineEnd: '0%' }, { opacity: 0, insetInlineEnd: '0%' }],
    { duration: 1800, delay: 200, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }
  );
}

// No backend: the booking form opens the visitor's email app
document.getElementById('bookForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent('طلب جديد من ' + f.get('name'));
  const body = encodeURIComponent(f.get('msg') + '\n\n- ' + f.get('name'));
  location.href = 'mailto:momamoahas@gmail.com?subject=' + subject + '&body=' + body;
});

document.getElementById('year').textContent = new Date().getFullYear();

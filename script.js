/* 无需服务器。用浏览器直接打开 index.html 即可运行。 */
document.documentElement.classList.add('js');

// 移动端菜单：同步辅助阅读状态，支持 Escape 和点击外部关闭。
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-nav');
function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.menu-label').textContent = open ? '关闭' : '菜单';
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));

// 根据当前滚动位置高亮导航。
const navLinks = [...menu.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.hash));
const header = document.querySelector('.nav-header');
let scrollPending = false;
function updateActiveSection() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
  const offset = document.querySelector('.nav-header').offsetHeight + 100;
  let active = sections[0];
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= offset) active = section;
  });
  navLinks.forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollPending = false;
}
window.addEventListener('scroll', () => {
  if (!scrollPending) {
    scrollPending = true;
    requestAnimationFrame(updateActiveSection);
  }
}, { passive: true });
updateActiveSection();

// 原生 dialog 提供焦点限制和 Escape 关闭；方向键 / 按钮 / 触摸切换。
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const caption = lightbox.querySelector('#lightbox-caption');
const count = lightbox.querySelector('#lightbox-count');
const imageButtons = [...document.querySelectorAll('[data-view]')];
const collection = [];
imageButtons.forEach(button => {
  if (!collection.some(item => item.name === button.dataset.view)) {
    collection.push({name: button.dataset.view, caption: button.dataset.caption, src: button.querySelector('img').getAttribute('src')});
  }
});
let currentIndex = 0;
let lastTrigger = null;
function showImage(index) {
  currentIndex = (index + collection.length) % collection.length;
  const item = collection[currentIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.caption;
  caption.textContent = item.caption;
  count.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(collection.length).padStart(2, '0')}`;
}
imageButtons.forEach(button => button.addEventListener('click', () => {
  lastTrigger = button;
  showImage(collection.findIndex(item => item.name === button.dataset.view));
  lightbox.showModal();
  document.body.classList.add('modal-open');
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    const rect = lightbox.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  }
});
lightbox.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  lastTrigger?.focus({ preventScroll: true });
});
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showImage(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
let touchStart = null;
lightboxImage.addEventListener('touchstart', event => {
  const touch = event.changedTouches[0];
  touchStart = {x: touch.clientX, y: touch.clientY};
}, { passive: true });
lightboxImage.addEventListener('touchend', event => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart.x;
  const dy = touch.clientY - touchStart.y;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showImage(currentIndex + (dx < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });

// 时间线条目：进入视口时淡入上移；减少动效或旧浏览器下直接显示。
const timelineItems = [...document.querySelectorAll('.timeline-item')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion || !('IntersectionObserver' in window)) {
  timelineItems.forEach(item => item.classList.add('is-visible'));
} else {
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  timelineItems.forEach(item => timelineObserver.observe(item));
}

const floatingCta = document.querySelector('.floating-cta');
const fv = document.querySelector('.fv');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    floatingCta.classList.toggle('is-visible', !entry.isIntersecting);
  });
});

observer.observe(fv);

function toggleMedia() {
  const wrap = document.getElementById('mediaMore');
  const btn = document.getElementById('mediaToggle');
  wrap.classList.toggle('is-open');
  btn.textContent = wrap.classList.contains('is-open')
    ? 'メディア実績・リリース情報を閉じる ▲'
    : 'メディア実績・リリース情報をもっと見る ▼';
}

// アコーディオンアニメーション
document.querySelectorAll('details').forEach(details => {
  const summary = details.querySelector('summary');
  const content = details.querySelector('summary + *') || details.children[1];

  if (!content) return;

  content.style.overflow = 'hidden';
  content.style.transition = 'height 0.3s ease';
  content.style.height = details.open ? content.scrollHeight + 'px' : '0px';

  summary.addEventListener('click', e => {
    e.preventDefault();

    if (details.open) {
      content.style.height = content.scrollHeight + 'px';
      requestAnimationFrame(() => {
        content.style.height = '0px';
      });
      content.addEventListener('transitionend', () => {
        details.removeAttribute('open');
      }, { once: true });
    } else {
      details.setAttribute('open', '');
      content.style.height = '0px';
      requestAnimationFrame(() => {
        content.style.height = content.scrollHeight + 'px';
      });
      content.addEventListener('transitionend', () => {
        content.style.height = 'auto';
      }, { once: true });
    }
  });
});

// スクロールアニメーション
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => sectionObserver.observe(section));

// CTAパルスアニメーション
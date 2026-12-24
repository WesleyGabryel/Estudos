/* Microinterações independentes: nenhuma alteração nos dados do estudante. */
(() => {
  'use strict';
  const progress = document.createElement('div');
  progress.id = 'rota-progress';
  progress.setAttribute('aria-hidden','true');
  document.body.append(progress);
  let reset;
  const animate = () => {
    const content = document.getElementById('content');
    if (!content || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    content.classList.remove('rota-enter');
    void content.offsetWidth;
    content.classList.add('rota-enter');
    clearTimeout(reset);
    reset = setTimeout(() => content.classList.remove('rota-enter'),450);
  };
  const showProgress = () => {
    progress.style.opacity = '1';
    progress.style.width = '75%';
    setTimeout(() => {
      progress.style.width = '100%';
      setTimeout(() => { progress.style.opacity='0'; progress.style.width='0'; },260);
    },130);
    animate();
  };
  window.addEventListener('hashchange',showProgress);
  document.addEventListener('click',event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) animate();
  });
  document.addEventListener('visibilitychange',() => {
    if (!document.hidden) document.documentElement.classList.remove('rota-inactive');
  });
})();

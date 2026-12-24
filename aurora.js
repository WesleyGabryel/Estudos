/* Rota PRF · Aurora: efeitos progressivos sem alterar estudos ou salvamento */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ambient = document.createElement('div');
  ambient.id='rota-ambient';
  ambient.setAttribute('aria-hidden','true');
  for(let i=0;i<3;i++) ambient.append(document.createElement('span'));
  document.body.prepend(ambient);
  const hero = () => document.querySelector('.hero');
  let raf=0;
  const reset = el => {if(el) el.style.transform='';};
  document.addEventListener('pointermove', event => {
    if(reduced.matches || event.pointerType==='touch' || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const el=hero();
    if(!el) return;
    const rect=el.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom){reset(el);return;}
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(()=>{if(el.isConnected)el.style.transform=`perspective(1100px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*4).toFixed(2)}deg) translateY(-2px)`;});
  },{passive:true});
  document.addEventListener('pointerout', event => {
    const el=event.target.closest?.('.hero');
    if(el && !el.contains(event.relatedTarget)) reset(el);
  });
  window.addEventListener('blur',()=>reset(hero()));
  reduced.addEventListener?.('change',()=>reset(hero()));
})();

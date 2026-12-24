/* ROTA PRF — central de navegação, busca e tema. Não altera dados do estudante. */
(() => {
'use strict';
const ready=()=>{
const command=document.createElement('button');command.id='rota-command';command.type='button';command.innerHTML='<span aria-hidden="true">✦</span> Acesso rápido <kbd>Ctrl K</kbd>';command.setAttribute('aria-label','Abrir acesso rápido e busca');document.body.append(command);
const dialog=document.createElement('div');dialog.id='rota-dialog';dialog.hidden=true;dialog.innerHTML='<section class="rota-search-box" role="dialog" aria-modal="true" aria-label="Acesso rápido"><div class="rota-search-head"><span>✦ Central de comando</span><button type="button" id="rota-close" aria-label="Fechar">ESC ✕</button></div><input id="rota-query" type="search" placeholder="Buscar páginas ou ações..." autocomplete="off" aria-label="Buscar"><div id="rota-results"></div></section>';document.body.append(dialog);
const input=dialog.querySelector('#rota-query'),results=dialog.querySelector('#rota-results');
let lastFocus=null;
const links=()=>[...document.querySelectorAll('#nav-study a,#nav-op a,.sidebar nav a')].filter(a=>a.getAttribute('href')?.startsWith('#')).map(a=>({title:a.textContent.trim().replace(/\s+/g,' '),hash:a.getAttribute('href')})).filter((v,i,a)=>v.title&&a.findIndex(w=>w.hash===v.hash)===i);
const theme=()=>{const dark=document.body.classList.toggle('rota-night');try{localStorage.setItem('rota-prf-theme',dark?'night':'day')}catch(e){};render()};
try{if(localStorage.getItem('rota-prf-theme')==='night')document.body.classList.add('rota-night')}catch(e){}
const items=()=>[{title:document.body.classList.contains('rota-night')?'☀ Ativar modo claro':'☾ Ativar modo escuro',action:theme},...links().map(x=>({...x,action:()=>{location.hash=x.hash;close()}}))];
function render(){const q=input.value.toLocaleLowerCase('pt-BR').trim();results.replaceChildren();const matches=items().filter(x=>x.title.toLocaleLowerCase('pt-BR').includes(q)).slice(0,14);if(!matches.length){const p=document.createElement('p');p.textContent='Nenhuma página encontrada.';results.append(p);return;}for(const item of matches){const btn=document.createElement('button');btn.type='button';btn.textContent='↗  '+item.title;btn.addEventListener('click',()=>{item.action();if(!item.hash)close()});results.append(btn)}}
function open(){lastFocus=document.activeElement;dialog.hidden=false;input.value='';render();input.focus();document.body.style.overflow='hidden'}
function close(){dialog.hidden=true;document.body.style.overflow='';lastFocus?.focus?.()}
command.addEventListener('click',open);dialog.querySelector('#rota-close').addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog)close()});input.addEventListener('input',render);
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.hidden?open():close()}else if(e.key==='Escape'&&!dialog.hidden){close()}else if(e.key==='Enter'&&!dialog.hidden&&document.activeElement===input){results.querySelector('button')?.click()}else if(e.key==='Tab'&&!dialog.hidden){const nodes=[...dialog.querySelectorAll('button,input')];const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

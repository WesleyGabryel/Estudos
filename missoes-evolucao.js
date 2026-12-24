/* Missões progressivas e personagens: camada de apresentação, sem gravar XP. */
(()=>{
'use strict';
const stages=[
{min:0,max:499,name:'Sung Jinwoo',rank:'Iniciante',hint:'Caçador desperto',emoji:'🥷',color:'#67a7ff'},
{min:500,max:1499,name:'Goku',rank:'Intermediário',hint:'Guerreiro Saiyajin',emoji:'🥋',color:'#ffb84d'},
{min:1500,max:3499,name:'Naruto',rank:'Avançado',hint:'Ninja determinado',emoji:'🦊',color:'#ff914d'},
{min:3500,max:6999,name:'Ichigo',rank:'Especialista',hint:'Shinigami poderoso',emoji:'⚔️',color:'#b48bff'},
{min:7000,max:Infinity,name:'PRF',rank:'Lenda',hint:'Elite dos estudos',emoji:'👮',color:'#f3d45a'}];
const missions=[
{min:0,title:'Primeiros passos',count:5,focus:'Fundamentos: Português e lógica',difficulty:'Fácil',xp:'+5 XP por questão certa (meta sugerida)'},
{min:500,title:'Treino de resistência',count:10,focus:'Morfologia, proposições e matemática',difficulty:'Fácil a média',xp:'+10 XP por questão certa (meta sugerida)'},
{min:1500,title:'Prova de evolução',count:20,focus:'Português, Direito e Administração',difficulty:'Média',xp:'+15 XP por questão certa (meta sugerida)'},
{min:3500,title:'Desafio de elite',count:30,focus:'Todas as disciplinas e caderno de erros',difficulty:'Média a difícil',xp:'+20 XP por questão certa (meta sugerida)'},
{min:7000,title:'Simulado lendário',count:50,focus:'Todas as disciplinas e revisão completa',difficulty:'Difícil',xp:'+25 XP por questão certa (meta sugerida)'}];
const xp=()=>Math.max(0,Number(typeof state!=='undefined'?state.xp:0)||0);
const tier=()=>stages.slice().reverse().find(t=>xp()>=t.min)||stages[0];
const mission=()=>missions.slice().reverse().find(t=>xp()>=t.min)||missions[0];
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const renderPanel=()=>{
 const host=document.querySelector('#content');if(!host||location.hash&&location.hash!=='#inicio')return;
 const x=xp(),t=tier(),m=mission(),next=stages.find(s=>s.min>x),pct=next?Math.round(100*(x-t.min)/(next.min-t.min)):100;
 let panel=document.querySelector('#rota-mission-evolution');
 if(!panel){panel=document.createElement('section');panel.id='rota-mission-evolution';panel.className='panel';const player=host.querySelector('.player');if(player)player.insertAdjacentElement('afterend',panel);else host.append(panel)}
 const key=[x,t.name,m.title].join('|');if(panel.dataset.key===key)return;panel.dataset.key=key;
 panel.innerHTML='<div class="rme-top"><div class="rme-avatar" style="--glow:'+t.color+'"><span>'+t.emoji+'</span><i>✦</i><b>⚡</b></div><div class="rme-details"><small>EVOLUÇÃO DE ESTUDOS · '+escapeHtml(t.rank.toUpperCase())+'</small><h2>'+escapeHtml(t.name)+'</h2><p>'+escapeHtml(t.hint)+'</p><strong>'+x+' XP</strong><div class="rme-track"><span style="width:'+pct+'%;background:'+t.color+'"></span></div><small>'+(next?'Próxima transformação aos '+next.min+' XP':'Evolução máxima alcançada')+'</small></div></div><div class="rme-mission"><small>MISSÃO ATUAL · '+escapeHtml(m.difficulty.toUpperCase())+'</small><h3>'+escapeHtml(m.title)+'</h3><p>'+escapeHtml(m.focus)+'</p><p>Meta: '+m.count+' questões · '+escapeHtml(m.xp)+'</p><button type="button" id="rme-start">Começar missão</button></div>';
 panel.querySelector('#rme-start').addEventListener('click',()=>{if(typeof go==='function')go('simulados');else location.hash='#simulados';});
};
const boot=()=>{const host=document.querySelector('#content');if(!host)return;const obs=new MutationObserver(()=>{if(!document.querySelector('#rota-mission-evolution')||document.querySelector('#rota-mission-evolution')?.dataset.key?.split('|')[0]!==String(xp()))renderPanel()});obs.observe(host,{childList:true,subtree:false});renderPanel();window.addEventListener('hashchange',()=>setTimeout(renderPanel,80))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

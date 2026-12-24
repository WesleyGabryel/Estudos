/* Evolução PRF em pixel art. Só lê o XP existente; não redefine progresso. */
const etapas=[
[0,'Aluno PRF','Primeiros passos'],
[100,'Aluno dedicado','Disciplina inicial'],
[300,'Aspirante','Preparação constante'],
[600,'Recruta','Fundamentos dominados'],
[1000,'Recruta preparado','Primeiras conquistas'],
[1600,'Cadete','Foco e resistência'],
[2400,'Cadete avançado','Rotina consistente'],
[3400,'Agente em formação','Conhecimento aplicado'],
[4600,'Agente preparado','Desafios maiores'],
[5900,'Agente experiente','Disciplina de elite'],
[7300,'Especialista','Alto desempenho'],
[8800,'Veterano','Domínio das matérias'],
[10400,'Elite PRF','Força e conhecimento'],
[11700,'Elite lendária','Reta final'],
[13000,'Lenda da PRF','Evolução máxima']
];
const forma=xp=>etapas.reduce((a,[n],i)=>xp>=n?i:a,0);
const classe=i=>'fase'+Math.floor(i/3);
const levelXP=()=>Math.max(0,Number(state.xp)||0);
function retrato(i,large=false){
 const n=Math.max(0,Math.min(14,i)),tier=Math.floor(n/3);
 const accent=n>=12?'#ffd568':n>=9?'#a18bff':n>=6?'#4ce7ff':n>=3?'#67b7ff':'#b4d9ff';
 const model='https://cdn.mint.gg/owned-artifacts/44e566fc31346642b6e381babcd63acfb05c7a50704660449991ff13076f739a';
 const poster='https://mint.gg/free-3d-models/png/traffic-police-officer.png?v=2026-12-09';
 const figure=large?'<model-viewer class="prf-3d-model" src="'+model+'" poster="'+poster+'" alt="Policial de trânsito masculino em modelo tridimensional realista" camera-controls auto-rotate rotation-per-second="'+(n>=10?'18deg':'10deg')+'" auto-rotate-delay="0" camera-orbit="0deg 78deg 2.8m" field-of-view="32deg" shadow-intensity="1.5" shadow-softness="0.5" exposure="1.3" environment-image="neutral" tone-mapping="aces" interaction-prompt="none" loading="eager"><img slot="poster" class="prf-3d-poster" src="'+poster+'" alt="Personagem policial realista"></model-viewer>':'<img class="prf-3d-poster" loading="lazy" src="'+poster+'" alt="Personagem policial realista">';
 return '<span class="prf-3d-stage prf-3d-tier-'+tier+'" style="--rank-glow:'+accent+';--rank-power:'+n+'"><span class="prf-anime-sky"></span><span class="prf-anime-lightning"></span><span class="prf-anime-embers" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="prf-3d-halo"></span>'+figure+'<span class="prf-anime-energy"></span><span class="prf-3d-platform"></span>'+(n>=3?'<span class="prf-3d-orbit prf-3d-orbit-one"></span>':'')+(n>=8?'<span class="prf-3d-orbit prf-3d-orbit-two"></span>':'')+(n>=12?'<span class="prf-3d-crown">✦ ELITE ✦</span>':'')+'<span class="prf-3d-rank">PRF · '+String(n+1).padStart(2,'0')+'</span></span>';
}
function carreira(){
 const xp=levelXP(),i=forma(xp),next=etapas[i+1],min=etapas[i][0],pct=next?(xp-min)/(next[0]-min)*100:100;
 return '<section class="journey pixel-journey"><div class="picture prf-3d-hero">'+retrato(i,true)+'</div><div class="details"><div class="tier">EVOLUÇÃO PRF · NÍVEL '+level()+'</div><h2>'+etapas[i][1]+'</h2><p>'+etapas[i][2]+'</p><div class="xp"><strong>'+xp+' XP</strong><span>'+(next?'Faltam '+(next[0]-xp)+' XP':'Evolução máxima')+'</span></div><div class="track"><div style="width:'+pct+'%"></div></div><small>'+(next?'Próxima forma: '+next[1]+' · '+next[0]+' XP':'Forma final desbloqueada · 13.000 XP')+'</small></div><div class="actions">'+button('Ver evolução','journey','button secondary','chart')+'</div></section>';
}
const gallery=document.createElement('dialog');
gallery.className='evolution pixel-evolution';gallery.setAttribute('aria-label','Evolução PRF em pixel art');document.body.append(gallery);
function preview(i){
 i=Math.min(14,Math.max(0,i));const xp=levelXP(),active=forma(xp),[min,name,desc]=etapas[i];
 gallery.innerHTML='<div class="panel-header"><h2>Sua evolução PRF</h2><button aria-label="Fechar" class="icon-btn" data-close>'+icon('x')+'</button></div><div class="preview pixel-preview">'+retrato(i,true)+'<div><div class="tier">PERSONAGEM EM PIXEL ART</div><h2>'+name+'</h2><p>'+desc+'</p><strong>'+min+' XP · '+(i===active?'Forma atual':i<active?'Desbloqueada':'Bloqueada')+'</strong></div></div><div class="pixel-stage-grid">'+etapas.map(([need,title],k)=>'<button type="button" data-stage="'+k+'" aria-pressed="'+(k===i)+'" title="'+title+'">'+retrato(k)+'<strong>'+title+'</strong><small>'+need+' XP</small></button>').join('')+'</div><p class="subtle">Evolução visual de estudos, não representa patentes ou progressão oficial da PRF. Seus pontos são preservados.</p>';
 if(!gallery.open)gallery.showModal();
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-stage],[data-close],[data-action="journey"]');
 if(!el)return;
 if(el.hasAttribute('data-close')){gallery.close();return}
 if(el.hasAttribute('data-stage')||el.dataset.action==='journey')preview(Number(el.dataset.stage??forma(levelXP())));
});
window.addEventListener('hashchange',()=>{if(gallery.open)gallery.close()});
const earnXP=earn;
earn=x=>{const old=forma(levelXP());earnXP(x);if(forma(levelXP())>old)preview(forma(levelXP()))};

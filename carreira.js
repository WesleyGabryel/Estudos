const etapas=[
 [0,'Primeiro passo'],[100,'Caçador desperto'],[300,'Mestre das sombras'],
 [500,'Aprendiz do vento'],[800,'Guardião da mata'],[1200,'Despertar da onça'],
 [1700,'Recruta da rodovia'],[2300,'Patrulheiro'],[3000,'Comando de elite']
];
const faixas=['Iniciante','Intermediário','Especialista em concursos'];
const faixa=i=>Math.floor(i/3);
const forma=xp=>etapas.reduce((at,[min],i)=>xp>=min?i:at,0);
const classe=i=>'fase'+faixa(i);
function retrato(i){
 return '<span class="portrait '+classe(i)+'" style="--x:'+i%3*50+'%;--y:'+faixa(i)*50+'%" role="img" aria-label="'+etapas[i][1]+'"></span>'
}
function carreira(){
 const i=forma(state.xp),[min,nome]=etapas[i],next=etapas[i+1],pct=next?(state.xp-min)/(next[0]-min)*100:100;
 return '<section class="journey '+classe(i)+'"><button class="picture" data-stage="'+i+'" aria-label="Ver evolução do personagem">'+retrato(i)+'</button><div class="details"><div class="tier">'+faixas[faixa(i)]+' · Nível '+level()+'</div><h2>'+nome+'</h2><div class="xp"><strong>'+state.xp+' XP</strong><span>'+(next?'Faltam '+(next[0]-state.xp)+' XP':'Força máxima')+'</span></div><div class="track"><div style="width:'+pct+'%"></div></div><small>'+(next?'Próxima forma · '+next[1]:'Todas as formas liberadas')+'</small></div><div class="actions">'+button('Ver evolução','journey','button secondary','chart')+'<a class="button gold" href="#tutor">O que preciso melhorar?</a><a href="#motivacao" class="text-link">Motivação</a></div></section>'
}
const gallery=document.createElement('dialog');
gallery.className='evolution';gallery.setAttribute('aria-label','Evolução do personagem');document.body.append(gallery);
function preview(i){
 const active=forma(state.xp),[min,name]=etapas[i];
 gallery.innerHTML='<div class="panel-header"><h2>Sua evolução</h2><button aria-label="Fechar" class="icon-btn" data-close>'+icon('x')+'</button></div><div class="preview '+classe(i)+'">'+retrato(i)+'<div><div class="tier">'+faixas[faixa(i)]+'</div><h2>'+name+'</h2><p>Nível '+(1+min/100)+' · '+min+' XP</p><strong>'+(i===active?'Forma atual':i<active?'Desbloqueada':'Prévia · faltam '+(min-state.xp)+' XP')+'</strong></div></div><div class="collection">'+faixas.map((f,j)=>'<div><h3>'+f+'</h3><div class="trio">'+etapas.map(([xp,n],k)=>faixa(k)===j?'<button title="'+n+'" aria-pressed="'+(k===i)+'" data-stage="'+k+'">'+retrato(k)+'<small>'+(k===active?'Atual':xp+' XP')+'</small></button>':'').join('')+'</div></div>').join('')+'</div><p class="subtle">+10 XP por acerto em questões, +5 por flashcard lembrado e +20 por tarefa diária. Ganhe mais 30 XP ao acertar pelo menos 75% em um treino de 5 questões ou mais.</p>';
 if(!gallery.open)gallery.showModal();
 gallery.querySelector('[aria-pressed=true]').focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-stage],[data-close],[data-action="journey"]');
 if(el){if(el.hasAttribute('data-close'))gallery.close();else preview(Number(el.dataset.stage??forma(state.xp)))}
 if(e.target===gallery&&e.clientX<gallery.getBoundingClientRect().left)gallery.close()
});
window.addEventListener('hashchange',()=>gallery.close());
const earnXP=earn;
earn=x=>{const old=forma(state.xp);earnXP(x);if(forma(state.xp)>old){preview(forma(state.xp));gallery.querySelector('h2').textContent='Nova forma desbloqueada!'}};

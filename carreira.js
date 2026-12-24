const etapas=[
 [0,'Sung Jinwoo · Caçador Rank E'],[100,'Sung Jinwoo · Despertar'],[300,'Sung Jinwoo · Monarca das Sombras'],
 [500,'Goku · Forma base'],[800,'Goku · Super Saiyajin'],[1200,'Goku · Super Saiyajin 3'],
 [1700,'Naruto · Genin'],[2300,'Naruto · Modo Sábio'],[3000,'Naruto · Modo Bárion'],
 [4000,'Ichigo · Shinigami'],[5500,'Ichigo · Hollow'],[7000,'Ichigo · Mugetsu'],
 [9000,'PRF · Iniciante'],[12000,'PRF · Experiente'],[16000,'PRF · Elite']
];
const faixas=['Solo Leveling · Iniciante','Dragon Ball Z · Médio','Naruto · Forte','Bleach · Muito forte','PRF · Muito avançado'];
const faixa=i=>Math.floor(i/3);
const forma=xp=>etapas.reduce((at,[min],i)=>xp>=min?i:at,0);
const classe=i=>'fase'+faixa(i);
function retrato(i){
 const f=faixa(i),phase=i%3;
 return '<span class="portrait anime-portrait '+classe(i)+' phase'+phase+'" style="--x:'+phase*50+'%;--y:'+f*25+'%" role="img" aria-label="'+etapas[i][1]+'"><span class="anime-rays">✦</span></span>'
}
function carreira(){
 const i=forma(state.xp),[min,nome]=etapas[i],next=etapas[i+1],pct=next?(state.xp-min)/(next[0]-min)*100:100;
 return '<section class="journey '+classe(i)+'"><button class="picture" data-stage="'+i+'" aria-label="Ver evolução do personagem">'+retrato(i)+'</button><div class="details"><div class="tier">'+faixas[faixa(i)]+' · Nível '+level()+'</div><h2>'+nome+'</h2><div class="xp"><strong>'+state.xp+' XP</strong><span>'+(next?'Faltam '+(next[0]-state.xp)+' XP':'Força máxima')+'</span></div><div class="track"><div style="width:'+pct+'%"></div></div><small>'+(next?'Próxima forma · '+next[1]:'Todas as formas liberadas')+'</small></div><div class="actions">'+button('Ver evolução','journey','button secondary','chart')+'<a class="button gold" href="#tutor">O que preciso melhorar?</a><a href="#motivacao" class="text-link">Motivação</a></div></section>'
}
const gallery=document.createElement('dialog');
gallery.className='evolution';gallery.setAttribute('aria-label','Evolução do personagem');document.body.append(gallery);
function preview(i){
 const active=forma(state.xp),[min,name]=etapas[i];
 gallery.innerHTML='<div class="panel-header"><h2>Sua evolução</h2><button aria-label="Fechar" class="icon-btn" data-close>'+icon('x')+'</button></div><div class="preview '+classe(i)+'">'+retrato(i)+'<div><div class="tier">'+faixas[faixa(i)]+'</div><h2>'+name+'</h2><p>Nível '+level()+' · '+min+' XP</p><strong>'+(i===active?'Forma atual':i<active?'Desbloqueada':'Prévia · faltam '+(min-state.xp)+' XP')+'</strong></div></div><div class="collection">'+faixas.map((f,j)=>'<div><h3>'+f+'</h3><div class="trio">'+etapas.map(([xp,n],k)=>faixa(k)===j?'<button title="'+n+'" aria-pressed="'+(k===i)+'" data-stage="'+k+'">'+retrato(k)+'<small>'+(k===active?'Atual':xp+' XP')+'</small></button>':'').join('')+'</div></div>').join('')+'</div><div class="portrait-upload"><label for="portrait-file">Usar as 15 imagens que enviei</label><input id="portrait-file" type="file" accept="image/webp,image/png,image/jpeg"><small>A imagem será guardada neste navegador, sem alterar seu XP.</small></div><p class="subtle">+10 XP por acerto em questões, +5 por flashcard lembrado e +20 por tarefa diária. Ganhe mais 30 XP ao acertar pelo menos 75% em um treino de 5 questões ou mais.</p>';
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

/* A arte personalizada é salva apenas no navegador, separada do progresso. */
(()=>{
 const key='rota-prf-anime-sprite-v1';
 const apply=()=>{try{const src=localStorage.getItem(key);if(src)document.documentElement.style.setProperty('--anime-user-sprite','url("'+src+'")')}catch(e){}};
 apply();
 document.addEventListener('change',e=>{if(e.target.id!=='portrait-file')return;const file=e.target.files?.[0];if(!file)return;if(!/^image\\/(webp|png|jpeg)$/.test(file.type)){alert('Escolha uma imagem WebP, PNG ou JPG.');return}const reader=new FileReader();reader.onload=()=>{try{localStorage.setItem(key,reader.result);apply();alert('Personagens aplicados neste navegador! Seu XP não foi alterado.')}catch(err){alert('Não foi possível salvar a imagem neste navegador.')}};reader.readAsDataURL(file);});
})();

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
/* Galeria fotográfica dark fantasy. Imagens externas podem depender dos sites de origem. */
const darkFantasyPhotos=["https://tripo-public.tripo3d.ai/studio/project/c891b5b3-3908-4206-850c-f10a17e4ca6f/armored-knight-with-spiked-dark-armor-wielding-a-large-sword-and-shie.webp","https://file.aiquickdraw.com/imgcompressed/img/compressed_ec416d1ff1713e758011d841f3629f3c.webp","https://livedoor.blogimg.jp/leonardo_kuma/imgs/e/0/e0d448da.jpg","https://image.tensorartassets.com/cdn-cgi/image/anim%3Dfalse%2Cplain%3Dfalse%2Cw%3D2560%2Cf%3Djpeg%2Cq%3D85/posts/images/626842376815514393/38c49832-196e-45eb-8e41-abdc517cbc3e.jpg","https://cdn.prompthero.com/vy0sgpsg25jv3m50jj68yzm3ebxa-flux-flux-11-pro-the-demonic-figure-is-clad-in-armor-that-seamlessly-integrates-skull-motifs-into-its-design-adding-an-even-more-sinister.jpg","https://image.tensorartassets.com/cdn-cgi/image/anim%3Dtrue%2Cplain%3Dfalse%2Cw%3D2048%2Cf%3Djpeg%2Cq%3D85/posts/images/615145338327663033/0b2e9fe7-dccf-4f26-9548-c4feca0d77bf.jpg","https://img-v3.deepdreamgenerator.com/287602/md_vmkyys_e98ea00a5cdb543adb199313475bfd3f4f0d9397.jpg?v=1","https://b.stablecog.com/dab3f95a-d8b2-442d-bac7-3d9b67179f07.jpeg"];
function retrato(i,large=false){
 const n=Math.max(0,Math.min(14,i));const tier=Math.floor(n/3);
 const src=darkFantasyPhotos[Math.min(7,Math.floor(n*8/15))];
 const size=(0.53+n*0.033).toFixed(3);
 const ranks=['INICIANTE','APRENDIZ','ASPIRANTE','RECRUTA','GUARDIÃO','CAÇADOR','SENTINELA','COMBATENTE','EXECUTOR','CAVEIRA','ESPECTRO','GENERAL','TITÃ','SOBERANO','REI CAVEIRA'];
 const glow=n>=12?'#ffd46e':n>=9?'#b49aff':n>=6?'#50e5ff':n>=3?'#67b7ff':'#a8d6ff';
 return '<span class="prf-3d-stage prf-3d-tier-'+tier+' prf-photo-hero prf-warrior-form-'+n+'" style="--rank-glow:'+glow+';--rank-power:'+n+';--warrior-size:'+size+'"><span class="prf-anime-sky"></span><img class="prf-photo-warrior" src="'+src+'" loading="'+(large?'eager':'lazy')+'" alt="Guerreiro caveira de fantasia sombria, evolução '+(n+1)+'" onerror="this.style.opacity=0.15"><span class="prf-anime-embers" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="prf-3d-rank">FORMA '+String(n+1).padStart(2,'0')+'</span></span>';
}
function carreira(){
 const xp=levelXP(),i=forma(xp),next=etapas[i+1],min=etapas[i][0],pct=next?(xp-min)/(next[0]-min)*100:100;
 return '<section class="journey pixel-journey"><div class="picture prf-3d-hero">'+retrato(i,true)+'</div><div class="details"><div class="tier">EVOLUÇÃO PRF · NÍVEL '+level()+'</div><h2>'+etapas[i][1]+'</h2><p>'+etapas[i][2]+'</p><div class="xp"><strong>'+xp+' XP</strong><span>'+(next?'Faltam '+(next[0]-xp)+' XP':'Evolução máxima')+'</span></div><div class="track"><div style="width:'+pct+'%"></div></div><small>'+(next?'Próxima forma: '+next[1]+' · '+next[0]+' XP':'Forma final desbloqueada · 13.000 XP')+'</small></div><div class="actions">'+button('Ver evolução','journey','button secondary','chart')+'</div></section>';
}
const gallery=document.createElement('dialog');
gallery.className='evolution pixel-evolution';gallery.setAttribute('aria-label','Evolução PRF em pixel art');document.body.append(gallery);
function preview(i){
 i=Math.min(14,Math.max(0,i));const xp=levelXP(),active=forma(xp),[min,name,desc]=etapas[i];
 gallery.innerHTML='<div class="panel-header"><h2>Sua evolução PRF</h2><button aria-label="Fechar" class="icon-btn" data-close>'+icon('x')+'</button></div><div class="preview pixel-preview">'+retrato(i,true)+'<div><div class="tier">EVOLUÇÃO DARK FANTASY · IMAGENS</div><h2>'+name+'</h2><p>'+desc+'</p><strong>'+min+' XP · '+(i===active?'Forma atual':i<active?'Desbloqueada':'Bloqueada')+'</strong></div></div><div class="pixel-stage-grid">'+etapas.map(([need,title],k)=>'<button type="button" data-stage="'+k+'" aria-pressed="'+(k===i)+'" title="'+title+'">'+retrato(k)+'<strong>'+title+'</strong><small>'+need+' XP</small></button>').join('')+'</div><p class="subtle">Evolução visual de estudos, não representa patentes ou progressão oficial da PRF. Seus pontos são preservados.</p>';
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

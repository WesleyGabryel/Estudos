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
function retrato(i){
 const n=Math.max(0,Math.min(14,i)),rank=Math.floor(n/3),elite=n>=11;
 const gold=elite?'#ffe083':n>=6?'#f2cb55':'#63d8f4',uniform=n<3?'#253d57':n<9?'#102e4c':'#091d35';
 const helmet=n>=9,glasses=n>=6,armor=n>=3;
 const svg='<svg class="prf-pixel-man" viewBox="0 0 120 220" role="img" aria-label="'+etapas[n][1]+' de corpo inteiro" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><linearGradient id="u'+n+'" x2="1" y2="1"><stop stop-color="#395d7b"/><stop offset=".48" stop-color="'+uniform+'"/><stop offset="1" stop-color="#07111f"/></linearGradient><linearGradient id="v'+n+'" x2="1" y2="1"><stop stop-color="#506f83"/><stop offset=".55" stop-color="#152f45"/><stop offset="1" stop-color="#070f1a"/></linearGradient><linearGradient id="s'+n+'" x2=".9" y2="1"><stop stop-color="#f2c5a0"/><stop offset=".55" stop-color="#c98f6c"/><stop offset="1" stop-color="#87563e"/></linearGradient></defs>'+
 // legs, shoes, uniform shadows
 '<path d="M37 135H83L88 193H65L60 156L55 193H31Z" fill="url(#u'+n+')" stroke="#08131e" stroke-width="3"/>'+
 '<path d="M34 169H53L51 193H31Z M67 169H85L89 193H68Z" fill="#1a3046" opacity=".65"/>'+
 '<path d="M30 189H55L55 207L22 210L19 201Z M66 189H89L101 202L100 210H65Z" fill="#101820" stroke="#05090e" stroke-width="3"/>'+
 '<path d="M22 203H54M67 203H98" stroke="#597184" stroke-width="2"/>'+
 // arms and shoulders
 '<path d="M37 74L21 82L13 116L18 146L32 145L31 113L38 105Z M83 74L99 83L109 116L103 146L89 145L90 113L82 105Z" fill="url(#u'+n+')" stroke="#0b1724" stroke-width="3"/>'+
 '<path d="M15 135L32 133L32 148L16 152Z M89 133L105 135L104 151L89 148Z" fill="url(#s'+n+')" stroke="#633c30" stroke-width="2"/>'+
 // torso jacket
 '<path d="M39 72L51 67H70L83 72L91 105L85 145H34L29 105Z" fill="url(#u'+n+')" stroke="#07121d" stroke-width="3"/>'+
 '<path d="M51 68L60 87L70 68L74 77L61 105L46 78Z" fill="#0a1c2d" stroke="#56728a" stroke-width="2"/>'+
 '<path d="M60 89V139" stroke="#567188" stroke-width="2"/>'+
 // head and hair, face, jaw, neck
 '<path d="M51 61H70V76L60 86L50 75Z" fill="url(#s'+n+')" stroke="#6c4438" stroke-width="2"/>'+
 '<path d="M43 23L54 16L69 17L80 29L79 53L69 66L52 66L41 52Z" fill="url(#s'+n+')" stroke="#57372c" stroke-width="2"/>'+
 '<path d="M40 35L42 22L50 14L56 18L62 12L72 16L80 22L82 35L76 31L70 26L57 27L48 33Z" fill="#141b25" stroke="#0a0f18" stroke-width="2"/>'+
 '<path d="M48 42L56 41M65 41L73 42" stroke="#19202a" stroke-width="3"/>'+
 '<path d="M59 44L58 51L62 52M55 58L67 58" stroke="#955c4b" stroke-width="1.8" fill="none"/>'+
 // vest, seams, rank progression
 (armor?'<path d="M38 86L49 80L60 90L71 80L83 86L84 128L75 139H44L35 128Z" fill="url(#v'+n+')" stroke="#07101a" stroke-width="3"/><path d="M43 94H77M43 110H77M48 119H72" stroke="#4c6577" stroke-width="3"/><path d="M52 94V131M68 94V131" stroke="#0b1c2a" stroke-width="2"/>':'<path d="M41 98L53 103M68 103L79 98" stroke="#5c7790" stroke-width="2"/>')+
 '<path d="M34 138H86L84 148H35Z" fill="#101c2a" stroke="#405568" stroke-width="2"/><rect x="56" y="138" width="9" height="9" fill="'+gold+'" stroke="#151d26" stroke-width="2"/>'+
 // badge and flag patch
 '<path d="M69 89L78 90L77 102L73 106L69 102Z" fill="'+gold+'" stroke="#0a1b28" stroke-width="2"/>'+
 '<rect x="22" y="91" width="13" height="8" fill="#1d804d" stroke="#12252a" stroke-width="1"/><path d="M23 95L28 92L34 95L28 98Z" fill="#e9d85a"/>'+
 (glasses?'<path d="M45 39H58L59 47H47Z M62 39H75L73 47H62Z" fill="#0b1725" stroke="'+gold+'" stroke-width="1.5"/><path d="M58 41H62" stroke="#172534" stroke-width="2"/>':'')+
 (helmet?'<path d="M37 29Q37 8 60 8Q83 8 84 29L79 35H41Z" fill="#132438" stroke="'+gold+'" stroke-width="2"/><path d="M42 29H81L87 36H36Z" fill="#0a1625"/><path d="M57 17H64V26H57Z" fill="'+gold+'"/>':'')+
 (n>=5?'<path d="M34 112L28 122L33 131M85 112L92 122L87 131" stroke="'+gold+'" stroke-width="2" fill="none"/>':'')+
 (elite?'<path d="M41 80L47 75L52 84M68 84L74 75L80 80" stroke="'+gold+'" stroke-width="3" fill="none"/><path d="M42 150L34 163M80 150L88 163" stroke="'+gold+'" stroke-width="2"/>':'')+
 '</svg>';
 return '<span class="prf-pixel-stage pixel-rank-'+rank+'" style="--pixel-glow:'+gold+'">'+svg+'<span class="prf-pixel-spark" aria-hidden="true">✦</span></span>';
}
function carreira(){
 const xp=levelXP(),i=forma(xp),next=etapas[i+1],min=etapas[i][0],pct=next?(xp-min)/(next[0]-min)*100:100;
 return '<section class="journey pixel-journey"><button class="picture" data-stage="'+i+'" aria-label="Ver evolução PRF">'+retrato(i)+'</button><div class="details"><div class="tier">EVOLUÇÃO PRF · NÍVEL '+level()+'</div><h2>'+etapas[i][1]+'</h2><p>'+etapas[i][2]+'</p><div class="xp"><strong>'+xp+' XP</strong><span>'+(next?'Faltam '+(next[0]-xp)+' XP':'Evolução máxima')+'</span></div><div class="track"><div style="width:'+pct+'%"></div></div><small>'+(next?'Próxima forma: '+next[1]+' · '+next[0]+' XP':'Forma final desbloqueada · 13.000 XP')+'</small></div><div class="actions">'+button('Ver evolução','journey','button secondary','chart')+'</div></section>';
}
const gallery=document.createElement('dialog');
gallery.className='evolution pixel-evolution';gallery.setAttribute('aria-label','Evolução PRF em pixel art');document.body.append(gallery);
function preview(i){
 i=Math.min(14,Math.max(0,i));const xp=levelXP(),active=forma(xp),[min,name,desc]=etapas[i];
 gallery.innerHTML='<div class="panel-header"><h2>Sua evolução PRF</h2><button aria-label="Fechar" class="icon-btn" data-close>'+icon('x')+'</button></div><div class="preview pixel-preview">'+retrato(i)+'<div><div class="tier">PERSONAGEM EM PIXEL ART</div><h2>'+name+'</h2><p>'+desc+'</p><strong>'+min+' XP · '+(i===active?'Forma atual':i<active?'Desbloqueada':'Bloqueada')+'</strong></div></div><div class="pixel-stage-grid">'+etapas.map(([need,title],k)=>'<button type="button" data-stage="'+k+'" aria-pressed="'+(k===i)+'" title="'+title+'">'+retrato(k)+'<strong>'+title+'</strong><small>'+need+' XP</small></button>').join('')+'</div><p class="subtle">Evolução visual de estudos, não representa patentes ou progressão oficial da PRF. Seus pontos são preservados.</p>';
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

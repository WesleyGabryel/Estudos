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
 const level=Math.min(14,Math.max(0,i)),armor=Math.floor(level/3),gold=level>=12,visor=level>=7;
 const colors={outline:'#111b28',skin:'#dfaa82',skin2:'#b77856',hair:level<4?'#202329':'#171e28',shirt:level<3?'#28465d':'#142d4a',vest:level<3?'#32485a':level<9?'#203c55':'#102e46',pants:'#343f49',boots:'#111c26',accent:gold?'#ffd84f':'#e4c94e'};
 const rows=[
 '................',
 '.....HHHHHH.....',
 '....HHHHHHHH....',
 '....HSSSSSSH....',
 '....HSESS E H...'.replaceAll(' ',''),
 '.....SSSSSS.....',
 '......SSSS......',
 '....AAATTTAAA...',
 '...AATTTTTTAA..',
 '...AATTTTTTAA..',
 '...AATTTTTTAA..',
 '....ATTTTTTA....',
 '.....TTTTTT.....',
 '.....PPPPPP.....',
 '.....PP..PP.....',
 '.....PP..PP.....',
 '.....PP..PP.....',
 '.....BB..BB.....',
 '.....BB..BB.....',
 '................'
 ];
 // Constrói pixel por pixel para preservar contornos nítidos em qualquer tamanho.
 const rects=[];
 rows.forEach((row,y)=>{[...row].forEach((c,x)=>{if(c==='.')return;const map={H:colors.hair,S:colors.skin,E:colors.outline,A:colors.skin2,T:colors.shirt,P:colors.pants,B:colors.boots};rects.push('<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+map[c]+'"/>')})});
 const px=(x,y,w,h,color)=>rects.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'"/>');
 // Jaqueta, colete, insígnia e equipamentos aparecem conforme o XP cresce.
 if(level>=2){px(5,8,6,4,colors.vest);px(7,8,2,4,'#203c57')}
 if(level>=4){px(6,9,1,2,colors.accent);px(9,9,1,2,colors.accent)}
 if(level>=6){px(6,12,4,1,'#15191e');px(9,12,1,1,'#b7c1ca')}
 if(level>=8){px(4,9,1,4,'#17212a');px(11,9,1,4,'#17212a')}
 if(level>=10){px(5,7,6,1,'#182535');px(7,7,2,1,colors.accent)}
 if(level>=12){px(6,9,4,1,'#2c3947');px(7,9,2,1,colors.accent)}
 if(level>=14){px(7,6,2,1,'#f7db66')}
 if(visor){px(5,4,6,1,'#141c28');px(6,4,4,1,'#78c4e8')}
 const glow=level<5?'#5c99b8':level<10?'#3fc8f0':gold?'#f8d15b':'#6cb8ff';
 return '<span class="prf-pixel-stage" style="--pixel-glow:'+glow+'"><svg class="prf-pixel-man" viewBox="0 0 16 20" shape-rendering="crispEdges" role="img" aria-label="'+etapas[level][1]+' em pixel art de corpo inteiro" xmlns="http://www.w3.org/2000/svg">'+rects.join('')+'</svg><span class="prf-pixel-spark" aria-hidden="true">✦</span></span>';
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

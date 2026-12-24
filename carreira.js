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
 const n=Math.max(0,Math.min(14,i)),tier=Math.floor(n/3),elite=n>=12;
 const glow=n>=12?'#ffd46e':n>=9?'#b49aff':n>=6?'#50e5ff':n>=3?'#6bb9ff':'#a8d6ff';
 const coat=n>=9,vest=n>=3,helmet=n>=11,visor=n>=7;
 const uniform=n<3?'#43556a':n<6?'#193d62':n<9?'#102e54':n<12?'#172b4d':'#101a32';
 const trim=n>=12?'#e5b857':n>=6?'#78d4f4':'#c8d7e6';
 const art='<svg class="prf-anime-character" viewBox="0 0 240 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Personagem masculino estilo anime com uniforme que evolui conforme o XP"><defs>'+
 '<linearGradient id="fabric'+n+'" x2="1" y2="1"><stop stop-color="#617c9a"/><stop offset=".34" stop-color="'+uniform+'"/><stop offset="1" stop-color="#080f21"/></linearGradient>'+
 '<linearGradient id="skin'+n+'" x2="1" y2="1"><stop stop-color="#ffdfb5"/><stop offset=".5" stop-color="#db9b76"/><stop offset="1" stop-color="#8d4f42"/></linearGradient>'+
 '<linearGradient id="metal'+n+'" x2="1" y2="1"><stop stop-color="#fff2b2"/><stop offset=".45" stop-color="'+trim+'"/><stop offset="1" stop-color="#695431"/></linearGradient></defs>'+
 // Legs, pants and boots
 '<path d="M76 260L163 260L173 351L151 366L128 315L122 291L111 351L85 364L68 346Z" fill="url(#fabric'+n+')" stroke="#08111e" stroke-width="5"/>'+
 '<path d="M84 292L105 297L99 351L82 352ZM138 298L161 291L165 350L149 351Z" fill="#071322" opacity=".48"/>'+
 '<path d="M82 343L108 347L109 385L100 400L56 402L54 388L76 373ZM143 346L168 342L176 375L195 388L190 403L143 400L136 386Z" fill="#121b2b" stroke="#060b13" stroke-width="5"/>'+
 '<path d="M59 392L103 392M144 392L190 394" stroke="'+trim+'" stroke-width="3" opacity=".8"/>'+
 // Arms and gloves
 '<path d="M83 146L58 157L39 222L43 273L62 281L77 256L74 214L93 181Z" fill="url(#fabric'+n+')" stroke="#071322" stroke-width="5"/>'+
 '<path d="M158 146L182 157L202 225L194 275L173 278L162 254L169 217L148 184Z" fill="url(#fabric'+n+')" stroke="#071322" stroke-width="5"/>'+
 '<path d="M42 264L64 261L67 293L55 307L42 296Z M174 260L197 262L198 294L183 307L171 293Z" fill="'+(n>=5?'#121e2c':'url(#skin'+n+')')+'" stroke="#09121e" stroke-width="4"/>'+
 // Body jacket and open collar
 '<path d="M83 146L106 137L135 137L158 146L175 189L163 271L76 271L66 189Z" fill="url(#fabric'+n+')" stroke="#071322" stroke-width="6"/>'+
 '<path d="M107 142L120 166L135 142L144 153L122 198L96 153Z" fill="#0c1d2d" stroke="'+trim+'" stroke-width="3"/>'+
 '<path d="M120 179L120 263" stroke="#6787a1" stroke-width="3"/>'+
 // Neck and face
 '<path d="M104 121L138 121L138 148L121 164L104 148Z" fill="url(#skin'+n+')" stroke="#71493e" stroke-width="3"/>'+
 '<path d="M81 66L90 45L114 34L141 40L159 58L157 103L142 128L122 139L100 129L84 108Z" fill="url(#skin'+n+')" stroke="#5a3440" stroke-width="4"/>'+
 // Hair anime silhouette
 '<path d="M77 82L75 54L86 36L84 23L103 32L115 15L125 29L144 18L146 35L163 29L160 51L172 64L157 74L150 63L140 57L129 67L115 56L104 69L91 66Z" fill="#111929" stroke="#050a14" stroke-width="4"/>'+
 '<path d="M92 53L105 39M130 48L145 36" stroke="#465a71" stroke-width="3"/>'+
 '<path d="M93 89L109 85L111 92L96 95Z M132 85L149 89L146 95L131 92Z" fill="#f3f7ff" stroke="#202d3b" stroke-width="2"/>'+
 '<path d="M102 88L108 88M135 88L142 88" stroke="#168bc5" stroke-width="4"/>'+
 '<path d="M120 93L116 111L124 113M111 122L131 122" stroke="#915c4b" stroke-width="2" fill="none"/>'+
 // layered tactical vest
 (vest?'<path d="M88 165L110 159L121 178L135 159L153 166L159 244L147 262L94 262L81 244Z" fill="#0c243c" stroke="'+trim+'" stroke-width="4"/><path d="M93 187H148M91 207H150M95 229H146" stroke="#536b83" stroke-width="5"/><path d="M104 171V249M139 171V249" stroke="#071522" stroke-width="4"/><rect x="99" y="215" width="17" height="19" rx="2" fill="#172f49" stroke="#6c8ca2"/><rect x="127" y="215" width="18" height="19" rx="2" fill="#172f49" stroke="#6c8ca2"/>':'<path d="M88 178L112 192M150 178L129 192" stroke="'+trim+'" stroke-width="3"/>')+
 // sleeve flag and nameplate
 '<path d="M56 171L80 177L77 194L54 187Z" fill="#188252" stroke="#061625" stroke-width="3"/><path d="M59 182L66 176L76 185L66 190Z" fill="#e7d459"/><circle cx="67" cy="183" r="3" fill="#2869ae"/>'+
 '<rect x="126" y="179" width="26" height="9" rx="2" fill="#0a1526" stroke="'+trim+'" stroke-width="1.5"/><text x="139" y="186" text-anchor="middle" font-family="Arial,sans-serif" font-size="6" fill="#fff">PRF</text>'+
 // belts and equipment
 '<path d="M76 258H164L164 272H76Z" fill="#111b29" stroke="'+trim+'" stroke-width="3"/><rect x="113" y="258" width="17" height="14" rx="2" fill="url(#metal'+n+')" stroke="#101927" stroke-width="2"/>'+
 (n>=5?'<path d="M69 242L84 244L82 288L67 291Z" fill="#131b26" stroke="#4a657d" stroke-width="3"/><path d="M162 241L178 240L181 281L165 288Z" fill="#101927" stroke="#4a657d" stroke-width="3"/>':'')+
 // elite coat with animated tail silhouette
 (coat?'<path d="M83 157L70 191L60 321L88 308L104 259L95 184ZM156 157L174 189L185 321L155 308L137 260L146 183Z" fill="url(#fabric'+n+')" stroke="'+trim+'" stroke-width="4" opacity=".94"/>':'')+
 (visor?'<path d="M88 85L111 81L120 88L131 81L153 85L149 99L129 103L121 98L111 103L92 99Z" fill="#0b2239" opacity=".84" stroke="'+trim+'" stroke-width="3"/><path d="M94 90L110 87M134 87L148 90" stroke="#83f2ff" stroke-width="2"/>':'')+
 (helmet?'<path d="M78 77L81 52L94 37L119 31L146 38L161 54L161 77L148 70L135 63L119 70L105 62L89 74Z" fill="#101d31" stroke="'+trim+'" stroke-width="4"/><path d="M102 44L139 44" stroke="'+trim+'" stroke-width="4"/>':'')+
 (elite?'<path d="M120 183L126 195L140 198L130 207L132 222L120 215L108 222L110 207L100 198L114 195Z" fill="url(#metal'+n+')" stroke="#fff0ad" stroke-width="2"/><path d="M74 160L83 145L98 153M142 153L158 145L167 160" stroke="'+trim+'" stroke-width="5"/>':'')+
 '</svg>';
 return '<span class="prf-3d-stage prf-3d-tier-'+tier+' prf-anime-hero" style="--rank-glow:'+glow+';--rank-power:'+n+'"><span class="prf-anime-sky"></span><span class="prf-anime-embers" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="prf-anime-humanoid">'+art+'</span><span class="prf-3d-platform"></span><span class="prf-3d-rank">PRF · '+String(n+1).padStart(2,'0')+'</span></span>';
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

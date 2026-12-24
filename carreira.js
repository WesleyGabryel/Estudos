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
 const coat=false,vest=false,helmet=n>=11,visor=n>=7;
 const outfits=['#596775','#315a76','#3e6079','#234d76','#16416a','#1d526d','#145c67','#126071','#17496c','#342d60','#35285c','#3c2b66','#47325b','#49324d','#292944'];
 const uniform=outfits[n];
 const trims=['#d3dde5','#83cde9','#e9e2a2','#9bd2f6','#f0c66d','#c4d2ff','#72f0d8','#64e2f4','#a0f1ff','#c9b2ff','#bd91ff','#d3a6ff','#ffcf83','#ffad78','#ffe788'];const trim=trims[n];
 let art='<svg class="prf-anime-character" viewBox="0 0 240 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Personagem masculino estilo anime com uniforme que evolui conforme o XP"><defs>'+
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

 // Cada graduação ganha peças VISÍVEIS, não apenas uma aura diferente.
 const insignia='<g stroke="#081525" stroke-width="2"><circle cx="120" cy="211" r="'+(5+n*.55)+'" fill="'+trim+'"/><text x="120" y="215" text-anchor="middle" font-family="Arial" font-weight="900" font-size="10" fill="#102033">'+(n+1)+'</text></g>';
 const accessories=[
 '<path d="M83 61L120 48L156 61L153 72H85Z" fill="#354454" stroke="#d9e3eb" stroke-width="3"/>',
 '<path d="M78 60L121 44L163 60L159 75H81Z" fill="#1a344a" stroke="#7bdfff" stroke-width="4"/><path d="M92 65H148" stroke="#c1efff" stroke-width="3"/>',
 '<path d="M79 61L120 43L163 60L160 75H81Z" fill="#243d52" stroke="#ffe17e" stroke-width="4"/><path d="M109 52H132" stroke="#fff3b4" stroke-width="4"/>',
 '<path d="M81 144L67 162L91 174L100 150Z M159 144L174 163L151 174L141 150Z" fill="#4d7997" stroke="#b9dff4" stroke-width="4"/>',
 '<path d="M83 145L66 163L90 178L105 150Z M157 145L176 163L151 178L135 150Z" fill="#c4a254" stroke="#f6e5a2" stroke-width="4"/>',
 '<path d="M88 171L103 166L105 205L88 208Z M136 166L152 171L152 208L135 205Z" fill="#253950" stroke="#b3c6d9" stroke-width="4"/><path d="M90 181H103M138 181H151" stroke="#f7db8c" stroke-width="3"/>',
 '<path d="M75 147L57 163L79 194L97 166Z M166 147L183 164L161 194L143 166Z" fill="#0d535a" stroke="#66e7ce" stroke-width="5"/>',
 '<path d="M82 146L66 165L87 196L103 166Z M158 146L175 165L153 196L137 166Z" fill="#0a536a" stroke="#7bf0ff" stroke-width="5"/><path d="M100 184H142" stroke="#84ffff" stroke-width="4"/>',
 '<path d="M83 144L65 165L90 197L105 162Z M158 144L177 165L151 197L135 162Z" fill="#204b72" stroke="#b5edff" stroke-width="5"/><path d="M95 216L120 196L145 216L120 241Z" fill="#73e5ff" stroke="#08263c" stroke-width="5"/>',
 '<path d="M74 145L49 163L67 315L92 289L96 170Z M165 145L190 163L173 315L147 289L143 170Z" fill="#382b68" stroke="#a98dff" stroke-width="5"/>',
 '<path d="M76 144L42 162L54 341L91 293L99 170Z M164 144L198 162L186 341L149 293L141 170Z" fill="#34296a" stroke="#bf9cff" stroke-width="5"/>',
 '<path d="M76 144L40 162L52 358L94 296L99 169Z M164 144L200 162L188 358L146 296L141 169Z" fill="#31245b" stroke="#ddc0ff" stroke-width="5"/><path d="M90 60L120 39L152 60" stroke="#c9a5ff" stroke-width="6" fill="none"/>',
 '<path d="M73 143L36 161L45 363L94 294L99 169Z M167 143L204 161L195 363L146 294L141 169Z" fill="#523557" stroke="#ffd28d" stroke-width="6"/><path d="M91 62L120 36L150 62" stroke="#ffda8d" stroke-width="7" fill="none"/>',
 '<path d="M72 143L31 160L38 376L94 296L100 168Z M168 143L209 160L202 376L146 296L140 168Z" fill="#603748" stroke="#ffc17e" stroke-width="6"/><path d="M84 66L120 28L157 66" stroke="#ffd27b" stroke-width="7" fill="none"/>',
 '<path d="M69 141L24 158L30 386L96 298L101 168Z M171 141L216 158L210 386L144 298L139 168Z" fill="#25294f" stroke="#ffe58b" stroke-width="7"/><path d="M81 68L120 21L160 68" stroke="#fff0a3" stroke-width="8" fill="none"/><path d="M120 22V9M99 32L91 18M141 32L149 18" stroke="#fff4c5" stroke-width="5"/>'
 ];

 // Mantém o MESMO rosto e cabelo anime; troca de verdade o traje inteiro.
 const outfitsFull=[
 // 0-2: aluno, camisa e jaqueta de treino
 '<path d="M79 148L104 141L121 171L136 141L162 149L166 261H75Z" fill="#687c8e" stroke="#d2e0e8" stroke-width="4"/><path d="M100 147L121 179L140 147" fill="none" stroke="#f1f5fa" stroke-width="5"/>',
 '<path d="M78 147L104 141L121 171L136 141L163 148L166 263H75Z" fill="#28516b" stroke="#78c9ed" stroke-width="4"/><path d="M96 169L121 194L145 169" fill="none" stroke="#b8eaff" stroke-width="5"/>',
 '<path d="M78 148L103 142L120 173L137 142L164 148L165 262H76Z" fill="#314f66" stroke="#f2d479" stroke-width="4"/><path d="M87 195H155M88 228H153" stroke="#e9d58c" stroke-width="5"/>',
 // 3-5: recruta, uniforme tático
 '<path d="M78 148L104 141L120 171L137 141L164 148L169 264H72Z" fill="#183b60" stroke="#6aace2" stroke-width="5"/><path d="M91 166H150L157 248H85Z" fill="#172a3f" stroke="#a8d6f4" stroke-width="4"/><path d="M98 185H143M98 211H143" stroke="#688da8" stroke-width="6"/>',
 '<path d="M77 148L103 141L120 171L138 141L165 148L169 265H72Z" fill="#1c3e63" stroke="#f2ca6d" stroke-width="5"/><path d="M91 165H151L157 248H84Z" fill="#152b45" stroke="#d2ae5b" stroke-width="4"/><rect x="97" y="197" width="47" height="25" rx="3" fill="#314c61" stroke="#f2ca6d" stroke-width="3"/>',
 '<path d="M76 147L104 140L121 172L137 140L165 147L171 264H70Z" fill="#20455d" stroke="#b9d5ef" stroke-width="5"/><path d="M88 165L153 165L160 250H82Z" fill="#172a3c" stroke="#7d9fb8" stroke-width="5"/><path d="M96 187H146M95 210H146M95 232H146" stroke="#9eb7ce" stroke-width="4"/>',
 // 6-8: cadete, tecnologia azul/ciano
 '<path d="M76 148L104 140L120 172L138 140L165 148L171 264H70Z" fill="#103c45" stroke="#59e4cf" stroke-width="6"/><path d="M91 169L120 184L149 169L155 249H85Z" fill="#103141" stroke="#69dddc" stroke-width="4"/><path d="M98 202L120 214L143 202" stroke="#80fff0" stroke-width="6" fill="none"/>',
 '<path d="M74 147L103 139L120 173L139 139L167 147L174 265H67Z" fill="#123c50" stroke="#61dafa" stroke-width="6"/><path d="M88 170H152L159 247H81Z" fill="#0b2b44" stroke="#9bf2ff" stroke-width="5"/><path d="M100 186L120 201L140 186L120 224Z" fill="#49e2fc" stroke="#dbffff" stroke-width="3"/>',
 '<path d="M74 147L104 139L120 173L138 139L167 147L175 265H66Z" fill="#163f63" stroke="#b6eaff" stroke-width="6"/><path d="M87 165H154L162 250H78Z" fill="#0d2645" stroke="#65bdf0" stroke-width="5"/><path d="M94 194H147M94 217H147" stroke="#8ddfff" stroke-width="5"/>',
 // 9-11: veterano, capa anime roxa
 '<path d="M70 148L104 140L121 173L138 140L171 148L179 269H61Z" fill="#302a5c" stroke="#bca3ff" stroke-width="6"/><path d="M79 161L47 190L50 339L93 288L100 166Z M160 161L192 190L190 339L147 288L140 166Z" fill="#3d316d" stroke="#bca3ff" stroke-width="5"/><path d="M94 191H146" stroke="#bca3ff" stroke-width="7"/>',
 '<path d="M70 146L104 138L121 173L138 138L171 146L181 268H59Z" fill="#352b65" stroke="#cdaaff" stroke-width="6"/><path d="M78 159L40 184L46 357L95 289L102 164Z M162 159L200 184L194 357L145 289L138 164Z" fill="#4b3379" stroke="#d5b9ff" stroke-width="6"/><path d="M102 188L121 206L139 188" stroke="#e3c9ff" stroke-width="7" fill="none"/>',
 '<path d="M68 145L104 137L121 172L138 137L173 145L185 269H55Z" fill="#34265f" stroke="#dfb9ff" stroke-width="7"/><path d="M75 156L34 180L40 370L95 291L103 162Z M165 156L206 180L200 370L145 291L137 162Z" fill="#412c76" stroke="#e2c6ff" stroke-width="7"/><path d="M92 189L121 216L149 189" stroke="#e9d1ff" stroke-width="8" fill="none"/>',
 // 12-14: elite, armadura dourada
 '<path d="M68 144L103 136L120 174L139 136L173 144L185 270H55Z" fill="#4d304c" stroke="#f5c878" stroke-width="7"/><path d="M76 159L35 184L41 371L94 292L102 164Z M164 159L205 184L199 371L146 292L138 164Z" fill="#67384f" stroke="#ffdd93" stroke-width="7"/><path d="M92 184L120 208L148 184" stroke="#ffe5aa" stroke-width="8" fill="none"/>',
 '<path d="M65 142L103 134L120 173L140 134L176 142L190 271H50Z" fill="#4e2e45" stroke="#ffd18d" stroke-width="8"/><path d="M73 154L28 177L35 381L94 293L104 162Z M167 154L212 177L205 381L146 293L136 162Z" fill="#773b49" stroke="#ffe2a2" stroke-width="8"/><path d="M90 184L120 215L150 184" stroke="#fff1bc" stroke-width="9" fill="none"/>',
 '<path d="M62 140L103 132L120 173L141 132L178 140L194 274H46Z" fill="#222b50" stroke="#fff0a8" stroke-width="9"/><path d="M70 151L21 173L27 390L94 295L104 159Z M170 151L219 173L213 390L146 295L136 159Z" fill="#2a315a" stroke="#fff1ae" stroke-width="9"/><path d="M89 180L120 219L151 180" stroke="#fff8ce" stroke-width="10" fill="none"/>'
 ];
 const oldClothesStart=art.indexOf('<path d="M83 146L106 137');
 const oldClothesEnd=art.indexOf('<path d="M104 121',oldClothesStart);
 // Troca o casaco de base por uma roupa própria da graduação,
 // sem alterar rosto, cabelo ou identidade do protagonista.
 if(oldClothesStart>=0&&oldClothesEnd>oldClothesStart)art=art.slice(0,oldClothesStart)+outfitsFull[n]+art.slice(oldClothesEnd);

 art=art.replace('</svg>',insignia+'</svg>');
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
 gallery.innerHTML='<div class="panel-header"><h2>Sua evolução PRF</h2><button aria-label="Fechar" class="icon-btn" data-close>'+icon('x')+'</button></div><div class="preview pixel-preview">'+retrato(i,true)+'<div><div class="tier">PERSONAGEM ANIME · 15 UNIFORMES</div><h2>'+name+'</h2><p>'+desc+'</p><strong>'+min+' XP · '+(i===active?'Forma atual':i<active?'Desbloqueada':'Bloqueada')+'</strong></div></div><div class="pixel-stage-grid">'+etapas.map(([need,title],k)=>'<button type="button" data-stage="'+k+'" aria-pressed="'+(k===i)+'" title="'+title+'">'+retrato(k)+'<strong>'+title+'</strong><small>'+need+' XP</small></button>').join('')+'</div><p class="subtle">Evolução visual de estudos, não representa patentes ou progressão oficial da PRF. Seus pontos são preservados.</p>';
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

state.xp??=0;state.reviews??={};state.rewards??={};
nav.splice(6,0,['revisao','Revisão','repeat'],['motivacao','Motivação','flame']);
const level=()=>1+Math.floor(state.xp/100);
function avatar(){
 const xp=Number(state.xp)||0;
 const tiers=[
 [0,'Sung Jinwoo','Solo Leveling · iniciante','#151b31','#334c79','#9cc7ff','🥷'],
 [200,'Goku','Dragon Ball Z · médio','#f08a22','#f6c344','#ffdd86','🥋'],
 [500,'Naruto','Naruto · forte','#e97a21','#f9d347','#ffb15d','🦊'],
 [1000,'Ichigo','Bleach · muito forte','#20202b','#ed7326','#9f73ed','⚔️'],
 [2000,'PRF','Elite · muito avançado','#152a45','#142b4b','#f4d34e','👮']
 ];
 const t=tiers.slice().reverse().find(x=>xp>=x[0])||tiers[0];
 const next=tiers.find(x=>x[0]>xp);
 const progress=next?Math.max(0,Math.min(100,Math.round((xp-t[0])/(next[0]-t[0])*100))):100;
 const [min,name,phase,suit,hair,aura,emoji]=t;
 const portrait='<svg viewBox="0 0 180 205" width="150" height="170" role="img" aria-label="'+name+' em estilo anime" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="animeAura"><stop stop-color="'+aura+'" stop-opacity=".52"/><stop offset="1" stop-color="'+aura+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="90" cy="100" rx="88" ry="98" fill="url(#animeAura)"/><path d="M15 205 Q20 154 65 143 L116 143 Q165 153 170 205" fill="'+suit+'" stroke="#0b1020" stroke-width="5"/><path d="M72 145 L90 164 L109 145" fill="none" stroke="'+aura+'" stroke-width="5"/><path d="M67 70 Q60 99 71 126 Q90 152 111 125 Q125 92 112 67Z" fill="#e7ae8b" stroke="#34252b" stroke-width="3"/><path d="M55 88 L47 49 L69 59 L66 25 L83 46 L98 17 L106 43 L132 29 L122 63 L135 72 L116 83 L111 66 L86 72 L66 62Z" fill="'+hair+'" stroke="#15151c" stroke-width="4"/><path d="M72 97 L84 99 M98 99 L111 96" stroke="#1d1b22" stroke-width="4" stroke-linecap="round"/><path d="M87 119 L100 119" stroke="#995c56" stroke-width="2"/><path d="M80 108 L78 112 M105 108 L107 112" stroke="#b46e62" stroke-width="2"/><path d="M35 165 L18 146 M148 157 L165 133 M39 51 L28 30 M144 54 L162 39" stroke="'+aura+'" stroke-width="3" opacity=".85"/></svg>';
 return '<div class="anime-evolution" style="--anime-aura:'+aura+'"><div class="anime-energy"><span class="anime-particle p1">✦</span><span class="anime-particle p2">✧</span><span class="anime-hero" style="font-size:unset">'+portrait+'</span><span class="anime-flare">'+emoji+'</span></div><div class="anime-label"><strong>'+name+'</strong><small>'+phase+'</small><small>'+xp+' XP · '+(next?'Próxima forma: '+next[0]+' XP':'Forma máxima')+'</small></div><div class="anime-meter"><i style="width:'+progress+'%"></i></div></div>';
}
function earn(x){if(!x)return;let l=level();state.xp+=x;save();ping();toast('+'+x+' XP'+(level()>l?' • Nível '+level()+' alcançado!':''))}
const grades=[[50,'Péssimo',1],[75,'Bom',3],[90,'Excelente',7],[101,'Aprovado',15]];
function grade(rate){return grades.find(g=>rate<g[0])}
function due(){return QUESTIONS.filter(q=>state.reviews[q.id]?.due<=dateKey())}
function revision(){return heading('Revisão adaptativa','Cada resultado define o próximo intervalo. “Aprovado” é uma meta de treino, sem previsão de classificação.')+'<section class="panel stack"><h2>'+due().length+' questões para hoje</h2><div class="metrics">'+grades.map(([,n,d],i)=>metric(n,['< 50%','50–74%','75–89%','90–100%'][i],d+' dia'+(d===1?'':'s'),'calendar')).join('')+'</div><p>Acertos seguem o intervalo da sessão. Erros e itens em branco voltam amanhã. Revise antes se quiser.</p><div>'+button('Revisar vencidas','due')+' '+button('Treino novo','practice','button secondary')+'</div>'+QUESTIONS.filter(q=>state.reviews[q.id]).sort((a,b)=>state.reviews[a.id].due.localeCompare(state.reviews[b.id].due)).map(q=>'<div class="daily-item"><div><strong>'+q.id+' • '+q.topic+'</strong><span>'+dateLabel(state.reviews[q.id].due)+'</span></div>'+button('Refazer','one:'+q.id,'button secondary small')+'</div>').join('')+'</section>'}
const oldFinish=finishQuiz,oldResult=resultView,oldPerform=performanceView,oldRender=render,oldAct=action,oldDash=dashboard;
finishQuiz=()=>{let attempt=quiz;oldFinish();if(quiz)return;let s=quizResult,rate=Math.floor(100*s.correct/s.results.length),[,label,days]=grade(rate);
s.score=s.correct-s.results.filter(r=>r.answer&&r.answer!==r.correct&&!attempt.items.find(q=>q.id===r.id).options).length;
s.label=label;s.rate=rate;s.gain=s.correct*10+(rate>=75&&s.results.length>=5?30:0);s.bank=attempt.bank||'Revisão';
for(let r of s.results){let d=new Date(dateKey()+'T12:00:00-04:00');d.setUTCDate(d.getUTCDate()+(r.answer===r.correct?days:1));state.reviews[r.id]={due:dateKey(d)}}
save();earn(s.gain);render();window.scrollTo(0,0)};
resultView=()=>oldResult().replace('PONTUAÇÃO LÍQUIDA',quizResult.label?esc(quizResult.bank)+' • '+quizResult.label+' • '+quizResult.rate+'% • +'+quizResult.gain+' XP':'PONTUAÇÃO LÍQUIDA');
performanceView=()=>oldPerform().replace('Acertos menos erros','Soma das sessões').replace('>'+stats().score.toString()+'</div><div class="metric-foot">Soma','>'+state.sessions.reduce((v,s)=>v+s.score,0)+'</div><div class="metric-foot">Soma').replace(/(Nota líquida<\/div><div class="metric-value">)[^<]+/,(_,prefix)=>prefix+state.sessions.reduce((v,s)=>v+s.score,0));
dashboard=()=>{let h=oldDash();return '<section class="hero mission"><div class="photo foto3"></div><div class="hero-content"><div class="eyebrow">PRF &nbsp; / &nbsp; AGENTE ADMINISTRATIVO</div><h2>Missão de hoje</h2><p>'+PLAN[dayOfWeek()][1].map(s=>subject(s)[1]).join(' • ')+'</p>'+button('Iniciar simulado','practice','button gold','clipboard')+' '+button('Revisar · '+due().length,'revision','button secondary','repeat')+'</div></section><div class="player">'+avatar()+'<div><strong>Nível '+level()+' &nbsp; · &nbsp; '+state.xp+' XP</strong><div class="progress"><span style="width:'+state.xp%100+'%"></span></div><small>Faltam '+(100-state.xp%100)+' XP para subir de nível</small></div><a href="#motivacao" class="button ghost">Motivação</a></div>'+h.slice(h.indexOf('<div class="metrics">')).replace('88 itens no banco','74 itens + variações')};
render=()=>{if(['revisao','motivacao'].includes(route)){renderNav();content.innerHTML=route==='revisao'?revision():motivation();document.title=$('#crumb').textContent+' | Rota PRF'}else oldRender();$('.avatar').innerHTML=button(state.sound?'Som ligado':'Som desligado','sound','button ghost small')+'<b>Nv. '+level()+'</b>';$('#nav-study').insertAdjacentHTML('beforeend',$('#nav-op').children[0].outerHTML+$('#nav-op').children[1].outerHTML);$('#nav-op').innerHTML=$('#nav-op').lastElementChild.outerHTML};
$('.avatar').onclick=()=>action('sound');
action=a=>{let [k,id]=a.split(':');switch(k){
case 'begin':startQuiz((mode==='real'?pool():shuffle(pool())).slice(0,+$('#qty').value),mode==='real'?'rl':discipline);quiz.bank=bank;break;
case 'practice':if(quiz)return go('simulados');quizResult=null;go('simulados');break;
case 'revision':go('revisao');break;
case 'one':startQuiz(QUESTIONS.filter(q=>q.id===id));break;
case 'due':if(due().length)startQuiz(due());else toast('Sem pendências. Faça um treino novo.');break;
case 'sound':state.sound=!state.sound;save();ping();render();break;
case 'hear':{let f=flashState.list[flashState.index];speak(flashState.flipped?f.back:f.front);break}
case 'mic':listen();break;
case 'roast':state.roast=!state.roast;save();render();break;
case 'flashAgain':case 'flashKnow':case 'flashNext':transcript='';oldAct(a);if(k==='flashKnow'){earn(5);render()}if(k==='flashAgain'&&state.roast){let joke='Essa resposta pegou a BR errada! Amanhã tem volta no mesmo cartão.';toast(joke);speak(joke)}break;
case 'zone':zone=id;render();break;
case 'track':track(+id);break;
default:oldAct(a)}};
content.addEventListener('change',e=>{if(e.target.checked&&e.target.dataset.task){let id=dateKey()+e.target.dataset.task;if(!state.rewards[id]){state.rewards[id]=true;earn(20);setTimeout(render,0)}}},true);
document.querySelector('footer').innerHTML='Fotos • Polícia Rodoviária Federal · <a href="https://www.gov.br/prf/pt-br/noticias/estaduais/bahia/2024/junho/dados-do-balanco-da-prf-apresenta-queda-de-37-no-numero-de-obitos-nas-rodovias-federais-da-bahia/whatsapp-image-2024-01-22-at-09-57-56.jpeg" target="_blank">Bahia</a> e <a href="https://www.gov.br/prf/pt-br/noticias/estaduais/rio-grande-do-norte/2026/abril/prf-registra-reducao-de-9-5-no-numero-de-sinistros-durante-operacao-semana-santa-no-rn/whatsapp-image-2026-04-06-at-10-52-09.jpeg" target="_blank">RN</a> · Estudo independente · Dados neste navegador';
render();

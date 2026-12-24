const oldUI=render,oldClick=action;
let model=null,pending=false,loading=false,info='',typed='',panel='chat';
state.dialogue??=[];
const techniques=[
 [/pomodoro|pomodorro|bloco de foco/,'Escolha uma tarefa pequena, como resolver cinco itens. Estude por 25 minutos sem trocar de assunto. Pause o cronômetro e descanse por 5 minutos. Depois de quatro blocos, faça uma pausa de 15 a 30 minutos. Se estiver difícil começar, experimente 15 minutos de foco.'],
 [/revis|espac|esquec/,'Feche o material e escreva três ideias de memória. Confira o que faltou. No site, os erros voltam amanhã. Para os acertos, a revisão é em 1, 3, 7 ou 15 dias conforme o desempenho. Abra Revisão e refaça sem consultar.'],
 [/feynman|explicar/,'Explique a regra em voz alta como se ensinasse um iniciante. Se travar, volte à fonte e tente novamente com um exemplo próprio. Em português, compare “carro rápido” com “ele corre rápido”. No primeiro caso, rápido caracteriza o carro. No segundo, indica como ele corre.'],
 [/flashcard|memori|ativo|decorar/,'Faça uma pergunta curta por cartão. Antes de virar, responda sem consultar. Se faltou uma condição importante, marque para revisar amanhã. Exemplo de pergunta: quando uma condicional é falsa? Somente em V → F.'],
 [/distr|concentr|foco|procrast|preguic|motiv/,'Deixe o celular fora de alcance. Abra uma única questão e reserve cinco minutos para começar. Ao terminar, escolha mais quatro do mesmo tema. Anote as distrações em papel e só volte a elas no intervalo.'],
 [/simulado|cebraspe|erros|questoes/,'Faça dez itens sem gabarito. Separe os erros em conteúdo, interpretação e distração. Para cada um, escreva a regra e um contraexemplo. Refaça amanhã. Na pontuação +1/−1, sete acertos e três erros dão quatro pontos líquidos. Confira a regra do seu edital.'],
 [/resumo|anota|cornell|mapa mental/,'Experimente o método Cornell. À direita, anote ideias e exemplos. À esquerda, transforme as ideias em perguntas. Embaixo, resuma em três frases. Cubra a coluna direita e responda sem olhar.'],
 [/edital|concurso|prf/,'Use o edital oficial como lista de controle. Separe matérias, tópicos, pesos e critérios de eliminação. Faça um diagnóstico curto por matéria. Reserve mais blocos para os tópicos com muitos erros e maior peso. Para datas, confira as fontes do Radar.']
];
function light(q){
 const s=q.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),a=gaps()[0],day=PLAN[dayOfWeek()][1].map(id=>subject(id)[1]);
 const priority=a?subject(a.q.s)[1]+' • '+a.q.topic+' ('+a.wrong+' erros e '+a.blank+' em branco em '+a.n+' tentativas)':day[0];
 if(/melhorar|pior|fraco|desempenho|prioriz/.test(s))return (a?'Seu histórico sugere começar por '+priority+'. '+a.q.exp:'Ainda não há respostas suficientes para diagnosticar. Comece por '+priority+' e faça cinco questões.')+' Abra o diagnóstico para praticar.';
 if(/quanto tempo|quantas horas/.test(s)&&/estudei|salv/.test(s))return 'Tempo salvo no total: '+duration(state.studyLog.reduce((n,t)=>n+t.ms,0))+'. No painel você pode filtrar por período e matéria.';
 if(/plano|cronograma|rotina|ciclo|hoje|organizar/.test(s)&&!s.includes('pomodoro')){
 let m=s.match(/(\d+)\s*(h|min)/),total=m?Math.min(480,Number(m[1])*(m[2]==='h'?60:1)):60;
 if(total<10)return 'Faça uma questão de '+day[0]+' e anote a regra principal.';
 let sub=day.slice(0,total>=40?day.length:1),rev=Math.floor(total*.2),block=Math.floor((total-rev)/sub.length);
 return 'Sugestão para '+total+' minutos líquidos.\n'+sub.map(x=>block+' min • '+x+' — teoria curta e questões.').join('\n')+'\n'+(total-block*sub.length)+' min • corrigir e revisar. Pause o cronômetro nos intervalos.'}
 const t=techniques.find(([r])=>r.test(s));if(t)return t[1];
 const item=nearest(q);if(item)return 'Exemplo relacionado em '+subject(item.s)[1]+' • '+item.topic+'\n'+item.text+'\n\nResposta: '+answerName(item,item.correct)+'. '+item.exp;
 return 'Não encontrei uma resposta segura na base de estudos. Experimente especificar o assunto ou ativar a IA generativa para perguntas abertas.'
}
const suggestions=['Como usar o Pomodoro?','O que preciso melhorar?','Plano para 2 horas','Como revisar?'];
function conversation(){return state.dialogue.map(m=>'<div class="msg '+(m.user?'mine':'')+'"><small>'+esc(m.user?'Você':m.from)+'</small>'+esc(m.text)+'</div>').join('')+(pending?'<p>Preparando resposta…</p>':'')}
function assistantPanel(){return heading('IA de estudos','Pergunte sobre técnicas, matérias e sua rotina de preparação.')+'<div class="tabbar">'+['Conversar','Diagnóstico e notas'].map((n,i)=>button(n,'tabStudy:'+i,(panel==='chat')===(!i)?'active':'')).join('')+'</div>'+(panel==='chat'?'<section class="panel stack"><div class="panel-header"><div><h2>'+(model?'IA local • Qwen':'Consulta rápida')+'</h2><p id="aiStatus">'+esc(info||(model?'Modelo ativo para perguntas abertas. Técnicas conhecidas usam a base revisada. Faça uma pergunta completa por vez.':'Base local de técnicas e questões. Para perguntas abertas, ative o modelo no navegador. Download inicial de cerca de 550 MB.'))+'</p></div>'+(!model&&!loading?button('Ativar IA generativa','activate','button secondary small'):'')+'</div><div class="promptList">'+suggestions.map((q,i)=>button(q,'ask:'+i,'button ghost small')).join('')+'</div><div class="aiChat" id="conversation">'+conversation()+'</div><form id="askForm" class="stack"><label class="field">Sua pergunta<textarea name="prompt" rows="3" maxlength="1600" required placeholder="Como posso memorizar as regras de lógica?">'+esc(typed)+'</textarea></label><div class="promptList"><button class="button" '+(pending?'disabled':'')+'>Enviar</button>'+button('Limpar conversa','clearChat','button secondary')+'</div></form></section>':tutor().replace(/<div class="page-heading">.*?<\/div><\/div>/s,'') )}
function rerenderChat(){if(route==='tutor'&&panel==='chat'){render();let c=$('#conversation');c.scrollTop=c.scrollHeight}}
async function activate(){
 if(loading||model)return;loading=true;info='Carregando o modelo local…';rerenderChat();
 try{
 const worker=new Worker('modelo.js',{type:'module'});
 await new Promise((resolve,reject)=>{
 worker.onerror=reject;
 worker.onmessage=({data})=>{
 if(data.failed)return reject();
 if(data.ready)return resolve();
 info='Baixando modelo • '+data.progress+'%';if($('#aiStatus'))$('#aiStatus').textContent=info;
 }});
 model=messages=>new Promise((resolve,reject)=>{
 worker.onmessage=({data})=>data.value?resolve(data.value):reject();
 worker.onerror=reject;worker.postMessage(messages)
 });info=''
 }catch{info='O modelo não carregou. Confira conexão e memória ou use a consulta rápida.'}finally{loading=false;rerenderChat()}
}
async function ask(q){
 if(!q.trim()||pending)return;
 typed='';let context=light(q);state.dialogue.push({user:true,text:q});pending=true;rerenderChat();
 let answer=context,from='Consulta rápida';
 if(model&&(context.startsWith("Não encontrei")||context.startsWith("Exemplo relacionado")))try{
 const messages=[{role:'system',content:'Você é um professor de concursos públicos. Responda em português brasileiro. Explique a pergunta com clareza, dê um exemplo prático e evite inventar dados.'},{role:'user',content:q}];
 const value=await model(messages);
 if(value?.trim()){answer=value;from='IA local • confira a resposta'}
 }catch{from='Consulta rápida • falha na geração'}
 state.dialogue.push({text:answer,from});state.dialogue=state.dialogue.slice(-30);pending=false;save();rerenderChat()
}
action=a=>{let [k,i]=a.split(':');
 if(['clock','record','discard'].includes(k))return clockAction(k);
 if(k==='activate')return activate();
 if(k==='ask')return ask(suggestions[+i]);
 if(k==='tabStudy'){panel=i==='0'?'chat':'notes';render();return}
 if(k==='clearChat'){if(!pending&&confirm('Limpar a conversa deste navegador?')){state.dialogue=[];save();render()}return}
 oldClick(a)
};
content.addEventListener('input',e=>{if(e.target.name==='prompt')typed=e.target.value});
content.addEventListener('submit',e=>{if(e.target.id==='askForm'){e.preventDefault();ask(e.target.elements.prompt.value)}});
render=()=>{
 oldUI();$('#returnClock')?.remove();
 if(route==='inicio'){$('.mission').insertAdjacentHTML('afterend',clockPanel());$('.dashboard-grid').insertAdjacentHTML('beforebegin',pie())}
 else if(state.clock){$('.top-right').insertAdjacentHTML('afterbegin','<a id="returnClock" title="Voltar ao cronômetro" href="#inicio"></a>');tickTime()}
 if(route==='tutor')content.innerHTML=assistantPanel();
 if(route==='desempenho')$('.metrics').insertAdjacentHTML('afterend',pie());
 document.querySelectorAll('a[href="#tutor"]').forEach(el=>{el.onclick=()=>{panel=el.classList.contains('nav-link')?'chat':'notes';if(route==='tutor')render()}})
};
changeRoute()

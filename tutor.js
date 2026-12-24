state.notes??=[];
let editing='',filterNotes='',selectedTopic='',topicSet=[];
const tokens=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]{4,}/g)||[];
const docs=QUESTIONS.map(q=>new Set(tokens([q.topic,subject(q.s)[1],q.text,q.exp].join(' '))));
const df={};docs.forEach(d=>d.forEach(k=>df[k]=(df[k]||0)+1));
function nearest(t){
 let terms=new Set(tokens(t)),best=-1,max=0;
 docs.forEach((d,i)=>{let score=0;for(let k of terms)if(d.has(k))score+=Math.log(1+docs.length/df[k]);score/=Math.sqrt(d.size);if(score>max){max=score;best=i}});
 return QUESTIONS[best]
}
function gaps(){
 const sets=new Map();
 for(const r of allResults()){
  const q=QUESTIONS.find(x=>x.id===r.id);if(!q)continue;
  const k=q.s+' • '+q.topic;
  if(!sets.has(k))sets.set(k,{q,n:0,wrong:0,blank:0,recent:0,ids:new Set()});
  let a=sets.get(k);a.ids.add(q.id);a.n++;
  if(r.answer!==r.correct){if(!a.wrong&&!a.blank)a.q=q;r.answer?a.wrong++:a.blank++;a.recent+=1/Math.sqrt(a.n)}
 }
 return [...sets.values()].map(a=>({...a,risk:(a.wrong+a.blank+1)/(a.n+2)+a.recent/(a.n+2)})).sort((a,b)=>b.risk-a.risk)
}
function noteList(){return state.notes.filter(n=>[n.title,n.body,subject(n.s)[1]].join(' ').toLowerCase().includes(filterNotes.toLowerCase())).map(n=>'<article class="review-item"><small>'+esc(subject(n.s)[1])+' · '+dateLabel(n.date)+'</small><h3>'+esc(n.title)+'</h3><div class="noteText">'+esc(n.body)+'</div><div class="form-actions">'+button('Editar','editNote:'+n.id,'button secondary small')+button('Excluir','dropNote:'+n.id,'button danger small')+'</div></article>').join('')||'<p class="subtle">Nenhuma anotação encontrada.</p>'}
function tutor(){
 topicSet=gaps();const n=state.notes.find(n=>n.id===editing)||state.draft||{};
 return heading('O que preciso melhorar?','O tutor local usa suas respostas para priorizar assuntos e encontra exemplos relacionados às suas anotações.')+'<section class="panel"><h2>Prioridades de estudo</h2><p class="subtle">Erros e questões em branco pesam mais nas tentativas recentes. Poucas respostas dão apenas uma pista.</p>'+ (topicSet.length?topicSet.slice(0,4).map((a,i)=>'<div class="review-item"><span class="chip">'+esc(subject(a.q.s)[1])+'</span><h3>'+esc(a.q.topic)+' · '+Math.round(100*(a.n-a.wrong-a.blank)/a.n)+'% de acertos</h3><p>'+a.n+' respostas · '+a.wrong+' erros · '+a.blank+' em branco</p><div class="explain">'+(a.wrong+a.blank?'Revise esta regra antes de refazer a questão. ':'Mantenha o ritmo. Explique a regra sem consultar o exemplo. ')+esc(a.q.exp)+'</div><div class="form-actions">'+button('Praticar','drill:'+i)+button('Anotar regra','noteRule:'+i,'button secondary')+'</div></div>').join(''):empty('Faça um primeiro treino','O diagnóstico usa seu histórico. Você já pode escrever no caderno abaixo.',button('Treinar','practice')) )+'</section><br><section class="panel stack" id="notebook"><h2>'+(editing?'Editar anotação':'Minhas anotações')+'</h2><form id="noteForm" class="stack"><label class="field">Título<input name="title" required maxlength="140" value="'+esc(n.title)+'" placeholder="Ex. Negação da condicional"></label><label class="field">Matéria<select name="s">'+optSubjects(n.s||'rl',false)+'</select></label><label class="field">Anotação<textarea name="body" required rows="6" placeholder="Escreva a dúvida ou a regra que quer lembrar.">'+esc(n.body)+'</textarea></label><div id="suggest"></div><div class="form-actions"><button class="button">Salvar anotação</button>'+button('Sugerir exemplo','suggest','button secondary')+button('Limpar','clearNote','button secondary')+'</div></form><label class="field">Buscar nas anotações<input id="findNote" value="'+esc(filterNotes)+'" type="search"></label><div id="notes">'+noteList()+'</div></section>'
}
function draft(){return Object.fromEntries(new FormData($('#noteForm')))}
content.addEventListener('input',e=>{if(e.target.id==='findNote'){filterNotes=e.target.value;$('#notes').innerHTML=noteList()}else if(e.target.form?.id==='noteForm'){state.draft=draft();save()}});
content.addEventListener('submit',e=>{if(e.target.id!=='noteForm')return;e.preventDefault();let n={...draft(),date:dateKey(),id:editing||String(Date.now())};state.notes=[n,...state.notes.filter(x=>x.id!==n.id)];editing='';state.draft=null;filterNotes='';if(save()){render();toast('Anotação salva neste navegador.');$('#notes').scrollIntoView({block:'center'})}});
function openNotebook(){save();render();$('#notebook').scrollIntoView({block:'start'})}
function noteAction(k,id){
 if(k==='drill'){let q=topicSet[id].q;startQuiz(QUESTIONS.filter(x=>x.s===q.s&&x.topic===q.topic),q.s)}
 if(k==='noteRule'){let q=topicSet[id].q;editing='';state.draft={s:q.s,title:q.topic,body:q.id+' • '+q.text+'\n\n'+q.exp+'\n\nMinha explicação: '};openNotebook()}
 if(k==='editNote'){editing=id;openNotebook()}
 if(k==='dropNote'&&confirm('Excluir esta anotação?')){state.notes=state.notes.filter(n=>n.id!==id);editing='';state.draft=null;openNotebook()}
 if(k==='clearNote'){editing='';state.draft=null;openNotebook()}
 if(k==='suggest'){let n=draft(),q=nearest(n.title+' '+n.body);$('#suggest').innerHTML=q?'<div class="explain">'+esc(subject(q.s)[1]+' • '+q.topic)+'<p>'+esc(q.text)+'</p><b>'+esc(answerName(q,q.correct))+'</b><p>'+esc(q.exp)+'</p>'+button('Adicionar à nota','append:'+q.id,'button secondary small')+'</div>':'Digite mais detalhes sobre a matéria para encontrar um exemplo.'}
 if(k==='append'){let q=QUESTIONS.find(x=>x.id===id);$('#noteForm textarea').value+='\n'+q.id+' • '+q.exp;state.draft=draft();save();$('#suggest').innerHTML=''}
}

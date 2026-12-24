state.studyLog??=[];
let period=0,choice=PLAN[dayOfWeek()][1][0];
const palette=['#ffc646','#7cafff','#4ed3a8','#bda2ff','#f38b75','#70d6ee','#e890ca'];
function elapsed(){let t=state.clock;return t?t.ms+(t.start?Math.max(0,Date.now()-t.start):0):0}
function duration(ms){let s=Math.floor(ms/1000);return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')}
function clockPanel(){
 const t=state.clock;
 return '<section class="panel clockPanel"><label class="field">Matéria<select id="matter" '+(t?'disabled':'')+'>'+optSubjects(t?.s||choice,false)+'</select></label><div><small>'+(t?.start?'Estudando':t?'Em pausa':'Tempo de estudo')+'</small><strong id="elapsed">'+duration(elapsed())+'</strong></div><div class="clockBtns">'+button(t?.start?'Pausar':t?'Retomar':'Iniciar estudo','clock')+(t?button('Salvar','record','button secondary')+button('Descartar','discard','button ghost small'):'')+'</div></section>'
}
function pie(){
 let since=new Date(dateKey()+'T12:00:00-04:00');since.setUTCDate(since.getUTCDate()-period+1);
 let rows=state.studyLog.filter(t=>!period||t.day>=dateKey(since));
 let sum=rows.reduce((a,t)=>a+t.ms,0),last=0,colors=[],labels='';
 SUBJECTS.forEach(([id,name],i)=>{let ms=rows.filter(x=>x.s===id).reduce((v,t)=>v+t.ms,0);if(!ms)return;let n=ms/sum*100;colors.push(palette[i]+' '+last+'% '+(last+n)+'%');last+=n;labels+='<div class="timeRow"><i style="background:'+palette[i]+'"></i><span>'+name+'</span><b>'+duration(ms)+'</b><small>'+n.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%</small></div>'});
 return '<section id="pie" class="panel"><div class="panel-header"><h2>Horas por matéria</h2><label class="field"><select aria-label="Período" id="period">'+[0,1,7,30].map((p,i)=>'<option value="'+p+'" '+(period===p?'selected':'')+'>'+['Todo o período','Hoje','7 dias','30 dias'][i]+'</option>').join('')+'</select></label></div><div class="timeChart"><div class="circleTime" style="background:'+(sum?'conic-gradient('+colors.join(',')+')':'#323540')+'"><div><small>Total salvo</small><b>'+duration(sum)+'</b></div></div><div>'+(labels||'Sem sessões salvas neste período. Inicie o cronômetro e clique em Salvar ao terminar.')+'</div></div>'+(rows.length?'<details><summary>Histórico de sessões ('+rows.length+')</summary>'+rows.map(t=>'<div class="daily-item"><span>'+dateLabel(t.day)+'</span><b>'+subject(t.s)[1]+'</b><strong style="margin-left:auto">'+duration(t.ms)+'</strong></div>').join('')+'</details>':'')+'</section>'
}
function clockAction(k){
 let t=state.clock;
 if(k==='clock'){state.clock={s:t?.s||choice,ms:elapsed(),start:t?.start?0:Date.now()}}
 if(k==='record'&&t){let ms=Math.floor(elapsed()/1000)*1000;if(!ms)return toast('Aguarde pelo menos um segundo.');state.studyLog.unshift({s:t.s,ms,day:dateKey()});state.clock=null;choice=t.s}
 if(k==='discard'){if(!confirm('Descartar a sessão atual sem salvar?'))return;state.clock=null}
 if(save()){render();if(k==='record')toast('Sessão salva em '+subject(t.s)[1]+'.')}
}
content.addEventListener('change',e=>{if(e.target.id==='matter')choice=e.target.value;if(e.target.id==='period'){period=+e.target.value;$('#pie').outerHTML=pie()}});
function tickTime(){let el=$('#elapsed');if(el)el.textContent=duration(elapsed());let badge=$('#returnClock');if(badge)badge.textContent=duration(elapsed())}
setInterval(tickTime,500);
const oldDaily=dailyPanel;
dailyPanel=()=>oldDaily().replace('Tempo registrado hoje','Tempo estimado das tarefas');

const player=new Audio(),previousAction=action,previousRender=render;
player.preload='none';
const recordings=[...FLASH.flatMap(x=>[x.front,x.back])];
function stopAudio(){player.pause();player.currentTime=0;window.speechSynthesis?.cancel()}
function playbackUI(){let box=$('#playStatus');if(box)box.textContent=player.paused?'':'Reproduzindo · '+Math.floor(player.currentTime)+' s'}
player.ontimeupdate=player.onpause=player.onplaying=playbackUI;
speak=text=>{stopAudio();let i=recordings.indexOf(text);player.src='data:audio/mpeg;base64,'+falas[i<0?60:i];player.volume=1;player.play().catch(e=>{if(e.name!=='AbortError')toast('Confira o volume e a permissão de áudio desta aba.')})};
const lessons=[
 ['X9s-CLpuHdI','Evandro Guedes','Motivação para concursos','AlfaCon'],
 ['HjawmJMKEho','Evandro Guedes','Como estudar para concurso público','AlfaCon'],
 ['3N_NRHKJfBI','Clóvis de Barros','Aprender a estudar filosofia','Filosofia'],
 ['c4armK5h7xs','Clóvis de Barros','Métodos para estudar filosofia','Filosofia'],
 ['uSSNNinEhPs','Alexandre Meirelles','Como estudar sozinho para concurso','Concursos'],
 ['c1IoK3FsRRA','William Douglas','Como passar em provas e concursos','Concursos'],
 ['0P6Qe0gqugU','Fernando Mesquita e Alexandre Meirelles','Escolha da área de concursos','Concursos']
];
let lesson=0,genre='Todos',watching=false;
motivation=()=>{
 const [id,author,title]=lessons[lesson];
 return heading('Motivação para estudar','Filosofia, disciplina e preparação para concursos com os próprios professores.')+'<div class="tabbar">'+['Todos','AlfaCon','Filosofia','Concursos'].map(g=>button(g,'genre:'+g,g===genre?'active':'')).join('')+'</div><section class="panel stack"><div class="screen">'+(watching?'<iframe title="'+title+'" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>':'<button class="videoStart" data-action="playVideo" style="background-image:linear-gradient(0deg,#000d,transparent),url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg)"><span>▶ &nbsp; Assistir aula</span></button>')+'</div><div class="panel-header"><div><h2>'+title+'</h2><p>'+author+'</p></div><a class="button secondary" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Abrir no YouTube</a></div><div class="source-grid">'+lessons.map(([v,a,t,g],i)=>genre==='Todos'||genre===g?'<button class="quick videoPick" data-action="movie:'+i+'" aria-pressed="'+(lesson===i)+'"><img loading="lazy" width="90" height="58" alt="" src="https://i.ytimg.com/vi/'+v+'/default.jpg"><div><strong>'+t+'</strong><small>'+a+'</small></div></button>':'').join('')+'</div></section>'
};
function videoAction(k,id){watching=false;if(k==='genre'){genre=id;lesson=Math.max(0,lessons.findIndex(x=>x[3]===id))}else{if(k==='movie')lesson=+id;watching=true}render();$('.screen').scrollIntoView({block:'center'})}
action=a=>{let [k,id]=a.split(':');if(['genre','movie','playVideo'].includes(k))return videoAction(k,id);if(k==='stop')return stopAudio();if(['hear','mic','flashNext','flashAgain','flashKnow','flip','cat'].includes(k))stopAudio();if(k==='say'&&$('#external'))$('#external').innerHTML='';if(route==='tutor'&&!['practice','sound'].includes(k))return noteAction(k,id);if(k==='sound'){state.sound=!state.sound;save();ping();return controls()}previousAction(a)};
window.addEventListener('hashchange',stopAudio);
nav.push(['tutor','Tutor e anotações','pen']);
renderNav=()=>{let links=nav.map(x=>'<a href="#'+x[0]+'" class="nav-link '+(route===x[0]?'active':'')+'">'+icon(x[2])+x[1]+'</a>');$('#nav-study').innerHTML=links.slice(0,6).join('');$('#nav-op').innerHTML=links.slice(6,9).join('');$('#crumb').textContent=nav.find(x=>x[0]===route)[1]};
function controls(){let v=state.sound?'Desativar efeitos sonoros':'Ativar efeitos sonoros';$('.avatar').innerHTML='<button class="sonic" aria-label="'+v+'" title="'+v+'" aria-pressed="'+!!state.sound+'"><span></span><span></span><span></span><span></span></button><b class="rank">Nível '+level()+'</b>'}
render=()=>{if(route==='tutor'){renderNav();content.innerHTML=tutor();$('#nav-study').insertAdjacentHTML('beforeend',$('#nav-op').children[0].outerHTML+$('#nav-op').children[1].outerHTML);$('#nav-op').innerHTML=$('#nav-op').lastElementChild.outerHTML}else previousRender();
$('#nav-study').insertAdjacentHTML('beforeend','<a href="#tutor" class="nav-link '+(route==='tutor'?'active':'')+'">'+icon('pen')+'Tutor e anotações</a>');
controls();document.title=$('#crumb').textContent+' | Estudos';
if(route==="inicio")$(".player").outerHTML=carreira();
if(route==='flashcards'&&$('#heard'))$('#heard').insertAdjacentHTML('beforebegin',button('Parar áudio','stop','button secondary small')+'<span id="playStatus"></span>');
if(route==='simulados'&&quizResult)content.insertAdjacentHTML('afterbegin','<div class="test-box"><a class="button ghost" href="#tutor">Analisar meu desempenho</a></div><br>');
};
$('.brand').innerHTML='<div class="shieldMark"></div><div>Estudos<small>PREPARAÇÃO PRF</small></div>';$('.side-foot').innerHTML='Projeto de estudo independente.<br>Sem vínculo oficial com a PRF.';
changeRoute()
player.addEventListener('play',()=>{if($('#playStatus')){player.controls=true;player.style.cssText='width:min(100%,340px);height:40px;display:block;margin:10px 0';$('#playStatus').after(player)}});

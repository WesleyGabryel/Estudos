const player=new Audio(),previousAction=action,previousRender=render,previousMotivation=motivation;
player.preload='none';
const recordings=[...talks.map(x=>x[2]),...FLASH.flatMap(x=>[x.front,x.back])];
function stopAudio(){player.pause();player.currentTime=0;window.speechSynthesis?.cancel()}
function playbackUI(){let box=$('#playStatus');if(box)box.textContent=player.paused?'':'Reproduzindo · '+Math.floor(player.currentTime)+' s'}
player.ontimeupdate=player.onpause=player.onplaying=playbackUI;
speak=text=>{stopAudio();let i=recordings.indexOf(text);player.src='data:audio/mpeg;base64,'+falas[i<0?76:i];player.volume=1;player.play().catch(e=>{if(e.name!=='AbortError')toast('Confira o volume e a permissão de áudio desta aba.')})};
const yt=[['Sócrates • aula de Leandro Vieira','Fw0VoNazK-A'],['Nath Finanças • organização','1vGVHGyqg0U'],['William Douglas • concursos','c1IoK3FsRRA']];
const spot=[['Sócrates • Danilo Drumond','31JbcjsMdeT7XKKfcEaF5s'],['Atitude e propósito • Supere-se','6Bjma1H9fxbWKXah8AzYja'],['A arte de mudar • Filosofatos','1eV5ntGQjI2zmHnAwQBPsP']];
motivation=()=>previousMotivation().replace('Narração sintética, sem imitar as pessoas citadas.','Narração sintética em português. As gravações de convidados estão abaixo.').replace('</section>','<div id="playStatus"></div></section>')+'<br><section class="panel" id="listen"><h2>Vozes reais</h2><p class="subtle">Aulas e podcasts dos próprios canais. Sócrates é o tema das aulas, narradas por professores.</p><div class="source-grid">'+[yt,spot].map((list,j)=>'<div class="stack"><strong>'+(j?'Spotify':'YouTube')+'</strong>'+list.map(([label,id])=>button(label,'media:'+j+id,'button secondary')).join('')+'</div>').join('')+'</div><div id="external"></div></section>';
function media(code){stopAudio();let id=code.slice(1),sp=code[0]==='1';if(![...yt,...spot].some(a=>a[1]===id))return;$('#external').innerHTML='<br><iframe title="Reprodutor externo" allow="encrypted-media; fullscreen; autoplay" src="'+(sp?'https://open.spotify.com/embed/episode/':'https://www.youtube-nocookie.com/embed/')+id+'" style="width:100%;border:none;border-radius:14px;'+(sp?'height:232px':'aspect-ratio:16/9')+'"></iframe><a class="button ghost" target="_blank" rel="noopener" href="'+(sp?'https://open.spotify.com/episode/':'https://www.youtube.com/watch?v=')+id+'">Abrir no '+(sp?'Spotify':'YouTube')+'</a>';$('#external').scrollIntoView({block:'center'})}
action=a=>{let [k,id]=a.split(':');if(k==='media')return media(id);if(k==='stop')return stopAudio();if(['hear','mic','flashNext','flashAgain','flashKnow','flip','cat'].includes(k))stopAudio();if(k==='say'&&$('#external'))$('#external').innerHTML='';if(route==='tutor'&&!['practice','sound'].includes(k))return noteAction(k,id);if(k==='sound'){state.sound=!state.sound;save();ping();return controls()}previousAction(a)};
window.addEventListener('hashchange',stopAudio);
nav.push(['tutor','Tutor e anotações','pen']);
renderNav=()=>{let links=nav.map(x=>'<a href="#'+x[0]+'" class="nav-link '+(route===x[0]?'active':'')+'">'+icon(x[2])+x[1]+'</a>');$('#nav-study').innerHTML=links.slice(0,6).join('');$('#nav-op').innerHTML=links.slice(6,9).join('');$('#crumb').textContent=nav.find(x=>x[0]===route)[1]};
function controls(){let v=state.sound?'Desativar efeitos sonoros':'Ativar efeitos sonoros';$('.avatar').innerHTML='<button class="sonic" aria-label="'+v+'" title="'+v+'" aria-pressed="'+!!state.sound+'"><span></span><span></span><span></span><span></span></button><b class="rank">Nível '+level()+'</b>'}
avatar=()=>'<div class="mascot" role="img" aria-label="Coruja de estudos nível '+level()+'"></div>';
render=()=>{if(route==='tutor'){renderNav();content.innerHTML=tutor();$('#nav-study').insertAdjacentHTML('beforeend',$('#nav-op').children[0].outerHTML+$('#nav-op').children[1].outerHTML);$('#nav-op').innerHTML=$('#nav-op').lastElementChild.outerHTML}else previousRender();
$('#nav-study').insertAdjacentHTML('beforeend','<a href="#tutor" class="nav-link '+(route==='tutor'?'active':'')+'">'+icon('pen')+'Tutor e anotações</a>');
controls();document.title=$('#crumb').textContent+' | Estudos';
if(route==='inicio')$('.player').insertAdjacentHTML('beforeend','<a class="button gold" href="#tutor">O que preciso melhorar?</a>');
if(route==='flashcards'&&$('#heard'))$('#heard').insertAdjacentHTML('beforebegin',button('Parar áudio','stop','button secondary small')+'<span id="playStatus"></span>');
if(route==='simulados'&&quizResult)content.insertAdjacentHTML('afterbegin','<div class="test-box"><a class="button ghost" href="#tutor">Analisar meu desempenho</a></div><br>');
if(route==='motivacao')$('.page-heading').insertAdjacentHTML('beforeend','<button class="button secondary" id="realVoices">Vozes reais</button>');if($('#realVoices'))$('#realVoices').onclick=()=>$('#listen').scrollIntoView({behavior:'smooth'})};
$('.brand').innerHTML='<div class="shieldMark"></div><div>Estudos<small>PREPARAÇÃO PRF</small></div>';$('.side-foot').innerHTML='Projeto de estudo independente.<br>Sem vínculo oficial com a PRF.';
changeRoute()
player.addEventListener('play',()=>{if($('#playStatus')){player.controls=true;player.style.cssText='width:min(100%,340px);height:40px;display:block;margin:10px 0';$('#playStatus').after(player)}});

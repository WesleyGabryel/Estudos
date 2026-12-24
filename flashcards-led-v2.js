/* Flashcards V2: microfone real, XP, feedback e visual LED. */
(()=>{
'use strict';
const el=document.querySelector('#content');
let heard='',feedback='',active=null,cardId='',locked=false;
const clean=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const stops=new Set('a o e de da do em no na um uma que para por com se ser os as das dos ao aos'.split(' '));
const words=s=>clean(s).split(' ').filter(w=>w.length>2&&!stops.has(w));
function evaluate(a,b){const x=words(a),y=new Set(words(b));if(!x.length)return false;const hits=x.filter(w=>y.has(w)).length;return clean(a)===clean(b)||(hits>=2&&hits/x.length>=.65&&hits/Math.max(1,y.size)>=.35)}
function speech(s){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='pt-BR';u.rate=1.04;speechSynthesis.speak(u)}catch{}}
function current(){return flashState.list[flashState.index]}
function clear(){heard='';feedback='';locked=false;active?.abort();active=null}
const base=flashView;
flashView=()=>{const f=current();if(f&&cardId!==f.id){cardId=f.id;clear()}let html=base();if(!f)return html;const extra='<section class="voice-led"><h2>🎙 Desafio por voz <span class="xp-led">+10 XP por acerto</span></h2><p>Responda sem olhar o verso. A correção é automática, mas aproximada.</p><div class="voice-led-buttons"><button type="button" class="button" data-led="mic">🎙️ '+(active?'Ouvindo...':'Falar resposta')+'</button><button type="button" class="button secondary" data-led="check">⚡ Corrigir e ganhar XP</button></div><label for="led-answer">Sua resposta:</label><textarea id="led-answer" rows="3" placeholder="Fale ou digite sua resposta aqui...">'+esc(heard)+'</textarea><p class="voice-led-status" role="status" aria-live="polite">'+esc(feedback)+'</p><small>Permita o microfone no navegador. Requer HTTPS ou localhost. Se a voz falhar, digite. A comparação não substitui o gabarito.</small></section>';return html.replace('<div class="flash-grade">',extra+'<div class="flash-grade">')};
function check(){const f=current();if(!f)return;heard=document.querySelector('#led-answer')?.value.trim()||heard;if(!heard){feedback='Ei, recruta! Primeiro responda. Não vale fugir da questão!';render();speech(feedback);return}if(locked){feedback='Esse cartão já foi corrigido. Passe ao próximo para ganhar mais XP.';render();return}locked=true;const ok=evaluate(heard,f.back);flashState.flipped=true;if(ok){feedback='ACERTOU! +10 XP! Boa, recruta! É assim que se conquista a aprovação!';earn(10)}else{feedback='Errou, cabeça-dura! Larga de chutar e presta atenção! Macete: leia o gabarito, explique com suas palavras e repita sem olhar. Amanhã você acerta!'}render();speech(feedback)}
function status(message){feedback=message;const p=document.querySelector('.voice-led-status');if(p)p.textContent=message}
async function mic(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!window.isSecureContext){status('ERRO: conexão não segura. Abra o endereço https:// do site.');return}
 if(!navigator.mediaDevices?.getUserMedia){status('ERRO: navegador sem acesso à API do microfone.');return}
 if(!SR){status('ERRO: reconhecimento de fala não disponível neste navegador. No Linux, experimente Google Chrome atualizado.');return}
 if(active){active.stop();active=null;status('Gravação interrompida.');return}
 const button=document.querySelector('[data-led="mic"]');
 if(button)button.textContent='Verificando microfone...';
 let stream;
 try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true});
   const track=stream.getAudioTracks()[0];
   if(!track||track.readyState!=='live')throw new Error('Microfone sem faixa de áudio ativa');
 }catch(e){
   status('Falha ao acessar microfone: '+(e.name||'erro')+' — '+(e.message||'sem detalhes')+'. Confira a entrada de áudio no Linux.');
   if(button)button.textContent='🎙️ Falar resposta';
   return;
 }finally{stream?.getTracks().forEach(t=>t.stop())}
 const f=current(),r=new SR();
 active=r;r.lang='pt-BR';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 let received=false;
 r.onresult=e=>{
  if(current()!==f)return;
  const result=e.results[e.results.length-1];
  heard=result[0].transcript;
  const area=document.querySelector('#led-answer');if(area)area.value=heard;
  received=true;
  status(result.isFinal?'Resposta capturada! Clique em Corrigir e ganhar XP.':'Ouvindo: '+heard);
 };
 r.onerror=e=>{
  const hints={'network':'O serviço de reconhecimento de fala não conseguiu conectar. Permissão de microfone não resolve isso; teste Google Chrome com internet.','no-speech':'Nenhuma fala foi detectada. Confira o microfone de entrada do Linux e fale mais perto.','audio-capture':'O navegador não conseguiu captar áudio do dispositivo.','not-allowed':'O serviço de reconhecimento foi bloqueado pelo navegador.','service-not-allowed':'O serviço de reconhecimento de fala está indisponível ou bloqueado.','language-not-supported':'Idioma pt-BR indisponível neste navegador.'};
  status('ERRO '+e.error+': '+(hints[e.error]||e.message||'Falha no reconhecimento de voz.'));
 };
 r.onend=()=>{
  if(active===r)active=null;
  const b=document.querySelector('[data-led="mic"]');if(b)b.textContent='🎙️ Falar resposta';
  if(!received&&feedback==='🎙 Ouvindo... fale agora!')status('A escuta terminou sem texto. Tente novamente e verifique o áudio de entrada.');
 };
 try{
  r.start();
  status('🎙 Ouvindo... fale agora!');
  if(button)button.textContent='⏹ Parar escuta';
 }catch(e){active=null;status('Erro ao iniciar reconhecimento: '+e.name+' — '+e.message);if(button)button.textContent='🎙️ Falar resposta'}
}
el.addEventListener('click',e=>{const b=e.target.closest('[data-led]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(b.dataset.led==='mic')mic();else check()},true);
el.addEventListener('input',e=>{if(e.target.id==='led-answer')heard=e.target.value});
el.addEventListener('click',e=>{if(e.target.closest('[data-action="flashNext"],[data-action="flashAgain"],[data-action="flashKnow"],[data-action="flashRestart"]')){clear();cardId=''}},true);
window.addEventListener('hashchange',()=>{active?.abort();active=null});
})();

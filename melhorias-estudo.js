/* Melhorias de estudo: voz, feedback, filosofia diária e cursor simples. */
(()=>{
'use strict';
const quotes=[
['Epicteto','Manual, §1','Concentre seu esforço naquilo que depende de você: suas escolhas e suas ações.'],
['Marco Aurélio','Meditações, livro 2','Comece o dia disposto a cumprir sua tarefa, mesmo diante das dificuldades.'],
['Sêneca','Sobre a brevidade da vida','Não desperdice o tempo: use o presente com intenção.'],
['Aristóteles','Ética a Nicômaco, livro II','A excelência se constrói pela prática repetida de boas ações.'],
['Platão','A República, livro VII','Aprender exige virar a atenção para aquilo que merece ser compreendido.'],
['Descartes','Discurso do método, parte II','Divida os problemas difíceis em partes menores para compreendê-los.'],
['Confúcio','Analectos, 2.15','Estudar e refletir precisam caminhar juntos.'],
['Francis Bacon','Novum Organum','O conhecimento avança quando investigamos com método e corrigimos nossos erros.'],
['Montaigne','Ensaios, I.26','Uma mente bem formada vale mais do que uma mente apenas cheia de informações.'],
['Immanuel Kant','Resposta à pergunta: Que é Esclarecimento?','Tenha coragem de usar seu próprio entendimento.'],
['John Locke','Ensaio acerca do entendimento humano','Examine suas ideias e as razões que as sustentam.'],
['Simone Weil','A gravidade e a graça','A atenção cuidadosa é uma forma de disciplina interior.']
];
function daily(){const date=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Porto_Velho',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());let n=0;for(const c of date)n=n*31+c.charCodeAt(0);return quotes[n%quotes.length]}
motivation=()=>{const [author,work,thought]=daily();return '<div class="page-heading"><div><h1>Filosofia para estudar</h1><p>Uma reflexão diferente a cada dia, inspirada em obras clássicas.</p></div></div><section class="panel philosophy"><span class="eyebrow">REFLEXÃO DO DIA</span><blockquote>'+esc(thought)+'</blockquote><strong>'+esc(author)+'</strong><p class="subtle">'+esc(work)+' · paráfrase, não citação literal</p><p>Transforme a ideia em ação: escolha uma matéria, estude um tópico e resolva cinco questões.</p></section>'};
const previousFlashView=flashView;
let answerText='',feedback='',listening=false,activeRecognition=null;
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function similar(a,b){const stop=new Set(['de','da','do','das','dos','um','uma','o','a','os','as','e','que','para','por','com','em','no','na','se','ser','sao','eh']);const words=s=>new Set(normalize(s).split(' ').filter(w=>w.length>2&&!stop.has(w)));let x=words(a),y=words(b);if(!x.size||!y.size)return false;let hits=[...x].filter(w=>y.has(w)).length;return normalize(a)===normalize(b)||(hits>=2&&hits/Math.max(x.size,y.size)>=.65)}
function sayFeedback(message){if(!('speechSynthesis' in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);u.lang='pt-BR';u.rate=1.04;window.speechSynthesis.speak(u)}
flashView=()=>{let html=previousFlashView(),f=flashState.list[flashState.index];if(!f)return html;const controls='<section class="voice-practice"><h3>Responder ao flashcard</h3><p>Fale ou digite sua resposta antes de revelar o verso.</p><div class="voice-buttons"><button type="button" class="button" data-voice-study="listen">🎙 '+(listening?'Ouvindo...':'Responder por voz')+'</button><button type="button" class="button secondary" data-voice-study="check">Conferir resposta</button></div><label class="field">Sua resposta<textarea id="voice-answer" rows="2" placeholder="Sua resposta aparece aqui...">'+esc(answerText)+'</textarea></label><p id="voice-feedback" role="status" aria-live="polite">'+esc(feedback)+'</p><small>O reconhecimento de voz depende do navegador, de HTTPS/localhost e da permissão do microfone. A avaliação automática é aproximada: confira o gabarito.</small></section>';return html.replace('<div class="flash-grade">',controls+'<div class="flash-grade">')};
function checkAnswer(){let f=flashState.list[flashState.index];if(!f)return;const v=document.querySelector('#voice-answer')?.value.trim()||answerText;if(!v){feedback='Responda primeiro, por voz ou texto.';render();return}answerText=v;const ok=similar(v,f.back);feedback=ok?'Boa! Você está no caminho certo. Confira a resposta completa e continue!':'Errou ou faltou precisão, recruta! Sem moleza: leia a explicação e tente novamente. Você consegue melhorar.';flashState.flipped=true;render();sayFeedback(feedback)}
function startListen(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){feedback='Este navegador não oferece reconhecimento de voz. Experimente Chrome ou digite a resposta.';render();return}if(activeRecognition){activeRecognition.abort();activeRecognition=null}const f=flashState.list[flashState.index],r=new SR();activeRecognition=r;r.lang='pt-BR';r.interimResults=false;r.maxAlternatives=1;listening=true;feedback='Ouvindo... fale sua resposta.';render();r.onresult=e=>{if(f!==flashState.list[flashState.index])return;answerText=e.results[0][0].transcript;feedback='Resposta capturada. Revise o texto e clique em Conferir resposta.';listening=false;render()};r.onerror=e=>{listening=false;feedback='Não foi possível captar a voz ('+e.error+'). Verifique o microfone e a permissão do navegador.';render()};r.onend=()=>{listening=false;activeRecognition=null;const b=document.querySelector('[data-voice-study="listen"]');if(b)b.textContent='🎙 Responder por voz'};try{r.start()}catch(e){listening=false;feedback='Não foi possível iniciar o microfone. Confira as permissões.';render()}}
document.querySelector('#content')?.addEventListener('click',e=>{const btn=e.target.closest('[data-voice-study]');if(!btn)return;e.preventDefault();e.stopImmediatePropagation();if(btn.dataset.voiceStudy==='listen')startListen();else checkAnswer()},true);
document.querySelector('#content')?.addEventListener('input',e=>{if(e.target.id==='voice-answer')answerText=e.target.value});
document.querySelector('#content')?.addEventListener('click',e=>{if(e.target.closest('[data-action="flashNext"],[data-action="flashAgain"],[data-action="flashKnow"],[data-action="flashRestart"]')){answerText='';feedback='';activeRecognition?.abort()}},true);
window.addEventListener('hashchange',()=>{activeRecognition?.abort();listening=false;answerText='';feedback=''});
const css=document.createElement('style');css.textContent=`
#rota-cursor-glow{display:none!important}
.metric::after,.panel::after,.quick::after{display:none!important}
.voice-practice{margin:20px 0;padding:22px;border:1px solid #92753d;border-radius:18px;background:linear-gradient(140deg,#191e29,#121820);color:#f4f5f8}
.voice-practice h3{margin:0 0 8px;color:#f8cf6a}.voice-practice p{margin:8px 0}.voice-practice textarea{width:100%;padding:12px;border-radius:10px;border:1px solid #65738c;background:#f9fafb;color:#17243a}.voice-buttons{display:flex;gap:10px;flex-wrap:wrap;margin:15px 0}.voice-practice small{display:block;opacity:.85;line-height:1.6}.philosophy{padding:clamp(24px,5vw,56px)!important;border:1px solid #a1844d!important}.philosophy blockquote{font-size:clamp(1.35rem,3vw,2.25rem);line-height:1.45;margin:24px 0;color:#f8d98b;font-weight:650}.philosophy strong{font-size:1.15rem}.philosophy p{max-width:65ch}
@media(prefers-reduced-motion:reduce){.hero::before{animation:none!important}}
`;document.head.append(css);
document.querySelector('#rota-cursor-glow')?.remove();
})();

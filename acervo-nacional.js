/* Acervo externo legal e seleção livre do total de questões locais. */
(()=>{
'use strict';
const previous=quizSetup;
quizSetup=()=>{
 let html=previous();
 const panel='<section class="panel" style="margin-top:20px"><h2>📚 Acervo nacional de concursos</h2><p class="subtle">Acesse provas e questões em suas fontes originais. Os links abaixo não fazem parte do banco local e não são contabilizados como questões importadas.</p><div class="form-actions" style="display:flex;flex-wrap:wrap;gap:12px"><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://www.qconcursos.com/questoes-de-concursos">QConcursos — questões e comentários</a><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://www.cebraspe.org.br/concursos/">Cebraspe — concursos</a><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://conhecimento.fgv.br/concursos">FGV — concursos</a><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://www.vunesp.com.br/">Vunesp — concursos</a><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://www.concursosfcc.com.br/">FCC — concursos</a></div><p class="subtle">Para acrescentar questões ao simulado interno, use apenas conteúdo autoral ou cuja reutilização seja permitida.</p></section>';
 html=html.replace('<select id="quizCount"><option value="5">5 questões</option><option value="10" selected>10 questões</option><option value="20">20 questões</option><option value="all">Todas disponíveis</option></select>','<input id="quizCount" type="number" min="1" max="'+QUESTIONS.length+'" value="10" inputmode="numeric" style="width:100%;padding:12px" aria-label="Quantidade de questões"/>');
 return html+panel;
};
const oldSubmit=document.getElementById('content');
oldSubmit?.addEventListener('submit',e=>{if(e.target.id!=='quizForm')return;const inp=e.target.querySelector('#quizCount');if(!inp)return;const max=QUESTIONS.filter(q=>quizSubject==='all'||q.s===quizSubject).length;const n=Number(inp.value);if(!Number.isInteger(n)||n<1||n>max){e.preventDefault();e.stopImmediatePropagation();toast('Escolha entre 1 e '+max+' questões disponíveis nesta matéria.');inp.focus()}},true);
})();

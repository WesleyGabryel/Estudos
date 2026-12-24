const themes=[
['FGV','port','O aviso diz que somente inscritos entram. Se Lia entrou regularmente, conclui-se que ela…','estava inscrita|foi aprovada|foi a primeira inscrita|era fiscal|não precisava de inscrição','A inscrição é necessária para entrar. A frase não garante aprovação.'],
['FCC','port','Preenche corretamente a lacuna em “O diretor fez referência ___ normas já publicadas”.','às|as|à|há|aos','Referência pede a preposição a. Antes de as normas, a + as resulta em às.'],
['Vunesp','rl','O arquivo recebeu 150 processos e concluiu 40% deles. Quantos ficaram pendentes?','90|60|110|100|75','Restam 60% de 150. Calcule 0,6 × 150 = 90.'],
['Cesgranrio','rl','Um atendimento caiu de 25 para 20 minutos. A redução percentual foi de quanto?','20%|25%|5%|80%|15%','A diferença é 5. Divida pelo valor inicial, 25, para achar 20%.'],
['Instituto AOCP','port','Em “A equipe permaneceu tranquila”, qual a função sintática de “tranquila”?','Predicativo do sujeito|Objeto direto|Sujeito|Aposto|Vocativo','O verbo de ligação permaneceu conecta o sujeito ao estado atribuído a ele.'],
['IBFC','info','Qual combinação normalmente desfaz uma edição no Windows?','Ctrl + Z|Ctrl + V|Ctrl + C|Ctrl + A|Ctrl + P','Z desfaz. V cola e C copia.'],
['Consulplan','arq','Qual operação encaminha documentos da fase corrente à intermediária?','Transferência|Recolhimento|Eliminação|Restauração|Digitalização','Transferência leva ao intermediário. Recolhimento conduz ao permanente.'],
['Iades','adm','Um órgão distribuiu atribuições entre novos setores internos. Que processo ocorreu?','Desconcentração|Outorga a autarquia|Privatização|Concessão|Permissão de serviço','A distribuição interna conserva a pessoa jurídica.'],
['Instituto Nosso Rumo','rl','Um balcão atende 6 pessoas em 12 minutos. Mantendo o ritmo, quantas atende em meia hora?','15|12|18|30|20','São dois minutos por pessoa. Divida 30 por 2.'],
['IBGP','const','Qual princípio aparece expressamente no caput do artigo 37 da Constituição?','Moralidade|Proporcionalidade|Razoabilidade|Especialidade|Continuidade','Recorde LIMPE. A letra M corresponde à moralidade.']
];
const more=[];
for(let [b,s,text,o,exp] of themes)for(let n of [4,5]){let opts=o.split('|').slice(0,n),idx=(more.length*3+2)%n;opts.splice(idx,0,opts.shift());more.push({id:'TR-'+more.length,s,text,options:opts,correct:'ABCDE'[idx],exp,topic:subject(s)[3],source:'Autoral • '+b,bank:b})}
more.push({id:'QD-01',s:'info',topic:'Memória',text:'A capacidade de 2 KiB é superior a 2.000 bytes.',correct:'C',exp:'Cada KiB equivale a 1.024 bytes. Dois somam 2.048.',bank:'Quadrix'});
QUESTIONS.push(...more);
const prevPool=pool,previousDashboard=dashboard,previousResult=resultView;
pool=()=>[...more.filter(q=>q.bank===bank&&mode!=='real'&&(q.options?.length||0)===({four:4,five:5,ce:0}[mode])&&(discipline==='all'||q.s===discipline)),...prevPool()];
dashboard=()=>previousDashboard().replace(/\d+ itens no banco/,'85 questões + variações');
resultView=()=>previousResult().replace('de 1 pontos possíveis','de 1 ponto possível').replace('>1 itens<','>1 item<');
const voiceHints=['nomeia|nome','caracteriza|qualifica','modifica|circunstância','adversativa','vogal','verdadeira.*falsa|v.*f','ou','e negue|e não','primeira.*segunda|nega.*segunda','invert|inver','ponens|verdadeira','interseção','multipli','legalidade.*impessoalidade.*moralidade.*publicidade.*eficiência','intern','não','direito público','ilegal','soberania','base','legislativo.*executivo.*judiciário','8|oito','1024|1.024|mil e vinte e quatro','volátil','fatores','corrente.*intermedi.*permanente','guarda','registra','20|vinte','sim'];
const prevFlash=flashView;
flashView=()=>{let html=prevFlash(),f=flashState.list[flashState.index];if(!f||!transcript)return html;let match=new RegExp(voiceHints[FLASH.indexOf(f)],'i').test(transcript);return html.replace('Compare com a resposta e avalie abaixo.',match?'Encontrei uma pista da resposta. Confira se o sentido está completo.':'Não encontrei o termo esperado. Confira o gabarito antes de marcar.')};
changeRoute();

# Estudos

Central independente de preparação para concursos, com foco na área administrativa da PRF. Sem vínculo com a Polícia Rodoviária Federal.

## Executar

Na raiz do projeto rode `python3 -m http.server 8080` e abra http://localhost:8080. Para usar o microfone fora do localhost, sirva por HTTPS. Não há instalação de dependências de produção.

## Dados e estudo

- O histórico, o XP e as notas ficam em localStorage no navegador. Não há sincronização com o GitHub. Limpar os dados do site apaga o progresso.
- O tutor ordena assuntos por erros e omissões com mais peso nas tentativas recentes. A busca por exemplos usa frequência inversa de termos do banco local. Não utiliza um chatbot externo.
- A revisão usa intervalos de 1, 3, 7 e 15 dias. Os erros voltam no dia seguinte. A classificação não prevê aprovação oficial.
- Os simulados misturam treinos autorais por formato e uma seleção adaptada da FGV, TCE-RR, tipo 1, questões 11 a 20. Os links originais estão no site.
- O radar é uma seleção manual com data de consulta. Confira prazos nos editais.

## Mídia

As reflexões são textos próprios, narrados por síntese em português brasileiro com Piper, modelo [Faber](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_BR/faber/medium). Os arquivos fala0.js a fala5.js contêm MP3 incorporados. O botão ao lado do nível controla apenas os efeitos de XP. O reconhecimento de fala depende do navegador e pode processar a voz online. Os players de YouTube e Spotify são carregados ao selecionar conteúdo externo.

Fotos da PRF creditadas no rodapé. [Brasão da PRF](https://commons.wikimedia.org/wiki/File:PRF_new.png). Retratos originais criados com geração de imagem. As nove formas são desbloqueadas em 0, 100, 300, 500, 800, 1200, 1700, 2300 e 3000 XP. Os níveis são apenas metas de treino.

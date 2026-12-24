# Estudos

Central independente de preparação para concursos, com foco na área administrativa da PRF. Sem vínculo com a Polícia Rodoviária Federal.

## Executar

Na raiz do projeto rode `python3 -m http.server 8080` e abra http://localhost:8080. Para usar o microfone fora do localhost, sirva por HTTPS. Não há instalação de dependências de produção.

## Dados e estudo

- O histórico, o XP e as notas ficam em localStorage no navegador. Não há sincronização com o GitHub. Limpar os dados do site apaga o progresso.
- A IA opcional usa Qwen2.5-0.5B-Instruct via Transformers.js em um worker local (cerca de 550 MB de download, cache conforme disponibilidade). A consulta rápida usa regras e busca local. O diagnóstico ordena assuntos por erros e omissões com mais peso nas tentativas recentes. A busca por exemplos usa frequência inversa de termos do banco local.
- A revisão usa intervalos de 1, 3, 7 e 15 dias. Os erros voltam no dia seguinte. A classificação não prevê aprovação oficial.
- Os simulados misturam treinos autorais por formato e uma seleção adaptada da FGV, TCE-RR, tipo 1, questões 11 a 20. Os links originais estão no site.
- O radar é uma seleção manual com data de consulta. Confira prazos nos editais.

## Mídia

Os flashcards usam síntese em português brasileiro com Piper, modelo [Faber](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_BR/faber/medium). Os arquivos fala2.js a fala5.js contêm MP3 incorporados. O botão ao lado do nível controla apenas os efeitos de XP. O reconhecimento de fala depende do navegador e pode processar a voz online. O player do YouTube é carregado ao selecionar uma aula. A seção Motivação reúne vídeos de professores.

O cronômetro soma apenas sessões salvas e desconta pausas. Sessões contam na data em que foram salvas, no horário de Rondônia. O gráfico exibe os tempos por matéria.

Fotos da PRF creditadas no rodapé. [Brasão da PRF](https://commons.wikimedia.org/wiki/File:PRF_new.png). Retratos originais criados com geração de imagem. As nove formas são desbloqueadas em 0, 100, 300, 500, 800, 1200, 1700, 2300 e 3000 XP. Os níveis são apenas metas de treino.


## Ativar salvamento automático no Google (Firebase)

1. Crie um projeto em https://console.firebase.google.com/ e adicione um aplicativo **Web**.
2. Copie os campos públicos `apiKey`, `authDomain`, `projectId` e `appId` para `firebase-config.js`. **Não** cole senhas, tokens privados nem chaves de conta de serviço.
3. Em **Authentication → Sign-in method**, habilite o provedor **Google**. Em **Settings → Authorized domains**, inclua o domínio onde o site está publicado.
4. Crie um banco **Cloud Firestore** e publique o conteúdo de `firestore.rules` na aba **Rules**.
5. Abra o site por HTTPS, clique em **Entrar com Google** na barra superior e autorize a conta. A sessão é restaurada pelo Firebase Auth em visitas futuras.
6. As alterações do progresso passam a ser enviadas automaticamente ao Firestore. Confira a indicação **Salvo no Google ✓**. Sem internet ou sem configuração, o progresso permanece apenas neste navegador até a sincronização funcionar.

**Atenção:** ao entrar numa conta que já possui progresso na nuvem, o progresso da nuvem substitui o progresso local desse navegador. Faça a primeira conexão com a conta desejada. A sincronização atual grava um documento de progresso por usuário; edições simultâneas em vários dispositivos usam a última gravação. Não há sincronização Google ativa antes de configurar o projeto e as regras.

<p align="center"><img src="./docs/banner.svg" width="100%" alt="Estudos — Central independente de preparação para concursos, com foco na área administrativa da PRF. Sem vínculo com a Polícia Rodoviária Federal."></p>

# Estudos

Central independente de preparação para concursos, com foco na área administrativa da PRF. Sem vínculo com a Polícia Rodoviária Federal.

[![Verificações](https://github.com/WesleyGabryel/Estudos/actions/workflows/checks.yml/badge.svg)](https://github.com/WesleyGabryel/Estudos/actions/workflows/checks.yml)

**Tecnologias:** HTML, CSS, JavaScript, Firebase (configuração opcional)

## Começar

Na raiz, execute:

```bash
python3 -m http.server 8080
```

Abra [http://localhost:8080](http://localhost:8080). Para testar recursos que precisam de HTTPS, use a publicação HTTPS ou localhost.

## O que explorar

- Simulados, flashcards, revisão e acompanhamento do desempenho.
- Cronômetro, registro de sessões e XP com evolução visual.
- Login Google e salvamento dependem da configuração Firebase descrita abaixo.
- Não substitui editais oficiais ou preparação com fontes confiáveis.

## Créditos e contexto

Projeto educacional independente; preserve as referências de conteúdo e mídia descritas na documentação.

## Qualidade

O workflow de [verificações](https://github.com/WesleyGabryel/Estudos/actions/workflows/checks.yml) acompanha mudanças no repositório. As verificações automatizadas não equivalem a testes completos de uso.

[Inspecionar o código e histórico](https://github.com/WesleyGabryel/Estudos/commits/main) · [Relatar um problema](https://github.com/WesleyGabryel/Estudos/issues)

## Detalhes do estudo e dos dados

- Revisões em 1, 3, 7 e 15 dias; erros retornam no dia seguinte. Os resultados não preveem aprovação.
- O banco mistura treinos autorais e seleção adaptada de questões. Confira as fontes e os editais oficiais.
- Sem configuração de nuvem, o progresso permanece no navegador.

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


[Acompanhar versões](https://github.com/WesleyGabryel/Estudos/releases)

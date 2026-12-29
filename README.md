# GodArtz Pinball • Arcade 2.5

Pinball para navegador com mesa em WebAssembly, HUD Cockpit, modo solo, bot, dupla local e salas de até dez pessoas. Projeto independente de GodArtz.

## Como jogar

No menu, clique no piloto para escolher nome e ícone. Para jogar como convidado, basta escolher um modo. Para continuar em outro aparelho, crie uma conta e guarde a chave exibida uma única vez. Não compartilhe essa chave. Não há recuperação por e-mail. A sessão dura até 30 dias.

Use Z e / para as palhetas, espaço para lançar, H para o Cockpit e Esc ou P para pausar. Em Online, crie uma sala, escolha uma senha exclusiva se desejar e copie o convite. O anfitrião inicia a partida. Torneios exigem ao menos três jogadores.

## Carreira

O placar geral mostra a melhor partida de cada perfil. A carreira soma os resultados únicos. Cada modalidade registra a maior pontuação individual. A patente N exige 250.000 × (N − 1)² pontos. A primeira coleção chega com um milhão de pontos e a patente 51 exige 625 milhões. A prévia das coleções sempre fica disponível.

| Nível | Mesa | Bola | Rastro |
|---|---|---|---|
|3|Abismo|Cristal|Gelo|
|6|Doces|Disco|Arco-íris|
|10|Steampunk|Latão|Engrenagens|
|14|Tóxica|Radioativa|Ácido|
|19|Glacial|Plasma|Elétrico|
|24|Templo|Circuito|Matrix|
|30|Inferno|Magma|Fogo|
|36|Vaporwave|Galáxia|Poeira estelar|
|43|Neon|Neon|Laser|
|50|Dragão|Ouro real|Faíscas|

## Executar localmente

Use Node.js 26 na pasta do projeto.

```sh
node build.cjs
node local.mjs
```

Abra http://127.0.0.1:8344/ . O servidor local cria arcade.sqlite. Para testes, inicie com DB_PATH=:memory: e rode node test.mjs em outro terminal. O teste cria jogadores e resultados de demonstração. Use somente uma base descartável.

## Arquitetura e limites da beta

O build reúne interface, scripts e recursos em dist/server/index.js. Para hospedar, use um Worker com a ligação DB para D1 e aplique drizzle/0001.sql. A implantação deve servir o jogo e /api na mesma origem. GitHub Pages sozinho não executa o servidor.

O cliente simula a física. O servidor coordena salas, partidas, presença, resultados e mensagens. Atualizações de sala usam revisão para evitar sobrescrever mudanças simultâneas. A presença expira sem sinal do navegador. O servidor descarta ocupantes após 35 segundos sem atualização. As pontuações vêm do cliente e não são verificadas para competições com prêmios.

Nome, ícone, resultados e presença são visíveis aos outros jogadores. Mensagens globais são públicas. Mensagens diretas exigem amizade mútua e ficam armazenadas no servidor sem criptografia ponta a ponta. O chat de grupo é a sala. Use um apelido e não envie dados sensíveis. Não há moderação profissional ou garantia de disponibilidade.

## Créditos e conteúdo

- [k4zmu2a/SpaceCadetPinball](https://github.com/k4zmu2a/SpaceCadetPinball) de Andrey Muzychenko e colaboradores. Base C++ do motor adaptada para WebAssembly. Licença MIT original incluída em LICENSE.
- [Emscripten](https://github.com/emscripten-core/emscripten) para a compilação do módulo nativo.
- Space Cadet e Full Tilt! Pinball, com créditos a Cinematronics, Maxis e Microsoft pelas respectivas versões. Dados, áudio e referências visuais fornecidos pelo autor do projeto. A licença MIT do motor não cobre automaticamente músicas, marcas, imagens ou dados do jogo.
- Interface, adaptações, progressão e modos adicionais do projeto GodArtz. Referências de skins fornecidas pelo autor a partir do Gemini e layout Cockpit baseado na referência do Claude. Orbitron e Exo 2 via Google Fonts.

Os blocos 0 e 1 contêm o carregador e o motor pré-compilado. Os blocos 2 a 7 contêm dados e áudio. Os blocos 12 e 14 contêm arte. A interface base e a tradução são mantidas em game.js, ui.html e lang.bin. As extensões 2.4 ficam em profile.js, profile.css, loader.js, build.cjs, server.js e rooms.js. O build usa o módulo compilado e não recompila o C++.


## Arcade 2.5

Rode `node build.cjs` e `node test25.mjs` com Node 24+. O segundo comando testa uma migração em memória. Nunca apague um banco anterior. Aplique 0002.sql uma vez após 0001.sql. A atualização conserva os jogadores e resultados. O placar consulta o servidor a cada três segundos. Pontuações são reportadas pelo cliente, sem garantia contra adulteração.

No perfil, escolha uma foto, um estilo de nome e um banner. Os dez conjuntos de presente são concedidos pelo dono em Amigos. Os códigos são verificados no servidor. Quem hospedar uma cópia deve substituir os hashes de coupons.json por hashes SHA-256 de códigos próprios, mantendo os valores de 1 a 10 para coleções, 11 para todas e 12 para o primeiro resgate da conta de dono. Não publique os códigos.

O login por chave funciona sem provedor externo. Para login social, registre o retorno HTTPS /auth/<provedor>/callback e configure no servidor as variáveis <provedor>_ID e <provedor>_SECRET. Identificadores em minúsculas são google, github, discord, facebook e x. O fluxo usa D1 batch e precisa de teste com cada provedor habilitado.

O modo Luigi está em Solo > Personalizado. A cada 50 unidades nos seletores de bolas e vidas, uma unidade de jogo é concedida, com mínimo de uma e máximo de dez. O orçamento é de 1250. O motor mantém limites de segurança de velocidade. Digite saidai para soltar bolas em jogo.

A compilação web usa os blocos prontos. physics25.py documenta as mudanças aplicadas à árvore de desenvolvimento v22 com Emscripten no Windows, que não é necessária para executar a versão web.

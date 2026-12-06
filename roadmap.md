# Roadmap — escola + paintball

## Caminhada e equipamentos animados
- [x] Refinar transições e apoio da caminhada de jogadores e NPCs sem mudar a simulação.
- [x] Refinar a aura dourada com efeitos suaves e custo visual limitado.
- [x] Criar “skill cape de física” com átomo, tecido animado e concessão à mochila administrativa.
- [x] Testar equipamentos, animações e renderização no jogo.

Validação: 29 testes passaram; a conta temporária com papel administrativo recebeu a capa e a aura, vestiu ambas no motor real e alternou entre elas sem erros. Capturas confirmaram tecido com átomo e aura dourada em terceira pessoa; teste automatizado confirmou movimento da barra e fixação nos ombros. A caminhada completa, dois jogadores simultâneos e desempenho no computador escolar não foram conferidos nesta rodada. Conta temporária e seus registros foram limpos. Prévia atualizada; publicação e ZIP não solicitados nesta rodada.

## Nova disciplina, lobby e painel docente
- [x] Adicionar “Física” no 3°C com questões gerais de todo o ensino médio alinhadas à BNCC.
- [x] Modernizar e aliviar o lobby; remover novidades e recordes gerais.
- [x] Criar painel exclusivo do administrador com progresso e alunos online.
- [x] Permitir gerenciar questões e editar XP, fichas e progresso dos alunos com validação no servidor.
- [x] Testar regras, acesso administrativo, lobby e painel no navegador.

Validação: 27 testes passaram e a verificação de tipos terminou sem erros. No navegador, Física abriu no 3°C com Prof. Gustavo, 10 dias e 5 questões no primeiro dia; novidades e recordes não aparecem. O atalho abre `/professor`. A conta administrativa carregou alunos e 50 questões, editou o aluno temporário para 321 XP, 87 fichas, dia 4 e 19 acertos, e criou/excluiu uma questão. Uma questão personalizada substituiu o conteúdo da aula. Conta comum foi bloqueada. Todas as contas e questões temporárias foram removidas.

## Desempenho da escola
- [x] Otimizar sombras de móveis cobertos e personagens próximos.
- [x] Limitar resolução interna e reduzir animação visual de NPCs distantes.
- [x] Verificar renderização e manter movimento/sincronização online intactos.

Validação: 12 testes passaram; aula real na prévia, também com conta temporária online, sem erros de execução. Em qualidade Média, 34 lotes de móveis deixaram de projetar sombras, 4 NPCs foram ocultados e 89 tiveram animação reduzida; jogadores online ficam isentos. Não medido em computador escolar nem repetido X1 com dois usuários nesta rodada.

## Atualização pela versão v10 enviada
- [x] Importar o jogo v10 como material atual (`paintball/host/current/`).
- [x] Manter a ponte same-origin: contas, presença, chat e X1 do app pai.
- [x] Testar cadastro/entrada, aula, chat online e gravação no banco.
- [x] Limpar a conta e o chat de teste.
- [x] Publicar a versão online.

## Revisão final
- [x] Auditoria da lista original e correções da rodada anterior.
- [x] Fita K7, porta do esgoto, celular/mão, alçapões e chegada ao subsolo.
- [x] Bots com rotação estável; pistola inicial fora do Shop.
- [x] Mapa do esgoto, McLovin no recreio, armário de tablets e bloco do 3°C.
- [x] Cadastro sem e-mail, progresso/posição, presença, nick e chat online.
- [x] Relógio comum do ciclo de 10 dias.
- [x] X1: convite, aceite/recusa, Loyola V1/V2, 3 armas, 15 abates, 100 XP e retorno.
- [x] Administrador `gustavo` / `Prof. Gustavo` com itens, missões, 999999 XP e 999999 pontos.
- [x] Fichas no inventário e conversão de 5 pontos por 1 XP.
- [x] Testes de regras, servidor do X1 e fluxo visual com dois jogadores temporários.
- [x] ZIP estático para Netlify.

## Lista original do arquivo texto
- [x] Lobby: manter XP/itens, voltar ao 1º dia de aula.
- [x] Direção, coordenação, banheiros, sala dos professores e informática reformados.
- [x] Diretor, Ângela, NPCs, blocos, mureta, carteiras, 9°B e alunos sentados.
- [x] Paintball com modelos/movimento revisados e quatro missões de 500 XP.
- [x] XP x3, +500 por dia, fala por sala, trilhas só na superfície e suspensão −200 XP.
- [x] Cidade, nuvens, McLovin, grade aberta e parede do refeitório.

Observação: a aparência final de cada ambiente deve ser conferida jogando; os testes automatizados confirmam regras, compilação e fluxos principais.

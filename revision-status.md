# Revisão final — 18/11/2026

## Verificado
- Chegada ao subsolo livre de colisões; porta do esgoto animada; alçapão permanece aberto.
- Fita K7 reposicionada; celular/mão sem desaparecer por enquadramento; McLovin permanece no recreio durante o prazo.
- Armário cinza da sala de tablets e bloco restante diante do 3°C removidos do gerador do mapa.
- Pistola é inicial, fora do Shop; contas antigas recuperam a pistola automaticamente.
- Fichas no inventário convertem 5 pontos em 1 XP; mapa antigo do esgoto abre e fecha pelo X.
- Cadastro sem e-mail, progresso/posição salvos, presença, nick acima da cabeça e chat funcionam.
- Horário comum: todos entram na mesma fase/aula do ciclo de 10 dias e o relógio continua sincronizado.
- X1 testado no servidor até 15 abates: vencedor recebe 100 XP e tiros após o fim são bloqueados.
- Fluxo visual testado com dois jogadores temporários: convite, aceite, criação no Loyola V2, início e primeiro abate sincronizado.
- Conta administrativa `gustavo` / `Prof. Gustavo` criada com 999999 XP, 999999 pontos, 28 espaços de inventário preenchidos, missões de paintball e aparência preta do professor.
- 14 testes automatizados passaram; compilação da escola, do paintball e do aplicativo está limpa.

## Lista original
Há código para todas as reformas e regras pedidas no arquivo texto: retorno ao lobby, direção/coordenação, banheiros, sala dos professores, informática, carteiras, recompensas, fala por sala, nuvens, cidade, McLovin, missões, suspensão, grade/parede e ZIP. A aparência fina de cada modelo só pode ser confirmada jogando visualmente no computador real.

## Limite do teste
O X1 foi validado na interface e nas regras do servidor; uma partida WebGL completa com dois navegadores simultâneos não foi executada porque o teste automatizado não usa mira e pointer lock reais.

## Hospedagem
- Publicação pelo Lovable: versão online completa, com contas, progresso, chat e X1.
- ZIP do Netlify: versão offline/independente; não carrega contas online nem X1, porque o Netlify gratuito serve apenas arquivos estáticos.

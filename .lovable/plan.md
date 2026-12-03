# Plano — Física, lobby e painel do professor

## 1. Nova disciplina “Física”
- Adicionar uma quarta opção no lobby, sempre na sala do 3°C e com o Prof. Gustavo.
- Criar dez aulas com questões de Mecânica, Termologia, Ondulatória, Óptica, Eletromagnetismo e Física Moderna, abrangendo competências do ensino médio da BNCC.
- Manter o ciclo, as recompensas e o salvamento já existentes.

## 2. Lobby mais leve
- Retirar novidades/atualizações e recordes gerais.
- Simplificar efeitos decorativos e reduzir o peso visual sem remover conta, escolha de disciplina, qualidade gráfica ou acesso online.
- Manter um visual escolar contemporâneo em azul-marinho e dourado.

## 3. Painel exclusivo do administrador
- Criar a página “Painel do professor”, acessível pela conta administrativa e com entrada pelo lobby.
- Mostrar alunos, disciplina, dia, acertos, XP, fichas, missões, última atualização e quem está online.
- Permitir buscar alunos, editar XP/fichas/dia/acertos/disciplina e exportar os dados em CSV.
- Permitir criar, editar, ativar/desativar e excluir questões; as questões ativas de “Física” serão usadas nas aulas online.
- Validar o cargo administrativo no servidor e aplicar permissões no banco; estudantes não poderão consultar o painel nem alterar dados de colegas.

## Detalhes técnicos
- Adicionar uma tabela de questões com leitura autenticada e escrita restrita a administradores.
- Ampliar as permissões de leitura/edição de perfis e salvamentos somente para administradores.
- Criar funções de servidor protegidas para o painel e testes para as regras de acesso e conteúdo.
- Preservar a versão offline e a ponte online existentes, sem editar manualmente os arquivos gerados em `public/`.

## Verificação
- Rodar os testes das regras novas e existentes.
- Conferir o lobby e a disciplina no navegador.
- Entrar no painel com a conta administrativa, editar uma questão e um aluno de teste, confirmar a leitura e remover os dados temporários.

# Direção e implementação visual — 28/11/2026

O usuário rejeitou novamente a composição anterior por ser básica e genérica. Esta rodada muda a hierarquia do aplicativo web, preservando navy, laranja, Barlow e os contratos funcionais existentes. Não declara aprovação estética do proprietário.

## Diagnóstico capturado

O painel anterior dedicava grande parte da primeira dobra a um banner promocional, deixando frequência e atividade abaixo dos indicadores. A navegação e os cartões tinham pesos muito semelhantes. Na área do aluno, resumo, ficha e registro competiam como blocos independentes.

## Referências e ferramentas

- [Hevy Coach — dashboard](https://hevycoach.com/features/coach-dashboard/): página pública e screenshot inspecionados; referência para separar atividade, visão geral e ações. Não foi auditada uma conta interna do concorrente.
- [Hevy — evolução](https://www.hevyapp.com/features/gym-progress/): documentação pública de acompanhamento; interpretação aplicada à hierarquia de registros e exercícios, sem copiar assets ou inferir equivalência por nome.
- [ABC Ignite — gestão](https://ignite.abcfitness.com/gym-management-software/): referência documental de operação por membros, pagamentos e presença. Não se adicionaram calendário ou métricas que o FitFlow não fornece.
- [Tabler](https://github.com/tabler/tabler): biblioteca aberta de dashboards consultada como referência de densidade e componentes. Não foi instalada nem se migrou o projeto para Bootstrap/React.
- O MCP Higgsfield foi consultado: a busca por modelo de UI não retornou resultados; os gratuitos informados eram de vídeo. Nenhuma geração, contratação ou gasto foi feito. Os assets existentes foram conservados.

## Mudanças concretas

1. Navegação mais compacta, seleção laranja contida, cabeçalho discreto e melhor distinção entre navegação e conteúdo.
2. Painel operacional: cabeçalho menor, fotografia secundária, indicadores independentes e destaque financeiro creme; frequência e atividade passam a aparecer mais cedo. Sem números decorativos, crescimento inventado ou gráficos novos.
3. Gestão: barra de ações, tabelas com divisórias mais leves, ritmo de linhas e tipografia ajustados. Foco por teclado permanece visível.
4. Aluno: saudação curta, indicadores horizontais, ficha prioritária e registro da sessão próximo dela; matrícula e presenças na lateral. Cadastro e vigência continuam conceitos separados. Situação cadastral desconhecida não é apresentada como inativa.
5. Tratamento compartilhado de formulários, diálogos, sessões e evolução. CSS novo fica em arquivos próprios; as três regras locais do usuário em `workspace.css` foram preservadas e não entram na publicação.

## Verificação

No ambiente nativo local, login de gestor/aluno e consultas existentes, sem gravar ficha, treino, presença ou pagamento. Painel, tabela de alunos e área do aluno capturados; o contraste do título do novo painel foi corrigido após a primeira captura. O cenário local do aluno tem vigência vencida, portanto registra deliberadamente a apresentação do acesso restrito. Em 768 px, documento com 762 px de largura, sem overflow horizontal; isso é janela web emulada, não validação de aparelho físico.

Doze testes de painel e quinze de acesso/área do aluno passaram com Node 24, saída zero. Logs locais `studio-dashboard-tests-20261128.log` e `studio-student-root-tests-20261128.log`. Os patches anteriores de auditoria não integram esta mudança. A execução auxiliar do agente incluiu um arquivo local modificado; seus 41 resultados não são usados como prova da versão publicada nem como encerramento da auditoria.

PR [34](https://github.com/EznRB/FitFlow/pull/34) integrada em `b0d63c9cfc1189681be222576d8b2818cf7fa3f5`. CI 46189660215: 1.015 aprovados, zero falhas e um ignorado; schema e geração PostgreSQL aprovados. Produção `fit-flow-7tyfv3k2o-eznrbs-projects.vercel.app` READY; cinco arquivos públicos iguais aos blobs Git e saúde/banco aprovados, saída zero. O navegador confirmou a nova composição do gestor e do aluno de apresentação, com ficha ativa e vigência até 22/12 preservadas. Nenhuma gravação de treino ou pagamento.

A captura em viewport ampliada ficou pouco nítida e não é usada como prova visual final. A inspeção na janela nativa motivou um ajuste adicional de título da ficha em caixa normal e espaço dos indicadores em janelas estreitas. A apresentação continua posterior ao teste do proprietário. A revisão estética desta rodada não significa certificação integral de acessibilidade ou adequação individual de prescrições.

# FitFlow — plano da apresentação individual

## Objetivo e estado

Apresentar um sistema web de gestão de academia e acompanhamento do aluno,
mostrando problema, solução, funcionamento e decisões de engenharia em 25 minutos.
Reservar até 5 minutos adicionais para perguntas, conforme o tempo concedido.
Não é o relatório acadêmico nem um conjunto de slides finalizado.

As [notas de fala e operação](NOTAS_FALA_DEMONSTRACAO.md) complementam este plano.
Foi preparado também um pacote local de quatro capturas, em
`server/tmp/FitFlow-contingencia.zip` (ignorado pelo Git). Ele abre offline após
extração, identifica a origem e os limites das capturas e não substitui a gravação
nem o ensaio. Revisar sua projeção antes de usá-lo.

Base da demonstração: versão `c1800b3e92c034a18ce801a004e4f447eb9934b1`,
[aplicativo](https://fit-flow-indol.vercel.app/) e
[landing](https://fitflow-lp.vercel.app/). A aprovação final do proprietário sobre
os três perfis permanece pendente: o proprietário informou que ainda vai testar.
Data confirmada pelo proprietário: **02/12/2026, após as 19h**, sem horário exato definido.

## Narrativa central

“O FitFlow reúne a operação da academia e o acompanhamento do aluno. O gestor
organiza os cadastros e recebimentos, o instrutor prepara as fichas e o aluno
consulta o treino e registra sua execução. O sistema diferencia o que foi
planejado, o que foi registrado e o que foi confirmado pelo provedor de pagamento.”

Descrever o desenvolvimento como trabalho individual, conforme informado pelo
autor. Ao falar de ferramentas de IA, explicar seu uso e a revisão realizada;
não atribuir validação profissional ou científica automática às respostas.

## Sequência de 25 minutos

| Tempo | Slide ou momento | Conteúdo e fala de transição |
|---|---|---|
| 0:00–1:00 | 1. Abertura | Nome, autor, curso e objetivo. “Vou mostrar o percurso do cadastro até o acompanhamento do treino.” |
| 1:00–3:00 | 2. Problema | Informações dispersas, dificuldade de acompanhar fichas, execução e vigência. Apresentar como problema atendido pelo projeto, sem inventar pesquisa de mercado. |
| 3:00–5:00 | 3. Solução e perfis | Gestor, instrutor e aluno; responsabilidades e separação de acesso. Delimitar entrega web e pagamentos sandbox. |
| 5:00–7:00 | 4. Arquitetura | Navegador → Express/API → serviços/repositórios → Prisma/Neon. Groq e Mercado Pago como integrações externas. Landing separada em React/Vite. |
| 7:00–15:00 | Demonstração | Roteiro abaixo: gestor 2 min, instrutor 2 min, aluno/nutrição 3 min e IA 1 min. |
| 15:00–18:00 | 5. Treino e nutrição | Prescrito versus executado; carga, repetições, RIR e limites da tonelagem. Equações de nutrição, hipóteses e cálculo local. |
| 18:00–21:00 | 6. Confiabilidade | Autorização no servidor, cookie httpOnly, recuperação de falhas, idempotência financeira e webhook assinado. Exibir evidências identificadas por versão. |
| 21:00–23:00 | 7. Resultados e limites | Fluxos publicados, suíte de 1.017 aprovados/0 falhas/1 ignorado nessa versão. Quota de IA, sandbox, dados demonstrativos e ausência de validação física mobile nesta entrega. |
| 23:00–25:00 | 8. Fechamento | O que foi entregue, aprendizado técnico e evolução futura: validação com usuários, disponibilidade de IA e operação financeira real mediante configuração própria. |

Se houver apenas 20 minutos: reduzir arquitetura para 1 minuto, demonstração para
6 minutos e fundamentos para 2 minutos; manter limites e encerramento. Se houver
30 minutos, usar os 5 restantes para perguntas e uma exploração solicitada pela banca.

## Roteiro da demonstração — 8 minutos

Preparar os acessos privados antes de projetar. Não exibir senhas, arquivos `.env`,
console do provedor, painel de credenciais ou terminal com segredos.

1. **Gestor — 2 min:** mostrar dashboard, alunos e plano; abrir presenças e explicar
   diferença entre resumo de hoje e filtro histórico. Em pagamentos, mostrar
   recebimento/recibo sandbox existente. Não gerar cobrança durante a fala.
2. **Instrutor — 2 min:** entrar no perfil correto; selecionar aluno de demonstração,
   consultar ficha, abrir biblioteca e os créditos de um exercício. Abrir o editor
   apenas se necessário e cancelar. Explicar prescrição e histórico preservado.
3. **Aluno — 2 min:** consultar ficha, sessões e evolução já registradas. Explicar
   séries realizadas, carga e repetições; não executar um treino fictício como se
   fosse uma prescrição real. Mostrar vigência e checkout identificado como teste,
   sem continuar para criar pagamento.
4. **Nutrição — 1 min:** usar cenário fictício 80 kg, 180 cm, 30 anos, coeficiente
   masculino, Mifflin, atividade 1,5, ajuste 0%, proteína 1,6 g/kg e gordura 25%.
   Confirmar o escopo. Resultado esperado: 2.670 kcal, 128 g proteína, 372,6 g
   carboidrato e 74,2 g gordura. Não salvar medidas durante a apresentação.
5. **Fundamentos — 1 min:** explicar a conversa educativa, consentimento e revisão
   do rascunho. Usar uma resposta previamente capturada se houver quota. Não
   gastar o tempo de apresentação repetindo chamadas indisponíveis.

Não alternar contas em abas que compartilham cookies esperando sessões
independentes. Usar saída/entrada na mesma janela ou perfis de navegador separados,
previamente testados. Apresentar apenas dados demonstrativos.

## Perguntas prováveis da banca

| Pergunta | Resposta curta e verificável |
|---|---|
| Por que Neon e Vercel? | PostgreSQL hospedado mantém persistência fora do disco efêmero da aplicação; Vercel publica a aplicação. Mostrar a arquitetura e a configuração documentada, sem prometer ausência de limites. |
| O frontend impede acesso indevido? | A interface organiza o acesso; middleware e regras no servidor verificam identidade, papel e propriedade dos dados. |
| E um pagamento repetido? | Intenções idempotentes e conciliação evitam repetir o lançamento/renovação no fluxo implementado. A assinatura do webhook é verificada. Isso não é garantia de qualquer operação SQL arbitrária. |
| O Pix foi pago de verdade? | Não. A demonstração é sandbox; QR pendente não comprova liquidação nem renova o plano. |
| A IA monta um treino perfeito? | Não. Gera rascunho educativo a partir do contexto, expõe contagens e limites e não aplica ficha automaticamente. Exige revisão do instrutor. |
| As calorias são exatas? | Não. Equações estimam repouso; o fator de atividade e os macros são hipóteses explícitas. Não substitui avaliação individual. |
| De onde vêm os exercícios? | Catálogo wger e cadastros locais, com origem/licenças quando disponíveis. Nem todo registro tem imagem ou tradução elegível. |
| O que os testes provam? | Comportamentos cobertos na versão identificada. Não provam todas as condições de produção, adequação clínica ou aprovação estética. |
| Funciona em celular? | A entrega apresentada é web. Não afirmar validação em telefone físico; separar evolução futura do que foi comprovado. |
| O banco antigo foi migrado? | Não foi recuperado o Aiven antigo. O ambiente usa dados novos de demonstração no Neon. |

Fontes para aprofundar: [Arquitetura](ARQUITETURA.md), [Ciência](CIENCIA.md),
[Pagamentos sandbox](PAGAMENTOS_SANDBOX.md),
[Revisão de Nutrição e IA](REVISAO_NUTRICAO_IA_2026_11_28.md).

## Contingências

| Falha | Ação durante a fala | Preparação necessária |
|---|---|---|
| IA limitada ou lenta | Mostrar captura/gravação identificada como teste anterior; explicar quota. Seguir às fontes estáticas. | Selecionar e revisar captura do diálogo; gravação ainda precisa ser produzida. |
| Internet/Vercel indisponível | Usar vídeo local e imagens exportadas. | Gravar percurso completo e testar reprodução sem internet. Não afirmar que esse vídeo já existe. |
| Checkout indisponível | Mostrar evidências do sandbox e explicar confirmação/webhook. | Separar capturas sem dados sensíveis; não usar pagamento real como alternativa. |
| Login falhar | Trocar para gravação e continuar a explicação. | Conferir acessos no ensaio, sem alterar senhas no palco. |
| Tempo reduzido | Usar a versão de 20 minutos e omitir edição de ficha. | Cronometrar uma passagem completa. |

## Ensaio e fechamento

- **Até 30/11:** teste dos três perfis pelo proprietário, retorno e correções
  concretas; preparar os slides e selecionar evidências.
- **01/12:** fechar slides e contingência, ensaiar por 25 minutos e testar o
  material offline.
- **02/12, antes das 19h:** conferir acesso e equipamentos, abrir o material
  local e manter uma cópia de reserva. Apresentação após 19h, horário a definir.

- **Antes de produzir slides finais:** receber retorno do proprietário sobre os
  três perfis; corrigir falhas concretas encontradas. A estrutura deste plano já
  permite preparar a narrativa enquanto isso.
- **Até dois dias antes:** transformar os oito tópicos em slides, inserir diagrama
  e evidências atuais; produzir gravação de contingência e revisar exposição de dados.
- **Na véspera:** ensaio de 25 minutos, abertura offline do vídeo, conferência de
  logins, fonte/tamanho na projeção, carregador e adaptadores.
- **No dia:** abrir aplicativo, slides e vídeo local; testar som se necessário;
  fechar painéis de credenciais, notificações e abas pessoais antes de compartilhar.

## Pendências explícitas

1. Retorno do teste do proprietário; horário exato ainda não definido (02/12, após 19h).
2. Slides finais e notas de fala; este arquivo é o plano, não o deck.
3. Gravação de contingência, revisão do material exportado e ensaio cronometrado.
4. Disponibilidade contínua da Groq não comprovada; não impede preparar o material,
   mas exige contingência na demonstração.

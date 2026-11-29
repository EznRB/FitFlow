# FitFlow — notas de fala e operação da demonstração

Complemento do [plano de 25 minutos](PLANO_APRESENTACAO_WEB.md). Usar como guia
de ensaio; adaptar as palavras à própria maneira de falar. Não ler o documento
inteiro para a banca. As falas abaixo são pontos de apoio, não um texto que,
sozinho, tenha duração de 25 minutos.

## 1. Abertura — 1 minuto

“Eu desenvolvi o FitFlow como um sistema web para gestão de academia e
acompanhamento do aluno. Ele conecta três responsabilidades: a administração,
o planejamento do instrutor e o registro do aluno. Vou apresentar as decisões
técnicas e demonstrar esse percurso no aplicativo.”

Mostrar título, nome do autor e identificação acadêmica. Inserir curso/instituição
somente após confirmar os dados; não inventar orientador, equipe ou entrevistas.

## 2. Problema — 2 minutos

“O problema atendido é manter informações relacionadas no mesmo fluxo: quem é
o aluno, qual é a vigência do plano, qual treino foi prescrito e o que ele
registrou como executado. Um cadastro sozinho não mostra a execução; um
pagamento pendente também não comprova renovação.”

Usar um cenário ilustrativo, identificado como exemplo: aluno consulta ficha,
instrutor acompanha registros e gestor verifica matrícula. Não afirmar redução
percentual de custos, ganho de produtividade ou validação com academias sem estudo.

## 3. Solução e perfis — 2 minutos

“O gestor administra cadastros e recebimentos. O instrutor trabalha com as fichas
e a biblioteca. O aluno acessa seu próprio acompanhamento. Essa separação está
na API: esconder um botão não é a regra de segurança.”

Explicar limites antes da demonstração: aplicativo web, dados de demonstração,
pagamento sandbox e IA educativa. Não apresentar a landing como prova de uma
funcionalidade; abrir a funcionalidade real no aplicativo.

## 4. Arquitetura — 2 minutos

Desenho sugerido para o slide: navegador → API Express → serviços/repositórios
→ Prisma → Neon PostgreSQL. Em ramificações: Groq para IA e Mercado Pago para
checkout/notificações. Landing em outro repositório, React/Vite.

“O navegador chama a API. Os serviços verificam regras de negócio e os
repositórios acessam o banco por Prisma. O banco persistente está separado da
instância da aplicação. Os serviços externos podem falhar, então a interface
precisa distinguir sucesso, pendência e erro.”

Não dizer que o banco está dentro da Vercel nem que todo limite do sistema é
global ou ilimitado. Se perguntarem sobre ambiente local: MariaDB nativo, sem
Docker; produção PostgreSQL, com contratos e migrations próprios documentados.

## Demonstração — 8 minutos

| Minuto | Operação | Frase de apoio | Saída se houver falha |
|---|---|---|---|
| 0–2 | Gestor: dashboard → alunos/planos → presenças → recebimento existente | “Aqui o resumo de hoje e a consulta histórica têm escopos distintos. Este lançamento é uma evidência de sandbox.” | Mostrar captura equivalente; não depurar na frente da banca. |
| 2–4 | Sair, entrar como instrutor → ficha → biblioteca → créditos | “A ficha é a prescrição. A origem do exercício e a licença ficam disponíveis para consulta.” | Usar gravação/capturas da mesma versão. Cancelar qualquer editor aberto. |
| 4–6 | Sair, entrar como aluno → ficha → sessões/evolução → mensalidade | “Estes registros são demonstrativos. Carga e repetições registradas são diferentes do volume previsto na ficha.” | Usar histórico já capturado; não criar séries para preencher a tela. |
| 6–7 | Nutrição: cenário fictício do plano → calcular | “O cálculo usa uma equação e hipóteses explícitas. Este resultado não é uma prescrição alimentar.” | Mostrar resultado capturado com os mesmos parâmetros. |
| 7–8 | Fundamentos: mostrar conversa e rascunho revisável | “A IA organiza um rascunho. Ela não aplica uma ficha nem comprova uma dose ideal.” | Se houver quota, mostrar captura anterior e seguir. |

Preparar as entradas sem projetar senhas. Trocas de conta podem levar tempo:
ensaiar as três na mesma janela. Perfis de navegador separados são alternativa
somente depois de testar seu isolamento; abas comuns compartilham cookies.

Para IA ao vivo, se disponível, enviar **uma** mensagem completa com cenário
fictício, experiência explícita, objetivo, dias, tempo e equipamentos. Esperar
a resposta uma vez. Se houver quota ou demora incompatível com o roteiro,
usar a contingência. Não apresentar as referências como verificação automática
de cada frase gerada.

## 5. Treino e nutrição — 3 minutos

“No treino, separo planejamento e execução. A tonelagem registrada usa carga
vezes repetições em registros completos; ela não mede hipertrofia diretamente.
RIR é uma estimativa de repetições em reserva, e a carga não precisa aumentar
automaticamente em todo treino.”

“Na nutrição, o gasto de repouso é estimado por equação. O fator de atividade
não é uma medição. Proteína, gordura e ajuste de energia ficam visíveis para
o usuário conferir. Alterar parâmetros invalida o resultado anterior.”

Apontar as fontes do próprio aplicativo e os limites de população descritos.
Se perguntarem por que uma dose específica de treino é adequada ao indivíduo,
não inventar justificativa: o rascunho exige revisão e não há avaliação clínica.

## 6. Confiabilidade — 3 minutos

“A API verifica identidade e permissão. O cookie de sessão é httpOnly; em
produção usa HTTPS. No financeiro, a mesma intenção não deve criar duas
renovações. O webhook tem verificação de assinatura e o servidor concilia o
resultado com o provedor.”

Usar três evidências, sem abrir segredos:

- Middleware de autorização e comportamento por perfil.
- Histórico do teste de replay/idempotência do sandbox.
- CI da versão identificada: 1.017 aprovados, zero falhas, um ignorado.

“Esses testes cobrem comportamentos definidos. Não significam que todo cenário
possível foi validado ou que o sistema está certificado.”

## 7. Resultados e limites — 2 minutos

“O aplicativo está publicado com banco persistente e os fluxos demonstrados.
O checkout foi verificado em sandbox; não houve cobrança real. A IA respondeu
em teste, mas o plano gratuito apresentou quota temporária. Por isso preparei
evidências e uma alternativa de demonstração.”

Não chamar ausência de teste em telefone físico de teste aprovado. Não afirmar
recuperação do banco Aiven antigo. Distinguir dados de exemplo de usuários reais.

## 8. Fechamento — 2 minutos

“O principal aprendizado foi integrar regras que precisam continuar coerentes
quando há falha, repetição ou troca de usuário: sessão, ficha, execução e
pagamento. As próximas evoluções dependem de uso acompanhado, avaliação com
usuários e requisitos de operação real. Obrigado; posso mostrar um fluxo ou
explicar uma decisão técnica.”

Reservar o final para a banca. Não prometer integração nova ao vivo nem
transformar uma pergunta em alteração de produção durante a apresentação.

## Exercício de ensaio

1. Cronometrar uma passagem com as transições de conta e anotar a duração real.
2. Ensaiar uma segunda vez sem IA e sem internet, usando o material local.
3. Responder às perguntas do plano em até 45 segundos cada.
4. Se passar de 25 minutos, reduzir navegação e exemplos; preservar limites,
   arquitetura e conclusão.

**Estado:** notas prontas para revisão. Slides, gravação, ensaio executado,
data vigente e aprovação dos perfis continuam pendentes; não marcar como concluídos.

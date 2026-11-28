# Revisão web — 28/11/2026

**Versão para revisão do usuário; encerramento ainda pendente.** Escopo vigente: aplicativo web, com referência de prazo em 02/12/2026. Apresentação somente após o teste do usuário. Celular físico, rotação Groq e auditoria isolada foram dispensados como gates desta entrega; isso não comprova execução nem segurança integral. Segredos permanecem fora do Git.

## Evidência desta rodada

Revisão no navegador canônico pelos perfis administrador, instrutor e aluno demonstrativo da fixture 24. Login dos três perfis aprovado. Nesta rodada houve somente leituras, duas mensagens reais no chat gratuito e cálculo local de nutrição; nenhuma escrita de usuário, pagamento, ficha ou séries.

| Jornada | Resultado observado e limite |
|---|---|
| Gestão | Painel com nove alunos ativos, 90% e R$ 129,90; lista com dez linhas. Formulário de matrícula carregou as opções de planos e manteve a criação bloqueada até selecionar um plano; cancelado. Plano mensal de R$ 129,90 por 30 dias. |
| Financeiro e presença | Um recibo sandbox de R$ 129,90; nenhuma presença hoje. Relatório de inadimplência com três alunos e R$ 0,00 em registros vencidos, sem inferir dívida pela vigência; relatório financeiro com R$ 129,90 bruto/líquido. Nenhum checkout novo. |
| Instrutor | Nove alunos, incluindo fixture 24; ficha R2 ativa e original arquivada. Editor carregou catálogo de 798 exercícios e preservou campos; cancelado sem salvar. |
| Aluno | 24 dias de vigência, uma ficha, duas sessões e três séries, com 640 kg·repetições. Evolução manteve separados os exercícios de IDs 11 e 12. Mensalidade em dia até 22/12; botão sandbox disponível. Presença cancelada de 22/11 preservada. |
| Nutrição | Recuperou 80 kg, 180 cm, 30 anos, masculino, Mifflin, atividade 1,5, proteína 1,6 e gordura 25%. Após reconfirmar consentimento, calculou 2.670 kcal, 128 g de proteína, 372,6 g de carboidratos e 74,2 g de gordura. Sem salvar. |
| Conta e sessão | Modal de segurança aberto e cancelado sem alteração. Recarregar restaurou o painel do aluno. |

## Chat real e limites

Duas respostas reais do Groq: a primeira solicitou confirmação de saúde; a segunda produziu rascunho de três dias, segunda/quarta/sexta, com 37 minutos, cinco exercícios e três séries por exercício. Contagens observadas: seis séries de peito, nove de costas, nove de quadríceps, nove de posteriores, nove de bíceps e três de ombros. Faltaram classificação explícita de glúteos, panturrilhas, tríceps e abdômen e justificativa individual explícita da dose.

Conversa, continuidade de contexto e geração de rascunho aprovadas nessa amostra. Os 37 minutos e as contagens descrevem logística e apresentação; isso não certifica adequação de prescrição, amostra ideal ou aprovação científica universal. Nenhuma ficha foi alterada.

## Publicação e verificações

Correção de valores monetários integrada pela [PR 32](https://github.com/EznRB/FitFlow/pull/32), merge `1593ef827f193dd4f1e1ac8f67718ef5e997045b`. CI `46188194556`: 1.015 aprovados, zero falhas e um ignorado, total de 1.016; schema e cliente PostgreSQL aprovados. Produção `fit-flow-kkqk57s4m` em READY na main `1593ef8`; `app.js` igual ao Git, saúde `success` e banco `ready`, conforme prova operacional `server/tmp/web-release-production-proof-20261128.json`. O navegador publicado confirmou R$ 129,90 no indicador, na descrição e no selo; captura `web-dashboard-final20261128.png` inspecionada e aceita. A recarga restaurou a sessão do aluno. Nenhuma outra falha concreta foi identificada nesta rodada.

Os gates anteriores de criação/persistência e pagamentos sandbox são reutilizados de [Validação da demonstração de 22/11](VALIDACAO_DEMONSTRACAO_2026_11_22.md) e [Pagamentos sandbox](PAGAMENTOS_SANDBOX.md), sem repetir cobranças ou escritas nesta rodada. O snapshot operacional e os acessos para teste permanecem em arquivos locais ignorados; senhas não são reproduzidas aqui.

## Próximo passo

[Painel publicado, inspecionado nesta rodada](evidence/20261128-web-dashboard-final.png).

Disponibilizar a versão já publicada e os logins ao usuário para teste. A prévia de impressão ainda não tem prova nesta rodada e será incluída no teste do usuário. A revisão não declara cobertura de 100% nem objetivo final atingido.

# Fundamentos, Nutrição e biblioteca — revisão de 28/11/2026

## Funcionamento observado

Em produção, o assistente respondeu a um cenário fictício de adulto saudável,
solicitou a experiência e gerou um rascunho para segunda, quarta e sexta,
preservando o contexto de 45 minutos. Não houve aplicação ou alteração de ficha.
O rascunho expôs séries, repetições, RIR, pausas, contagens diretas e limitações.
Isso verifica integração e conversa; não comprova adequação individual da dose.

A pergunta seguinte sobre progressão encontrou limite temporário do provedor.
Uma tentativa posterior, após o prazo informado, continuou limitada. A mensagem
foi preservada e a interface ofereceu nova tentativa. A disponibilidade contínua
do provedor gratuito não foi comprovada; não repetir chamadas para contornar quota.
Fontes estáticas permanecem acessíveis sem IA. Evidência completa local ignorada:
`server/tmp/ia-review-dialogue-20261128.txt`.

Na Nutrição, o navegador calculou o cenário fictício 80 kg, 180 cm, 30 anos,
coeficiente masculino, Mifflin, atividade 1,5, ajuste 0%, proteína 1,6 g/kg,
gordura 25%: repouso 1.780 kcal, cenário 2.670 kcal, proteína 128 g,
carboidrato 372,6 g e gordura 74,2 g (arredondados para exibição).
Alterar o peso para um valor inválido retirou o resultado anterior e desabilitou
salvar. Nenhuma medida foi salva nem enviada à IA nesse teste.

## Melhorias da interface

- Nutrição: medidas antes da equação, hipóteses abertas para conferência,
  etapas consistentes, formulário e salvamento com limites visuais próprios.
- Biblioteca: painéis, tabelas, filtros e estados de hover voltam ao navy do
  sistema. Apenas a área das imagens preserva um fundo claro para leitura da mídia.
- Equações, consentimento, referências e contratos de persistência preservados.

Verificação local: 50 testes de nutrição/estado de operações/chat e 6 testes de
cálculo passaram. Os logs completos, inclusive falhas transitórias, ficam no
diretório de evidências local ignorado. A revisão não equivale a validação clínica.

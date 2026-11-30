# Segurança

## Informar um problema

Não publique credenciais, dados pessoais ou detalhes de exploração em issues abertas. Use **Security → Report a vulnerability** no GitHub, se disponível. Caso contrário, abra apenas um pedido de contato privado, sem detalhes sensíveis.

No relato privado, descreva revisão afetada, comportamento, passos mínimos e impacto com dados fictícios. Não teste contra contas de terceiros nem realize cobranças reais.

## Configuração

- Segredos ficam somente em arquivos locais ignorados ou nas variáveis do provedor de hospedagem.
- Acessos demonstrativos são compartilhados separadamente; não há senha pública universal.
- Configure origens e permissões conforme o [guia de desenvolvimento](docs/DESENVOLVIMENTO.md).
- O checkout desta entrega é sandbox; trocar uma chave não constitui habilitação segura de cobrança real.
- `server/scripts/check-private-files.cjs` detecta arquivos privados e segredos locais conhecidos. Não examina todo o histórico Git nem certifica ausência de todo segredo.

As proteções e testes documentados não constituem garantia de segurança integral ou auditoria independente.

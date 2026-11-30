# Como contribuir

## Preparar

1. Leia o [README](README.md), a [arquitetura](docs/ARQUITETURA.md) e o [guia de desenvolvimento](docs/DESENVOLVIMENTO.md).
2. Configure um banco de desenvolvimento e os arquivos privados de ambiente conforme o guia.
3. Crie uma branch para uma mudança de escopo claro.

## Implementar

- Preserve migrations aplicadas; alterações exigem migrations novas para os bancos suportados.
- Preserve históricos de fichas, sessões e recebimentos.
- Valide papel e propriedade no servidor, sem depender dos controles visuais.
- Mantenha textos em português, identidade visual e estados de carregamento, vazio, erro e sucesso.
- Documente fontes, unidades e limites para treinamento e nutrição.
- Preserve autoria e licenças de conteúdo externo.

## Verificar e enviar

Execute os testes relevantes em `server/` e informe comandos e resultados no pull request. A suíte padrão usa `npm test`. Execute também `node scripts/check-private-files.cjs` antes de publicar. Gates de banco e provedores exigem destino de teste explícito; não faça transações reais.

Explique o que mudou, por quê, como verificou e as limitações. Inclua capturas quando a interface mudar, usando dados fictícios. Não publique arquivos de ambiente, credenciais, dumps privados ou materiais acadêmicos pessoais.

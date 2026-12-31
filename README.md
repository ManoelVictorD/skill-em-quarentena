# Skill em Quarentena

Desktop local que inventaria skills de agente, lê SKILL.md e scripts sem executar nada e entrega quarentena com roteiro de remoção e rotação.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

A campanha LeaderboardCoup, divulgada pela JFrog em 21/12/2026, espalhou cerca de 9.100 skills falsas no diretório skills.sh, com instrução para rodar script na instalação e instalar ladrão de senhas no Windows (JFrog via InfraFort e Dinero, 21 e 22/12/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/skill-em-quarentena/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/skill-em-quarentena.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: JFrog via InfraFort e Dinero, 21 e 22/12/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/articles/terms/zc2asf3su8h5xqau3hnmlvycb/submit.aspx (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).

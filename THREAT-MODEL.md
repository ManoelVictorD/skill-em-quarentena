# Modelo de ameaças: Skill em Quarentena

## Ativos

Dados informados pela pessoa usuária, integridade do veredito, disponibilidade da página e reputação do mantenedor.

## Ameaças, controles e testes

| Ameaça | Controle | Teste |
|---|---|---|
| Entrada hostil quebra ou injeta na página | Renderização só com textContent, sem innerHTML com dado externo, CSP com connect-src none | Suíte de qualidade e fuzz determinístico |
| Vazamento do que foi digitado | Zero rede na página, service worker só da casca, sem persistência do conteúdo | Gate visual com console silencioso e inspeção de rede |
| Fonte vencida ou número inventado | Frescor com validade e gate que falha ao vencer, não publicado explícito | Gate estático de frescor |
| Cópia do repositório para golpe | Canário A49 plantado, licença e autoria claras | Trava de canário no CI |
| Dependência comprometida | Zero dependência de runtime, ferramentas visuais com lockfile e auditoria | Auditoria de dependências e SBOM no CI |
| Regressão visual ou de acessibilidade | Baseline versionada, axe sem critical ou serious, matriz de larguras | Gate visual no CI |

## Limites

Regra local classifica sinais do recorte declarado. Não prova ausência do problema fora do recorte e não substitui a fonte original nem orientação profissional.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/articles/terms/zc2asf3su8h5xqau3hnmlvycb/submit.aspx (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).

## Catalogo A57 a A64 nesta quarentena de skills

| Item | Aplicacao neste produto | Evidencia |
|---|---|---|
| A57 | Matriz viva recortada para o risco central: skill de agente que manda baixar e executar, no desenho da campanha LeaderboardCoup de 21/12/2026 | Regras Q01 a Q13 em `src/lib/nucleo.js` |
| A58 | ASVS nivel 1 na pagina e no desktop local; sem conta e sem servidor, a fronteira e o manifesto colado tratado como entrada hostil | CSP com connect-src none e renderizacao so com textContent |
| A59 | LLM e agente sao o assunto do produto: instrucao dentro de SKILL.md e entrada nao confiavel, nunca comando para esta ferramenta, que nao executa nada da skill auditada | Analise por leitura em `src/lib/nucleo.js`, sem eval e sem rede |
| A60 | KEV cruzado com o inventario: zero dependencia de runtime e ferramentas visuais com lockfile auditado | Auditoria de dependencias e SBOM no CI |
| A61 | Release com SBOM e proveniencia do build hospedado; desktop sem instalador assinado declarado como limite | `docs/DESKTOP.md` e workflow de release |
| A62 | Superficie desktop Electron e web estatica; sem cloud, Kubernetes ou IoT | `electron/main.mjs` com sandbox e isolamento de contexto |
| A63 | Humano: ranking inflado e autor simpatico nao autenticam skill; a ferramenta manda ler o manifesto e registrar hash da versao aprovada | Regras Q12 e Q13 e roteiro de quarentena |
| A64 | Deteccao e resposta: achado grave tem roteiro de remocao, rotacao de senhas e revogacao de sessoes exercitado em drill | `docs/DRILL-ROLLBACK.md` e `docs/RUNBOOK.md` |

Matriz A65: as camadas de teste desta ferramenta, com evidencia ou superficie inexistente nomeada, estao em `docs/MATRIZ-TESTES.md`.

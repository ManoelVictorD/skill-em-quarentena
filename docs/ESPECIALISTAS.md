# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| mattpocock/skills | formato de skill como unidade auditável: ler SKILL.md e scripts antes de confiar | regras Q01 a Q13 em src/lib/nucleo.js |
| andrewyng/openworker | agente de desktop com aprovação e sandbox por desenho: nada da skill executa na auditoria | electron/main.mjs com sandbox e isolamento de contexto |
| tauri-apps/tauri | desktop menor e mais seguro como régua; decisão registrada de manter Electron zero dependência de runtime nesta entrega | docs/DESKTOP.md e preload mínimo |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.

## Vereditos ESP-01 a ESP-21 na correcao de 2026-12-31

Referencia, decisao e evidencia por departamento, amarrados ao HEAD auditado e reverificados nesta passada. N/A somente por superficie inexistente nomeada.

| Departamento | Veredito | Evidencia neste produto |
|---|---|---|
| ESP-01 produto | PASSA | quarentena de skill antes da instalacao, dor da campanha LeaderboardCoup com 9.100 skills falsas, recorte em `docs/PRODUTO.md` |
| ESP-02 arquitetura | PASSA | nucleo puro de regras Q01 a Q13 em `src/lib/nucleo.js`, CLI em `bin/skill-em-quarentena.mjs` e desktop fino |
| ESP-03 UX/UI | PASSA | ficha de quarentena com nota, achados por severidade e roteiro marcavel, identidade em `docs/DESIGN.md` |
| ESP-04 front-end | PASSA | pagina estatica sem framework, DOM por textContent e estados carregando, vazio e erro testados |
| ESP-05 back-end/API | N/A | sem servidor nem API; superficie inexistente, a CLI le JSON local e devolve veredito |
| ESP-06 dados/BI | N/A | sem painel de BI nem serie de dados; superficie inexistente, o produto e veredito por skill |
| ESP-07 mobile | PASSA | pagina responsiva conferida em 320 e 390px na matriz de larguras, alvos de 44px |
| ESP-08 desktop | PASSA | Electron com sandbox, isolamento de contexto, navegacao bloqueada e permissoes negadas por padrao em `electron/main.mjs` |
| ESP-09 IoT/embarcado | N/A | sem hardware ou firmware; superficie inexistente nomeada |
| ESP-10 cloud/DevOps/SRE | PASSA | Pages por workflow, uptime, drill de rollback e runbook de operacao em `docs/` |
| ESP-11 seguranca ofensiva | PASSA | manifesto hostil de exemplo, fuzz deterministico e padroes de download-e-execucao nas regras Q01 e Q02 |
| ESP-12 defensiva/AppSec | PASSA | CSP fechada, zero rede na pagina, SAST, segredos e SBOM no CI |
| ESP-13 privacidade/LGPD | PASSA | manifesto colado nao sai do aparelho; sem conta, sem envio e sem persistencia do conteudo |
| ESP-14 QA/testes | PASSA | matriz A65 em `docs/MATRIZ-TESTES.md`, mutacao dirigida com break medido e gate visual com axe |
| ESP-15 performance | PASSA | orcamento de peso do site em `scripts/check.mjs` e `scripts/perf-budget.mjs` |
| ESP-16 acessibilidade | PASSA | axe no gate visual, foco visivel, teclado e cores forcadas em `src/styles.css` |
| ESP-17 codigo limpo | PASSA | lint e typecheck proprios reprovando, nucleo sem monolito de UI |
| ESP-18 documentacao/DX | PASSA | README com CLI e codigo de saida 2, arquitetura e desktop documentados em `docs/` |
| ESP-19 release/supply chain | PASSA | zero dependencia de runtime, actions por SHA com actions.lock e cooldown de dependencias |
| ESP-20 observabilidade/incidente | PASSA | runbook da quarentena, SLO e drill de rollback exercitado em `docs/` |
| ESP-21 dados/ML/IA | N/A | sem modelo de ML; superficie inexistente, a classificacao e regra deterministica legivel |

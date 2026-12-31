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

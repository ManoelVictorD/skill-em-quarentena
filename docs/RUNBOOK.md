# Runbook: operar a Skill em Quarentena

Ferramenta local que le SKILL.md e scripts sem executar nada e entrega
nota, achados Q01 a Q13 e roteiro de remocao. Operar e manter tres
promessas: nada da skill auditada roda, o manifesto colado nao sai do
aparelho e a fonte do caso continua dentro da validade.

## Subida e conferencia da versao nova

1. Rodar `npm test`, `npm run check` e `npm run mutation` na arvore que
   vai subir; mutacao abaixo do break gravado reprova a subida.
2. Push na main publica a pagina pelo workflow de Pages e roda o CI
   inteiro, incluindo gate visual com axe e matriz de larguras.
3. Abrir https://manoelvictord.github.io/skill-em-quarentena/ como
   usuario, carregar o exemplo de risco e conferir nota baixa, achados
   de download-e-execucao e roteiro na ordem.
4. Conferir a CLI com `node bin/skill-em-quarentena.mjs` lendo o JSON
   de exemplo: nota abaixo de 60 sai com codigo 2, por desenho.

## Saude: o que olhar toda semana

- Frescor da fonte JFrog de 21/12/2026: `npm run check` falha ao vencer
  a validade de 21 dias declarada no nucleo; vencido, reconferir a fonte
  antes de mexer em qualquer regra.
- Uptime da pagina e CI verde no HEAD, incluindo links integros e a
  injecao de falha de rede de `scripts/falha-rede-check.py`.
- Baselines visuais: divergencia de pixel se olha captura a captura;
  baseline nova so entra com a mudanca de layout explicada no commit.
- Nenhuma metrica de uso e coletada; saude aqui e gate, nao telemetria.

## Diagnostico quando algo quebra

- Exemplo de risco nao reprova mais: rodar a suite do nucleo e a
  mutacao; regra Q01 ou Q02 enfraquecida aparece como mutante vivo.
- Pagina em branco no desktop: conferir `electron/main.mjs`, preload
  minimo e permissoes negadas; o desktop nao pede camera nem microfone.
- CI vermelho em link externo: o verificador tenta de novo com limite e
  degrada visivel; link interno morto, esse sim, reprova na hora.
- Alerta de dependencia das ferramentas visuais: atualizar com lockfile
  e rodar o gate visual inteiro, nunca aceitar o bump no escuro.

## Rollback sem executar nada suspeito

Se a versao nova quebrar a analise, republicar o commit anterior
conhecido bom pela API, sem reescrever historico, e repetir a
conferencia do exemplo de risco na pagina e na CLI. O drill registrado
em `docs/DRILL-ROLLBACK.md` e o roteiro exercitado desse retorno. Skill
suspeita nunca volta para o diretorio do agente como parte do rollback:
quarentena continua quarentena ate leitura completa e hash registrado.

## Escalacao e contatos

Mantenedor: Manoel Victor Duarte, repositorio
ManoelVictorD/skill-em-quarentena. Padrao novo de skill maliciosa entra
como issue com o trecho do manifesto e a fonte datada; achado de
seguranca desta ferramenta vai pelo canal privado de `SECURITY.md`.
Quem chamar se uma skill auditada ja tiver rodado na maquina: o dono da
maquina primeiro, para rotacao de senhas e revogacao de sessoes pelo
roteiro da propria ferramenta, e o mantenedor depois, com o relatorio.

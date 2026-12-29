# 3.1.0-beta.1 — homologação

Atualização local preserva UUID de desenvolvimento. Candidata Spices usa UUID definitivo. Não instalar ambas simultaneamente para medir consumo. Exportar backup na instância antiga, desativá-la, instalar/adicionar a candidata e usar Restaurar backup quando for testar a migração; não remover dados antigos antes de confirmar. O processo ainda não foi testado no Cinnamon real.

- Correções do empacotamento aprovadas pelo usuário na alpha.7: descrição ASCII, cabeçalhos PO e catálogo POT, sem MO na candidata. O build usa Python e Babel (`python3 -m pip install Babel` em ambiente virtual se necessário).
- Menu Exportar diagnóstico: `~/.local/share/tempo-em-obras-diagnostics.json` (ou XDG_DATA_HOME). Histórico limitado a 120 amostras, aproximadamente dez minutos de quadros ativos; média acumulada, pico, erros, timers conhecidos, subprocessos e modos de proteção. Não mede memória nativa nem prova ausência de travamento.
- Monitor externo: `python3 monitor-cinnamon.py --hours 72 --output cinnamon-monitor.csv` (sem sudo; mantenha terminal aberto). RSS e CPU do processo Cinnamon inteiro, não do desklet isolado. CPU em percentual de um núcleo. PID/start_ticks distinguem reinicializações. Ausência de processo registrada. Não sobrescreve relatórios existentes. Não controla nem reinicia processos.
- Teste 72h virtual: `node tests/soak-72h.js devtest-time-under-construction@vitor/desklet.js`. Ultrapassou o limite da execução disponível, resultado pendente. As 11 suítes anteriores e teste de diagnóstico passaram. Monitor externo testado sem Cinnamon presente. Validação oficial da beta pendente.

## Nova validação
O clone oficial já contém a candidata alpha.7. Preserve-a com `mv` para fora do clone antes de executar `./validate-publication.sh ~/Projetos/Pessoal/cinnamon-spices-desklets`. Não publique com autor placeholder, licença não confirmada ou screenshot desatualizado. Revisar direitos dos sons antes do PR. Validar novamente após alterações.

## Homologação manual
Comparar monitoramento com e sem desklet, testar offline, suspensão/hibernação, remoção e inclusão, idiomas, todos os controles, versões Cinnamon suportadas. Registrar incidentes, horários, versão do Cinnamon e kernel; não declarar ausência de vazamentos apenas com simulação. Em caso de travamento, desativar desklet e preservar logs do boot anterior. A licença proposta não é uma autorização de distribuição.

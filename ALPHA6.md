# 3.1.0-alpha.6 — preparação para publicação

- Fontes divididas em cinco unidades de compilação em `src/`; execute `python3 build.py` para gerar o desklet de arquivo único e sincronizar a candidata Spices. Não são módulos independentes carregados em execução.
- Proteção contra agendamento duplicado do temporizador principal; IDs zerados ao cancelar. Mantém o encerramento de processos e configurações da alpha.5.
- Cache de fundo ampliado para céu, corpos celestes e prédios, invalidado por cenário, iluminação, clima e posição do sol. Apenas uma superfície de 400×280 é mantida no campo de cache. Fallback direto se Cairo não disponibilizar a API. Não é cache de todas as camadas.
- Tradução ampliada de fichas, controles, menus, diagnóstico, conquistas e parte das configurações para inglês, espanhol e chinês simplificado. Catálogos PO e MO atualizados. Ainda há strings de configuração, memórias e avisos que precisam de auditoria integral.
- UUID local preservado. Candidata Spices sincronizada. Username GitHub, licença e screenshot atual ainda precisam de confirmação.

## Verificação
`node --check devtest-time-under-construction@vitor/desklet.js` e dez suítes Node existentes. Os testes usam mocks; não comprovam estabilidade do Cinnamon real, desempenho Cairo nativo ou ausência de vazamentos. O validador oficial não foi executado: DNS de github.com indisponível no contêiner.

No clone oficial do Cinnamon Spices, verifique as instruções atuais e execute o validador oficial antes de publicar. Não enviar a candidata com o placeholder de autor ou sem confirmar licença e screenshot.

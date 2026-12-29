# Tempo em Obras 3.1.0-alpha.5 — preparação parcial para Spices

Atualização local: preserva o UUID devtest e os dados por instância. Não remova a instância atual. O instalador conserva o código anterior em um diretório de backup separado. As configurações e o progresso permanecem nos locais originais.

- Configurações via DeskletSettings (bind/getValue/setValue); removido acesso direto aos arquivos internos de configuração e polling de preferências.
- Removida leitura síncrona do metadata no arranque; versão recebida do Cinnamon.
- Perfis FPS 5/10/15, ajuste adaptativo e correção da contabilização de falhas consecutivas. As opções antigas de FPS continuam válidas.
- Cabeçalhos no schema; tradução parcial de controles, fichas e menus (os bancos de diálogos existentes foram preservados).
- Exportar/restaurar backup no menu direito: arquivo `tempo-em-obras-backup.json` em `$XDG_DATA_HOME` ou `~/.local/share`. Exportar substitui o backup principal e solicita cópia de segurança ao Gio. Restaurar aplica os valores reconhecidos pela API do Cinnamon e o snapshot do motor; só usar com backup confiável. Operações assíncronas; não inclui posições, animações ou timers ativos.

## Migração para o UUID definitivo
1. Atualize para alpha.5 local mantendo a instância. Exporte o backup pelo menu direito.
2. Guarde uma cópia do arquivo de backup. Remova a instância antiga somente depois de confirmar a existência do arquivo.
3. Instale a candidata com UUID definitivo a partir de `spices-draft/time-under-construction@vitor/files/time-under-construction@vitor/`, adicione a instância, restaure o backup pelo menu direito. Evite executar duas instâncias durante testes. Verifique todos os valores e progresso antes de descartar a antiga.
4. A posição do desklet no desktop deve ser ajustada manualmente.

## Publicação
A pasta `spices-draft` é uma candidata estrutural, não um PR pronto. O `info.json` precisa do username GitHub confirmado, o screenshot deve ser atualizado (a imagem de referência é da alpha.3), e a licença proposta GPL-3.0 precisa da confirmação do autor e verificação da origem dos arquivos WAV. Os .mo compilados ficam apenas no pacote local; a candidata mantém fontes PO. A tradução integral ainda não foi concluída.

O validador oficial não foi executado: o ambiente não consegue baixar o script upstream. No clone oficial do cinnamon-spices-desklets, copie a pasta `time-under-construction@vitor` para a raiz e execute `./validate-spice time-under-construction@vitor`. Não confunda o teste estrutural local com o validador oficial.

## Pendências
Modularização integral, cache de camadas nativo, migração real entre UUIDs, tradução completa, revisão de licenças/dependências e testes no Cinnamon (72 h, memória, suspensão, hibernação, offline, remoção e compatibilidade). Sem garantia de ausência de travamentos. Não foi removida intencionalmente nenhuma função do motor existente.

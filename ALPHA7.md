# 3.1.0-alpha.7

- Três fontes GLib (animação, aplicação e sincronização de configurações) passam por um controle comum de agendamento/cancelamento. Alterações consecutivas de preferências são agrupadas. Os testes Node não substituem a verificação de ciclo de vida no Cinnamon.
- Traduções ampliadas para descrições, opções e colunas do schema, memórias e avisos. Catálogos PO/MO atualizados. A seleção de idioma do painel e o idioma do sistema de configurações são independentes. Revisão linguística e teste visual ainda necessários.
- Adaptador dividido em 12 unidades de compilação, preservando o bundle único compatível com Cinnamon. Não são módulos independentes carregados em execução.
- Cache adicional de três superfícies transparentes de 400×280 (relógio, rua, estoque), além do fundo existente. Chaves invalidam conteúdo variável. Fallback por comandos de desenho. Os elementos animados permanecem dinâmicos. O custo e a qualidade de escala do Cairo real ainda não foram medidos.
- O script validate-publication.sh usa o validador do clone oficial, sem substituir arquivos existentes. A tentativa de acessar raw.githubusercontent.com falhou por DNS; não foi executado o validador oficial. Ainda é necessário confirmar autor GitHub, licença, direitos dos áudios e screenshot.
- UUID local preservado. Não publique antes dos testes reais.

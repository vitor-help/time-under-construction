# Tempo em Obras Desktop 1.0.9

Criado por **Vitor Myra Moreira**, entusiasta de tecnologia, software livre e inovação.

Desklet experimental para Linux Mint Cinnamon. Reimplementação JavaScript do relógio ESP32, com 230 pares de diálogos em português brasileiro, inglês, espanhol e chinês simplificado. Não é uma conversão integral do firmware.

## Instalar ou atualizar

Baixe o ZIP, feche a janela de configuração do desklet e execute:

```bash
ARQUIVO="$(xdg-user-dir DOWNLOAD)/TempoEmObras_Desktop_v1_8.zip"
TEMP=$(mktemp -d)
unzip -q "$ARQUIVO" -d "$TEMP" && bash "$TEMP/install.sh"
rm -rf -- "$TEMP"
```

O instalador substitui a pasta `tempo-em-obras@vitor` sem alterar os arquivos de preferências do Cinnamon; copia os catálogos gettext para a pasta de idiomas do usuário. Reinicie o Cinnamon em X11 com Alt+F2, r, Enter; em Wayland saia e entre novamente. Caso ainda não tenha adicionado o desklet, use `cinnamon-settings desklets` e clique em +.

Dependências opcionais: `sudo apt install pulseaudio-utils curl fonts-noto-cjk` (áudio, clima/pesquisa de cidade, glifos chineses). Sem áudio ou clima, o relógio ainda funciona. O som vem desligado por padrão.

## Configurações

Clique com o botão direito e escolha Configurar. Idioma do relógio: automático (locale do sistema) ou manual (PT-BR, EN, ES, zh-CN). A seleção muda o relógio, diálogos, mensagens e controles internos. O painel nativo do Cinnamon segue o idioma do sistema, não o seletor do relógio; traduções gettext acompanham o pacote.

Selecione 12h/24h, formato de data e °C/°F. Para pesquisar a cidade, preencha o campo de pesquisa e clique em Buscar cidade; o resultado prioriza o país escolhido, quando disponível, e atualiza latitude, longitude e nome. Caso existam várias cidades homônimas, confira as coordenadas e ajuste manualmente. O país seleciona um conjunto limitado de datas festivas fixas (BR, US, ES, CN); não é um calendário oficial ou exaustivo e não inclui feriados móveis. Aniversário continua em DD/MM.

O clima vem de api.open-meteo.com, com latitude/longitude configuradas, e a pesquisa de cidade utiliza geocoding-api.open-meteo.com. Apenas esses dados são enviados. O clima é externo e não vem de sensor físico. Consulte https://open-meteo.com/en/docs. Desative clima nas preferências se não desejar consultas automáticas.

## Recursos preservados e limites

- Equipes de dois a quatro personagens, seis combinações de turno, segmentos animados, estoque, caminhão, reaproveitamento de blocos, supervisor e humor.
- Guindaste decorativo; não há fornecedor dedicado, escavadeira ou reprodução de voz.
- Seis efeitos sonoros locais via paplay; volume e silêncio programável.
- Tamanho ajustável, FPS, clima, datas especiais e modo demonstração.
- Validação: Node verifica sintaxe, 230 pares por idioma e ciclos de diálogos; 1.440 transições por formato (12h/24h) em motor isolado. Ainda não executado no Cinnamon; Pango/Cairo, controles e geocodificação precisam de teste real.

## Publicação

Leia https://github.com/linuxmint/cinnamon-spices-desklets. Após validar e definir licença/autor, prepare UUID definitivo, estrutura de publicação, screenshot real, info.json e pull request. Não houve publicação automática. Catálogos em po/ e bancos de diálogos no desklet.js.

V1.6: native settings bindings and periodic settings reload fallback; preserves the existing settings schema and UUID. Native settings labels follow the Cinnamon locale.

## V1.8
Preferências lidas diretamente do JSON do Cinnamon a cada segundo. Botão Apply / Reload settings e ação no menu de contexto. Novas instalações começam em inglês, sem cidade, país ou aniversário pré-definidos. Instalações existentes preservam as escolhas. Para clima, escolha uma cidade ou preencha as coordenadas.

## V1.9
New UUID `time-under-construction@vitor` isolates legacy cached copies. Remove the old instance in Cinnamon Settings before installation; add the new Time Under Construction desklet after restarting Cinnamon. Old settings are retained on disk but not automatically migrated. Version marker v1.9 appears in the footer. Apply logs the effective preferences.

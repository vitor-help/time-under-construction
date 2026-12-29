> Atualização alpha.6: consulte [ALPHA6.md](ALPHA6.md) para as alterações e limitações atuais.

# Tempo em Obras — 3.1.0-alpha.6

Leia **ALPHA5.md** para as mudanças atuais, limitações e migração. As notas abaixo são histórico de versões anteriores.

# Tempo em Obras — 3.1.0-alpha.1

Versão de desenvolvimento baseada na 2.9.1 corrigida. Mantém o UUID e as configurações existentes, para atualização pelo instalador. Não é a versão final preparada para submissão ao Cinnamon Spices.

## Atualização dev.4 — fichas e jornada

- Abra **FICHAS** no rodapé ou clique com o botão do meio sobre um trabalhador (desde a alpha.3). Escolha Léo, Zeca, Lia, Bia ou Chefe. A ficha atualiza a cada segundo enquanto aberta: energia, fome, sede, humor, paciência, afinidade, produtividade estimada, tempo acumulado em serviço, peças instaladas, atividade atual e última memória.
- Jornada opcional de 12 horas (padrão): Léo/Zeca 06h–18h, Lia/Bia 18h–06h. Reforços continuam possíveis. Pausas de café 09h30–09h45 e 15h30–15h45, almoço 12h–13h; a energia e o humor recuperam mais durante intervalos ociosos. As cenas existentes de alimentação têm suas próprias janelas mais amplas. O trabalho do relógio permanece prioritário. O modo demonstração acelera o relógio, não as taxas de necessidades.
- Ações na ficha: café, água, pizza, carinho, desculpas, gorjeta simbólica; afetam indicadores imediatamente e geram reação. Só funcionam para funcionários presentes. Não há animação individual de entrega desses presentes nesta versão. Retirar capacetes e quebrar segmentos afeta afinidade e paciência; o diálogo muda com baixa paciência. Arrastar um funcionário ocioso desloca-o ao soltar, sem interferir em trabalhos ativos.
- Conquistas com seis metas e contadores; diagnóstico com FPS alvo, média de renderização, equipe, processos de áudio, tempo ativo e hora real. Pomodoro de 25 minutos (oculta falas durante concentração), cronômetro simples e alarme diário configurável em HH:MM (notificação no rodapé, som se habilitado). O rodapé mantém a hora mesmo se segmentos estiverem temporariamente quebrados.
- Progresso salvo em arquivo JSON por instância no diretório XDG de dados, via Gio assíncrono a cada minuto e na remoção do desklet. Não salva animações, posições, timers ou histórias em andamento. Não simula o tempo com o desklet fechado. A ficha nova está em português; os diálogos anteriores preservam seus quatro idiomas.
- Painel atualizado apenas quando visível, cálculo de jornada por minuto, leitura periódica de preferências em memória (releitura do arquivo por notificações e aplicação manual). Sem dependência de IA ou novos serviços.

### Limitações e próximos passos

Não foi possível executar Cinnamon/GJS real neste ambiente. Os testes Node validam o motor e o renderizador simulado, não o layout St, gestos reais, gravação Gio ou o consumo de memória do processo Cinnamon. Ainda faltam menus para todos os objetos, ferramentas escondidas, controle manual de máquinas, eventos especiais (greve, OVNI etc.), personalização completa, novos efeitos de áudio/visuais, CPU/RAM, integração de notificações e calendário, cache de camadas e teste real de 72 horas. Não se afirma que os congelamentos foram eliminados.

Teste novo: `node tests/profiles.js devtest-time-under-construction@vitor/desklet.js`.

## Instalação

Extraia o ZIP e execute `chmod +x install.sh && ./install.sh`. Reinicie o Cinnamon. O rodapé utiliza a versão de `metadata.json`.

## Novos sistemas

- Personagens: cinco indicadores internos (energia, sede, fome, vontade de café, humor); taxas por personalidade; calor e trabalho alteram os indicadores. Cada ação concluída atualiza os estados, com histórico limitado às últimas 12 ações por personagem. Os estados permanecem durante a troca de turno; a dev.4 adiciona persistência local assíncrona dos indicadores e contadores.
- Interação: clique nos funcionários para ver energia, sede e fome no rodapé e solicitar uma atividade; cliques repetidos provocam reação sarcástica. Clique no relógio, clima, estoque, caminhão, gato ou rádio. Uma solicitação de atividade aguarda uma janela livre, com validade de 90 segundos. O trabalho do relógio tem prioridade. Arraste pelo cabeçalho para mover o desklet.
- Rotina: alongamento matinal, café da manhã, almoço, café da tarde, descanso à noite e chá do plantão. Cada atividade diária concluída é marcada até a próxima data local. As trocas antigas continuam disponíveis quando a opção de turnos longos estiver desligada.
- Cenário: pássaros, avião, carros, janelas noturnas alternadas, estrela cadente, sol conforme horário, vegetação sazonal (hemisfério definido pela latitude), cores diurnas e noturnas.
- Mascote: gato em pixel art, passeia, dorme, se esconde do chefe e do caminhão, acompanha uma bola e recebe comida e carinho. Fome e afeto são simulados; clique no gato para ouvir um miado sintetizado quando o áudio estiver habilitado e solicitar carinho.
- Clima físico: suor e necessidade de hidratação no calor, ventilador, toalha, caminhada até cobertura, casacos no frio, capas, poças e cobertura na chuva; efeitos de neve e neblina. Usa a temperatura e o código meteorológico já disponíveis no projeto. A cobertura é uma representação fictícia, não orientação de segurança para tempestades.
- Eventos surpresa: pizza, frutas, espetinhos de sexta-feira, inspeção de ferramentas, biscoitos e comemoração por quantidade de blocos instalados. Entregas de alimentos têm uma van ilustrativa e utilizam o fluxo de busca e consumo das cenas. Eventos aleatórios têm intervalo mínimo de 180 segundos após a conclusão.
- Equipamentos: carrinho transporta o bloco que o trabalhador já possui; guindaste acompanha a subida de blocos selecionados; empilhadeira anima o descarregamento de um bloco por vez do caminhão; caminhão com variação de cor e motorista. O mesmo bloco continua contabilizado no estoque, no transporte ou no relógio. Não são simulações físicas independentes de veículos.

Há oito chaves de configuração para habilitar/desabilitar cada novo sistema. Os diálogos das 20 cenas novas estão em português, inglês, espanhol e chinês simplificado. As funcionalidades antigas de diálogo e clima continuam disponíveis quando suas opções originais estiverem ativas. Cenas de descanso dependem da opção de conversas e não interrompem o trabalho ou a troca de turno.

## Testes reproduzíveis

Execute a partir da raiz do ZIP extraído com Node.js:

```bash
node --check devtest-time-under-construction@vitor/desklet.js
node tests/simulation.js devtest-time-under-construction@vitor/desklet.js
node tests/equipment-and-clicks.js devtest-time-under-construction@vitor/desklet.js
node tests/renderer-smoke.js devtest-time-under-construction@vitor/desklet.js
```

A simulação verifica a conservação dos blocos por passo e o estado do relógio no fim de cada minuto, durante 24 horas simuladas. Também testa as novas cenas individualmente. O segundo teste verifica estoque inicial baixo, entrega, carrinho, guindaste, clique com hidratação e interrupção de refeição. O terceiro exercita as funções de desenho com Cairo/Pango simulados; não produz uma imagem nem substitui teste visual no Cinnamon.

Os resultados dependentes do sorteio podem variar. Consulte `tests/resultados.txt` para uma execução realizada antes do empacotamento.

## Validação manual pendente

- Verificar cliques, arraste pelo cabeçalho, som e configurações no Cinnamon real.
- Conferir alinhamento dos sprites, sobreposição, escala e fluidez.
- Medir CPU/memória e estabilidade em execução prolongada.
- Testar troca de idioma, clima e opções enquanto uma cena está em andamento.
- Revisar licença, estrutura de publicação e compatibilidade antes de enviar ao Cinnamon Spices.

## dev.2: histórias e meteorologia

- Open-Meteo gratuito, sem chave, consulta a cada cinco minutos. Precipitação atual estimada, chuva, pancadas, código WMO, nuvens, vento, umidade e sensação térmica. Quando o código indica chuva mas os campos de precipitação estão secos, não desenha chuva; temporal seco aparece como risco. A chuva muda em intensidade e inclinação; nuvens acompanham a cobertura. Dados antigos ficam marcados após 20 minutos e não mantêm chuva ativa. Horário OM indica a última consulta bem-sucedida, não a hora de uma observação local. A API usa modelos, não medição no endereço. Coordenadas são enviadas ao Open-Meteo. Fonte: https://open-meteo.com/en/docs.
- 12 cenas adicionais, quatro idiomas, histórias com duas ou três etapas, prazo e continuidade condicionada à dupla. Ações concluídas fazem avançar a história; mudanças de turno suspendem a história por dupla; ela pode continuar quando a dupla voltar, até o prazo de 30 minutos. Jogos sorteiam vencedor, registram vitórias e podem alterar a próxima etapa. Afinidade crescente abre outra sequência. Todos os estados são da sessão, sem persistência em disco.
- Ônibus e pedestres decorativos. Rodapé lê metadata.json do diretório instalado, com fallback para a versão compilada.
- Teste específico: `node tests/weather-and-stories.js devtest-time-under-construction@vitor/desklet.js`.

## dev.3 — Interações e estabilidade

- Clique no capacete para tirá-lo; clique novamente para devolver. Após sete segundos o personagem recupera o capacete automaticamente. Humor e balão de fala reagem à brincadeira.
- Clique em um segmento aceso do relógio enquanto a equipe está livre, nos primeiros 30 segundos do minuto: o segmento sai, a peça retorna ao estoque e a equipe usa o fluxo normal de construção para reparar. A hora real não é alterada. Intervalo entre brincadeiras evita acumular reparos.
- Clique no guindaste, segundos ou rua para ouvir/ver reações; na rua há buzina se o som estiver ativo. Permanecem as interações existentes.
- Renderização limitada a 30 FPS, reduzida automaticamente a 15 se a média de desenho superar 18 ms; retorno a 30 abaixo de 9 ms. A opção legada de 60 FPS é tratada como 30 FPS. Timer com prioridade de idle, leitura de configuração de contingência a cada 15 segundos (callbacks de configuração permanecem), atualização do rodapé apenas quando o texto muda, cálculo de calendário por segundo, cache Pango por quadro e liberação de Cairo em finally. Erros repetidos do loop/repaint são limitados a um registro a cada dez segundos.
- Teste adicional: `node tests/pranks.js devtest-time-under-construction@vitor/desklet.js`.
- Limitação: testes em Node.js não medem o compositor, GPU, memória nativa ou comportamento de eventos reais. As mudanças mitigam riscos identificados no código, sem comprovar a causa do travamento.

### Diagnóstico no Mint

Se persistir, selecione 15 FPS, desative temporariamente som e clima e compare. Para coletar registros (sem reiniciar):

```bash
journalctl --user -b --no-pager | grep -Ei 'cinnamon|muffin|tempo em obras|time under construction|gjs|cairo' | tail -n 150
ps -C cinnamon -o pid,%cpu,rss,etime
```

## 3.1.0-alpha.1 — segurança e mundo interativo

- FPS padrão 10, teto 15, redução adaptativa a 5; suspensão quando não mapeado; modo seguro estático 1 FPS, botão PAUSAR e opção persistente nas configurações. Emergência após atrasos repetidos, erros ou quadro superior a 150 ms. Não é watchdog externo: não consegue recuperar um compositor já congelado.
- Cache experimental de skyline Cairo, com fallback ao desenho direto se indisponível; cache de cores por quadro. Callbacks normais de configuração usam bindings nativos; recarga manual ainda consulta arquivos sincronamente.
- Clique do meio no cenário abre painel de ações (desde a alpha.3); ferramentas escondidas por 12 s e busca simples; guindaste manual por 10 s apenas quando livre; máquina decorativa alternável; protesto de 15 s com atraso limitado de novas tarefas; OVNI; animação simples de presentes; quatro efeitos sonoros opcionais. Não há controle físico completo das máquinas, menus exclusivos para cada objeto ou cache de todas as camadas.
- Nome e cor do uniforme nas configurações; quatro variações de skyline (não são mapas completos). CPU/RAM opcionais via /proc assíncrono; notificações nativas opcionais de alarme e Pomodoro.
- Validação: Node.js, simulações e renderizador mock; não houve sessão Cinnamon real, profiling nativo nem teste prolongado de memória. O cache Cairo e UI nativa precisam de validação local.
- Se houver novo congelamento, desative o desklet ou ative modo seguro antes de reintroduzir efeitos. Colete registros do boot atual/anterior: `journalctl --user -b --no-pager | grep -Ei 'cinnamon|muffin|gjs|cairo' | tail -n 150` e `journalctl -k -b --no-pager | grep -Ei 'amdgpu|gpu reset|ring timeout|oom' | tail -n 100`. Para boot anterior troque `-b` por `-b -1`. 

### 3.1.0-alpha.2 — Correção de diálogos
- Cenas de descanso respeitam a escala de 12 horas quando habilitada.
- Cenas automáticas não interrompem a resposta de um diálogo em andamento; ações explícitas do usuário mantêm prioridade.
- Banco de falas alternativo quando o contexto não tem frases elegíveis, com intervalo de tentativa.
- A opção de diálogos e o modo concentração também são respeitados nas falas das cenas.
- Testes Node: oito conjuntos aprovados, incluindo regressão de diálogos em quatro idiomas, três horários, chuva e turnos longos. Cinnamon real não testado.

### 3.1.0-alpha.3 — Monitoramento e menu nativo

- O botão direito volta a ser encaminhado ao Cinnamon, para abrir o menu nativo e suas configurações. O botão do meio abre as interações contextuais; o menu nativo também oferece Fichas, Interações da obra e Diagnóstico.
- Ativar Monitorar CPU e RAM cria uma linha própria no rodapé, sem abrir Fichas. Atualização a cada cinco segundos; a primeira amostra de CPU exige duas leituras. RAM usa MemAvailable e CPU usa diferenças dos contadores agregados de /proc/stat.
- Leitura assíncrona com um único subprocesso cat por amostra, sem shell. Não há sobreposição de coletas. Desativar ou remover cancela o processo ativo; respostas antigas são ignoradas. Erros são exibidos e registrados com limitação de frequência. Dados antigos são sinalizados após 15 segundos.
- Nove conjuntos de testes Node aprovados, incluindo o novo teste de parsing, coleta assíncrona simulada, ativação/desativação e propagação do botão direito. O teste também lê /proc real do ambiente de execução. Não foi possível validar GJS/Cinnamon real ou congelamentos prolongados.

## 3.1.0-alpha.4 — Sincronização meteorológica
- Códigos 1–3 são nebulosidade, nunca céu limpo; cobertura de nuvens também corrige código claro inconsistente.
- Lua, estrelas e sol são exibidos somente com céu limpo confirmado (ou clima desativado).
- Diálogos de céu limpo exigem código 0; dados vencidos não alimentam falas nem efeitos de clima.
- Intervalo de atualização usa relógio de parede; lacunas acima de 15 s invalidam a amostra e solicitam nova coleta, inclusive após suspensão/hibernação.
- Respostas de solicitações antigas são descartadas por geração.
- Testes Node.js: nove suítes anteriores e regressão meteorológica. Cinnamon real e hibernação física não testados neste ambiente.

## Alpha.7
Consulte ALPHA7.md para alterações e limites da validação.

## Beta.1
Consulte BETA1.md para homologação e publicação.

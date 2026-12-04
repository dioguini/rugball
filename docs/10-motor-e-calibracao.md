# Rugball — Motor de jogo e calibração

> Versão 0.1 · 2026-12-01 · Estado da fase 2. Código em [`packages/engine`](../packages/engine), visualizador em [`apps/viewer`](../apps/viewer).

## O que o motor já faz

1. **Campo e bola em 3D**: a bola tem altura, resistência do ar, vento, chuva, ressaltos e rolamento. A altura decide entre baliza baixa e alta, e os postes e a barra fazem ressaltar a bola.
2. **Jogadores com corpo**: aceleração, velocidade máxima, rotação, cansaço e altura de contacto no cabeceamento, tudo a partir das capacidades do [Modelo de Jogador](02-modelo-de-jogador.md).
3. **Árbitros com corpo**: o árbitro corre a diagonal do campo e o seu posicionamento depende da capacidade; os assistentes correm fora das linhas laterais, alinhados com o último defensor; o 4.º árbitro fica junto à linha de meio-campo, ao lado da zona de suspensão; na revisão do VAR o árbitro corre até ao monitor. A bola pode bater no árbitro e seguir em jogo (Lei 9).
4. **O que os árbitros veem depende de onde estão**: distância, ângulo e jogadores na linha de visão. O fora de jogo e a linha de terço dependem do alinhamento do assistente com a linha.
5. **Leis 1 a 18** aplicadas lance a lance: validade de cada golo (Lei 10), fora de jogo, faltas e cartões amarelo, azul e vermelho, zona de suspensão, penálti da linha de terço, lançamento lateral ao estilo do rugby, cantos, livres, pontapés de baliza, festejos com limite de 1 minuto, cronómetro de tempo útil, fim de parte na primeira bola parada, prolongamento e série de penáltis.
6. **VAR**: verifica todos os golos, penáltis e vermelhos; chama o árbitro ao monitor nos erros claros; também pode errar.
7. **Táticas**: os seis estilos com as suas formações, modos defender, procurar o golo e gerir, marcação ao pontapeador adversário, guardião a guardar a linha de golo, substituições por cansaço e lesão.
8. **Determinismo**: a mesma semente dá sempre o mesmo jogo.

## Velocidade

- Cerca de 0,58 s por jogo num núcleo (era 1,35 s): a trajetória prevista da bola só é recalculada quando alguém lhe toca, as distâncias usam uma raiz quadrada simples em vez de `Math.hypot`, e a lista de jogadores em campo é calculada uma vez por passo.
- Os jogos correm em paralelo, um por núcleo (`scripts/pool.ts`). Com 4 núcleos, 1000 jogos levam cerca de 2 minutos.
- A história desde 1990 (cerca de 580 mil jogos) dá cerca de 93 horas-núcleo: menos de 6 horas numa máquina de 16 núcleos. É feita uma vez só.
- As otimizações não mudam os jogos: com a mesma semente, o resultado é igual ao de antes (exceto pela troca de `Math.hypot`, que altera as últimas casas decimais e, por isso, os jogos concretos, mas não as estatísticas).

## Calibração atual (1000 jogos, 2 × 15 minutos, linha de terço a 40 m, barra a 2,20 m)

| Medida | Valor |
|---|---|
| Golos por jogo | 4,8 (55% de cabeça na baliza baixa, 45% de pé na alta); 16% de empates |
| Evolução | 9,6 (2 × 15 min) → 7,5 (defesas melhores) → 5,2 (linha a 40 m e barra a 2,20 m) → 4,8 (guardiões de linha nas equipas defensivas) |
| Remates de pé à baliza alta | 8,3 por jogo, 18% de conversão, golo médio a 43 m |
| Cruzamentos | 38 por jogo |
| Penáltis (a 40 m) | 0,46 por jogo, 53% convertidos |
| Faltas | 19,5 por jogo |
| Cartões | 3,8 amarelos, 0,7 azuis, 0,26 vermelhos por jogo |
| Festejos | do golo ao pontapé de saída: mediana 42 s; 2% dos golos com amarelo pelo limite de 1 minuto |
| Erro decisivo do árbitro | 1 em cada 4,5 a 6,7 jogos antes do VAR (alvo 4); 1 em cada 19 a 23 depois (alvo 20) |
| Duração real | cerca de 41 minutos (32 de tempo útil), mais o intervalo |

### Com equipas do próprio mundo

Os jogos de calibração usam equipas de teste. Com clubes do mundo gerado (jogos entre clubes da mesma liga), o remate e o cabeceamento foram afinados para os jogadores reais do mundo:

| Liga | Golos por jogo |
|---|---|
| Platinum | 4,9 |
| Silver | 3,8 |
| Bronze | 3,0 |

As ligas melhores têm mais golos, porque os pontapeadores e cabeceadores são melhores. Comando: `npx tsx packages/world/scripts/calibrate-world.ts`.

Comandos: `pnpm sim 1000` (calibração), `pnpm arbitros 1000` (erros dos árbitros por categoria), `FESTEJO=180 pnpm sim 1000` (outro limite de festejo), `pnpm replay <semente>` (gravar um jogo para o visualizador). `THREADS=2` limita os núcleos usados.

## Equilíbrio dos estilos (desde a época 2017/18)

Nos primeiros 27 anos da história, o estilo do treinador pesava mais do que o plantel. Com o mesmo plantel dos dois lados, só a mudar o estilo:

| Estilo | Pontos por jogo até 2016/17 | Desde 2017/18 |
|---|---|---|
| Bombardeiro | 1,88 | 1,33 |
| Muralha | 1,73 | 1,37 |
| Cofre | 1,43 | 1,52 |
| Carrossel | 1,37 | 1,28 |
| Equilíbrio | 1,03 | 1,44 |
| Canhão | 1,02 | 1,46 |

As causas: os cruzamentos para cabeceamento rendiam mais do que os jogadores julgavam (só o Bombardeiro os procurava a sério) e a Muralha tinha 3 guardiões fixos na linha de golo. A correção mexeu na preferência de cada estilo por cruzar ou rematar, na atitude e nos guardiões de linha da Muralha (de 3 para 2); as formações ficaram iguais. Os golos por jogo não mudaram (4,7 nestes jogos de teste). No mundo, explica-se como a evolução tática do Rugball: os estilos foram copiados e respondidos até nenhum dominar.

Comando: `npx tsx packages/engine/scripts/styles.ts 1500` (o mesmo plantel real dos dois lados, só muda o estilo). Para experimentar valores sem mexer no código: `STYLE_OVERRIDE='{"canhao":{"attitude":0.4}}'`.

## Por afinar

- [ ] **Passes**: cerca de 60% dos passes rasteiros chegam ao colega (no futebol, cerca de 80%).

## Porque havia tantos vermelhos

Em 100 jogos, havia 1,2 vermelhos por jogo:

| Causa | Por jogo |
|---|---|
| Segundo amarelo por falta | 0,75 |
| Vermelho direto por falta | 0,26 |
| Segundo amarelo num lance limpo (erro do árbitro) | 0,15 |
| Outros (festejos, faltas táticas) | 0,04 |

Três razões: os jogadores com amarelo continuavam a defender como se não tivessem nenhum; havia faltas a mais e uma parte grande delas era para amarelo; e as entradas violentas eram demasiado frequentes. Agora quem tem cartão defende com muito mais cuidado, os treinadores substituem na segunda parte os amarelados com pouca disciplina, as faltas para amarelo e vermelho são mais raras, e o árbitro mostra menos amarelos em lances limpos. Por fim, o árbitro dá o benefício da dúvida antes de um segundo amarelo num lance duvidoso, e raramente transforma um azul em vermelho. Resultado: cerca de 0,25 vermelhos por jogo em 1000 jogos.

## Decisões em aberto

Nenhuma de momento.

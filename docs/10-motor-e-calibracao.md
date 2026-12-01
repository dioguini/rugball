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

## Calibração atual (100 jogos simulados, 2 × 15 minutos)

| Medida | Valor |
|---|---|
| Golos por jogo | 7,5 (55% baliza baixa, 45% alta); eram 9,6 antes de melhorar as defesas |
| Remates de pé à baliza alta | 16 por jogo, 16% de conversão, golo médio a 39 m |
| Cruzamentos | 45 por jogo; cerca de 1 em cada 3 chega à cabeça de um colega |
| Penáltis | 0,6 por jogo, 57% convertidos |
| Faltas | 22 por jogo |
| Cartões | 4,4 amarelos, 0,8 azuis, 0,9 vermelhos por jogo |
| Festejos | do golo ao pontapé de saída: mediana 42 s; 2% dos golos com amarelo pelo limite de 1 minuto |
| Erro decisivo do árbitro | 1 em cada 4,8 jogos antes do VAR (alvo 4); 1 em cada 16,7 depois (alvo 20) |
| Duração real | cerca de 43 minutos (31 de tempo útil), mais o intervalo |

Para repetir: `pnpm sim 100`. Para comparar outro limite de festejo: `FESTEJO=180 pnpm sim 100`. Para gravar um jogo para o visualizador: `pnpm replay <semente>`.

## Por afinar

- [ ] **Golos por jogo**: falta o alvo. Está em 7,5.
- [ ] **Vermelhos**: 0,9 por jogo é alto.
- [ ] **Passes**: cerca de 60% dos passes rasteiros chegam ao colega (no futebol, cerca de 80%).
- [ ] **Velocidade**: cerca de 1 segundo por jogo. A história desde 1990 (cerca de 500 mil jogos) precisa de um modo rápido.

## Decisões em aberto

- [ ] **Alvo de golos por jogo** e, se for preciso descer muito, se mudamos as Leis (ver opções no registo de decisões).

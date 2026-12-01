# Rugball — Motor de jogo e calibração

> Versão 0.1 · 2026-12-01 · Estado da fase 2. Código em [`packages/engine`](../packages/engine), visualizador em [`apps/viewer`](../apps/viewer).

## O que o motor já faz

1. **Campo e bola em 3D**: a bola tem altura, resistência do ar, vento, chuva, ressaltos e rolamento. A altura decide entre baliza baixa e alta, e os postes e a barra fazem ressaltar a bola.
2. **Jogadores com corpo**: aceleração, velocidade máxima, rotação, cansaço e altura de contacto no cabeceamento, tudo a partir das capacidades do [Modelo de Jogador](02-modelo-de-jogador.md).
3. **Árbitros com corpo**: o árbitro corre a diagonal do campo e o seu posicionamento depende da capacidade; os assistentes correm fora das linhas laterais, alinhados com o último defensor; o 4.º árbitro fica junto à linha de meio-campo, ao lado da zona de suspensão; na revisão do VAR o árbitro corre até ao monitor. A bola pode bater no árbitro e seguir em jogo (Lei 9).
4. **O que os árbitros veem depende de onde estão**: distância, ângulo e jogadores na linha de visão. O fora de jogo e a linha de terço dependem do alinhamento do assistente com a linha.
5. **Leis 1 a 18** aplicadas lance a lance: validade de cada golo (Lei 10), fora de jogo, faltas e cartões amarelo, azul e vermelho, zona de suspensão, penálti da linha de terço, lançamento lateral ao estilo do rugby, cantos, livres, pontapés de baliza, festejos de 10 segundos, cronómetro de tempo útil, fim de parte na primeira bola parada, prolongamento e série de penáltis.
6. **VAR**: verifica todos os golos, penáltis e vermelhos; chama o árbitro ao monitor nos erros claros; também pode errar.
7. **Táticas**: os seis estilos com as suas formações, modos defender, procurar o golo e gerir, marcação ao pontapeador adversário, guardião a guardar a linha de golo, substituições por cansaço e lesão.
8. **Determinismo**: a mesma semente dá sempre o mesmo jogo.

## Calibração atual (100 jogos simulados)

| Medida | Valor |
|---|---|
| Golos por jogo | 6,8 (54% baliza baixa, 46% alta) |
| Remates de pé à baliza alta | 14,6 por jogo, 20% de conversão, golo médio a 39 m |
| Cruzamentos | 30 por jogo |
| Penáltis | 0,5 por jogo, 58% convertidos |
| Faltas | 14 por jogo |
| Lançamentos laterais / cantos | 15,7 / 1,1 por jogo |
| Cartões | 2,9 amarelos, 0,6 azuis, 0,5 vermelhos por jogo |
| Erro decisivo do árbitro | 1 em cada 4,3 jogos antes do VAR (alvo 4); 1 em cada 10 depois do VAR (alvo 20) |
| Duração real | cerca de 28 minutos (21 de tempo útil, contando o fim de parte na primeira bola parada) |

Para repetir: `pnpm sim 100`. Para gravar um jogo para o visualizador: `pnpm replay <semente>`.

## Por afinar

- [ ] **Golos por jogo**: falta definir o alvo. Proposta: 5 a 6.
- [ ] **Erro decisivo depois do VAR**: está em 1 em cada 10 jogos; o alvo é 1 em cada 20.
- [ ] **Passes**: cerca de 60% dos passes rasteiros chegam ao colega (no futebol, cerca de 80%).
- [ ] **Vermelhos**: 0,5 por jogo é alto.
- [ ] **Velocidade**: cerca de 1 segundo por jogo. A história desde 1990 (cerca de 500 mil jogos) precisa de um modo rápido.

## Decisões em aberto

- [ ] **Festejos (Lei 7.3)**: um cabeceador que marca perto da baliza tem de correr cerca de 47 m até ao meio-campo, o que leva perto de 8 segundos mesmo sem festejar. Com a leitura estrita (amarelo a quem não está no seu meio-campo aos 10 s), havia cerca de 1,5 amarelos por golo. O motor usa agora esta leitura: leva amarelo quem ainda festeja aos 10 s, ou quem está fora do seu meio-campo sem estar a regressar a correr. Resultado: cerca de 1 amarelo por festejo em cada 6 jogos.

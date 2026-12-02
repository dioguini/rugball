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

## Calibração atual (100 jogos, 2 × 15 minutos, linha de terço a 40 m, barra a 2,20 m)

| Medida | Valor |
|---|---|
| Golos por jogo | 5,5 a 5,7 (cerca de 2 golos de cabeça na baliza baixa por cada golo de pé na alta); cerca de 1 golo a cada 6 minutos de tempo útil |
| Evolução | 9,6 (2 × 15 min) → 7,5 (defesas melhores) → 5,45 (linha a 40 m e barra a 2,20 m) |
| Remates de pé à baliza alta | 8 por jogo, 19% de conversão, golo médio a 43 m |
| Cruzamentos | 43 por jogo |
| Penáltis (agora a 40 m) | 0,5 por jogo, 51% convertidos |
| Faltas | 22 por jogo |
| Cartões | 3,1 amarelos, 0,7 azuis, cerca de 0,2 vermelhos por jogo (eram 1,2: ver abaixo) |
| Festejos | do golo ao pontapé de saída: mediana 43 s; 2% dos golos com amarelo pelo limite de 1 minuto |
| Erro decisivo do árbitro | 1 em cada 5 jogos antes do VAR (alvo 4); 1 em cada 25 depois (alvo 20) |
| Duração real | cerca de 41 minutos (31 de tempo útil), mais o intervalo |

Para repetir: `pnpm sim 100`. Para comparar outro limite de festejo: `FESTEJO=180 pnpm sim 100`. Para gravar um jogo para o visualizador: `pnpm replay <semente>`.

## Por afinar

- [ ] **Erro decisivo depois do VAR**: oscila entre 1 em cada 11 e 1 em cada 25 jogos conforme a amostra; o alvo é 1 em cada 20.
- [ ] **Passes**: cerca de 60% dos passes rasteiros chegam ao colega (no futebol, cerca de 80%).
- [ ] **Velocidade**: cerca de 1 segundo por jogo. A história desde 1990 (cerca de 500 mil jogos) precisa de um modo rápido.

## Porque havia tantos vermelhos

Em 100 jogos, havia 1,2 vermelhos por jogo:

| Causa | Por jogo |
|---|---|
| Segundo amarelo por falta | 0,75 |
| Vermelho direto por falta | 0,26 |
| Segundo amarelo num lance limpo (erro do árbitro) | 0,15 |
| Outros (festejos, faltas táticas) | 0,04 |

Três razões: os jogadores com amarelo continuavam a defender como se não tivessem nenhum; havia faltas a mais e uma parte grande delas era para amarelo; e as entradas violentas eram demasiado frequentes. Agora quem tem cartão defende com muito mais cuidado, os treinadores substituem na segunda parte os amarelados com pouca disciplina, as faltas para amarelo e vermelho são mais raras, e o árbitro mostra menos amarelos em lances limpos. Resultado: cerca de 0,2 vermelhos por jogo (0,15 a 0,23 conforme a amostra), dois terços por segundo amarelo e um terço diretos.

## Decisões em aberto

Nenhuma de momento.

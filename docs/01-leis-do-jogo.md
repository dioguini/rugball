# Rugball — Leis do Jogo

> Publicadas pelo **Rugball Laws Board (RLB)**. Aplicam-se a todas as competições oficiais.
> Versão 1.7 · 2026-12-01 · Os valores numéricos estão reunidos no [Anexo A](#anexo-a--parâmetros-para-o-motor-de-simulação) e em [`config/leis.json`](../config/leis.json).

## Princípios

O Rugball joga-se com os pés e a cabeça, com uma bola redonda, num campo de futebol e numa baliza dupla: em baixo a baliza de futebol, em cima a de rugby. Não há guarda-redes nem placagens, e cada golo vale 1, em qualquer das balizas.

As Leis tomam como base as Leis do Jogo do IFAB (futebol) e as Leis do Rugby da World Rugby.

**Cabeça em baixo, pé em cima: a cabeça só marca na baliza baixa; o pé só marca de longe, na baliza alta.**

### Termos usados

- **Linha de terço**: linha paralela à linha de meio-campo, em cada metade, a 12,5 m do meio-campo e a 40 m da linha de golo. Mantém o nome histórico, de quando ficava a um terço da metade.
- **Zona de cabeça**: área entre a linha de terço e a linha de golo de cada metade. Dentro dela só valem golos de cabeça.
- **Zona de remate**: para a equipa que ataca, todo o campo fora da zona de cabeça do adversário. A linha de terço pertence à zona de remate.
- **Baliza baixa**: a baliza de futebol, por baixo da barra.
- **Baliza alta**: o espaço acima da barra, entre os postes.
- **Tempo útil**: tempo em que a bola está em jogo; é o único que o cronómetro conta.
- **Zona de suspensão**: lugar junto à linha de meio-campo, ao lado do 4.º árbitro, onde ficam os jogadores com cartão azul.

## Lei 1 — O campo

O campo mede 105 × 68 m em todas as competições oficiais, com as marcações do futebol e uma linha de terço em cada metade.

1. **Marcações**: linhas laterais, linhas de golo, linha de meio-campo, círculo central (raio de 9,15 m), grande área (40,32 × 16,5 m) e arcos de canto (raio de 1 m). Não há pequena área nem marca de penálti.
2. **Linhas de terço**: uma em cada metade, paralelas à linha de meio-campo, a 12,5 m dela e a 40 m da linha de golo. São marcadas a uma cor diferente das restantes linhas.
3. **Zona de cabeça**: área de 40 × 68 m entre a linha de terço e a linha de golo. A bola sobre a linha de terço está fora da zona de cabeça.
4. **Baliza**: estrutura em H, colocada ao centro de cada linha de golo.
   - Postes afastados 7,32 m (medida interior) e com 7 m de altura acima do solo.
   - Barra horizontal a 2,20 m do solo (mais baixa do que no futebol).
   - **Baliza baixa**: abaixo da barra, com rede.
   - **Baliza alta**: acima da barra e entre os postes, sem rede. Acima do topo dos postes conta o prolongamento imaginário dos postes.
5. **Zona de suspensão**: junto à linha de meio-campo, do lado do 4.º árbitro, com um lugar por equipa. Tem uma câmara própria nas transmissões.

```
            Linha de terço   Meio-campo   Linha de terço
 ┌──────────────────┬──────────┬──────────┬──────────────────┐
 │  Zona de cabeça  ┆          │          ┆  Zona de cabeça  │
 │ só golos cabeça  ┆          │          ┆ só golos cabeça  │
 ├───┐              ┆        ╭─┼─╮        ┆              ┌───┤
 █   │              ┆        │ │ │        ┆              │   █ 68 m
 ├───┘              ┆        ╰─┼─╯        ┆              └───┤
 │                  ┆          │          ┆                  │
 └──────────────────┴──────────┴──────────┴──────────────────┘
 |<----- 40 m ----->|<-12,5 m->|<-12,5 m->|<----- 40 m ----->|
 |<------------------------- 105 m ------------------------->|

 Baliza vista de frente
   │               │  ← postes: 7 m (e prolongamento imaginário)
   │  BALIZA ALTA  │    pé: só com a bola fora da zona de cabeça; penálti só aqui
   │   sem rede    │    cabeça: nunca (por cima da barra é pontapé de baliza)
   ├───────────────┤  ← barra: 2,20 m
   │  BALIZA BAIXA │    só golos de cabeça, também a partir de canto ou livre
   │   com rede    │
   └───── 7,32 m ──┘
```

## Lei 2 — A bola

A bola é redonda, de tamanho 5, como a do futebol: perímetro de 68 a 70 cm, peso de 410 a 450 g no início do jogo e pressão de 0,6 a 1,1 atmosferas. Se a bola se danificar durante o jogo, o jogo para e recomeça com uma bola ao solo no local onde ficou danificada.

## Lei 3 — Os jogadores

Cada equipa joga com 11 jogadores, todos de campo: não há guarda-redes.

1. **Ficha de jogo**: 11 titulares e até 9 suplentes. Só jogadores com 18 ou mais anos podem ser inscritos.
2. **Mínimo**: o jogo não começa nem continua se uma equipa tiver menos de 7 jogadores em campo.
3. **Substituições**: até 5 por equipa, feitas pela linha de meio-campo, com o jogo parado e depois de o árbitro autorizar. Quem sai não volta a entrar.
4. **Jogadores sancionados**: um jogador com cartão azul ou vermelho não pode ser substituído enquanto cumpre a sanção.
5. **Capitão**: cada equipa designa um capitão, com braçadeira. É o único jogador que pode pedir esclarecimentos ao árbitro e é quem joga o sorteio (Lei 8).
6. **Concussão**: um jogador com suspeita de lesão na cabeça sai de campo de imediato e não pode voltar a entrar nesse jogo.
   - Se a equipa ainda tiver substituições disponíveis, faz uma substituição, que conta como uma das 5.
   - Se já tiver esgotado as substituições, a equipa fica com menos um jogador até ao fim do jogo.
   - Se a lesão resultar de falta, o autor da falta é sancionado (Lei 13.4).

## Lei 4 — O equipamento

Aplica-se a regra do futebol: camisola numerada, calções, meias, caneleiras e chuteiras, sem objetos perigosos. Como há muitos cabeceamentos, é permitida uma proteção de cabeça macia, do tipo usado no rugby.

## Leis 5 e 6 — A equipa de arbitragem

Cada jogo tem um árbitro, dois árbitros assistentes, um 4.º árbitro, um cronometrista e um videoárbitro (VAR), em todas as ligas. Os árbitros são nomeados pela associação nacional de árbitros, membro da International Rugball Referees Federation (ver [Árbitros e VAR](06-arbitros-e-var.md)).

1. **Árbitro**: tem autoridade total. Apita, dá a vantagem, mostra os cartões e sinaliza o tipo de cada golo (baixo ou alto). Adia o jogo em condições meteorológicas extremas (ver [Meteorologia](07-meteorologia.md)).
2. **Árbitros assistentes**: assinalam bola fora, fora de jogo e a posição da bola face à linha de terço nos remates com o pé à baliza alta.
3. **4.º árbitro**: gere as substituições, a zona de suspensão e o tempo das suspensões com cartão azul.
4. **Cronometrista**: o cronómetro para no instante em que a bola deixa de estar em jogo e volta a contar quando a bola volta a estar em jogo (Lei 7). O cronometrista supervisiona o cronómetro sob as indicações do árbitro.
5. **VAR**: só intervém em erros claros ou incidentes graves não vistos, como no futebol: golos, penáltis, cartões vermelhos diretos e identidade errada. Nos golos verifica também o tipo de golo: parte do corpo usada, baliza, posição do remate face à linha de terço e se o toque de um defensor foi intencional (autogolo). O cronómetro está parado durante a revisão.

## Lei 7 — A duração do jogo

O jogo tem duas partes de 15 minutos de tempo útil, com um intervalo de 1 minuto, e as equipas trocam de campo na segunda parte.

1. **Cronómetro parado**: o cronómetro para **imediatamente** sempre que a bola deixa de estar em jogo: bola fora, falta apitada, golo, lesão, substituição, revisão do VAR ou qualquer outra interrupção do árbitro. Não há forma de gastar tempo com o jogo parado.
2. **Reinício**: o cronómetro só volta a contar no momento em que a bola volta a estar em jogo (por exemplo, quando o lançamento lateral é feito).
3. **Festejos e regresso**: depois de um golo, os jogadores têm no máximo **1 minuto** para festejar e regressar ao seu meio-campo para o pontapé de saída. Regra geral, demora menos (cerca de 40 segundos).
   - O jogador que, ao fim do minuto, ainda festeja ou não está no seu meio-campo leva **cartão amarelo**.
   - O pontapé de saída é dado logo que todos estejam nas suas posições, sem esperar pelo fim do minuto.
   - O cronómetro continua parado até a bola voltar a estar em jogo.
   - No motor, a duração do festejo depende do marcador e do momento (personalidade, importância do golo, derby, golo nos minutos finais). Um jogador muito exaltado pode, raramente, ultrapassar o limite.
4. **Fim de cada parte**: quando o cronómetro chega aos 15:00, toca uma buzina no estádio e na transmissão, e a parte termina na primeira vez em que a bola deixar de estar em jogo, como no rugby. Todos sabem exatamente quanto falta e quando acaba. Um penálti assinalado antes desse momento é sempre marcado.
5. **Sem descontos**: como o cronómetro só conta tempo útil, não há tempo de compensação.
6. **Prolongamento** (só nas eliminatórias): após 1 minuto de pausa, duas partes de 3 minutos de tempo útil, com troca de campo e sem intervalo.
7. **Momento publicitário**: há um único bloco de publicidade, de 1 minuto, no intervalo. As pausas de 1 minuto antes do prolongamento e antes da série de penáltis não têm publicidade.

## Lei 8 — O início e o recomeço do jogo

Antes do jogo, os capitães jogam à pedra, papel ou tesoura, à melhor de 3, diante do árbitro.

1. **Escolha**: o capitão que ganha escolhe entre começar com a bola ou escolher o lado do campo. O outro capitão fica com a opção que sobra.
2. **Segunda parte**: as equipas trocam de campo e dá o pontapé de saída a equipa que não o deu na primeira parte. Antes do prolongamento faz-se um novo sorteio.
3. **Pontapé de saída**: bola parada no centro do campo, cada equipa no seu meio-campo e os adversários fora do círculo central. A bola está em jogo quando é chutada e se move. Quem a chutou não pode voltar a tocar-lhe antes de outro jogador. Como o centro do campo está na zona de remate, o pontapé de saída pode ir diretamente à baliza alta.
4. **Depois de um golo**: recomeça com pontapé de saída da equipa que sofreu o golo.
5. **Bola ao solo**: como no futebol, para interrupções sem falta (lesão, bola danificada, interferência externa).

## Lei 9 — A bola em jogo e fora de jogo

A bola está fora de jogo quando passa inteira a linha lateral ou a linha de golo, pelo chão ou pelo ar, sem ser golo, ou quando o árbitro para o jogo. A bola que bate nos postes, na barra, no árbitro ou num jogador e fica dentro do campo continua em jogo.

## Lei 10 — O golo e o resultado

Cada golo vale 1, na baliza baixa ou na alta. Ganha a equipa que marcar mais golos; se marcarem os mesmos, há empate.

| Como chega a bola | Baliza baixa | Baliza alta |
|---|---|---|
| Cabeça, em jogo corrido ou diretamente de um canto ou de um livre | Válido, de qualquer ponto do campo | Não válido |
| Pé, com a bola na zona de remate | Não válido | Válido |
| Pé, com a bola na zona de cabeça | Não válido | Não válido |
| Penálti (pé, da linha de terço) | Não permitido | Válido |
| Diretamente de canto, lançamento lateral ou livre na zona de cabeça | Não válido | Não válido |
| Qualquer outra parte do corpo (peito, coxa, ombro) | Não válido | Não válido |
| **Autogolo (toque intencional de um defensor, com qualquer parte do corpo, incluindo a mão)** | **Válido** | **Válido** |

1. **Golo na baliza baixa**: a bola passa inteira a linha de golo, entre os postes e por baixo da barra.
2. **Golo na baliza alta**: a bola passa inteira por cima da barra, entre os postes ou o seu prolongamento.
3. **Último toque e desvios**: o que conta é o último toque do atacante. Um desvio involuntário num defensor não muda nada:
   - uma cabeçada válida que bate num defensor e entra é golo do atacante;
   - um remate inválido (por exemplo, com o pé na zona de cabeça) que bate num defensor e entra continua a não valer.
4. **Posição do remate com o pé**: conta onde está a bola no momento do remate, não onde está o jogador.
5. **Cabeçada por cima da barra**: a cabeçada só vale na baliza baixa. Se passar por cima da barra, não é golo e o jogo recomeça com pontapé de baliza.
6. **Remate com o pé na zona de cabeça**: nunca é golo, mas não tem qualquer sanção (nem cartão, nem livre). Se a bola entrar, o jogo recomeça com pontapé de baliza; se não entrar, o jogo continua.
7. **Autogolo**: quando o toque do defensor dá a entender que o desvio foi intencional (um alívio, uma cabeçada, uma receção, um passe), é autogolo. Vale sempre, em qualquer baliza e com qualquer parte do corpo.
   - **Autogolo com a mão**: conta como autogolo e não há qualquer sanção pela mão.
8. **Golo não válido**: se a bola entra mas o golo não vale, o jogo recomeça com pontapé de baliza para a equipa que defende (Lei 17).
9. **Eliminatórias**: em caso de empate há prolongamento (Lei 7) e, se o empate continuar, uma série de penáltis (Lei 15).

## Lei 11 — O fora de jogo

Aplica-se a regra do futebol, com uma diferença: como não há guarda-redes, a referência é o último defensor e não o penúltimo.

1. **Posição**: um jogador está em posição de fora de jogo quando, no meio-campo adversário, a cabeça, o corpo ou os pés estão mais perto da linha de golo do que a bola e o último adversário. Os braços não contam.
2. **Infração**: só há infração se o jogador participar no jogo (jogar a bola, interferir com um adversário ou tirar vantagem da posição).
3. **Exceções**: não há fora de jogo em lançamentos laterais, cantos e pontapés de baliza.
4. **Sanção**: livre para o adversário, no local da infração (Lei 14).

## Lei 12 — Faltas e contacto

Só é permitida a carga ombro a ombro, como no futebol. Placar, agarrar ou empurrar é falta.

1. **Faltas**: as do futebol (carga imprudente, temerária ou com força excessiva, rasteira, empurrar, agarrar, morder, cuspir), mais as seguintes:
   - placar ou tentar placar o adversário;
   - agarrar o corpo ou o equipamento do adversário com as mãos ou os braços;
   - carregar sobre um adversário que não está a disputar a bola.
2. **Mãos**: é falta tocar deliberadamente na bola com a mão ou o braço. A única exceção é o lançador, no lançamento lateral (Lei 16). O resto do corpo (cabeça, peito, coxa) pode ser usado para jogar a bola.
3. **Sanção**: livre para o adversário no local da falta (Lei 14). Se for um defensor a cometer a falta na sua grande área, com a bola em jogo, é penálti (Lei 15). Isto inclui a mão de um defensor na sua grande área.
4. **Lei da vantagem**: como no futebol. O árbitro deixa seguir o jogo quando parar prejudicaria a equipa que sofreu a falta, e pode mostrar o cartão na interrupção seguinte.

## Lei 13 — Disciplina e cartões

Há três cartões: amarelo (advertência), azul (1 minuto fora) e vermelho (expulsão).

| Cartão | Efeito no jogo | Efeito fora do jogo | Infrações típicas |
|---|---|---|---|
| Amarelo | Advertência. O segundo amarelo no mesmo jogo dá vermelho | 5 amarelos acumulados dão 1 jogo de suspensão | As do futebol: conduta antidesportiva, protestos, atrasar o recomeço, não respeitar a distância, faltas repetidas. **Festejar além de 1 minuto ou não estar no seu meio-campo ao fim dele** (Lei 7.3) |
| Azul | O jogador sai 1 minuto de tempo útil para a zona de suspensão e a equipa joga com menos um. **O segundo azul no mesmo jogo dá vermelho** | 3 azuis acumulados dão 1 jogo de suspensão | Falta tática que trava um ataque prometedor, placagem ou agarrar deliberado, negar uma ocasião clara de golo sem usar as mãos |
| Vermelho | Expulsão. A equipa joga com menos um até ao fim | 1 jogo de suspensão | As do futebol: conduta violenta, força excessiva, cuspir, linguagem ofensiva, negar um golo com a mão, segundo amarelo, segundo azul |

1. **Contagem do azul**: o minuto de suspensão é de tempo útil, contado pelo cronómetro do jogo. O intervalo não conta: um jogador suspenso perto do fim da primeira parte começa a segunda na zona de suspensão e cumpre o que falta.
2. **Regresso**: o jogador só volta com o jogo parado e com autorização do 4.º árbitro.
3. **Oficiais de equipa**: podem levar amarelo ou vermelho, como no futebol.
4. **Falta que provoca concussão**: se a falta foi com força excessiva, vermelho; se foi imprudente, azul obrigatório. Num choque de cabeças sem falta não há sanção.

## Lei 14 — Os livres

No livre, só se pode rematar diretamente à baliza a partir da zona de remate. Na zona de cabeça, o livre tem de ser um cruzamento ou um passe.

1. **Local**: onde foi cometida a falta, com a bola parada e os adversários a pelo menos 9,15 m.
2. **Livre na zona de remate**: o marcador pode rematar com o pé diretamente à baliza alta. Se entrar, o golo vale.
3. **Livre na zona de cabeça**: a bola não pode ir diretamente à baliza. Se entrar sem tocar noutro jogador, o golo não vale e há pontapé de baliza. Uma cabeçada que vem diretamente do livre só vale na baliza baixa.
4. **Livre na própria grande área**: os adversários ficam fora da grande área até a bola estar em jogo.
5. **Marcador**: não pode voltar a tocar na bola antes de outro jogador.

## Lei 15 — O penálti

É penálti quando um defensor comete, na sua grande área e com a bola em jogo, uma falta que daria livre (incluindo mão). O penálti marca-se da linha de terço, com o pé, e só pode ser marcado na baliza alta.

1. **Posição**: o marcador escolhe qualquer ponto da linha de terço do adversário e coloca aí a bola parada.
2. **Outros jogadores**: todos ficam fora da zona de cabeça e a pelo menos 9,15 m da bola até ao remate. Ninguém pode tentar bloquear o remate.
3. **Remate**: tem de ser um remate à baliza alta. Não se pode passar a bola.
4. **Golo**: o jogo recomeça com pontapé de saída da equipa que sofreu o golo.
5. **Falhado**: não há castigo. Se a bola sair pela linha de golo, há pontapé de baliza. Se ficar em campo (por exemplo, depois de bater num poste), o jogo continua e o marcador só pode voltar a tocar-lhe depois de outro jogador.
6. **Série de penáltis** (desempate nas eliminatórias): 5 penáltis por equipa, alternados. Se continuar empatado, segue-se morte súbita, um penálti de cada lado. Só podem marcar os jogadores em campo no fim do prolongamento, e nenhum marca segunda vez antes de todos os colegas terem marcado.

## Lei 16 — O lançamento lateral

Quando a bola sai pela linha lateral, o adversário da equipa que lhe tocou por último faz um lançamento ao estilo do rugby, mas a bola tem de tocar no chão antes de ser jogada.

1. **Local**: o ponto onde a bola saiu.
2. **Alinhamento**: cada equipa põe entre 2 e 7 jogadores numa fila perpendicular à linha lateral, entre 5 e 15 m dela. As duas filas ficam a 1 m uma da outra. Os restantes jogadores ficam a pelo menos 10 m do alinhamento.
3. **Lançamento**: o lançador atira a bola com as duas mãos, a direito, pelo corredor entre as filas. A bola tem de passar a linha dos 5 m e tocar no chão antes de qualquer jogador lhe tocar.
4. **Depois do ressalto**: a bola joga-se com os pés, como em qualquer outro momento.
5. **Lançamento irregular** (não vai a direito, não passa os 5 m ou alguém lhe toca antes do chão): o lançamento passa para a outra equipa.
6. **Cronómetro**: volta a contar no momento do lançamento. Não há fora de jogo e não se pode marcar golo diretamente.

## Lei 17 — O pontapé de baliza

Há pontapé de baliza quando a bola sai pela linha de golo depois de um toque de um atacante ou quando um golo não é validado. Qualquer defensor o pode marcar, de qualquer ponto da sua grande área, com a bola parada. Os adversários ficam fora da grande área até a bola ser chutada e se mover, e não há fora de jogo.

## Lei 18 — O canto

Há canto quando a bola sai pela linha de golo depois de um toque de um defensor, sem ser golo. Marca-se do arco de canto, com os adversários a pelo menos 9,15 m.

1. **Golo direto**: a bola rematada diretamente do canto não vale como golo.
2. **Cabeçada a seguir ao canto**: só vale na baliza baixa. Na baliza alta, a cabeçada que vem diretamente do canto não vale.
3. **Depois do primeiro toque**: o lance passa a jogo corrido e aplicam-se as regras normais da Lei 10.
4. **Fora de jogo**: não há fora de jogo no canto.

## Anexo A — Parâmetros para o motor de simulação

| Parâmetro | Valor | Lei |
|---|---|---|
| Campo (comprimento × largura) | 105 × 68 m | 1 |
| Distância da linha de terço ao meio-campo | 12,5 m | 1 |
| Profundidade da zona de cabeça | 40 m | 1 |
| Grande área | 40,32 × 16,5 m | 1 |
| Largura da baliza (interior) | 7,32 m | 1 |
| Altura da barra | 2,20 m | 1 |
| Altura dos postes | 7 m | 1 |
| Bola | tamanho 5, 410–450 g | 2 |
| Jogadores em campo / suplentes / substituições | 11 / 9 / 5 | 3 |
| Mínimo de jogadores em campo | 7 | 3 |
| Idade mínima | 18 anos | 3 |
| Duração | 2 × 15 min de tempo útil | 7 |
| Intervalo (único bloco publicitário) | 1 min | 7 |
| Tempo máximo de festejo e regresso após golo | 1 min (excedido = cartão amarelo) | 7, 13 |
| Paragem do cronómetro | imediata, sempre que a bola deixa de estar em jogo | 7 |
| Prolongamento | 2 × 3 min de tempo útil, após 1 min de pausa | 7 |
| Pausa antes da série de penáltis (sem publicidade) | 1 min | 7 |
| Sorteio | pedra, papel ou tesoura, à melhor de 3 | 8 |
| Valor de cada golo | 1 | 10 |
| Distância nos livres, cantos e pontapé de saída | 9,15 m | 8, 14, 18 |
| Cartão azul | 1 min de tempo útil | 13 |
| Azuis no mesmo jogo para vermelho | 2 | 13 |
| Azuis acumulados para suspensão | 3 (1 jogo) | 13 |
| Série de penáltis | 5 por equipa, depois morte súbita | 15 |
| Alinhamento | 2 a 7 jogadores, entre 5 e 15 m da linha lateral | 16 |
| Distância dos restantes jogadores ao alinhamento | 10 m | 16 |

## Anexo B — Decisões

### Fechadas

- **Duração**: 2 × 15 minutos de tempo útil (era 2 × 10).
- **Linha de terço a 40 m da linha de golo** (era 35 m) e **barra a 2,20 m** (era 2,44 m), para haver menos golos. A largura da baliza não muda. O penálti passa a ser marcado a 40 m.
- **Regresso depois de um golo**: 1 minuto para festejar e regressar (era 10 segundos, fisicamente impossível para quem marca perto da baliza); quem ultrapassar leva amarelo. O cronómetro está sempre parado com o jogo parado.
- **Substituições**: 5 por equipa.
- **Fim de cada parte**: na primeira bola parada depois dos 15:00.
- **Autogolos**: valem sempre, em qualquer baliza e com qualquer parte do corpo, incluindo a mão.
- **Cartão azul**: lista da Lei 13; dois azuis no mesmo jogo dão vermelho.
- **Concussões**: substituição normal se houver substituições disponíveis; se não houver, a equipa fica com menos um.
- **Pontapé de saída**: pode ir diretamente à baliza alta.
- **Altura dos postes**: 7 m.
- **Nome da entidade**: Rugball Laws Board.
- **Desvios e autogolos**: desvio involuntário num defensor → conta o toque do atacante; toque que dá a entender intenção → autogolo. Remate com o pé na zona de cabeça nunca é golo e não tem sanção. Autogolo com a mão não tem sanção.
- **Falta que provoca concussão**: vermelho com força excessiva, azul obrigatório com imprudência.
- **Publicidade**: só no intervalo.
- **Adiamento**: o árbitro adia o jogo em condições meteorológicas extremas.

- **Cabeçada**: só vale na baliza baixa; por cima da barra é pontapé de baliza.

### Em aberto

Nenhuma.

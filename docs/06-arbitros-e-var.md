# Rugball — Árbitros e VAR

> Versão 1.0 · 2026-11-30 · Todos os valores são de projeto, a afinar depois de simularmos algumas épocas.

## Princípios

1. **Os árbitros são independentes**: não têm qualquer ligação aos clubes. Pertencem à International Rugball Referees Federation (IRRF), através da associação de árbitros do seu país.
2. **Árbitro é uma profissão própria**: um jogador nunca é árbitro e um árbitro nunca foi jogador. Ou se é um, ou se é o outro. Depois da carreira, ambos podem ocupar cargos nas federações e nas entidades.
3. **O motor sabe sempre a verdade**: cada lance tem uma verdade registada (houve falta? a bola estava na zona de remate?). O árbitro vê uma versão imperfeita dessa verdade e decide sobre ela.
4. **O erro faz parte do jogo**: um árbitro que erra, mesmo gravemente, continua a apitar. O erro é admitido, registado e discutido, mas não afasta o árbitro dos jogos.
5. **O erro é um facto**: quando o motor regista um erro objetivo, os media podem afirmá-lo. Nos lances de interpretação, só há opinião.

## A International Rugball Referees Federation

| Nível | Quem | O que faz |
|---|---|---|
| IRRF | Entidade global, independente dos clubes | Define a formação, a avaliação e as categorias; nomeia os árbitros para as competições internacionais; mantém a lista internacional |
| Associação nacional de árbitros (uma por país) | Os árbitros do país | Forma, avalia e nomeia os árbitros para as três ligas do país |

1. **Presidente da IRRF**: eleito pelas associações nacionais, um voto cada, em mandatos de 4 anos, no máximo 2 seguidos.
2. **Presidente de uma associação nacional**: eleito pelos árbitros filiados e pela federação nacional do país, em mandatos de 4 anos, no máximo 2 seguidos.
3. **Financiamento**: as federações nacionais pagam taxas de arbitragem à associação do país, que paga aos árbitros. A ERU, a ARC e a WRF pagam as taxas dos jogos das suas competições. As contas e os salários dos árbitros são públicos.
4. **Dimensão por país** (proposta de projeto): cada país tem cerca de 26 jogos por semana (8 da Platinum, 8 da Silver e 10 da Bronze). Isso pede cerca de 40 árbitros, 80 assistentes e 20 videoárbitros por país. Os 4.ºs árbitros saem da lista de árbitros. Os cronometristas são pessoal da associação e não são modelados individualmente.

## A equipa de arbitragem

Cada jogo, em todas as ligas, tem árbitro, dois assistentes, 4.º árbitro, cronometrista e VAR (Leis 5 e 6).

| Função | O que decide |
|---|---|
| Árbitro | Faltas, vantagem, cartões, validação e tipo de cada golo |
| Assistentes | Bola fora, fora de jogo, posição da bola face à linha de terço nos remates com o pé |
| 4.º árbitro | Substituições, zona de suspensão, tempo do cartão azul |
| Cronometrista | O cronómetro para no instante em que a bola deixa de estar em jogo; não há erro de cronómetro |
| VAR | Revê golos, penáltis, vermelhos diretos e identidade errada |

## Perfil do árbitro

Cada árbitro tem capacidades de 0 a 99, um estilo e uma personalidade.

| Capacidade | O que decide no motor |
|---|---|
| Leitura de lances | Acerto nas faltas, na mão e na simulação |
| Posicionamento | Distância e ângulo ao lance, ou seja, o que consegue ver |
| Conhecimento das Leis | Acerto no tipo de golo (cabeça ou pé, baliza, linha de terço, canto ou livre direto) |
| Critério disciplinar | Acerto na cor do cartão |
| Gestão de jogo | Uso da vantagem e controlo do jogo |
| Condição física | Acompanhar o jogo; cai com a idade |
| Resistência à pressão | Menos influência do estádio, dos derbies e dos minutos finais |
| Integridade (oculto) | Resistência a tentativas de corrupção; nunca aparece no site |

1. **Estilo**: permissivo ou rigoroso. O estilo não é qualidade: muda o número de faltas e cartões assinalados. Um árbitro rigoroso e competente acerta, mas apita mais.
2. **Assistentes**: têm Perceção de linha (fora de jogo, bola fora, linha de terço), Posicionamento, Condição física e Resistência à pressão.
3. **Videoárbitros**: têm Análise de vídeo, Conhecimento das Leis e Resistência à pressão.
4. **Personalidade**: um ou dois traços (sereno, autoritário, dialogante, teimoso). Definem a relação com os capitães e o tom das raras declarações públicas.
5. **Identidade**: nacionalidade (a do país da associação), nome gerado como nos jogadores, data de nascimento e aspeto.

## Como nasce um erro

Em cada lance, o motor calcula a probabilidade de o árbitro decidir bem:

- **Capacidade** relevante para o lance (leitura, conhecimento das Leis, critério disciplinar ou perceção de linha).
- **Visibilidade**: distância, ângulo e jogadores na linha de visão.
- **Dificuldade**: lances marginais (contacto ligeiro, bola na linha de terço, fora de jogo por centímetros) são mais difíceis.
- **Pressão**: ambiente do estádio, derby, importância do jogo, minuto e resultado, atenuados pela resistência à pressão.
- **Cansaço**: a condição física do árbitro ao longo do jogo.

**Tipos de erro**

| Tipo | Exemplo |
|---|---|
| Falta não vista | Um agarrão na zona de cabeça que não é assinalado |
| Falta inventada | Livre por uma carga ombro a ombro legal |
| Cartão da cor errada | Amarelo num lance de azul |
| Fora de jogo mal assinalado | Golo anulado por fora de jogo inexistente |
| Golo mal validado | Golo de pé com a bola em cima da linha de terço (fora da zona de cabeça, válido) anulado; cabeçada direta de canto à baliza alta validada |
| Identidade errada | Cartão mostrado ao jogador errado |

**Taxas de referência** (a calibrar com simulações):

- Decisão inicial errada num lance decisivo: cerca de **1 em cada 4 jogos**.
- Erro decisivo que sobrevive ao VAR: cerca de **1 em cada 20 jogos**.

## VAR

1. **Âmbito**: golos (incluindo o tipo de golo), penáltis, vermelhos diretos e identidade errada. Não revê amarelos nem azuis.
2. **Verificação silenciosa**: o VAR verifica todos os golos e só chama o árbitro quando há um erro claro.
3. **Revisão**: o árbitro vê as imagens no monitor e decide. O cronómetro está parado durante toda a revisão.
4. **O VAR também erra**: raramente, conforme a sua análise de vídeo, a dificuldade do lance e a pressão.
5. **Tecnologia de linha de golo**: na baliza baixa, a tecnologia diz se a bola passou inteira a linha. Não há erro.
6. **Baliza alta**: acima do topo dos postes (7 m) conta o prolongamento imaginário dos postes. É uma decisão de julgamento, sem tecnologia, e por isso fonte de polémica.

## Carreira

1. **Entrada**: curso de arbitragem na associação nacional, a partir dos 18 anos. Só entra quem nunca foi jogador profissional.
2. **Progressão**: Bronze → Silver → Platinum → lista internacional da IRRF.
3. **Avaliação**: depois de cada jogo, um observador automático compara as decisões com a verdade do motor e dá uma nota. A nota acumulada na época decide as subidas e descidas de categoria.
4. **Sem castigo por erro**: um erro grave não deixa o árbitro fora dos jogos. Pesa apenas na nota da época.
5. **Lista internacional**: os melhores de cada país, escolhidos pela IRRF, apitam as competições continentais e as de seleções.
6. **Reforma**: quando a condição física cai abaixo do que a categoria exige, normalmente entre os 45 e os 50 anos.
7. **Depois de arbitrar**: um ex-árbitro pode ocupar cargos nas associações, nas federações e nas entidades, incluindo a presidência (cumpre sempre a regra dos 10 anos sem funções num clube). Pode também ser comentador de arbitragem na TV e nos canais de debate. Nunca pode ser treinador.

## Nomeações

1. **Ligas nacionais**: os árbitros são do próprio país. Um árbitro não apita o mesmo clube mais de 3 vezes por época.
2. **Os melhores nos grandes jogos**: os jogos de maior importância (derbies, jogos do título, playoffs de descida) recebem os árbitros com melhor nota.
3. **Competições internacionais**: os árbitros das associações nacionais apitam os jogos, mas **nunca os jogos que envolvem um clube ou a seleção do seu país**. Isso vale para toda a equipa de arbitragem, incluindo o VAR.

## Corrupção

A corrupção é um tema fora do campo: é rara, é escondida, e quando é descoberta é notícia durante semanas.

1. **Quem corrompe**: dirigentes de clube com propensão para isso (atributo oculto) procuram árbitros com integridade baixa.
2. **Efeito no jogo**: um árbitro corrompido inclina as decisões marginais a favor de quem o corrompeu. O motor regista essas decisões como verdade, mesmo que ninguém saiba.
3. **Descoberta**: os jornais de investigação e as auditorias da IRRF podem descobrir o caso ao longo do tempo. Quanto mais casos, mais fácil descobrir.
4. **Sanções**: o árbitro é suspenso ou irradiado pela IRRF. O clube perde pontos e o caso vai ao Rugball Arbitration Court, que pode irradiar o dirigente e, conforme a gravidade, descer o clube de divisão. Os resultados dos jogos mantêm-se.

## Arbitragem nos media

1. Só se pode afirmar que "o árbitro errou" quando o motor registou um erro objetivo.
2. Nos lances de interpretação, os jornais, os painelistas e os comentadores dão opinião, e é aí que entra a tendenciosidade.
3. Os árbitros quase não falam em público. A associação nacional pode publicar um esclarecimento depois de um caso polémico.

## Decisões em aberto

- [ ] **Peso dos votos na eleição da associação nacional**: proposta de 70% para os árbitros filiados e 30% para a federação nacional, para a arbitragem continuar independente.

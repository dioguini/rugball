# Rugball — Modelo de Jogador

> Versão 1.1 · 2026-11-30 · Parâmetros numéricos em [`config/jogador.json`](../config/jogador.json). Todos os valores são de projeto, a afinar depois de simularmos algumas épocas.

## Princípios

Cada jogador é gerado a partir do corpo: primeiro altura, peso e constituição, depois as capacidades, e por fim a identidade. As capacidades evoluem todos os anos com a idade e o empenho do jogador, e o jogador reforma-se quando o corpo já não aguenta o nível em que joga.

1. **Ordem de geração**: posição → corpo → capacidades → atributos ocultos → identidade.
2. **A posição define o perfil**: cada posição tem uma média por capacidade. Um cabeceador cabeceia bem e é normal no resto.
3. **O corpo ajusta as capacidades físicas**: um jogador mais pesado é mais forte mas mais lento; um mais alto ganha mais bolas no ar.
4. **Escala de 0 a 99**: 50 é um profissional médio da Bronze League; 75 é um titular sólido da Platinum League; 90 ou mais é elite.
5. **O que não se vê também conta**: o empenho, o potencial e a propensão para problemas existem no motor mas nunca aparecem no site.
6. **Realismo**: as curvas de idade, as lesões e a reforma refletem carreiras reais de futebol e de rugby.
7. **Jogadores com vida**: em campo, o jogador reage aos momentos (festeja, protesta, desanima) conforme a personalidade. Isso tem consequências nas Leis, por exemplo no regresso depois de um golo (Lei 7.3).

## Posições

O Rugball tem seis posições, pensadas para um jogo sem guarda-redes em que se marca de cabeça perto da baliza e com o pé de longe. A formação base é 3-2-3-3: 3 guardiões, 2 laterais, 1 médio e 2 pontapeadores, e à frente 1 extremo e 2 cabeceadores.

| Posição | Na formação base | Função | Capacidades-chave | Corpo típico |
|---|---|---|---|---|
| Guardião | 3 | Defende a zona de cabeça e a baliza baixa; como não há guarda-redes, ganha as bolas no ar | Impulsão, cabeceamento defensivo, posicionamento, força | Alto e forte |
| Lateral | 2 | Corre a linha toda, defende os extremos e cruza | Velocidade, resistência, cruzamento, desarme | Médio e leve |
| Médio | 1 | Recupera a bola, liga a defesa ao ataque e também remata de longe | Passe, desarme, resistência, visão, potência de remate | Médio |
| Pontapeador | 2 | Remata de longe à baliza alta, marca os penáltis e os livres | Potência de remate, precisão de pontapé, compostura | Médio, pernas fortes |
| Extremo | 1 | Ganha a linha e cruza para os cabeceamentos | Velocidade, aceleração, drible, cruzamento | Baixo a médio e leve |
| Cabeceador | 2 | Finaliza de cabeça na zona de cabeça | Cabeceamento, impulsão, força, posicionamento | Muito alto |

- **Lançador**: não é uma posição. Cada equipa escolhe quem faz os lançamentos laterais pela capacidade de lançamento.
- **Posições secundárias**: um jogador pode jogar numa segunda posição com uma penalização nas capacidades-chave dessa posição.
- **Plantel**: até 25 jogadores (no máximo 30% estrangeiros), 20 na ficha de jogo, com pelo menos 2 pontapeadores e 2 cabeceadores no plantel.

## Corpo

A altura e o peso são sorteados primeiro, a partir de uma média por posição. Depois puxam as capacidades físicas para cima ou para baixo.

| Posição | Altura média (cm) | Desvio-padrão (cm) | IMC médio (kg/m²) | Peso médio aproximado (kg) |
|---|---|---|---|---|
| Cabeceador | 192 | 5 | 25,0 | 92 |
| Guardião | 188 | 5 | 24,5 | 87 |
| Pontapeador | 181 | 5 | 24,0 | 79 |
| Médio | 180 | 5 | 23,5 | 76 |
| Lateral | 178 | 5 | 23,0 | 73 |
| Extremo | 175 | 5 | 22,5 | 69 |

1. **Sorteio**: altura segundo uma distribuição normal (média e desvio da posição), limitada entre 165 e 206 cm. O IMC segue uma normal com a média da posição e um desvio de 1,2, e o peso é IMC × altura².
2. **Constituição**: leve, atlética ou robusta, conforme o IMC fica abaixo, perto ou acima da média da posição. É o que aparece na ficha do jogador.
3. **Efeito do peso**: por cada ponto de IMC acima da média da posição, força +3, velocidade −2, aceleração −2, agilidade −2 e resistência −1. Abaixo da média, o contrário.
4. **Efeito da altura**: por cada centímetro acima da média da posição, agilidade −0,5 e equilíbrio −0,3.
5. **Altura de contacto no cabeceamento**: altura − 8 cm + salto vertical. O salto vertical é 40 cm + 0,4 × impulsão (60 cm com impulsão 50; cerca de 80 cm com 99).

O ponto 5 decide quem ganha a bola no ar. Um cabeceador de 192 cm com boa impulsão chega à bola a cerca de 2,55 m; um extremo de 175 cm só chega a cerca de 2,47 m com impulsão de elite (99). Num cruzamento disputado entre um cabeceador e um guardião, ganha quem chega mais alto e mais cedo. Como a cabeçada só vale na baliza baixa (Lei 10), o cabeceador tem de ganhar a bola alta e mandá-la para baixo, por baixo da barra.

## Capacidades

Cada jogador tem 21 capacidades visíveis, de 0 a 99, e 3 atributos ocultos. A média de cada capacidade vem do perfil da posição, o corpo ajusta as capacidades físicas e o resto é variação individual.

| Grupo | Capacidade | O que decide no motor |
|---|---|---|
| Física | Velocidade | Velocidade máxima em corrida |
| Física | Aceleração | Os primeiros metros e as mudanças de ritmo |
| Física | Resistência | Quebra de rendimento ao longo do jogo e da época |
| Física | Força | Cargas de ombro e disputas no ar |
| Física | Impulsão | Salto vertical (e, com a altura, a altura de contacto) |
| Física | Agilidade | Rotações e fintas |
| Física | Equilíbrio | Manter-se de pé nas cargas de ombro, na aterragem depois de um salto e em relvado molhado |
| Física | Robustez | Risco de lesão e tempo de recuperação |
| Técnica | Cabeceamento | Precisão e potência da cabeçada |
| Técnica | Potência de remate | Distância máxima útil de um remate à baliza alta |
| Técnica | Precisão de pontapé | Acerto nos remates à baliza alta, penáltis e livres |
| Técnica | Passe | Passes curtos e longos |
| Técnica | Cruzamento | Qualidade das bolas para os cabeceamentos |
| Técnica | Controlo | Receção com pé, peito e coxa |
| Técnica | Drible | Passar por um adversário com a bola |
| Técnica | Desarme | Roubar a bola sem cometer falta (não há placagens) |
| Técnica | Lançamento | Precisão do lançamento lateral |
| Mental | Posicionamento | Estar no sítio certo, a atacar e a defender |
| Mental | Visão | Escolher o passe ou o remate certo |
| Mental | Compostura | Rendimento sob pressão: penáltis, finais, minutos finais |
| Mental | Disciplina | Probabilidade de cometer faltas e de levar cartões |
| Oculto | Potencial | Teto de evolução do jogador |
| Oculto | Empenho | Rapidez com que se aproxima do potencial e com que decai |
| Oculto | Propensão para problemas | Probabilidade de casos fora do campo (multas, suspensões) |


1. **Perfil da posição**: cada posição tem uma média por capacidade, de 70 a 80 nas capacidades-chave e de 45 a 55 nas restantes. A variação individual tem desvio-padrão de 8.
2. **Elite**: cerca de 1 em cada 20 jogadores é elite numa capacidade, com 90 ou mais.
3. **Geracional**: cerca de 1 em cada 200 jogadores é elite em duas capacidades e tem potencial alto.
4. **Global**: a nota global é a média ponderada das capacidades-chave da posição. É a que aparece no site e nas transmissões.

**Tendências de jogo**: além das capacidades, cada jogador tem 2 ou 3 tendências que mostram como gosta de jogar. Por exemplo: procura o cabeceamento, remata de longe, segura a bola, pressiona alto, arrisca o passe vertical ou defende recuado. As tendências dizem quanto o jogador encaixa na tática de cada treinador (ver [Treinadores e Táticas](03-treinadores-e-taticas.md)).

## Carreira

Cada grupo de capacidades tem o seu pico: o físico aos 26 anos, o técnico entre os 28 e os 30, o mental depois dos 32. A carreira acaba quando o físico cai abaixo do que a liga exige, normalmente entre os 33 e os 36.

Curvas de projeto (% do pico de cada jogador, a calibrar com simulações):

| Idade | 18 | 20 | 22 | 24 | 26 | 28 | 30 | 32 | 34 | 36 | 38 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Física | 85 | 91 | 96 | 99 | 100 | 98 | 94 | 88 | 80 | 71 | 62 |
| Técnica | 75 | 83 | 90 | 95 | 98 | 100 | 100 | 98 | 94 | 89 | 83 |
| Mental | 65 | 73 | 81 | 87 | 92 | 96 | 99 | 100 | 100 | 98 | 95 |

**Evolução anual** (no fim de cada época):

1. **Dos 18 aos 23 anos**: cada capacidade sobe até 6 pontos por ano em direção ao potencial. O ritmo depende do empenho e dos minutos jogados.
2. **Pico**: as capacidades seguem as curvas da tabela, com uma variação individual de ±2 pontos por ano.
3. **Empenho**: um empenho alto atrasa o declínio cerca de 2 anos. Um empenho baixo antecipa-o e deixa o jogador longe do potencial.
4. **Lesões graves**: uma rotura de ligamentos pode tirar 3 a 8 pontos permanentes à velocidade, à aceleração e à agilidade.

**Lesões**:

1. **Risco por jogo**: depende da robustez, da fadiga acumulada e da idade.
2. **Tipos**: musculares (as mais frequentes), articulares, ósseas e na cabeça.
3. **Lesões na cabeça**: num desporto de cabeceamentos, são mais frequentes do que no futebol, sobretudo nos cabeceadores e nos guardiões. O jogador sai de jogo de imediato (Lei 3.6), e o departamento médico do clube avalia a gravidade segundo a tabela abaixo.

| Nível | Gravidade | Paragem |
|---|---|---|
| 1 | Ligeira | 1 jogo (mínimo obrigatório para qualquer lesão na cabeça) |
| 2 | Moderada | 2 a 4 jogos |
| 3 | Grave | 1 a 3 meses; o regresso precisa de alta médica |
| 4 | Muito grave | O resto da época |
| 5 | Exclusão | Fim da carreira; o clube paga ao jogador uma pensão de **50% do último salário durante 8 anos** |

A pensão do nível 5 sai do orçamento do clube, que é público. Os casos de nível 4 e 5 são sempre notícia.

**Reforma** (decidida no fim de cada época):

1. **Índice físico**: a média de velocidade, aceleração, resistência, força, impulsão e agilidade.
2. **Reforma obrigatória**: quando o índice físico fica abaixo do mínimo da Bronze League (45).
3. **Reforma voluntária**: a probabilidade sobe com a idade: cerca de 10% aos 33, 35% aos 35, 70% aos 37 e 100% aos 40. Uma lesão grave depois dos 31 anos aumenta-a.
4. **Descida antes da reforma**: um jogador que já não tem nível para a Platinum League pode descer para a Silver ou a Bronze antes de se reformar.
5. **Depois de jogar**: um reformado pode tornar-se treinador, dirigente ou comentador. **Nunca árbitro**: jogador e árbitro são profissões separadas (ver [Árbitros e VAR](06-arbitros-e-var.md)). Para chegar a presidente de uma entidade, continua a valer a regra dos 10 anos sem funções num clube.

## Identidade

A identidade é gerada depois das capacidades e acompanha o jogador em todo o lado: na ficha, nas notícias, nas entrevistas e nas transmissões.

1. **Nacionalidade**: a maioria dos jogadores tem a nacionalidade do país da liga, e os restantes vêm sobretudo de países europeus e dos EUA. A nacionalidade conta para as seleções nacionais.
2. **Nome**: gerado a partir de nomes e apelidos típicos da nacionalidade. O nome completo de um atleta real conhecido nunca pode ser usado.
3. **Data de nascimento e pé preferido**: cerca de 75% destros, 22% canhotos e 3% ambidestros.
4. **Personalidade**: um ou dois traços, por exemplo líder, reservado, extrovertido, temperamental ou profissional. Os traços influenciam o tom das entrevistas, as notícias, a disciplina em campo e a forma de festejar.
5. **Aspeto**: tom de pele, cabelo, barba e traços do rosto, para o modelo visual e a fotografia oficial. O aspeto muda com a idade (cabelos brancos, entradas) e a fotografia é refeita quando o jogador muda de clube.
6. **Biografia**: escrita apenas a partir de factos registados pelo motor (clubes, golos, títulos, lesões). Antes de ser publicada, é conferida automaticamente com esses factos.

## Entrada no desporto e mercado

Todos os jogadores entram no Rugball pela Bronze League e sobem de liga à medida que evoluem. Um clube da Platinum League pode contratar diretamente um jogador das ligas abaixo, porque há sempre um "fora de série" que se destaca.

1. **Draft nacional**: realiza-se uma vez por ano, em **junho**, no fim do ano letivo, para captar os melhores atletas que saem das universidades. É interno a cada país: um clube português só escolhe atletas portugueses. Escolhem os clubes da Bronze League, pela ordem inversa da classificação.
2. **Academias dos clubes**: cada clube pode formar jogadores na sua academia. Um formado num clube da Silver ou da Platinum League começa emprestado a um clube da Bronze League.
3. **Janelas de transferências**: há duas, a de verão (**julho**, entre épocas) e a de inverno (**janeiro**, a meio da época).
4. **Tipos de negócio**:
   - transferência definitiva;
   - empréstimo simples: no fim, o jogador volta ao clube de origem;
   - empréstimo com opção de compra.
5. **Estrangeiros**: no máximo 30% do plantel de cada clube (por exemplo, até 7 jogadores num plantel de 25).
6. **Treinador**: o clube procura jogadores à imagem do seu treinador, e as tendências de jogo pesam nas escolhas do draft e do mercado.

## Decisões

Todas as decisões deste documento estão fechadas (academias, pensão por exclusão, plantel de 25, datas do draft e das janelas).

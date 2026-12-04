# Rugball — Mercado e finanças

> Versão 0.1 · 2026-12-03 · Código em [`packages/world/src/finance.ts`](../packages/world/src/finance.ts) e [`market.ts`](../packages/world/src/market.ts).

## Princípios

1. **Tudo em euros por dentro, na moeda do país por fora**: os valores guardam-se em euros (ECU antes de 1999) e são mostrados na moeda e no câmbio de cada ano (escudos, pesetas, cruzeiros…).
2. **Os preços crescem com o tempo**: receitas, salários e valores sobem cerca de 2,5% ao ano (inflação e crescimento do desporto).
3. **As contas são públicas**: cada clube fecha a época com receitas, despesas, resultado, reservas e rácio salarial; tudo fica guardado para o site.

## Receitas e despesas

| Receitas | Como se calculam |
|---|---|
| Direitos de transmissão | Vendidos em conjunto pela federação: 75% para a Platinum (metade em partes iguais, metade pela classificação), 17% para a Silver e 8% para a Bronze |
| Bilheteira | Em cada jogo em casa: assistência (adeptos, divisão, forma da equipa, derby, limitada pela lotação) × preço do bilhete |
| Quotas de sócios | Sócios × quota anual. A quota depende da economia do país, da divisão e da inflação (cerca de 55 € por ano em Portugal na Platinum em 1990). Os sócios aumentam com títulos (+6%), lugares de pódio (+3%), subidas (+8%) e vitórias continentais (+5%); diminuem com descidas (-8%) e épocas no fundo da tabela (-2%) |
| Patrocínios | Pela dimensão do clube e pela classificação |
| Merchandising | Pelo número de adeptos |
| Prémio da federação | Para o campeão de cada divisão: 2,5% dos direitos de TV na Platinum, 0,6% na Silver e 0,3% na Bronze |
| Prémios da liga | Só para os 5 primeiros de cada divisão (36%, 24%, 17%, 13% e 10% do prémio total): ser campeão dá vantagem. O prémio total é 12% dos direitos de TV na Platinum, 3% na Silver e 1% na Bronze |
| Prémios continentais | Participação, cada vitória e empate nos grupos, 1.º e 2.º lugar do grupo, cada ronda alcançada e o título (ver abaixo) |
| Vendas de jogadores | Transferências |

| Despesas | Como se calculam |
|---|---|
| Salários dos jogadores | Soma dos contratos |
| Equipa técnica e estrutura | 18% dos salários dos jogadores |
| Compras de jogadores | Transferências |
| Academia e departamento médico | 7% a 10% da receita esperada, conforme o investimento do clube |
| Estádio | Manutenção, pela lotação |
| Obras no estádio | Prestação do empréstimo das obras para chegar aos 20 000 lugares (ver abaixo) |
| Pensões por exclusão | 50% do último salário durante 8 anos (lesão na cabeça de nível 5) |
| Multas | Castigos financeiros |

## Estádios

1. **Requisito da Platinum**: um clube da Platinum tem de ter pelo menos 20 000 lugares sentados. Em 1990, todos os clubes da Platinum já cumprem.
2. **Quem sobe constrói**: um clube que sobe à Platinum sem 20 000 lugares faz as obras no defeso. Constrói para a procura que espera (até 32 000 lugares), com o mínimo de 20 000.
3. **Custo**: cerca de 1000 € por lugar em 1990 (mais nos países mais ricos, e sobe com a inflação). A câmara municipal paga metade; o clube paga a outra metade com um empréstimo a 25 anos, a 4%.
4. **Só uma vez**: se o clube descer, o estádio fica. Se voltar a subir, já não precisa de obras. A prestação continua até ao fim do empréstimo.
5. **Mais lugares, mais bilheteira**: a assistência de cada jogo é limitada pela lotação, por isso um estádio maior também dá mais receita, se houver procura.

## Federações nacionais

Cada federação tem contas próprias, fechadas no fim de cada época.

| Receitas | Como se calculam |
|---|---|
| Direitos de transmissão | 5% do valor dos direitos das ligas do país |
| Solidariedade continental | A ERU e a ARC pagam à federação 10% dos prémios que os clubes do país ganham nas provas continentais |
| Prémios da seleção | Mundial, Europeu e Campeonato das Américas: participação, vitórias, empates, ronda alcançada e título (entram nas contas da época seguinte) |
| Patrocínios da seleção | 2% do valor dos direitos das ligas |

| Despesas | Como se calculam |
|---|---|
| Prémios de título | O prémio da federação para o campeão de cada divisão |
| Arbitragem | Apoio à associação de árbitros (1,5% dos direitos) |
| Seleção | Selecionador, estágios e viagens (1,2% dos direitos) |
| Estrutura | 1% dos direitos |

**Prémios das seleções** (em milhões de euros de 1990, a crescer com a inflação; o Europeu paga 60% e o Campeonato das Américas 40% do Mundial):

| Mundial | Valor |
|---|---|
| Participação | 1,0 |
| Cada vitória / empate | 0,25 / 0,1 |
| Quartos de final / meias-finais / final | 0,5 / 1,0 / 1,5 |
| Título | mais 3,0 |

## Regras e castigos

1. **Limite salarial**: os salários não podem passar de 70% das receitas.
2. **Castigos**: quem passa o limite (ou tem dívida acima de 30% das receitas) leva uma multa de 2% das receitas na primeira época; na segunda seguida, proibição de inscrever jogadores; na terceira, perda de 6 pontos na época seguinte.
3. **Falência**: dívida acima de uma época de receitas dá descida administrativa à Bronze; os lugares vagos são ocupados por quem ficou logo atrás dos lugares de subida.
4. **Cláusulas nos contratos**: quem desce de divisão passa a ganhar 40% menos; quem sobe, 15% mais.
5. **Orçamento**: a receita esperada de cada clube é metade do modelo do escalão e metade do que faturou na última época (sem vendas de jogadores), se estava no mesmo escalão. Assim, um clube do fundo da tabela, que ganha menos em bilhetes e patrocínios, não gasta como se fosse um clube do topo.
6. **Margem de segurança**: as receitas variam cerca de 15% de uma época para a outra (posição na tabela, bilhetes, patrocínios). Por isso os clubes planeiam os salários para cerca de 60% da receita esperada, e não para os 70% do limite.
7. **Ajuste salarial no defeso**: um clube acima do limite rescinde com até 3 jogadores (os mais caros para a qualidade que têm) e, se não chegar, negoceia uma redução salarial com todo o plantel.

## Jogadores: valor e salário

- **Valor de mercado**: cresce exponencialmente com a qualidade; sobe com o potencial dos jovens; desce depois dos 29 anos; pontapeadores e cabeceadores valem mais; é maior nos países com mais peso económico.
- **Salário pedido**: paga a qualidade atual (não o potencial), ajustado à dimensão do clube, com um mínimo por divisão.
- **Salário oferecido**: o clube oferece a fatia que lhe cabe numa massa salarial de 56% da receita esperada, repartida pela qualidade do plantel. O jogador aceita renovar a partir de 65% do que pede, e mudar de clube a partir de 80%.
- **Contratos de formação**: quem entra pelo draft ou pela academia ganha o mínimo da divisão.

## Mercado

1. **Janelas**: verão (no defeso, até 3 reforços por clube, 4 para os mais ricos) e inverno (em janeiro, 1 reforço só para quem tem uma posição muito fraca).
2. **Renovações**: no fim do contrato, o clube renova com quem conta para o onze, com os jovens e com quem é barato, desde que caiba no limite salarial; os outros saem a custo zero.
3. **Reforços**: cada clube reforça a posição mais fraca do onze do seu treinador, dentro do orçamento (reservas e personalidade do presidente: ambicioso gasta mais, prudente menos) e do limite salarial. Compra no país, no estrangeiro (sobretudo do mesmo continente, até 30% do plantel) ou entre os livres. Desde 2013 conta também o primeiro suplente de cada posição (lesões, cansaço e castigos), com um alvo 6 pontos abaixo do titular, e nenhum plantel fica com mais de 2 jogadores acima do que precisa numa posição: sai o menos valioso.
4. **Preços**: um clube de divisão superior cobra mais (×1,6); da mesma divisão, ×1,3; um titular custa 25% mais; um clube acima do limite salarial vende 25% mais barato.
5. **Vontade do jogador**: só desce de divisão com um grande aumento ou se o clube dele tiver de vender. Ninguém muda de clube para ganhar menos: quem tem contrato só sai com um aumento de pelo menos 10% (ou se o clube tiver de vender).
6. **Ambição e dinheiro** (desde a janela de inverno de 2002): um clube mais rico do que a mediana da sua divisão quer um onze melhor (mais 6 pontos de nível por cada vez que duplica a receita da mediana, até 12) e, se tiver folga no limite salarial, pode pagar a um reforço o salário que ele pede (até 15% da receita). Assim, os melhores jogadores vão para os clubes e as ligas mais ricas. Até ao verão de 2001, o mercado não tinha esta regra e o nível das ligas era quase igual em todos os países: a era amadora do Rugball.
7. Os clubes da Platinum vão primeiro ao mercado.

## Investidores, crises e gerações de ouro (desde o verão de 2021)

Para o mundo ter emoção dentro do expectável: os clubes ricos continuam a ganhar mais vezes, mas há histórias que mudam o rumo de um clube durante vários anos. São raras, têm uma causa, e o resto segue as regras de sempre (mercado, limite salarial, castigos).

1. **Investidor** (em cada país, cerca de 1 em cada 20 épocas): um empresário, fundo ou grupo industrial, do país ou estrangeiro, compra um clube pequeno ou médio da Platinum ou da Silver (fora dos 4 mais ricos do país).
   - Injeta todos os anos entre metade e a totalidade da receita mediana da Platinum do país, durante 5 a 9 épocas. A academia melhora.
   - Com mais receita, o clube fica mais ambicioso no mercado (mais reforços, salários mais altos) e sobe.
   - Quando o investidor sai (no fim do prazo ou, raramente, de repente), o dinheiro deixa de entrar. Quem gastou à conta dele fica acima do limite salarial e tem de vender.
2. **Crise num grande** (cada um dos 3 clubes mais ricos de cada país, cerca de 1% por época; o dobro com um presidente populista; desde o verão de 2024, no máximo uma crise por verão no mundo inteiro): contas falsificadas ou um presidente que gastou acima das posses.
   - As reservas desaparecem (fica no máximo 10% de uma época de receita).
   - Fica uma dívida de 60% a 100% de uma época de receita, paga em 3 épocas.
   - Os patrocinadores afastam-se (menos 25% a 40% durante 3 épocas).
   - O clube fica proibido de contratar durante uma época e é obrigado a vender: os outros clubes compram-lhe os melhores jogadores mais baratos.
3. **Geração de ouro** (cada clube médio ou pequeno da Platinum ou da Silver, cerca de 3 em cada 1000 épocas, ou seja, 1 a 2 por ano no mundo):
   - A academia forma 4 a 6 talentos de uma vez (18 e 19 anos): um ou dois craques (potencial até 92) e os outros bons jogadores (potencial cerca de 80 a 88).
   - Ficam juntos no clube: não vão emprestados, têm contratos de 3 a 4 anos e ninguém os pode comprar nas 2 primeiras épocas.

Tudo fica registado (`events` no defeso de cada época e no mundo) para o site e para os jornais.

## Prémios das competições continentais

Em euros a preços de 1990 (crescem com o índice de preços). As competições americanas pagam 80% das europeias.

| | Champions Cup | European Trophy |
|---|---|---|
| Participação | 1,5 M | 0,5 M |
| Vitória / empate nos grupos | 0,3 M / 0,1 M | 0,1 M / 0,04 M |
| 1.º / 2.º do grupo | 0,8 M / 0,4 M | 0,25 M / 0,12 M |
| Chegar aos 16-avos / oitavos / quartos / meias / final | — / 1,2 M / 2 M / 3 M / 4 M | 0,3 M / 0,5 M / 0,8 M / 1,2 M / 1,6 M |
| Ganhar a competição | 6 M | 2,5 M |

Intercontinental: 3 M ao vencedor e 1 M ao vencido. Um vencedor da Champions Cup chega a cerca de 18 M€ de prémios, quase uma época inteira de receitas de um clube médio da Platinum: ganhar uma competição continental é o auge de um clube.

## Números (5 épocas em Portugal, 1990-1995)

| | Platinum | Silver | Bronze |
|---|---|---|---|
| Receita média | 18-21 M€ | 3-6,5 M€ | 1-1,7 M€ |
| Salários / receitas | 48-63% | 52-75% | 40-49% |

- 40 a 50 transferências por época; as maiores chegam a 10-13 M€.
- 100 a 160 renovações e 160 a 340 saídas a custo zero por época.
- A Silver é a divisão em risco financeiro, por causa dos clubes que descem da Platinum.

## Por afinar

- [ ] Cerca de 300 saídas a custo zero por época (um quarto dos jogadores), quase todas recontratadas por outros clubes.
- [ ] Empréstimos de jogadores (além dos formados) e empréstimos com opção de compra.

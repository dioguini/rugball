# Rugball — Mercado e finanças

> Versão 0.2 · 2026-12-07 · Código em [`packages/world/src/finance.ts`](../packages/world/src/finance.ts), [`market.ts`](../packages/world/src/market.ts) e [`investments.ts`](../packages/world/src/investments.ts).

## Princípios

1. **Tudo em euros por dentro, na moeda do país por fora**: os valores guardam-se em euros (ECU antes de 1999) e são mostrados na moeda e no câmbio de cada ano (escudos, pesetas, cruzeiros…).
2. **Os preços crescem com o tempo**: receitas, salários e valores sobem cerca de 2,5% ao ano (inflação e crescimento do desporto).
3. **As contas são públicas**: cada clube fecha a época com receitas, despesas, resultado, reservas e rácio salarial; tudo fica guardado para o site.

## Receitas e despesas

| Receitas | Como se calculam |
|---|---|
| Direitos de transmissão | Vendidos em conjunto pela federação: 75% para a Platinum (metade em partes iguais, metade pela classificação), 17% para a Silver e 8% para a Bronze |
| Bilheteira | Em cada jogo em casa: assistência × preço do bilhete. Vão ao estádio sócios (com prioridade nos lugares) e outros adeptos, conforme a divisão, a forma da equipa e o derby; a lotação limita a assistência (ver [Sócios e adeptos](#sócios-e-adeptos)) |
| Quotas de sócios | Cada sócio paga a quota da sua idade: adultos a quota inteira (cerca de 75 € por ano em Portugal na Platinum em 1990), jovens de 15 a 24 anos 60%, crianças 30% e reformados (65 ou mais) 50%. A quota depende da economia do país, da divisão e da inflação. Os sócios entram, desistem e morrem (ver [Sócios e adeptos](#sócios-e-adeptos)) |
| Patrocínios | Contratos de 3 épocas, com valor pelo prestígio desportivo das últimas épocas, mais prémios por objetivos e cláusula de descida (ver [Patrocínios](#patrocínios)) |
| Merchandising | Pelo número de adeptos |
| Prémio da federação | Para o campeão de cada divisão: 2,5% dos direitos de TV na Platinum, 0,6% na Silver e 0,3% na Bronze |
| Prémios da liga | Só para os 5 primeiros de cada divisão (36%, 24%, 17%, 13% e 10% do prémio total): ser campeão dá vantagem. O prémio total é 12% dos direitos de TV na Platinum, 3% na Silver e 1% na Bronze |
| Prémios continentais | Participação, cada vitória e empate nos grupos, 1.º e 2.º lugar do grupo, cada ronda alcançada e o título (ver abaixo) |
| Vendas de jogadores | Transferências |

| Despesas | Como se calculam |
|---|---|
| Salários dos jogadores | Soma dos contratos |
| Equipa técnica e estrutura | O treinador (pela reputação) e o resto da equipa técnica: cerca de 6% da receita esperada para uma equipa média, mais para uma equipa melhor e num clube mais rico |
| Prémios de assinatura | Metade do salário anual numa contratação a custo zero, 15% numa transferência, 20% numa renovação; mais 6% da verba de cada transferência para o empresário |
| Compras de jogadores | Transferências |
| Academia e departamento médico | 7% a 10% da receita esperada, conforme o investimento do clube |
| Estádio | Manutenção, pela lotação e pelo conforto |
| Centro de treinos | Manutenção, pelo nível |
| Obras no estádio | Prestação do empréstimo das obras (para chegar aos 20 000 lugares ou para aumentar um estádio cheio; ver abaixo) |
| Pensões por exclusão | 50% do último salário durante 8 anos (lesão na cabeça de nível 5) |
| Multas | Castigos financeiros |
| Fundação do clube | 1,5% da receita na Platinum, 1% na Silver e 0,5% na Bronze, só com reservas positivas; vai para as causas do calendário (ver [Equipamentos e causas](15-equipamentos.md)) e traz um pouco mais de adeptos |
| Imposto sobre o lucro | 25% do resultado positivo do ano |

As **obras e instalações pagas com as reservas** não entram no resultado (são património): saem da tesouraria no defeso e ficam registadas nas contas da época seguinte (ver [Onde vai o dinheiro](#onde-vai-o-dinheiro)).

## Estádios

1. **Requisito da Platinum**: um clube da Platinum tem de ter pelo menos 20 000 lugares sentados. Em 1990, todos os clubes da Platinum já cumprem.
2. **Quem sobe constrói**: um clube que sobe à Platinum sem 20 000 lugares faz as obras no defeso. Constrói para a procura que espera (até 32 000 lugares), com o mínimo de 20 000.
3. **Custo**: cerca de 1000 € por lugar em 1990 (mais nos países mais ricos, e sobe com a inflação). A câmara municipal paga metade; o clube paga a outra metade com um empréstimo a 25 anos, a 4%.
4. **Só uma vez**: se o clube descer, o estádio fica. Se voltar a subir, já não precisa de obras. A prestação continua até ao fim do empréstimo.
5. **Mais lugares, mais bilheteira**: a assistência de cada jogo é limitada pela lotação, por isso um estádio maior também dá mais receita, se houver procura.
6. **Aumentar um estádio cheio**: um clube que encheu o estádio na época (ocupação média acima de 95%) e tem procura pelo menos 15% acima da lotação pode aumentá-lo no defeso: até 35% mais lugares de cada vez, à medida da procura, no máximo 90 000, e só uma obra em cada 10 anos. A câmara paga um quarto; o clube paga o resto com um empréstimo a 25 anos, só se a prestação (somada a outras obras) couber em 8% da receita esperada e o clube não tiver dívida. Presidentes ambiciosos avançam mais vezes (25% por época), prudentes menos (8%), os outros 15%.

## Onde vai o dinheiro

Na primeira história completa (1990–2026), os clubes guardavam o dinheiro em vez de o gastar: em 2025 a Platinum tinha, a meio, 6 épocas de receita em caixa (até 12 nos países que vendem jogadores, como a Finlândia ou o País de Gales) e gastava só 29% da receita em salários. Agora o dinheiro volta ao jogo por quatro caminhos.

1. **Salários pela riqueza do clube.** O jogador e o empresário sabem quem tem dinheiro:
   - o salário pedido sobe com a receita do clube face a um clube médio da mesma divisão e com as reservas acima de uma época de receita (com o dobro da riqueza, cerca de 30% mais pelo mesmo jogador);
   - se o clube pode oferecer mais do que o jogador pede, o empresário arranca 35% da diferença;
   - a massa salarial que o clube pode pagar é a receita esperada mais 15% por ano das reservas acima de meia época de receita. Um clube que vende bem pode pagar mais, e as reservas vão-se gastando.
2. **Obras e instalações com as reservas.** Cada presidente quer guardar uma reserva (prudente: uma época de receita; populista: meia; ambicioso: 40%) e investe todos os verões parte do excesso (30%, 50% e 60%), em até 3 obras, escolhidas pelo que falta mais:

   | Obra | Efeito | Custo |
   |---|---|---|
   | Ampliação do estádio | Até 30% mais lugares, com o estádio quase sempre cheio e procura acima da lotação (uma obra em cada 8 anos; a câmara paga um quarto) | Pelos lugares |
   | Conforto (5 níveis) | Bancadas cobertas, camarotes, restauração: cada nível sobe o preço médio do bilhete 6% e a manutenção do estádio | Pela lotação, mais caro a cada nível |
   | Centro de treinos | Os jogadores evoluem melhor e declinam mais devagar | Sobe depressa perto do topo |
   | Academia | Mais e melhores jogadores formados | Sobe depressa perto do topo |
   | Equipa técnica | Melhora o lugar mais fraco (adjunto, preparador físico, diagnóstico ou recuperação), e paga mais salários todos os anos | Sobe depressa perto do topo |

   **Preço**: o centro de treinos, a academia e os técnicos custam em função do mercado do país (média geométrica entre a receita do clube e a de um clube típico da Platinum), não só da receita do clube. Um centro de treinos custa mais ou menos o mesmo a toda a gente, por isso só os ricos chegam ao topo.

   **Desgaste**: acima do nível normal da divisão (62 na Platinum, 52 na Silver, 42 na Bronze), o centro de treinos, a academia e a equipa técnica perdem 10% da diferença por época. Manter-se no topo obriga a investir sempre; quem deixa de investir volta ao nível da divisão.
3. **Fundação do clube e imposto sobre o lucro** (ver as despesas acima).
4. **Transferências**: o orçamento para compras continua a ser metade das reservas, mais uma parte da receita conforme o presidente.

**Efeito da equipa técnica no jogo:**
- **Treino** (média do centro de treinos, do adjunto e do preparador físico): com o máximo, os jovens crescem cerca de 20% mais depressa e os veteranos declinam como se tivessem menos 9 meses; com o mínimo, o contrário.
- **Departamento médico** (diagnóstico e recuperação): as lesões duram de 75% (o melhor) a 125% (o pior) do normal. As concussões seguem sempre o protocolo.

## Sócios e adeptos

1. **Os sócios têm idade**: cada clube guarda os sócios por faixas de 5 anos (dos 0 aos 100 ou mais). Todos os anos:
   - **Envelhecem** um ano.
   - **Morrem** alguns, pela idade (tabela de vida europeia, aproximada): quase nenhum até aos 50, cerca de 3% por ano aos 70, 8% aos 80, 19% aos 90.
   - **Desistem** outros: 6% por ano entre os 15 e os 29, 3,5% dos 30 aos 64, 1,5% depois dos 65 e 2% das crianças. Depois de uma descida desistem 80% mais; depois de uma época no fundo da tabela, 30% mais; depois de um título, 40% menos.
   - **Entram** novos: filhos de sócios inscritos à nascença e adeptos que se fazem sócios (crianças inscritas pelos pais e jovens adultos, sobretudo). Entram mais depois de títulos (o dobro), subidas e boas campanhas continentais; menos depois de descidas e durante uma crise.
2. **O estádio trava os sócios**: quantos mais sócios por lugar no estádio, menos adeptos se fazem sócios (não há lugares anuais para todos). Um estádio maior abre a porta a mais sócios.
3. **Sócio n.º 1**: o sócio mais antigo de cada clube tem nome. Quando morre, o número passa para o sócio seguinte. Fica registado para o site e para os jornais.
4. **Adeptos**: cada clube tem uma base de adeptos (a de 1990). O número de adeptos segue o prestígio desportivo do clube, devagar (10% da diferença por época): sobe com anos de sucesso e desce com anos maus, entre metade e o triplo da base. Os adeptos pagam a bilheteira dos não sócios e o merchandising.
5. **Quem vai ao estádio**: em cada jogo, cerca de 30% dos sócios e 6,5% dos outros adeptos querem ir (na Platinum; menos nas outras divisões), mais com a equipa em forma e nos derbies. Os sócios têm prioridade; os outros adeptos ficam com os lugares que sobram.

## Patrocínios

1. **Prestígio desportivo**: cada clube tem um prestígio com memória de cerca de 3 épocas (a última época pesa 40%). Conta a classificação (a Platinum vale muito mais do que a Silver e a Bronze), o título e até onde o clube foi nas provas continentais (a segunda prova vale metade).
2. **Contratos de 3 épocas**: quando um contrato acaba, o novo vale pelo prestígio do clube nesse momento. Pesa sobretudo o prestígio; a dimensão do clube, a economia do país e a divisão também contam. Um clube do fundo da tabela recebe cerca de metade do normal; um campeão que chega longe na Champions Cup, quase o dobro.
3. **Prémios por objetivos**, pagos na própria época: mais 15% do contrato pelo título da Platinum e até mais 30% pela campanha continental (ganhar a Champions Cup).
4. **Cláusula de descida**: quem desce perde 40% do contrato. Quem sobe negoceia logo um contrato novo.
5. **Efeito**: os patrocínios valem cerca de 21% a 23% das receitas na Platinum (antes eram cerca de 13%), 15% na Silver e 15% na Bronze. Um clube pequeno que surpreende ganha dinheiro para se aguentar lá em cima; um grande em má fase só sente a queda quando o contrato acaba.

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

1. **Limite salarial**: os salários não podem passar de 70% das receitas. Na prática, cada clube planeia gastar 56–61% de uma base que é a receita esperada, mais uma parte das reservas, menos 1,25 vezes os compromissos fixos: prestação do estádio, pensões e um quarto da dívida (paga em cerca de 4 anos). A base nunca desce abaixo de 35% da receita. Um clube em dívida pode dispensar até 6 jogadores por defeso para cortar salários (os outros, até 3).
2. **Castigos**: quem passa o limite (ou tem dívida acima de 30% das receitas) leva uma multa de 2% das receitas na primeira época; na segunda seguida, proibição de inscrever jogadores; na terceira, perda de 6 pontos na época seguinte.
3. **Falência**: dívida acima de uma época de receitas dá descida administrativa à Bronze; os lugares vagos são ocupados por quem ficou logo atrás dos lugares de subida. Os credores perdoam parte da dívida: o clube recomeça com uma dívida de 10% da receita e a prestação do estádio a metade.
4. **Cláusulas nos contratos**: quem desce de divisão passa a ganhar 40% menos; quem sobe, 15% mais.
5. **Orçamento**: a receita esperada de cada clube é metade do modelo do escalão e metade do que faturou na última época (sem vendas de jogadores), se estava no mesmo escalão. Assim, um clube do fundo da tabela, que ganha menos em bilhetes e patrocínios, não gasta como se fosse um clube do topo.
6. **Margem de segurança**: as receitas variam cerca de 15% de uma época para a outra (posição na tabela, bilhetes, patrocínios). Por isso os clubes planeiam os salários para cerca de 60% da base salarial (receita esperada mais 15% das reservas acima de meia época), e não para os 70% do limite.
7. **Ajuste salarial no defeso**: um clube acima do limite rescinde com até 3 jogadores (os mais caros para a qualidade que têm) e, se não chegar, negoceia uma redução salarial com todo o plantel.

## Jogadores: valor e salário

- **Valor de mercado**: cresce exponencialmente com a qualidade; sobe com o potencial dos jovens; desce depois dos 29 anos; pontapeadores e cabeceadores valem mais; é maior nos países com mais peso económico.
- **Salário pedido**: paga a qualidade atual (não o potencial), ajustado à riqueza do clube (ver [Onde vai o dinheiro](#onde-vai-o-dinheiro)), com um mínimo por divisão.
- **Salário oferecido**: o clube oferece a fatia que lhe cabe numa massa salarial de 56% da sua base salarial (receita esperada mais 15% das reservas acima de meia época), repartida pela qualidade do plantel. O jogador aceita renovar a partir de 65% do que pede, e mudar de clube a partir de 80%.
- **Salário acordado**: o que o jogador pede, mais 35% da folga até à oferta do clube (o empresário); nunca acima da oferta.
- **Contratos de formação**: quem entra pelo draft ou pela academia ganha o mínimo da divisão.

## Mercado

1. **Janelas**: verão (no defeso, até 3 reforços por clube, 4 para os mais ricos) e inverno (em janeiro, 1 reforço só para quem tem uma posição muito fraca).
2. **Renovações**: no fim do contrato, o clube renova com quem conta para o onze, com os jovens e com quem é barato, desde que caiba no limite salarial; os outros saem a custo zero.
3. **Reforços**: cada clube reforça a posição mais fraca do onze do seu treinador, dentro do orçamento (reservas e personalidade do presidente: ambicioso gasta mais, prudente menos) e do limite salarial. Compra no país, no estrangeiro (sobretudo do mesmo continente, até 30% do plantel) ou entre os livres. Conta também o primeiro suplente de cada posição (lesões, cansaço e castigos), com um alvo 6 pontos abaixo do titular, e nenhum plantel fica com mais de 2 jogadores acima do que precisa numa posição: sai o menos valioso.
4. **Preços**: um clube de divisão superior cobra mais (×1,6); da mesma divisão, ×1,3; um titular custa 25% mais; um clube acima do limite salarial vende 25% mais barato.
5. **Vontade do jogador**: só desce de divisão com um grande aumento ou se o clube dele tiver de vender. Ninguém muda de clube para ganhar menos: quem tem contrato só sai com um aumento de pelo menos 10% (ou se o clube tiver de vender).
6. **Ambição e dinheiro** (desde o verão de 2000): um clube mais rico do que a mediana da sua divisão quer um onze melhor (mais 6 pontos de nível por cada vez que duplica a receita da mediana, até 12) e, se tiver folga no limite salarial, pode pagar a um reforço o salário que ele pede (até 15% da receita). Assim, os melhores jogadores vão para os clubes e as ligas mais ricas. As primeiras 10 épocas (1990/91 a 1999/2000) são a era amadora do Rugball: o mercado não tem esta regra e o nível das ligas é quase igual em todos os países.
7. Os clubes da Platinum vão primeiro ao mercado.

## Investidores, crises e gerações de ouro

Para o mundo ter emoção dentro do expectável: os clubes ricos continuam a ganhar mais vezes, mas há histórias que mudam o rumo de um clube durante vários anos. São raras, têm uma causa, e o resto segue as regras de sempre (mercado, limite salarial, castigos).

1. **Investidor** (em cada país, cerca de 1 em cada 20 épocas): um empresário, fundo ou grupo industrial, do país ou estrangeiro, compra um clube pequeno ou médio da Platinum ou da Silver (fora dos 4 mais ricos do país).
   - Injeta todos os anos entre metade e a totalidade da receita mediana da Platinum do país, durante 5 a 9 épocas. A academia melhora.
   - Com mais receita, o clube fica mais ambicioso no mercado (mais reforços, salários mais altos) e sobe.
   - Quando o investidor sai (no fim do prazo ou, raramente, de repente), o dinheiro deixa de entrar. Quem gastou à conta dele fica acima do limite salarial e tem de vender.
2. **Crise num grande** (cada um dos 3 clubes mais ricos de cada país, cerca de 1% por época; o dobro com um presidente populista; no máximo uma crise por verão no mundo inteiro): contas falsificadas ou um presidente que gastou acima das posses.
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

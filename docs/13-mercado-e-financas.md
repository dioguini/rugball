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
| Quotas de sócios | Sócios × quota anual |
| Patrocínios | Pela dimensão do clube e pela classificação |
| Merchandising | Pelo número de adeptos |
| Prémios | Pela classificação na Platinum; prémio extra ao campeão |
| Vendas de jogadores | Transferências |

| Despesas | Como se calculam |
|---|---|
| Salários dos jogadores | Soma dos contratos |
| Equipa técnica e estrutura | 18% dos salários dos jogadores |
| Compras de jogadores | Transferências |
| Academia e departamento médico | Pelo investimento (qualidade) |
| Estádio | Pela lotação |
| Pensões por exclusão | 50% do último salário durante 8 anos (lesão na cabeça de nível 5) |
| Multas | Castigos financeiros |

## Regras e castigos

1. **Limite salarial**: os salários não podem passar de 70% das receitas.
2. **Castigos**: quem passa o limite (ou tem dívida acima de 30% das receitas) leva uma multa de 2% das receitas na primeira época; na segunda seguida, proibição de inscrever jogadores; na terceira, perda de 6 pontos na época seguinte.
3. **Falência**: dívida acima de uma época de receitas dá descida administrativa à Bronze; os lugares vagos são ocupados por quem ficou logo atrás dos lugares de subida.
4. **Cláusulas nos contratos**: quem desce de divisão passa a ganhar 40% menos; quem sobe, 15% mais.
5. **Ajuste salarial no defeso**: um clube acima do limite rescinde com até 3 jogadores (os mais caros para a qualidade que têm) e, se não chegar, negoceia uma redução salarial com todo o plantel.

## Jogadores: valor e salário

- **Valor de mercado**: cresce exponencialmente com a qualidade; sobe com o potencial dos jovens; desce depois dos 29 anos; pontapeadores e cabeceadores valem mais; é maior nos países com mais peso económico.
- **Salário**: paga a qualidade atual (não o potencial), ajustado à dimensão do clube, com um mínimo por divisão.
- **Contratos de formação**: quem entra pelo draft ou pela academia ganha o mínimo da divisão.

## Mercado

1. **Janelas**: verão (no defeso, até 3 reforços por clube) e inverno (em janeiro, 1 reforço só para quem tem uma posição muito fraca).
2. **Renovações**: no fim do contrato, o clube renova com quem conta para o onze, com os jovens e com quem é barato, desde que caiba no limite salarial; os outros saem a custo zero.
3. **Reforços**: cada clube reforça a posição mais fraca do onze do seu treinador, dentro do orçamento (reservas e personalidade do presidente: ambicioso gasta mais, prudente menos) e do limite salarial. Compra no país, no estrangeiro (sobretudo do mesmo continente, até 30% do plantel) ou entre os livres.
4. **Preços**: um clube de divisão superior cobra mais (×1,6); da mesma divisão, ×1,3; um titular custa 25% mais; um clube acima do limite salarial vende 25% mais barato.
5. **Vontade do jogador**: só desce de divisão com um grande aumento ou se o clube dele tiver de vender.
6. Os clubes da Platinum vão primeiro ao mercado.

## Números (5 épocas em Portugal, 1990-1995)

| | Platinum | Silver | Bronze |
|---|---|---|---|
| Receita média | 18-21 M€ | 3-6,5 M€ | 1-1,7 M€ |
| Salários / receitas | 48-63% | 52-75% | 40-49% |

- 40 a 50 transferências por época; as maiores chegam a 10-13 M€.
- 100 a 160 renovações e 160 a 340 saídas a custo zero por época.
- A Silver é a divisão em risco financeiro, por causa dos clubes que descem da Platinum.

## Por afinar

- [ ] Os salários sobem um pouco mais depressa do que as receitas: o número de clubes com redução salarial negociada cresce de 9 para cerca de 25 ao fim de 5 épocas.
- [ ] Empréstimos de jogadores (além dos formados) e empréstimos com opção de compra.

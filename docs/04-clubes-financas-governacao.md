# Rugball — Clubes, Finanças e Governação

> Versão 1.1 · 2026-11-30 · Formatos de competição em [`config/competicoes.json`](../config/competicoes.json).

## Estrutura do desporto

O Rugball tem seis entidades globais, uma federação por país e três ligas em cada país. A World Rugball Federation administra o desporto; o Rugball Laws Board, à parte, define as Leis do Jogo; a International Rugball Referees Federation, independente dos clubes, forma e nomeia os árbitros; o Rugball Arbitration Court julga os casos graves.

```
 ┌──────────────────┐  ┌────────────────────────────┐  ┌──────────────────┐  ┌────────────────────────┐
 │ Academy School   │  │ World Rugball Federation   │  │ Rugball Laws     │  │ Intl. Rugball Referees │
 │ (RIAS)           │  │ administra o desporto e    │  │ Board            │  │ Federation (IRRF)      │
 │ forma treinadores│  │ organiza o Mundial         │  │ define as Leis   │  │ forma e nomeia árbitros│
 └────────┬─────────┘  └──────┬──────────────┬──────┘  └────────┬─────────┘  └───────────┬────────────┘
          ┆                   │              │                  ┆                        │
          ┆       ┌───────────┴───┐    ┌─────┴─────────────┐    ┆           ┌────────────┴───────────┐
          ┆       │ European      │    │ American Rugball  │    ┆           │ Associações nacionais  │
          ┆       │ Rugball Union │    │ Confederation     │    ┆           │ de árbitros (1/país)   │
          ┆       └───────┬───────┘    └─────┬─────────────┘    ┆           └────────────┬───────────┘
          ┆               │                  │                  ┆                        ┆ árbitros
          ┆       ┌───────┴──────────────────┴───────┐          ┆                        ┆
          ┆       │ Federações nacionais (1/país)    │          ┆                        ┆
          ┆       └───────────────┬──────────────────┘          ┆                        ┆
          ┆       ┌───────────────┴──────────────────┐          ┆                        ┆
          ┆       │ Platinum ⇄ Silver ⇄ Bronze League │◄┄┄┄┄┄┄┄┄┄┘ Leis do Jogo ┄┄┄┄┄┄┄┄┄┄┄┘
          ┆       └───────────────┬──────────────────┘
          ┆       ┌───────────────┴──────────────────┐
          └┄┄┄┄┄┄►│ Clubes                           │
     treinadores  │ presidente eleito · plantel ·    │
                  │ treinador · academia · orçamento │
                  └──────────────────────────────────┘
```

| Entidade | Papel |
|---|---|
| World Rugball Federation (WRF) | Administra o desporto, organiza o Mundial e o Intercontinental e gere a Academy School |
| Rugball Laws Board (RLB) | Define e altera as Leis do Jogo; é independente das competições |
| International Rugball Referees Federation (IRRF) | Forma, avalia e nomeia os árbitros; é independente dos clubes; tem uma associação de árbitros em cada país (ver [Árbitros e VAR](06-arbitros-e-var.md)) |
| Rugball Arbitration Court (RAC) | Tribunal arbitral independente de todas as outras entidades. Julga os casos graves (corrupção, falências fraudulentas) e os recursos das decisões disciplinares; pode tirar pontos, descer clubes de divisão e irradiar pessoas |
| European Rugball Union (ERU) | Organiza a Champions Cup, o European Trophy e o Europeu de seleções |
| American Rugball Confederation (ARC) | Organiza a Americas Cup, o Americas Trophy e o Campeonato das Américas |
| Federação nacional (uma por país) | Organiza a Platinum, a Silver e a Bronze League, o draft nacional e a seleção; vende os direitos de transmissão |

**Países fundadores**: o Rugball começou em 1990 com 18 países, 12 na Europa e 6 nas Américas, cada um com a sua federação, as suas três ligas e a sua moeda.

| País | Entidade continental | Moeda |
|---|---|---|
| EUA | ARC | Dólar americano (USD) |
| Canadá | ARC | Dólar canadiano (CAD) |
| México | ARC | Peso mexicano (MXN) |
| Brasil | ARC | Real (BRL) |
| Argentina | ARC | Peso argentino (ARS) |
| Paraguai | ARC | Guarani (PYG) |
| Portugal | ERU | Euro (EUR) |
| Espanha | ERU | Euro (EUR) |
| França | ERU | Euro (EUR) |
| Itália | ERU | Euro (EUR) |
| Alemanha | ERU | Euro (EUR) |
| Finlândia | ERU | Euro (EUR) |
| Inglaterra | ERU | Libra (GBP) |
| Escócia | ERU | Libra (GBP) |
| País de Gales | ERU | Libra (GBP) |
| Noruega | ERU | Coroa norueguesa (NOK) |
| Suécia | ERU | Coroa sueca (SEK) |
| Dinamarca | ERU | Coroa dinamarquesa (DKK) |

Com 52 clubes por país, o Rugball tem 936 clubes. A Inglaterra, a Escócia e o País de Gales têm federações, ligas e seleções próprias, como no futebol. As comparações entre países (por exemplo, o ranking de orçamentos) usam a taxa de câmbio de cada época.

## Presidentes e eleições

Todas as entidades e todos os clubes elegem o seu presidente por voto, em mandatos de 4 anos. Para presidir a uma entidade, o candidato tem de vir do próprio desporto e estar há mais de 10 anos sem qualquer função ligada a um clube.

| Quem elege | Quem vota | Mandato |
|---|---|---|
| Presidente da World Rugball Federation | As federações nacionais, um voto cada | 4 anos, no máximo 2 seguidos |
| Presidente da European Rugball Union | As federações nacionais europeias | 4 anos, no máximo 2 seguidos |
| Presidente da American Rugball Confederation | As federações nacionais americanas | 4 anos, no máximo 2 seguidos |
| Presidente do Rugball Laws Board | O conselho do Board (4 membros da WRF, 2 da ERU e 2 da ARC) | 4 anos, no máximo 2 seguidos |
| Presidente da International Rugball Referees Federation | As associações nacionais de árbitros, um voto cada | 4 anos, no máximo 2 seguidos |
| Presidente de uma associação nacional de árbitros | Os árbitros filiados (70% dos votos) e a federação nacional do país (30%) | 4 anos, no máximo 2 seguidos |
| Presidente do Rugball Arbitration Court | As federações nacionais, um voto cada; os juízes não podem ter tido funções em clubes nos 10 anos anteriores | 4 anos, no máximo 2 seguidos |
| Presidente de uma federação nacional | Os clubes do país: 3 votos por clube da Platinum, 2 da Silver e 1 da Bronze | 4 anos, no máximo 2 seguidos |
| Presidente de um clube | Os sócios do clube | 4 anos, sem limite de mandatos |

1. **Quem pode presidir a uma entidade**: só quem veio do desporto (ex-jogador, ex-treinador, ex-árbitro ou ex-dirigente). Ninguém de fora do Rugball pode ser candidato.
2. **Regra dos 10 anos**: o candidato tem de estar há mais de 10 anos sem qualquer função num clube. Na prática, os candidatos têm quase sempre mais de 45 anos. Os ex-árbitros nunca tiveram funções em clubes, por isso cumprem esta regra.
3. **Eleições escalonadas**: as entidades não vão a votos no mesmo ano, para haver sempre uma eleição a acompanhar.
4. **Campanha**: cada candidato tem um programa (por exemplo, mais dinheiro para as ligas Bronze, mais publicidade, regras mais apertadas nas finanças), apoios e polémicas. As eleições são tema forte nos jornais e nos debates.
5. **Presidentes de clube**: qualquer sócio pode ser candidato. A personalidade do presidente (ambicioso, prudente, populista) decide quanto gasta, quanto aguenta um treinador em maus resultados e como fala com a imprensa.

#### Presidentes que ajustam a política

A personalidade dá o ponto de partida (o ambicioso gasta mais no mercado e em obras, o prudente guarda mais). Depois, em cada defeso, o presidente ajusta um multiplicador do orçamento, de 0,6 a 1,6, que vale para o mercado, as obras com reservas e as ampliações do estádio (ver `packages/world/src/adapt.ts`):

| O que vê | Reação |
|---|---|
| Contas apertadas (menos de 0,2 épocas de receita em caixa, prejuízo acima de 10% ou castigo) | Gasta menos (−0,15) |
| Dinheiro parado (acima de 1,6 épocas de receita para o prudente, 1 para o populista, 0,9 para o ambicioso) | Gasta mais (+0,1) |
| Um rival da mesma divisão a gastar o dobro em transferências, sem resultados que o justifiquem | Gasta mais (+0,05 prudente, +0,1 os outros) |
| Adeptos insatisfeitos (época bem abaixo do esperado ou sócios a cair mais de 3%) | Gasta mais (+0,12 populista, +0,08 ambicioso, +0,04 prudente) |

Sem nada disto, o multiplicador volta aos poucos ao normal (perde 20% da diferença por ano). Um presidente novo começa no normal.

**Copiar os rivais**: ao escolher onde investir as reservas, um clube dá mais peso ao que os três primeiros da sua liga têm a mais (centro de treinos, academia, equipa técnica, conforto do estádio).

#### Como as eleições funcionam no motor

1. **Fundadores**: os presidentes de 1990 cumprem um primeiro mandato até 1994. As primeiras eleições são em 1994.
2. **Calendário**: cada cargo vota de 4 em 4 anos, em anos diferentes. WRF e Rugball Arbitration Court em 1994, 1998...; Rugball Laws Board em 1995...; European Rugball Union em 1996...; American Rugball Confederation e International Rugball Referees Federation em 1997... As federações, as associações de árbitros e os clubes de cada país repartem-se pelos 4 anos do ciclo, por isso há eleições todos os anos.
3. **Candidatos às entidades**: ex-jogadores reformados, ex-dirigentes de clubes e ex-treinadores sem clube, todos há mais de 10 anos fora. O presidente em funções recandidata-se se ainda só tiver 1 mandato.
4. **Exceção dos fundadores**: enquanto não houver 2 candidatos elegíveis (nos primeiros anos ninguém tem 10 anos fora), concorrem pessoas vindas de outros desportos. Fica registado em cada eleição.
5. **Votos nas entidades e federações**: cada eleitor vota no candidato com mais apelo para si. Contam o facto de ser o presidente em funções, o percurso (os ex-dirigentes têm um pouco mais de apelo) e o programa: os clubes da Bronze preferem quem promete mais dinheiro para a Bronze, os da Platinum quem promete mais receitas, os árbitros quem promete mais transparência na arbitragem. A campanha (debates, apoios, polémicas) mexe com todos os eleitores ao mesmo tempo.
6. **Votos nos clubes**: o presidente em funções tem vantagem, maior quando a última época correu bem e nula ou negativa quando correu mal. Votam entre 25% e 60% dos sócios. Cerca de 1 em cada 3 eleições muda de presidente.
7. **Registo**: cada eleição guarda os candidatos, o percurso, o programa e os votos de cada um, para os jornais e o site.

## Clubes

Cada clube é uma organização completa: tem presidente eleito, sócios, estádio, equipa técnica, departamento médico, academia e um orçamento público.

| Elemento | O que inclui |
|---|---|
| Identidade | Nome, cidade, país, ano de fundação, cores, símbolo, alcunha |
| Estádio | Nome, lugares sentados, coberto ou ao ar livre (com a meteorologia real da cidade, ver [Meteorologia](07-meteorologia.md)). Na Platinum, pelo menos 20 000 lugares (ver [Mercado e finanças](13-mercado-e-financas.md)) |
| Direção | Presidente, vice-presidentes, diretor desportivo |
| Equipa técnica | Treinador principal, adjuntos, preparador físico |
| Departamento médico | Avalia as lesões (incluindo as da cabeça); a qualidade depende do investimento |
| Academia | Forma jogadores; a qualidade depende do investimento e da região |
| Plantel | Até 25 jogadores, no máximo 30% estrangeiros |
| Sócios e adeptos | Número de sócios (votam e pagam quotas) e dimensão dos adeptos (bilheteira, merchandising) |
| Rivalidades | Derbies locais e rivalidades históricas, com mais cobertura e mais tensão |

1. **Dimensão**: cada clube tem uma dimensão (pequeno, médio ou grande) que depende da cidade, dos sócios e da história. Um clube grande pode estar na Silver League, mas tende a subir.
2. **História**: os clubes não começam do zero. A história é jogada pelo motor desde a fundação do Rugball, em 1990 (épocas, títulos, ídolos e presidentes) e depois fixada como história oficial.
3. **Nomes**: os nomes dos clubes são inventados e nunca copiam clubes reais de futebol ou de rugby.
4. **Ambiente no estádio**: os grandes lances têm grandes reações, em campo e nas bancadas. O ambiente depende da assistência, da importância do jogo e da rivalidade, e pesa na pressão sobre o árbitro e sobre os jogadores visitantes.

## Finanças públicas

As finanças dos clubes, das federações e das entidades são públicas: o orçamento de cada época e as contas de fecho podem ser consultados no site. Um clube que gasta mais do que pode é castigado.

| Receitas | Despesas |
|---|---|
| Direitos de transmissão (sobretudo na Platinum League) | Salários dos jogadores |
| Bilheteira | Salários da equipa técnica e da estrutura |
| Patrocínios e publicidade nos blocos dos jogos | Transferências e comissões |
| Quotas de sócios | Academia e departamento médico |
| Merchandising | Estádio (manutenção e obras) |
| Prémios das competições | Pensões por exclusão (lesões na cabeça de nível 5) |
| Vendas de jogadores | Multas |

1. **Direitos de transmissão**: são vendidos em conjunto por cada federação. A maior parte vai para a Platinum League, e uma parte fixa é distribuída pela Silver e pela Bronze como solidariedade.
2. **Limite salarial**: os salários do plantel não podem passar de 70% das receitas do clube.
3. **Castigos**: um clube que não cumpra o limite ou que tenha dívidas em atraso leva primeiro uma multa, depois proibição de inscrever jogadores e, por fim, perda de pontos. Uma falência dá descida administrativa à Bronze League.
4. **Corrupção**: um clube cujo dirigente corrompeu um árbitro perde pontos e o caso vai ao Rugball Arbitration Court. Conforme a gravidade, o clube pode descer de divisão. Os resultados dos jogos mantêm-se.
5. **O que é publicado**: orçamento no início da época, contas no fim, massa salarial, salário de cada jogador e de cada treinador, valor de cada transferência e dívida. Os valores são tema para os jornalistas e para os programas de debate. Também são publicadas as contas das federações, das entidades e da IRRF, incluindo os salários dos presidentes e dos árbitros.
6. **Federações e entidades**: recebem uma parte dos direitos de transmissão e das receitas das competições, e pagam a arbitragem (taxas pagas à associação nacional de árbitros, que paga aos árbitros), as seleções, a Academy School e o apoio às ligas Bronze.
7. **Patrocinadores**: as marcas que patrocinam clubes, competições e blocos publicitários são inventadas. Nunca se usam empresas ou marcas reais.

## Competições

Em cada país há três ligas, com subidas e descidas todas as épocas. Por cima delas há as competições continentais de clubes e as competições de seleções.

### Ligas nacionais

| Liga | Clubes | Formato | Sobem | Descem |
|---|---|---|---|---|
| Platinum League | 16 | Duas voltas (30 jornadas). **É campeão quem tiver mais pontos no fim** | — | Os 2 últimos; o 14.º joga o playoff de descida com o 3.º da Silver |
| Silver League | 16 | Duas voltas (30 jornadas) | Os 2 primeiros; o 3.º joga o playoff de descida | Os 3 últimos |
| Bronze League | 20 | Duas voltas (38 jornadas) | Os 3 primeiros | Não desce (é a liga de entrada) |

1. **Pontos**: vitória 3, empate 1, derrota 0.
2. **Desempate na classificação**, por esta ordem: confronto direto (pontos, depois diferença de golos entre os empatados), diferença de golos, golos marcados, fair-play (menos cartões) e sorteio.
3. **Playoff de descida** (14.º da Platinum contra 3.º da Silver): duas mãos, a segunda em casa do clube da Platinum. Com o agregado empatado no fim da segunda mão, há prolongamento e, se preciso, série de penáltis.

### Competições continentais de clubes

1. **Rugball Champions Cup** (Europa): o 1.º e o 2.º de cada uma das 12 Platinum League europeias, ou seja, 24 clubes. Seis grupos de 4; os 2 primeiros de cada grupo e os 4 melhores terceiros (16 clubes) passam à eliminação direta.
2. **Rugball European Trophy** (Europa): do 3.º ao 5.º de cada Platinum League europeia e o campeão de cada Silver League europeia, ou seja, 48 clubes. Doze grupos de 4; os 2 primeiros de cada grupo e os 8 melhores terceiros (32 clubes) passam à eliminação direta.
3. **Rugball Americas Cup**: o 1.º e o 2.º de cada uma das 6 Platinum League americanas, ou seja, 12 clubes. Três grupos de 4; os 2 primeiros de cada grupo e os 2 melhores terceiros (8 clubes) passam à eliminação direta.
4. **Rugball Americas Trophy**: do 3.º ao 5.º de cada Platinum League americana e o campeão de cada Silver League americana, ou seja, 24 clubes. Seis grupos de 4; os 2 primeiros de cada grupo e os 4 melhores terceiros (16 clubes) passam à eliminação direta.
5. **Rugball Intercontinental**: um jogo único, em campo neutro, entre o vencedor da Champions Cup e o da Americas Cup.

**Formato**: grupos a duas voltas (6 jornadas); eliminatórias a duas mãos; final em jogo único, em campo neutro. Os melhores terceiros comparam-se por pontos, diferença de golos, golos marcados, fair-play e sorteio.

**Qualificação e calendário**: pela classificação final da época anterior (a primeira edição é em 1991/92). Sorteio por potes, pela força dos clubes, evitando clubes do mesmo país no mesmo grupo. Grupos às quartas-feiras entre setembro e novembro; eliminatórias de fevereiro a abril; finais em maio; Intercontinental no fim da época.

**Prémios**: participação, vitórias e empates nos grupos, posição no grupo, cada ronda alcançada e o título (ver [Mercado e finanças](13-mercado-e-financas.md)).

### Seleções nacionais

1. **Mundial de Rugball**: de 4 em 4 anos, organizado pela World Rugball Federation, com as 18 seleções. Três grupos de 6 (uma volta); os 2 primeiros de cada grupo e os 2 melhores terceiros passam aos quartos de final.
2. **Europeu**: de 4 em 4 anos, dois anos depois de cada Mundial, com as 12 seleções europeias. Três grupos de 4; os 2 primeiros de cada grupo e os 2 melhores terceiros passam aos quartos de final.
3. **Campeonato das Américas**: nos mesmos anos do Europeu, com as 6 seleções americanas. Liga a uma volta (5 jornadas) e final entre o 1.º e o 2.º.
4. **Anfitriões**: o país anfitrião roda entre os membros de cada competição.
5. **Convocatórias**: só jogadores com a nacionalidade do país, escolhidos pelo selecionador.
6. **Calendário**: em junho, no fim da época. O primeiro Europeu e o primeiro Campeonato das Américas são em 1992; o primeiro Mundial em 1994.
7. **Selecionador**: o treinador do país com mais reputação que esteja sem clube. Fica no cargo enquanto não tiver clube.
8. **Convocados**: 20 jogadores: os 11 melhores de cada posição para a formação do selecionador e 9 suplentes (2 guardiões, 2 médios, 2 cabeceadores e um de cada uma das outras posições). Os lesionados graves ficam de fora.
9. **Grupos**: o anfitrião é cabeça de série; as outras seleções são distribuídas por potes de força e sorteadas.
10. **Eliminatórias**: jogo único; em caso de empate, desempate por penáltis. Os árbitros nunca são do país de nenhuma das duas seleções. O tempo é o de junho na cidade principal do anfitrião.

### Calendário da época

1. **Agosto a maio**: ligas nacionais e competições continentais.
2. **Janeiro**: janela de transferências de inverno.
3. **Junho**: fim do ano letivo e draft nacional; nos anos com Mundial ou Europeu, a fase final.
4. **Julho**: janela de transferências de verão e pré-época.
5. **Horário nobre**: cada país joga a sua jornada ao longo da semana, no horário local, e o jogo grande de cada país fica para as 20h de sábado ou domingo. No site oficial há um stream por liga, e quem entra escolhe que jogo quer ver.

### Dias de festa

Em certos dias, uma jornada inteira joga-se no mesmo dia, de manhã à noite, com os jogos da Platinum League em horários seguidos para que todos possam ser vistos em direto, e o jogo grande às 20h.

1. **Natal (25 de dezembro) e Ano Novo (1 de janeiro)**: jornada completa nas três ligas, nos 18 países. Em Inglaterra, na Escócia e no País de Gales há também jornada completa a 26 de dezembro (Boxing Day).
2. **Dia nacional de cada país**:

| País | Dia | Na época? |
|---|---|---|
| Portugal | 10 de junho | Não |
| Espanha | 12 de outubro | Sim |
| França | 14 de julho | Não |
| Itália | 2 de junho | Não |
| Alemanha | 3 de outubro | Sim |
| Finlândia | 6 de dezembro | Sim |
| Inglaterra | 23 de abril (São Jorge) | Sim |
| Escócia | 30 de novembro (Santo André) | Sim |
| País de Gales | 1 de março (São David) | Sim |
| Noruega | 17 de maio | Sim |
| Suécia | 6 de junho | Não |
| Dinamarca | 5 de junho | Não |
| EUA | 4 de julho (e Thanksgiving, 4.ª quinta-feira de novembro) | Não (Thanksgiving: sim) |
| Canadá | 1 de julho (e Thanksgiving, 2.ª segunda-feira de outubro) | Não (Thanksgiving: sim) |
| México | 16 de setembro | Sim |
| Brasil | 7 de setembro | Sim |
| Argentina | 25 de maio | Sim |
| Paraguai | 15 de maio | Sim |

3. **Dia nacional dentro da época**: a jornada dessa semana joga-se toda nesse dia.
4. **Dia nacional fora da época** (Portugal, França, Itália, Suécia, Dinamarca, EUA, Canadá): o dia de festa passa para o **1.º domingo de abril**, com jornada completa.

## Decisões

Todas as decisões deste documento estão fechadas.

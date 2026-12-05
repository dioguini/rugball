# Rugball — Especificações

| N.º | Documento | Conteúdo |
|---|---|---|
| 01 | [Leis do Jogo](01-leis-do-jogo.md) | As 18 Leis, parâmetros do motor |
| 02 | [Modelo de Jogador](02-modelo-de-jogador.md) | Posições, corpo, capacidades, carreira, mercado |
| 03 | [Treinadores e Táticas](03-treinadores-e-taticas.md) | Percurso, perfil, estilos de jogo, equipa técnica |
| 04 | [Clubes, Finanças e Governação](04-clubes-financas-governacao.md) | Entidades, eleições, clubes, finanças, competições, calendário |
| 05 | [Comunicação Social e Transmissões](05-comunicacao-social-e-transmissoes.md) | Jornais, debate, analistas, transmissões, línguas |
| 06 | [Árbitros e VAR](06-arbitros-e-var.md) | IRRF, perfil, modelo de erro, VAR, carreira, corrupção |
| 07 | [Meteorologia](07-meteorologia.md) | Dados reais, história desde 1990, efeitos no jogo |
| 08 | [Site e Transmissão](08-site-e-transmissao.md) | O que o site mostra, o direto |
| 09 | [Arquitetura técnica](09-arquitetura.md) | Stack, módulos, motor, autonomia, fases |
| 10 | [Motor de jogo e calibração](10-motor-e-calibracao.md) | O que o motor faz, números atuais, o que falta afinar |
| 11 | [Geração do mundo](11-geracao-do-mundo.md) | Países, cidades, clubes, plantéis, treinadores e árbitros de 1990 |
| 12 | [Épocas e história](12-epocas-e-historia.md) | Calendário, ligas, playoff, disciplina, lesões, evolução, draft, defeso |
| 13 | [Mercado e finanças](13-mercado-e-financas.md) | Receitas, despesas, limite salarial, castigos, estádios, federações, valores, salários, transferências |
| 14 | [Prémios anuais](14-premios.md) | Prémios globais (Platinum) e nacionais, nota dos jogos, júri |
| 15 | [Equipamentos e causas](15-equipamentos.md) | Principal, secundário e de causa; patrocinadores; regra contra confusões; dias das causas |

Parâmetros numéricos para o motor: [`config/`](../config).

## Registo de decisões

### 2026-12-05 (2.ª ronda)

- Cada clube tem 3 equipamentos (principal, secundário e de causa), com o patrocinador no peito. As equipas e a arbitragem nunca se confundem, também para daltónicos.
- Causas sem política: cancro, racismo, paz, fome e saúde masculina. Na semana de cada uma, joga-se com o equipamento de causa e a mensagem no peito. A política é proibida no mundo do Rugball.
- Protótipo do direto em 3D no browser (three.js): estádio à medida da lotação, adeptos pela assistência, jogadores animados com os equipamentos, câmaras de TV, atrás da baliza, tática e livre, câmara da zona de suspensão, chuva e neve.
- Próximas ideias, para a próxima corrida da história: agentes que se adaptam (treinadores, presidentes, clubes) e dinheiro parado nos clubes (ver [Arquitetura](09-arquitetura.md#para-a-próxima-corrida-da-história)).

### 2026-12-05

- Sócios por idades: envelhecem, morrem, desistem (mais depois de épocas más) e entram (filhos de sócios e adeptos, mais depois de títulos e subidas). A quota depende da idade. Cada clube tem um sócio n.º 1 com nome.
- Adeptos seguem o prestígio desportivo do clube, em vez de crescerem sem limite. Os sócios têm prioridade nos lugares do estádio e um estádio pequeno trava a entrada de sócios.
- Estádios cheios podem ser aumentados, se as contas o permitirem.
- Patrocínios pelo desempenho: contratos de 3 épocas com valor pelo prestígio das últimas épocas, prémios por objetivos e cláusula de descida.
- A história completa recomeça de 1990 com todas as regras desde o início.

### 2026-12-03 (4.ª ronda)

- Prémios anuais globais (só as ligas Platinum, em conjunto) e nacionais (cada liga): melhor jogador, melhor defesa na linha de golo, golo mais bonito, golo ou defesa mais importante, melhor treinador, melhor gestão financeira e futuro talento. Votam jornalistas (50%) e federações (50%).
- Sócios pagam quotas anuais; o número de sócios cresce com os títulos e as subidas e cai com as descidas.
- Platinum exige 20 000 lugares sentados: quem sobe sem eles faz as obras (metade paga pela câmara, o resto com um empréstimo a 25 anos); se descer, o estádio fica.
- Prémio da federação para o campeão de cada divisão, além dos prémios da liga e das provas continentais.
- Federações com contas próprias: direitos de TV, solidariedade continental pelos clubes nas provas europeias e americanas, prémios e patrocínios da seleção.
- A história completa recomeça de 1990 com estas regras.

### 2026-12-03 (3.ª ronda)

- Calibração com clubes do mundo gerado: 4,9 golos por jogo na Platinum, 3,8 na Silver, 3,0 na Bronze.
- Seleções: Europeu e Campeonato das Américas desde 1992, Mundial desde 1994. Selecionador é o treinador do país com mais reputação sem clube.
- Eleições desde 1994, com mandatos escalonados, regra dos 10 anos e exceção dos fundadores enquanto não houver candidatos elegíveis. Nos clubes, cerca de 1 em cada 3 eleições muda de presidente.
- Finanças afinadas com uma história de teste (4 países, 1990-1994): academia e departamento médico custam 7% a 10% das receitas; o orçamento usa metade do que o clube faturou na época anterior; os clubes planeiam salários para cerca de 60% das receitas. Resultado: nenhuma falência e cerca de 8% dos clubes castigados por época.
- Limite de 7 estrangeiros também quando se completa o plantel com jogadores livres.

### 2026-12-03 (2.ª ronda)

- Buzina aos 15:00 de cada parte; a parte acaba na primeira bola parada a seguir (a regra do rugby, que o Rugball já tinha).
- Prémios da liga só para os 5 primeiros de cada divisão; o campeão leva a maior parte.
- Competições continentais com prémios por participação, vitórias, empates, posição no grupo, rondas e título; Intercontinental.
- Salários oferecidos pela capacidade do clube (o jogador aceita a partir de 65% do que pede ao renovar e 80% ao mudar).

### 2026-12-03

- Mercado de transferências (verão e inverno), renovações, jogadores livres.
- Finanças públicas por clube e por época, limite salarial de 70%, multa, proibição de inscrever, perda de pontos e falência.
- Cláusulas de descida (-40%) e de subida (+15%) nos salários; contratos de formação com o salário mínimo.

### 2026-12-02 (4.ª ronda)

- Potência de remate passa a capacidade-chave dos médios.
- Formações com mais especialistas: Equilíbrio 3-2-1-2-1-2, Canhão 2-2-2-2-1-2, Carrossel 2-2-2-1-2-2, Cofre 3-2-2-2-1-1, Muralha 4-2-1-2-1-1 (Bombardeiro mantém 2-2-1-1-3-2).

### 2026-12-02 (3.ª ronda)

- Vermelho: 1 jogo de castigo. Amarelos: 5 acumulados dão 1 jogo.
- Golos mais espalhados: cruzamentos para o colega mais solto, extremos e médios a entrar na área, e guardiões de linha (2 ou 3 defesas altos na linha de golo) como estratégia defensiva.

### 2026-12-02 (2.ª ronda)

- Presidentes fundadores (1990-1994): pessoas inventadas, vindas de outros desportos (exceção à regra).
- Taxas de câmbio históricas, com as moedas anteriores ao euro e as mudanças de moeda no Brasil, na Argentina e no México.
- Motor da época: calendário com dias de festa, ligas, playoff de descida, disciplina, lesões, evolução, reformas, academias, draft e defeso.

### 2026-12-02

- Modo rápido: motor 2,3 vezes mais rápido e jogos em paralelo. Calibração passa a ser feita com 1000 jogos.
- Geração do mundo de 1990: 936 clubes com nomes inventados em cidades reais, 23 400 jogadores, 936 treinadores, 2 520 árbitros.

- Aceite o equilíbrio de cerca de 2 golos de cabeça por cada golo de pé.
- Menos vermelhos, sem mudar as Leis: os jogadores com cartão defendem com mais cuidado e os treinadores substituem os que arriscam a expulsão. Alvo: cerca de 0,2 por jogo.

### 2026-12-01 (fase 2, 3.ª ronda)

- Linha de terço a 40 m da linha de golo (zona de cabeça de 40 × 68 m) e barra a 2,20 m, para haver menos golos. A largura da baliza não muda.

### 2026-12-01 (fase 2, 2.ª ronda)

- Partes de 15 minutos de tempo útil.
- Festejos: até 1 minuto para festejar e regressar ao meio-campo (cerca de 98% dos golos cumprem); o pontapé de saída é dado logo que todos estejam prontos.
- Alvos de arbitragem mantêm-se para jogos de 30 minutos: 1 erro decisivo em cada 4 jogos antes do VAR, 1 em cada 20 depois.
- Menos golos: primeiro com defesas mais realistas, sem mudar as Leis.

### 2026-12-01 (fase 2)

- O árbitro, os dois assistentes e o 4.º árbitro são corpos no relvado, como os jogadores; o que veem depende de onde estão.

### 2026-12-01

- A cabeçada só vale na baliza baixa; por cima da barra é pontapé de baliza. Regra de ouro: cabeça em baixo, pé em cima.
- Equilíbrio passa a ser a 21.ª capacidade visível (grupo físico).
- Associação nacional de árbitros: votos 70% árbitros, 30% federação.
- Rugball Arbitration Court aprovado.

### 2026-11-30 (2.ª ronda)

- Desvio involuntário num defensor: conta o toque do atacante. Toque que dá a entender intenção: autogolo.
- Remate com o pé na zona de cabeça: nunca é golo, sem qualquer sanção.
- Autogolo com a mão: sem sanção.
- Falta que provoca concussão: vermelho com força excessiva, azul com imprudência.
- Publicidade só no intervalo.
- Dia nacional fora da época passa para o 1.º domingo de abril. Inglaterra, Escócia e País de Gales jogam a 25 e a 26 de dezembro.
- Rede social própria no site; no Reddit, um subreddit do Rugball com bots identificados por país (Platinum League).
- Línguas: PT-PT, PT-BR, ES (Espanha), ES (América Latina) e galês; guarani fica de fora.
- Associação nacional de árbitros: presidente eleito pelos árbitros e pela federação nacional.
- Corrupção: o clube perde pontos e vai ao Rugball Arbitration Court (nova entidade), que pode descê-lo de divisão.
- Ex-árbitros podem ser comentadores, nunca treinadores.
- Adiamento de jogos em tempo extremo.

### 2026-11-30

- Não há playoff para o título: é campeão quem tiver mais pontos. A Champions Cup recebe o 1.º e o 2.º.
- Pontos 3-1-0; desempate por confronto direto, diferença de golos, golos marcados, fair-play e sorteio.
- Playoff de descida a duas mãos, a segunda em casa do clube da Platinum.
- Continentais: grupos a duas voltas, eliminatórias a duas mãos, final em jogo único em campo neutro.
- Formatos do Mundial, do Europeu e do Campeonato das Américas.
- Autogolo válido com qualquer parte do corpo, incluindo a mão.
- Concussão: substituição normal se houver disponível; se não, a equipa fica com menos um.
- Festejo e regresso depois de um golo: 10 segundos; quem ultrapassar leva amarelo.
- O cronómetro para imediatamente sempre que a bola deixa de estar em jogo.
- Dois azuis no mesmo jogo dão vermelho. O pontapé de saída pode ir à baliza alta. Postes de 7 m.
- Árbitros: International Rugball Referees Federation, com associações nacionais; independentes dos clubes; nunca apitam jogos do seu país nas competições internacionais; um erro grave não afasta o árbitro; VAR em todas as ligas.
- Jogador e árbitro são profissões separadas.
- Meteorologia real, incluindo a história desde 1990.
- Academias, pensão de 50% durante 8 anos, plantel de 25, draft em junho, janelas em julho e janeiro.
- Curso de treinador de 3 anos; equipa técnica com capacidades próprias.
- Jornais: 5 a 10 por país. Site em todas as línguas dos países com competições.
- Dias de festa: Natal, Ano Novo e dia nacional de cada país.
- Stack: TypeScript, PostgreSQL, Next.js. Direto em 2D, desenhado no browser.

### 2026-11-18 a 2026-11-23

- Versões iniciais dos documentos 01 a 05.

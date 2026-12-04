# Rugball — Épocas e história

> Versão 0.1 · 2026-12-02 · Código em [`packages/world`](../packages/world). Comando: `pnpm historia --ate <ano> [--paises PT,ES] [--semente rugball-1990]`. Guarda o estado em `data/<semente>/` e retoma de onde parou.

## O que uma época já tem

1. **Calendário**: as três ligas de cada país a duas voltas (30, 30 e 38 jornadas), uma jornada por semana a partir do primeiro sábado de agosto. Os dias de festa entram no calendário: Natal e Ano Novo com jornada completa, 26 de dezembro também nos países britânicos, o dia nacional (ou o 1.º domingo de abril quando calha fora da época) e o Thanksgiving nos EUA e no Canadá.
2. **Jogos**: cada jogo é simulado pelo motor completo, com o onze escolhido pelo treinador conforme o estilo, sem os castigados e os lesionados, e com árbitros da categoria da liga.
3. **Classificação**: 3-1-0 e os desempates aprovados (confronto direto, diferença de golos, golos marcados, fair-play, sorteio).
4. **Playoff de descida**: 14.º da Platinum contra 3.º da Silver, a duas mãos, a segunda em casa do clube da Platinum, com prolongamento e penáltis se o agregado ficar empatado.
5. **Subidas e descidas** conforme o documento de Clubes.
6. **Disciplina**: o vermelho (direto, por segundo amarelo ou por segundo azul) dá 1 jogo de castigo; 3 azuis acumulados dão 1 jogo; 5 amarelos acumulados dão 1 jogo.
7. **Lesões**: as lesões musculares param 1 a 6 jogos; as lesões na cabeça seguem a tabela de 5 níveis do Modelo de Jogador, e o nível 5 acaba a carreira. As lesões longas passam para a época seguinte.

## Fim de época

1. **Evolução**: até aos 23 anos os jogadores crescem em direção ao potencial (mais depressa com empenho alto e sendo titulares); depois seguem as curvas de idade do físico, do técnico e do mental. Um empenho alto atrasa o declínio cerca de 2 anos.
2. **Reformas**: obrigatória com o índice físico abaixo de 45; voluntária com probabilidade crescente a partir dos 32 anos; e por lesão na cabeça de nível 5.
3. **Academias**: cada clube forma 0 a 2 jogadores por ano, conforme a qualidade da academia; raramente, uma geração de ouro (desde 2021). Os formados num clube da Silver ou da Platinum começam emprestados a um clube da Bronze por uma época.
4. **Draft nacional**: 40 atletas universitários por país; escolhem os clubes da Bronze, pela ordem inversa da classificação, em até 6 rondas.
5. **Plantéis**: ficam sempre com 25 jogadores e pelo menos 2 pontapeadores e 2 cabeceadores. Quem sobra fica livre no seu país; quem falta é contratado entre os livres (ou é gerado um jogador livre).
6. **Treinadores** (antes do mercado de verão, para o plantel ser montado para quem o vai treinar):
   - a reputação sobe e desce com os resultados; os treinadores com mais de 60 anos reformam-se aos poucos;
   - despedimentos: metade das vezes para quem desce, um quarto para os quatro últimos e cerca de metade para quem fica muito abaixo do que a receita do clube fazia esperar (um clube rico a meio da tabela despede mais do que um pequeno no mesmo lugar);
   - mercado de treinadores (desde o verão de 2013): os clubes escolhem por ordem de divisão e de riqueza, pela reputação, entre os treinadores livres (até 4 anos sem clube e com menos de 63 anos), três estreantes e, na Platinum e na Silver, os treinadores com sucesso de clubes com menos de dois terços da sua receita. Quem perde o treinador vai ao mercado a seguir. Antes de 2013 o substituto era sempre um estreante;
   - os estreantes escolhem mais vezes os estilos que deram resultado na época anterior, por isso a tática do Rugball evolui com o tempo.
7. **Mercado e finanças**: contas da época, castigos, investidores e crises (desde 2021), renovações, janela de verão e ajuste salarial (ver [Mercado e finanças](13-mercado-e-financas.md)).
8. **Orçamentos**: a receita esperada na nova divisão, na moeda e no câmbio do ano seguinte (escudos, pesetas, marcos, cruzeiros e australes nos anos 90).

## Duração da história completa

- Uma época com os 18 países tem cerca de 15 500 jogos.
- Com 4 núcleos, uma época leva cerca de 40 minutos; a história de 1990 a 2026 (36 épocas) leva cerca de 24 horas.
- Numa máquina de 16 núcleos fica em cerca de 6 horas. O comando retoma onde parou, por isso pode correr por partes.

## Depois de cada época

1. Contas dos clubes e das federações, obras nos estádios de quem sobe e evolução dos sócios.
2. Prémios anuais (ver [Prémios anuais](14-premios.md)).
3. Em junho, os torneios de seleções do ano (ver [Clubes, Finanças e Governação](04-clubes-financas-governacao.md)); os prémios das seleções vão para as federações.
4. Depois, as eleições do ano: entidades, federações, associações de árbitros e um quarto dos clubes.
5. Tudo fica guardado no ficheiro da época (`data/<semente>/epocas/<ano>.json`) e no palmarés do mundo.

## O que ainda falta

- Meteorologia real histórica (por agora o tempo é plausível para a latitude e o mês).

## Golos e melhores marcadores

Os golos foram espalhados de três formas: os cruzamentos procuram o colega mais solto (não sempre o mesmo cabeceador); o extremo do lado contrário e um médio entram na área nos cruzamentos; e as equipas defensivas alinham 2 ou 3 guardiões de linha (ver [Treinadores e Táticas](03-treinadores-e-taticas.md)).

Depois, mais duas mudanças: a potência de remate passou a ser capacidade-chave dos médios (mais jogadores conseguem rematar de 40 m), e todos os estilos jogam com 2 pontapeadores ou 2 cabeceadores (ver [Treinadores e Táticas](03-treinadores-e-taticas.md)).

Resultado numa época: os melhores marcadores passaram de 80-105 golos para cerca de 45-62 em 30 jogos, conforme o mundo gerado. Os golos dividem-se agora por cerca de 40-50% de pontapeadores, 40-50% de cabeceadores e 10% de médios e extremos.

## Decisões em aberto

Nenhuma de momento.

# Rugball — Meteorologia

> Versão 1.0 · 2026-11-30 · Os efeitos no jogo são valores de projeto, a calibrar com simulações.

## Princípios

1. **Tempo real**: cada jogo ao ar livre tem o tempo que fez (ou que vai fazer) na cidade do estádio, à hora do jogo.
2. **A história também**: os jogos da história simulada desde 1990 usam o tempo real registado nesse dia e a essa hora, a partir dos arquivos meteorológicos públicos.
3. **Estádio coberto**: anula a meteorologia. O jogo é sempre em condições neutras.
4. **O tempo é um facto**: fica registado com o jogo e pode ser citado nas crónicas ("um jogo com vento de 40 km/h").

## Fontes de dados

| Uso | Fonte | Notas |
|---|---|---|
| História (1990 até ontem) | Reanálise climática ERA5, através do arquivo histórico da Open-Meteo | Dados horários desde 1940, para qualquer coordenada |
| Jogos futuros | Previsão da Open-Meteo para a hora do jogo | O jogo é simulado antes de ser transmitido; usa-se a previsão mais recente no momento da simulação, e é esse o tempo oficial do jogo |
| Falha ou buraco nos dados | Gerador estatístico | Sorteia valores a partir das médias e da variabilidade dessa cidade nesse mês, calculadas com os dados históricos |

Os dados da Open-Meteo são publicados sob licença CC BY 4.0, o que obriga a creditar a fonte no site.

## Variáveis

| Variável | Unidade |
|---|---|
| Temperatura | °C |
| Humidade relativa | % |
| Precipitação | mm/h |
| Velocidade do vento (a 10 m) | km/h |
| Rajadas | km/h |
| Direção do vento | graus |

## Efeitos no jogo

| Condição | Efeito no motor |
|---|---|
| **Vento** | Desvia e trava (ou empurra) a bola longa. É decisivo nos remates de longe à baliza alta e nos cruzamentos. A direção conta face ao sentido de ataque, por isso o efeito muda quando as equipas trocam de campo |
| **Chuva** | Bola mais pesada e escorregadia: pior controlo, drible e precisão de passe; mais escorregadelas, sobretudo nos jogadores com pouco equilíbrio; ressaltos mais rápidos no relvado |
| **Calor** (acima de cerca de 28 °C) | Fadiga mais rápida, sobretudo com humidade alta |
| **Frio** (abaixo de cerca de 0 °C) | Mais risco de lesões musculares |

1. **Escolha do lado**: com vento forte, ganhar a pedra, papel ou tesoura (Lei 8) vale mais. Um capitão pode preferir o lado a favor do vento na segunda parte.
2. **Táticas**: um treinador com boa leitura de jogo ajusta-se ao tempo. Com vento contra, menos remates de longe; com chuva, mais jogo aéreo.
3. **Adiamento**: em tempo extremo (tempestade, neve que cubra as linhas, vento acima de cerca de 90 km/h), o árbitro adia o jogo. O jogo é remarcado pela federação.

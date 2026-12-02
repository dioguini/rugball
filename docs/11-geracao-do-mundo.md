# Rugball — Geração do mundo (1990)

> Versão 0.1 · 2026-12-02 · Código em [`packages/world`](../packages/world). Comando: `pnpm mundo [semente]` (escreve `data/world-1990.json`, que não vai para o repositório: gera-se sempre igual a partir da semente).

## O que é gerado

| Elemento | Quantidade | Como |
|---|---|---|
| Países | 18 | Os fundadores, com moeda, língua, fuso horário, dia nacional e 12 a 18 cidades reais (com coordenadas, para a meteorologia) |
| Clubes | 936 (52 por país) | Distribuídos pelas cidades em proporção à população (no máximo 8 por cidade); clubes da mesma cidade são rivais (derby) |
| Jogadores | 23 400 (25 por clube) | Pelo [Modelo de Jogador](02-modelo-de-jogador.md): 5 guardiões, 4 laterais, 5 médios, 3 pontapeadores, 4 extremos, 4 cabeceadores; 18 a 35 anos; atributos ocultos, tendências e aspeto |
| Treinadores | 936 | Um por clube, com estilo de jogo (o Equilíbrio é o mais comum), capacidades e reputação |
| Árbitros | 2 520 (140 por país) | 40 árbitros, 80 assistentes e 20 videoárbitros por associação nacional, com categorias Platinum, Silver e Bronze; integridade oculta |
| Presidentes | 979 | Um por clube, por federação, por associação de árbitros e por entidade |
| Entidades | 7 | WRF, RLB, IRRF, RAC, ERU, ARC e RIAS |

## Regras aplicadas e conferidas automaticamente

- 52 clubes por país: 16 na Platinum, 16 na Silver e 20 na Bronze.
- Plantéis de 25, com pelo menos 2 pontapeadores e 2 cabeceadores, e no máximo 30% de estrangeiros.
- Todos os jogadores têm 18 anos ou mais.
- **Nomes de clubes inventados**: um tipo de clube da língua do país (Clube, Unión Deportiva, SV, FC, IF…) com um nome de lugar inventado (Pedra Alta, Rabenfeld, Kestrelgate…). Nunca usam o nome de uma cidade nem palavras de clubes reais conhecidos; o gerador confere as duas coisas.
- **Nomes de pessoas** a partir de nomes e apelidos típicos da cultura de cada nacionalidade (no Canadá, um quarto em francês), sem os apelidos mais comuns e com uma lista de nomes de atletas reais proibidos.
- Os estrangeiros vêm sobretudo do mesmo continente e dos EUA.

## Escolhas para 1990

- **Dimensão do clube**: em cada país, os 6 clubes com mais potencial (cidade maior, mais sorte) são grandes, os 16 seguintes médios e os outros 30 pequenos.
- **Divisões da primeira época**: os 16 maiores começam na Platinum, os 16 seguintes na Silver, os restantes na Bronze.
- **Orçamentos** em euros e na moeda local (taxa aproximada atual), em função da divisão, da dimensão e do peso económico do Rugball no país. Cerca de 55% vai para salários (o limite é 70%).
- **Estádios**: capacidade pela dimensão; 10% cobertos.
- Todos os clubes são fundados em 1990.

## Decisões em aberto

- [ ] **Presidentes fundadores**: a regra diz que só quem veio do desporto pode presidir a uma entidade, mas em 1990 ninguém vinha do Rugball. Proposta: os primeiros presidentes (1990-1994) são uma exceção, vindos de outros desportos.
- [ ] **Taxas de câmbio**: estão fixas nos valores atuais. Na história, devem variar por época?

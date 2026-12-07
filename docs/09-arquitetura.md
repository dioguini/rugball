# Rugball — Arquitetura técnica

> Versão 1.0 · 2026-11-30 · Documento técnico. As regras do desporto e do mundo estão nos documentos 01 a 08.

## Objetivo

Um sistema 100% autónomo que rege, controla, simula e mantém o mundo do Rugball, e que o mostra num site com diretos.

## Princípios técnicos

1. **Determinismo**: toda a simulação usa geradores aleatórios com semente. O mesmo jogo, com a mesma semente e os mesmos dados de entrada, dá sempre o mesmo resultado. Isto permite repetir, auditar e corrigir.
2. **Registo de factos como fonte única de verdade**: tudo o que acontece (golos, lesões, transferências, eleições, erros de arbitragem, contas) é gravado como facto imutável. Os textos, o site e as transmissões só leem factos.
3. **Simular antes, revelar depois**: cada jogo é simulado antes da hora marcada; o direto é a revelação sincronizada desse registo.
4. **Parâmetros fora do código**: os valores do desporto vivem em `config/*.json`, para serem afinados sem mexer no motor.
5. **Custos controlados**: tudo funciona sem serviços pagos. Os textos têm uma versão por modelos (templates); o modelo de linguagem e a síntese de voz são camadas opcionais, com um teto de gasto mensal configurável.
6. **Conferência automática**: todo o texto gerado cita os factos em que se baseia e é validado contra eles antes de ser publicado.

## Stack

| Peça | Escolha | Porquê |
|---|---|---|
| Linguagem | TypeScript em todo o projeto | O mesmo motor corre no servidor e no browser (direto) |
| Monorepo | pnpm workspaces | Pacotes separados, partilha de tipos |
| Base de dados | PostgreSQL | Relacional, robusta, boa para histórico e finanças |
| Site | Next.js | Páginas rápidas, várias línguas, atualização no fim dos jogos |
| Direto | Canvas 2D no browser, dados por WebSocket ou SSE | Barato e escalável |
| Testes | Vitest | Rápido, nativo em TypeScript |

## Módulos

```
rugball/
├── config/              parâmetros do desporto (JSON)
├── docs/                especificações (este diretório)
├── packages/
│   ├── engine/          motor de jogo: física da bola em 3D, movimento dos jogadores,
│   │                    decisões, árbitro digital (Leis 1–18), meteorologia; sem I/O
│   ├── world/           geração do mundo, épocas, competições, mercado, finanças,
│   │                    eleições, carreiras, história desde 1990
│   ├── db/              esquema e acesso ao PostgreSQL
│   └── media/           notícias, crónicas, narração; templates + modelo de linguagem opcional;
│                        validação contra factos
└── apps/
    ├── orchestrator/    relógio do mundo: calendário, tarefas agendadas, recuperação de falhas
    └── web/             site e visualizador do direto
```

## Motor de jogo

1. **Passo de simulação**: 10 vezes por segundo de jogo. O visualizador interpola para 60 imagens por segundo.
2. **Bola em 3D**: posição e altura, com efeito do vento, da chuva e do ressalto. A altura decide entre baliza baixa e alta.
3. **Jogadores**: movimento com aceleração, velocidade máxima, rotação e fadiga, a partir do corpo e das capacidades.
4. **Árbitro digital**: avalia cada lance contra as Leis, conhece a verdade e gera a perceção imperfeita do árbitro (ver [Árbitros e VAR](06-arbitros-e-var.md)).
5. **Dois modos**:
   - **Completo**: grava as posições de todos os jogadores e da bola, para o direto e os resumos.
   - **Rápido**: só grava os eventos, para simular a história desde 1990 (cerca de 500 mil jogos).
6. **Calibração**: milhares de jogos simulados para afinar golos por jogo, divisão entre baliza baixa e alta, cartões, lesões e erros de arbitragem.

## Orquestrador (autonomia)

O relógio do mundo dispara tarefas conforme o calendário:

| Quando | Tarefa |
|---|---|
| Diariamente | Recuperação de lesões, notícias, mercado (nas janelas), meteorologia |
| Antes de cada jogo | Escolha do onze, nomeação dos árbitros, previsão meteorológica, simulação |
| Durante o jogo | Revelação sincronizada |
| Depois de cada jogo | Classificações, castigos, notas dos árbitros, crónicas, resumos |
| Fim da época | Subidas e descidas, evolução, reformas, draft, contas, prémios |
| Por calendário | Eleições, janelas de transferências, competições de seleções |

Cada tarefa é idempotente: se falhar, pode ser repetida sem duplicar factos.

## Fases

1. Especificações e parâmetros no repositório. **Feito.**
2. Motor de jogo, árbitros em campo e visualizador 2D; calibração. **Feito** (ver [Motor e calibração](10-motor-e-calibracao.md)); a afinação continua.
3. Geração do mundo e história desde 1990. **Em curso**: o mundo de 1990 está feito (ver [Geração do mundo](11-geracao-do-mundo.md)); a história completa está a ser jogada.
4. Época completa: competições, mercado, finanças, eleições. **Feito** em modo de história (ver [Épocas](12-epocas-e-historia.md) e [Mercado](13-mercado-e-financas.md)).
5. Base de dados (PostgreSQL) com a história e orquestrador: o mundo passa a correr sozinho, dia a dia, a partir da época atual.
6. Site em todas as línguas, com direto.
7. Media (textos e voz), redes sociais e operação autónoma.

## Para a próxima corrida da história

Ideias aprovadas que mudam o mundo desde 1990 e por isso entram todas juntas, antes de voltar a jogar a história completa:

1. **Agentes que se adaptam** (feito, a testar; ver [Treinadores que aprendem](03-treinadores-e-taticas.md#treinadores-que-aprendem) e [Presidentes que ajustam a política](04-clubes-financas-governacao.md#presidentes-que-ajustam-a-política)):
   - treinadores guardam que estilos e táticas lhes correram bem e tendem a repeti-los, com teimosia e erros conforme a adaptabilidade; podem surgir modas táticas e antídotos;
   - presidentes ajustam o orçamento ao que veem: dinheiro parado, rivais a gastar, adeptos insatisfeitos;
   - clubes copiam o que dá certo aos rivais, por exemplo investir na academia.
2. **Dinheiro parado** (feito, a testar): salários pela riqueza do clube, reservas que pagam salários e obras, equipa técnica com efeito no jogo, fundação e imposto sobre o lucro (ver [Mercado e finanças](13-mercado-e-financas.md#onde-vai-o-dinheiro)).
3. **Teto do potencial** (feito): acima de 84 o potencial aproxima-se dos 92 aos poucos.
4. **Medir de novo** contra os alvos: receita↔classificação 0,60 a 0,75, 3 a 6 campeões diferentes por década nas ligas grandes, vencedores continentais de ligas pequenas.

## Decisões em aberto

- [ ] **Alojamento e orçamento mensal**: por decidir. Até lá, nada depende de serviços pagos.

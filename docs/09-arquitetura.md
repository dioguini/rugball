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
3. Geração do mundo e história desde 1990. **Feito**: o mundo de 1990 (ver [Geração do mundo](11-geracao-do-mundo.md)) e a história completa até 2026, guardada em `historia/rugball-1990/` (estado final, resumos de cada época e crónica).
4. Época completa: competições, mercado, finanças, eleições. **Feito** em modo de história (ver [Épocas](12-epocas-e-historia.md) e [Mercado](13-mercado-e-financas.md)).
5. Base de dados (PostgreSQL) com a história e orquestrador: o mundo passa a correr sozinho, dia a dia, a partir da época atual.
6. Site em todas as línguas, com direto.
7. Media (textos e voz), redes sociais e operação autónoma.

## Última corrida da história (quarta, dezembro de 2026)

Entraram todas juntas: agentes que se adaptam (ver [Treinadores que aprendem](03-treinadores-e-taticas.md#treinadores-que-aprendem) e [Presidentes que ajustam a política](04-clubes-financas-governacao.md#presidentes-que-ajustam-a-política)), dinheiro que se gasta em vez de se acumular (ver [Onde vai o dinheiro](13-mercado-e-financas.md#onde-vai-o-dinheiro)), dívida e estádio no limite salarial, falência com perdão parcial da dívida e teto suave do potencial.

Medida contra os alvos: receita↔classificação de 0,67 a 0,73; 3 a 8 campeões diferentes por década na Europa; vencedores continentais de ligas pequenas; reservas da Platinum perto de 0,75 épocas de receita; salários a 50% da receita; 4 falências em 36 anos.

Características aceites tal como estão: as ligas das Américas são mais dominadas por um clube (Ribeira Serena ganhou 18 títulos no Brasil) e, entre países, o dinheiro não compra plantéis muito melhores, por isso a Champions Cup é muito aberta.

## Decisões em aberto

- [ ] **Alojamento e orçamento mensal**: por decidir. Até lá, nada depende de serviços pagos.

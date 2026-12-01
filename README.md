# Rugball

Um desporto novo, com as suas próprias Leis e o seu próprio governo, num mundo virtual simulado, regido e mantido de forma 100% autónoma. Os jogos são transmitidos em direto num site.

O Rugball joga-se com os pés e a cabeça, com uma bola redonda, numa baliza dupla: em baixo a baliza de futebol, em cima a de rugby. Cabeça em baixo, pé em cima: a cabeça só marca na baliza baixa; o pé só marca de longe, na baliza alta.

- Especificações: [`docs/`](docs/README.md)
- Parâmetros do motor: [`config/`](config)

Estado: fase 1 (especificações) concluída; fase 2 (motor de jogo e visualizador 2D) em curso.

```bash
pnpm install
pnpm test          # testes das Leis e do motor
pnpm sim 100       # calibração: 100 jogos simulados
pnpm replay derby-da-serra && (cd apps/viewer && python3 -m http.server)   # ver um jogo em http://localhost:8000
```

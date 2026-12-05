# Rugball — Site e Transmissão

> Versão 1.0 · 2026-11-30

## Princípios

1. **O site é a casa do Rugball**: resultados, classificações, fichas, finanças, notícias e diretos. As redes sociais vêm depois.
2. **Tudo vem do motor**: o site só mostra o que está registado na simulação.
3. **Em todas as línguas**: o site está em 13 línguas, as dos países com competições (ver [Comunicação Social](05-comunicacao-social-e-transmissoes.md#línguas)).
4. **Na hora de quem vê**: todos os horários aparecem no fuso horário do visitante.
5. **Vivo**: as páginas atualizam-se sozinhas quando um jogo acaba (resultado, classificação, estatísticas), sem ser preciso recarregar.
6. **Rápido**: páginas leves que carregam depressa, também em telemóvel.

## O que o site mostra

| Área | Conteúdo |
|---|---|
| Diretos | Um stream por liga Platinum; quem entra escolhe o jogo |
| Jogos | Resultado, golos por tipo (baixa ou alta, cabeça ou pé), cartões, estatísticas, meteorologia, árbitros, resumo |
| Classificações | As três ligas de cada país, competições continentais e de seleções |
| Jogadores | Ficha com corpo, capacidades visíveis, nota global, carreira, lesões, biografia |
| Treinadores | Ficha com capacidades visíveis, estilo, reputação, carreira |
| Árbitros | Ficha com nota da época, jogos apitados, erros registados |
| Clubes | Identidade, estádio, plantel, direção, história, orçamento e contas |
| Finanças | Orçamentos e contas de clubes, federações e entidades; ranking de orçamentos com a taxa de câmbio da época |
| Governação | Presidentes, eleições, programas dos candidatos |
| Notícias e debate | Jornais, colunas e vídeos dos canais de debate |
| História | Todas as épocas desde 1990, títulos e recordes |

## O direto

1. **Simulado antes, revelado ao vivo**: o jogo é simulado antes da hora, mas o site só revela cada momento quando ele "acontece". Todos os visitantes veem o mesmo momento ao mesmo tempo, pelo relógio do servidor.
2. **Desenhado no browser**: o browser de quem vê desenha o jogo a partir das posições dos jogadores e da bola. Não há vídeo, o que torna o direto barato e rápido para muitos espectadores ao mesmo tempo.
3. **Vista**: em 3D, desenhado no browser com three.js (protótipo em [`apps/viewer3d`](../apps/viewer3d)): estádio à medida da lotação, bancadas com a assistência do jogo, jogadores animados com os equipamentos do jogo (ver [Equipamentos](15-equipamentos.md)), chuva e neve. A vista de cima em 2D ([`apps/viewer`](../apps/viewer)) fica como câmara tática.
4. **Movimento**: os jogadores movem-se como pessoas: aceleram, travam, rodam e cansam-se conforme o corpo e as capacidades. Nada de deslizes instantâneos.
5. **Câmaras**: câmara principal, atrás da baliza, tática (de cima), livre, repetição dos golos e câmara da zona de suspensão, com as reações dos jogadores com cartão azul ao entrar, durante o castigo e ao sair.
6. **Celebrações**: os golos e os grandes lances têm reações dos jogadores e das bancadas.
7. **Narração**: a dupla de analistas (narrador e comentador) relata em texto e, mais tarde, em voz. A intensidade sobe nos momentos que importam.
8. **Publicidade**: um único bloco de 1 minuto, no intervalo (Lei 7.7), com patrocinadores inventados.
9. **Duração**: nas primeiras simulações, 20 minutos de tempo útil dão cerca de 28 minutos de jogo real, mais o intervalo.

## Decisões em aberto

Nenhuma nesta fase.

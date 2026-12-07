# Rugball — Treinadores e Táticas

> Versão 1.1 · 2026-11-30

## Percurso até treinador

Todos os treinadores se formam na Rugball International Academy School (RIAS), acabam o curso com mais de 16 valores (em 20) e fazem estágio como treinador adjunto na Bronze League. Depois sobem de liga conforme os resultados.

1. **Curso**: dura **3 anos**. Qualquer pessoa pode candidatar-se, incluindo ex-jogadores. Árbitros e ex-árbitros não podem. A nota final (0 a 20) depende das capacidades iniciais do treinador.
2. **Aprovação**: só quem acaba com mais de 16 valores pode treinar no Rugball. Os outros ficam fora do desporto ou noutras funções (por exemplo, analistas ou dirigentes).
3. **Estágio**: uma ou duas épocas como treinador adjunto num clube da Bronze League. As capacidades do treinador evoluem durante o estágio.
4. **Progressão**: adjunto → treinador principal na Bronze League → Silver League → Platinum League. A subida depende dos resultados e da reputação, e um treinador também pode descer de liga.
5. **Seleções nacionais**: os selecionadores são escolhidos entre os treinadores com mais reputação.

## Perfil do treinador

Cada treinador tem capacidades de 0 a 99, uma filosofia de jogo e uma personalidade. A filosofia define a tática preferida. As capacidades definem o quão bem a aplica e a ajusta.

| Capacidade | O que decide no motor |
|---|---|
| Preparação tática | Quanto a equipa executa bem a tática escolhida |
| Leitura de jogo | Rapidez e acerto dos ajustes durante o jogo |
| Adaptabilidade | Disponibilidade para mudar de tática (um valor baixo indica um treinador teimoso) |
| Desenvolvimento de jogadores | Rapidez com que os jogadores se aproximam do potencial |
| Gestão de grupo | Moral, conflitos no balneário, relação com o presidente |
| Gestão física | Rotação do plantel, fadiga e risco de lesão |
| Disciplina | Cartões e faltas da equipa |
| Reputação | Atrai jogadores, abre portas a clubes maiores (é visível no site) |

1. **Filosofia de jogo**: a posição preferida do treinador em três eixos:
   - **Atitude**: defensivo ou atacante;
   - **Construção**: posse de bola ou jogo direto;
   - **Via de golo**: jogo aéreo (cruzamentos para cabeça) ou remate de longe (pé à baliza alta).
2. **Tática preferida**: o estilo mais perto da sua filosofia (ver Estilos de jogo). Quase sempre é essa a tática com que joga.
3. **Personalidade**: um ou dois traços (calmo, explosivo, irónico, paternal, polémico). Definem o tom das conferências de imprensa e a relação com os jornalistas.

## Equipa técnica

Além do treinador principal, cada clube tem uma equipa técnica com capacidades próprias (0 a 99). A qualidade depende do investimento do clube.

| Elemento | Capacidade | O que decide no motor |
|---|---|---|
| Treinador adjunto | Análise | Reforça a leitura de jogo do treinador e a preparação do adversário; substitui o treinador se este for expulso |
| Preparador físico | Condição | Reduz a fadiga acumulada e o risco de lesões musculares |
| Departamento médico | Diagnóstico | Acerto na avaliação das lesões, incluindo as da cabeça |
| Departamento médico | Recuperação | Encurta o tempo de paragem das lesões |

## Estilos de jogo

Há seis estilos de jogo, cada um com a sua formação. O Equilíbrio corresponde à formação base 3-2-3-3; os outros cinco puxam o jogo para um lado.

Posição de cada estilo por atitude (vertical) e construção (horizontal):

```
                         Atacante
                            ▲
           Canhão           │                 Bombardeiro
     (via: remate de longe) │                 (via: cabeça)
   Carrossel                │
   (via: cabeça)            │
 Posse de bola ◄────────────●────────────► Jogo direto
                       Equilíbrio
                       (via: mista)
        Cofre               │                   Muralha
 (via: remate de longe)     │            (via: contra-ataque)
                            ▼
                        Defensivo
```

Quanto mais para cima, mais a equipa ataca; quanto mais para a direita, menos tempo fica com a bola.

| Estilo | Ideia de jogo | Formação (G-L-M-P-E-C) | Jogadores de que precisa |
|---|---|---|---|
| Equilíbrio | Varia entre cruzamentos e remates de longe conforme o adversário | 3-2-1-2-1-2 | Plantel equilibrado, dois pontapeadores e dois cabeceadores |
| Bombardeiro | Bola rápida para as alas e muitos cruzamentos para dois cabeceadores | 2-2-1-1-3-2 | Extremos rápidos, cabeceadores altos |
| Canhão | Leva a bola até à linha de terço e remata à baliza alta | 2-2-2-2-1-2 | Dois pontapeadores, médios com bom passe |
| Carrossel | Muita posse, paciência e cruzamento só quando há espaço | 2-2-2-1-2-2 | Médios com visão, laterais com resistência, dois cabeceadores |
| Cofre | Segura a bola para proteger o resultado e remata de longe quando pode | 3-2-2-2-1-1 | Médios calmos, guardiões com passe, dois pontapeadores |
| Muralha | Bloco baixo e contra-ataque rápido para o pontapeador | 4-2-1-2-1-1 | Guardiões altos, dois pontapeadores |

G = guardiões, L = laterais, M = médios, P = pontapeadores, E = extremos, C = cabeceadores.

## Plantel e jogo

O plantel é construído à imagem do treinador, por isso a tática raramente muda de um jogo para o outro. Durante o jogo, o treinador faz pequenos ajustes e, se o resultado o exigir, muda de tática.

**Plantel à imagem do treinador**

1. **Recrutamento**: no draft e no mercado, o clube dá prioridade aos jogadores cujas tendências de jogo encaixam na tática do treinador.
2. **Encaixe tático**: cada jogador tem um encaixe de 0 a 100% com a tática em uso, calculado a partir das capacidades-chave e das tendências. Um encaixe baixo reduz o rendimento em campo.
3. **Familiaridade**: a equipa ganha familiaridade com a tática ao longo dos jogos e dos treinos. Mudar de tática faz perder parte dessa familiaridade.
4. **Mudança de tática entre jogos**: rara. Acontece com um treinador novo, depois de uma série longa de maus resultados, ou quando faltam jogadores-chave.

**Ajustes durante o jogo**

| Tipo | Exemplos | Quando |
|---|---|---|
| Pequeno ajuste | Subir ou baixar a linha defensiva, mudar o ritmo, apostar mais nos cruzamentos ou nos remates de longe, marcar de perto o pontapeador adversário | A qualquer momento, sem custo de familiaridade |
| Mudança de tática | Passar de "Carrossel" para "Bombardeiro" para ir à procura do empate | No intervalo, depois de um golo ou nos últimos 3 minutos |
| Substituições táticas | Fazer entrar um segundo cabeceador ou um guardião para segurar o resultado | Com o jogo parado |

1. **O que faz o treinador decidir**: o resultado, o tempo que falta, a superioridade ou inferioridade numérica (cartão azul ou vermelho) e o estilo do adversário.
2. **Quem decide bem**: a probabilidade e o acerto de um ajuste dependem da leitura de jogo. A vontade de mudar de tática depende da adaptabilidade.
3. **Três estratégias base**: a equipa está sempre num destes modos: defender o resultado, procurar o golo ou gerir a posse de bola. O modo muda conforme o resultado e o tempo, e cada estilo tem a sua versão de cada modo.
4. **Guardiões de linha**: com a bola perto da própria baliza, os defesas mais altos alinham-se na linha de golo para cortar as cabeçadas, quase como guarda-redes de cabeça (sem mãos). É uma estratégia defensiva: a Muralha e o Cofre usam 2 e os outros estilos 1. A defender o resultado no fim do jogo, junta-se mais um (até 3).
5. **Gestão do tempo e urgência**: como o cronómetro para sempre que a bola sai de jogo (Lei 7), a única forma de gastar tempo é ter a bola em jogo. Quem ganha procura posses longas; quem perde joga com mais urgência à medida que o fim se aproxima: arrisca mais passes verticais e mais remates de longe, sobe a linha e, nos últimos minutos, pode trocar um guardião por um cabeceador. A qualidade destas decisões depende da leitura de jogo.

## Treinadores que aprendem

No fim de cada época, o mundo mede quanto cada clube fez acima ou abaixo do que a receita fazia esperar: compara os pontos por jogo do clube com os de quem ficou no lugar que a receita lhe dava na tabela. Com isso (ver `packages/world/src/adapt.ts`):

- **Memória do treinador**: cada treinador guarda como lhe correu cada estilo que usou, com esquecimento (metade da época nova, metade do que já sabia).
- **Modas**: em cada país, guarda-se que estilos têm feito mais do que o esperado nas últimas épocas.
- **Antídotos**: em todas as ligas, guarda-se como cada estilo se dá contra cada outro, face à média da época de cada equipa.
- **Mudar ou insistir**: o treinador que ficou no clube revê a tática. Depois de uma época má, os adaptáveis mudam muitas vezes e os teimosos quase nunca; depois de uma época boa, só os muito adaptáveis vão atrás de uma moda ou de um antídoto. Escolhem pelo valor esperado de cada estilo (a sua memória, a moda do país e o antídoto contra os estilos da liga), com erros de avaliação tanto maiores quanto pior a leitura de jogo.

Como tudo se mede contra a própria liga, nenhum estilo domina para sempre: se toda a gente o usa, deixa de render mais do que o esperado e a moda passa. O diário da história mostra em cada época quantos treinadores mudaram e porquê, e a fatia de cada estilo.

## Carreira do treinador

Os treinadores têm contrato, podem ser despedidos e mudam de clube. As capacidades evoluem com a experiência, e a reputação sobe ou desce com os resultados.

1. **Despedimento**: a probabilidade sobe com uma série de maus resultados, com o risco de descida de liga e com conflitos com o presidente.
2. **Evolução**: a leitura de jogo e a preparação tática sobem com os anos. A adaptabilidade tende a descer com a idade.
3. **Reforma**: os treinadores reformam-se mais tarde do que os jogadores, normalmente entre os 60 e os 70 anos.
4. **Cargos diretivos**: depois de treinar, um treinador só pode ser presidente de uma entidade 10 anos depois de deixar a última função num clube.

## Decisões

Todas as decisões deste documento estão fechadas (nomes dos estilos, curso de 3 anos, equipa técnica com capacidades próprias).

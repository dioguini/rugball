# História do Rugball, 1990–2026 (semente `rugball-1990`)

Resumo da história completa simulada: 36 épocas, de 1990/91 a 2025/26, mais 9 Mundiais. As épocas até 1999/2000 são amadoras; o profissionalismo começa em 2000/01.

Tudo é inventado: clubes, pessoas, marcas e patrocinadores.

## Ficheiros

| Ficheiro | O que tem |
|---|---|
| `mundo-2026.json.xz` | O estado final do mundo, no início de 2026/27: clubes, jogadores, treinadores, árbitros, presidentes, federações, palmarés |
| `resumos.tar.xz` | Um resumo por época (`resumos/<ano>.json`): classificações, campeões, subidas e descidas, melhores marcadores, transferências, provas continentais, seleções, eleições, prémios, contas dos clubes e das federações, acontecimentos. Sem os jogos nem as fichas de jogadores de cada época |
| `historia.txt` | O registo da simulação, época a época |

Para repor: `mkdir -p data/rugball-1990/epocas && xz -dc historia/rugball-1990/mundo-2026.json.xz > data/rugball-1990/mundo.json` e `tar -xJf historia/rugball-1990/resumos.tar.xz -C /tmp && mv /tmp/resumos/*.json data/rugball-1990/epocas/`.

## Mundiais

| Ano | Anfitrião | Vencedor | Finalista vencido |
|---|---|---|---|
| 1994 | Canadá | **Dinamarca** | EUA |
| 1998 | México | **Inglaterra** | Noruega |
| 2002 | Brasil | **Dinamarca** | Suécia |
| 2006 | Argentina | **País de Gales** | Dinamarca |
| 2010 | Paraguai | **Suécia** | Itália |
| 2014 | Portugal | **França** | Escócia |
| 2018 | Espanha | **Escócia** | Suécia |
| 2022 | França | **Suécia** | México |
| 2026 | Itália | **Finlândia** | Noruega |

## Europeus

| Ano | Vencedor | Finalista vencido |
|---|---|---|
| 1992 | **França** | Alemanha |
| 1996 | **País de Gales** | Portugal |
| 2000 | **Noruega** | Dinamarca |
| 2004 | **Alemanha** | França |
| 2008 | **Suécia** | Dinamarca |
| 2012 | **Portugal** | Alemanha |
| 2016 | **Portugal** | Itália |
| 2020 | **Noruega** | Finlândia |
| 2024 | **País de Gales** | Inglaterra |

## Taças das Américas de seleções

| Ano | Vencedor | Finalista vencido |
|---|---|---|
| 1992 | **México** | Brasil |
| 1996 | **Argentina** | México |
| 2000 | **México** | EUA |
| 2004 | **Argentina** | Canadá |
| 2008 | **EUA** | Argentina |
| 2012 | **México** | Paraguai |
| 2016 | **México** | Paraguai |
| 2020 | **EUA** | Paraguai |
| 2024 | **EUA** | Paraguai |

## Provas de clubes

| Época | Champions Cup | European Trophy | Americas Cup | Americas Trophy | Intercontinental |
|---|---|---|---|---|---|
| 1990/91 | — | — | — | — | — |
| 1991/92 | **Nordvoll BK** | Atlético Cerro Viejo | Club Llano Viejo | Union Sportive Combe Blanche | Nordvoll BK |
| 1992/93 | **Hawkcott Swifts** | Quercia Grigia Rugball Club | Stade Bois Haut | Club Quebrada Nueva | Stade Bois Haut |
| 1993/94 | **Larchleigh Wanderers** | Falketorp Fremad | Associação Atlética Bosque Bravo | Kestrelrun Pioneers | Associação Atlética Bosque Bravo |
| 1994/95 | **Stade Phare Serein** | Ravenholme Rovers | Prairieridge United | Union Sportive Combe Blanche | Stade Phare Serein |
| 1995/96 | **Korpstad SK** | SV Wolfsfeld | Associação Atlética Bosque Fundo | Hollowpoint Comets | Associação Atlética Bosque Fundo |
| 1996/97 | **Stade Phare Serein** | Virtus Monte Largo | Associação Atlética Bosque Fundo | Silverwood Athletic | Stade Phare Serein |
| 1997/98 | **Stade Tour Verte** | IF Kivioja | Esporte Clube Rocha Negra | Médano Viejo Rugball Club | Esporte Clube Rocha Negra |
| 1998/99 | **Atlético Serra Nova** | Bengowan Rovers | Hollowpoint Comets | Granitecreek Rugball Club | Atlético Serra Nova |
| 1999/00 | **Stade Tour Verte** | TSV Falkengrund | Silverwood Athletic | Médano Viejo Rugball Club | Silverwood Athletic |
| 2000/01 | **Kestrelworth FC** | Cerro Nuevo Rugball Club | Hollowpoint Comets | Hollowcreek FC | Kestrelworth FC |
| 2001/02 | **Kestrelworth FC** | Clube Fonte Alta | Hollowcreek FC | Hollowpoint Comets | Kestrelworth FC |
| 2002/03 | **Korpstad SK** | Kestrelworth FC | Harborhaven Rugball Club | Willowhaven Ironmen | Harborhaven Rugball Club |
| 2003/04 | **Olympique Lande Blanche** | Ravenholme Rovers | Esporte Clube Rocha Negra | Graniterun Athletic | Esporte Clube Rocha Negra |
| 2004/05 | **Olympique Lande Blanche** | SV Wolfsfeld | Esporte Clube Rocha Negra | Silverwood Athletic | Olympique Lande Blanche |
| 2005/06 | **Stade Tour Verte** | Associazione Sportiva Ponte Sereno | Graniterun Athletic | Associação Atlética Bosque Fundo | Graniterun Athletic |
| 2006/07 | **Kestrelworth FC** | Eintracht Steinhain | Silverwood Athletic | Club Atlético Fuente Negra | Kestrelworth FC |
| 2007/08 | **Kestrelworth FC** | SC Grausee | Silverwood Athletic | Summitford Pioneers | Kestrelworth FC |
| 2008/09 | **Kestrelworth FC** | Greyleigh Rugball Club | Associação Atlética Bosque Fundo | Médano Viejo Rugball Club | Kestrelworth FC |
| 2009/10 | **VfR Eichenstede** | B Stengård | Club Atlético Barranca Verde | Kestrelford Comets | VfR Eichenstede |
| 2010/11 | **Stade Tour Verte** | Sociedad Deportiva Arena Roja | Barranca Clara Rugball Club | Kestrelrun Pioneers | Stade Tour Verte |
| 2011/12 | **Kestrelworth FC** | Atlético Cerro Viejo | Graniterun Athletic | Summitford Pioneers | Graniterun Athletic |
| 2012/13 | **SV Silbergrund** | Elderleigh Albion | Clube Atlético Vale Bravo | Hollowpoint Comets | Clube Atlético Vale Bravo |
| 2013/14 | **Greygate Rugball Club** | Llano Claro Rugball Club | Willowridge United | Granitecreek Rugball Club | Greygate Rugball Club |
| 2014/15 | **Stade Tour Verte** | Heronleigh Athletic | Graniterun Athletic | Clube Atlético Vale Bravo | Stade Tour Verte |
| 2015/16 | **Ekdal BK** | Marshthwaite Rugball Club | Grêmio Esportivo Ribeira Serena | Hollowpoint Comets | Grêmio Esportivo Ribeira Serena |
| 2016/17 | **Elderleigh Albion** | Sociedad Deportiva Arena Blanca | Silverwood Athletic | Willowhaven Ironmen | Elderleigh Albion |
| 2017/18 | **Agrupación Deportiva Sierra Blanca** | Kestrelworth FC | Kestrelrun Pioneers | Esporte Clube Rocha Negra | Agrupación Deportiva Sierra Blanca |
| 2018/19 | **Polisportiva Torre Larga** | Sociedad Deportiva Arena Blanca | Associação Atlética Bosque Fundo | Club Quebrada Nueva | Polisportiva Torre Larga |
| 2019/20 | **Società Sportiva Piana Dorata** | Cerro Nuevo Rugball Club | Graniterun Athletic | Ravenvale Ironmen | Società Sportiva Piana Dorata |
| 2020/21 | **União Bosque Bravo** | Rugball-Club Wolfsbrück | Sociedade Esportiva Fonte Negra | Graniterun Athletic | União Bosque Bravo |
| 2021/22 | **Cerro Nuevo Rugball Club** | Polisportiva Valle Dorata | União Várzea Branca | Kestrelrun Pioneers | União Várzea Branca |
| 2022/23 | **União Bosque Bravo** | Stade Phare Serein | Willowhaven Pioneers | Summitrun FC | União Bosque Bravo |
| 2023/24 | **Kestrelleigh Swifts** | Atletico Lago Rosso | Granitecreek Rugball Club | Kestrelrun Pioneers | Kestrelleigh Swifts |
| 2024/25 | **Polisportiva Valle Dorata** | VfR Eichenstede | Summitrun FC | Prairievale Ironmen | Polisportiva Valle Dorata |
| 2025/26 | **Elderleigh Albion** | Virtus Monte Largo | Willowhaven Pioneers | Outeiro Negro Rugball Clube | Willowhaven Pioneers |

Mais Champions Cups: Kestrelworth FC (Inglaterra) 6 · Stade Tour Verte (França) 5 · Stade Phare Serein (França) 2 · Korpstad SK (Suécia) 2 · Olympique Lande Blanche (França) 2 · Elderleigh Albion (Inglaterra) 2 · União Bosque Bravo (Portugal) 2 · Nordvoll BK (Noruega) 1.

## Campeões nacionais (Liga Platinum)

### Portugal

Títulos: União Bosque Bravo 9 · Grupo Desportivo Pedra Branca 8 · União Penedo Bravo 5 · Atlético Serra Nova 5 · Clube Fonte Alta 4 · Sociedade Desportiva Serra Negra 3 · União Torre Nova 1 · Clube Cerro Negro 1.

1990/91 Grupo Desportivo Pedra Branca · 1991/92 Grupo Desportivo Pedra Branca · 1992/93 Clube Fonte Alta · 1993/94 Clube Fonte Alta · 1994/95 União Penedo Bravo · 1995/96 Grupo Desportivo Pedra Branca · 1996/97 Atlético Serra Nova · 1997/98 Grupo Desportivo Pedra Branca · 1998/99 Atlético Serra Nova · 1999/00 União Bosque Bravo · 2000/01 Atlético Serra Nova · 2001/02 Atlético Serra Nova · 2002/03 Clube Fonte Alta · 2003/04 Grupo Desportivo Pedra Branca · 2004/05 Atlético Serra Nova · 2005/06 União Bosque Bravo · 2006/07 Grupo Desportivo Pedra Branca · 2007/08 Clube Fonte Alta · 2008/09 Grupo Desportivo Pedra Branca · 2009/10 Grupo Desportivo Pedra Branca · 2010/11 União Penedo Bravo · 2011/12 União Penedo Bravo · 2012/13 União Penedo Bravo · 2013/14 União Torre Nova · 2014/15 União Bosque Bravo · 2015/16 Clube Cerro Negro · 2016/17 União Penedo Bravo · 2017/18 Sociedade Desportiva Serra Negra · 2018/19 União Bosque Bravo · 2019/20 União Bosque Bravo · 2020/21 União Bosque Bravo · 2021/22 União Bosque Bravo · 2022/23 União Bosque Bravo · 2023/24 União Bosque Bravo · 2024/25 Sociedade Desportiva Serra Negra · 2025/26 Sociedade Desportiva Serra Negra

### Espanha

Títulos: Cerro Nuevo Rugball Club 15 · Sociedad Deportiva Arena Blanca 6 · Llano Claro Rugball Club 3 · Agrupación Deportiva Sierra Blanca 3 · Club Puente Rojo 3 · Atlético Ribera Honda 2 · Unión Sierra Dorada 1 · Sociedad Deportiva Arena Roja 1 · Atlético Sierra Roja 1 · Atlético Cerro Negro 1.

1990/91 Cerro Nuevo Rugball Club · 1991/92 Cerro Nuevo Rugball Club · 1992/93 Llano Claro Rugball Club · 1993/94 Cerro Nuevo Rugball Club · 1994/95 Cerro Nuevo Rugball Club · 1995/96 Cerro Nuevo Rugball Club · 1996/97 Sociedad Deportiva Arena Blanca · 1997/98 Llano Claro Rugball Club · 1998/99 Sociedad Deportiva Arena Blanca · 1999/00 Sociedad Deportiva Arena Blanca · 2000/01 Cerro Nuevo Rugball Club · 2001/02 Cerro Nuevo Rugball Club · 2002/03 Cerro Nuevo Rugball Club · 2003/04 Cerro Nuevo Rugball Club · 2004/05 Sociedad Deportiva Arena Blanca · 2005/06 Agrupación Deportiva Sierra Blanca · 2006/07 Sociedad Deportiva Arena Blanca · 2007/08 Sociedad Deportiva Arena Blanca · 2008/09 Unión Sierra Dorada · 2009/10 Llano Claro Rugball Club · 2010/11 Cerro Nuevo Rugball Club · 2011/12 Club Puente Rojo · 2012/13 Sociedad Deportiva Arena Roja · 2013/14 Atlético Sierra Roja · 2014/15 Club Puente Rojo · 2015/16 Agrupación Deportiva Sierra Blanca · 2016/17 Atlético Ribera Honda · 2017/18 Cerro Nuevo Rugball Club · 2018/19 Atlético Cerro Negro · 2019/20 Club Puente Rojo · 2020/21 Cerro Nuevo Rugball Club · 2021/22 Cerro Nuevo Rugball Club · 2022/23 Cerro Nuevo Rugball Club · 2023/24 Atlético Ribera Honda · 2024/25 Cerro Nuevo Rugball Club · 2025/26 Agrupación Deportiva Sierra Blanca

### França

Títulos: Stade Tour Verte 13 · Olympique Lande Blanche 6 · Stade Phare Serein 5 · Union Sportive Roche Bleue 3 · Association Sportive Combe Profonde 2 · Union Sportive Lande Noire 2 · Stade Pont Blanc 2 · Union Sportive Fontaine Verte 1 · Stade Plaine Profonde 1 · Cercle Phare Doré 1.

1990/91 Stade Tour Verte · 1991/92 Union Sportive Fontaine Verte · 1992/93 Stade Plaine Profonde · 1993/94 Stade Phare Serein · 1994/95 Stade Phare Serein · 1995/96 Stade Phare Serein · 1996/97 Stade Phare Serein · 1997/98 Stade Tour Verte · 1998/99 Stade Tour Verte · 1999/00 Stade Tour Verte · 2000/01 Stade Tour Verte · 2001/02 Stade Tour Verte · 2002/03 Stade Tour Verte · 2003/04 Olympique Lande Blanche · 2004/05 Stade Tour Verte · 2005/06 Stade Tour Verte · 2006/07 Union Sportive Roche Bleue · 2007/08 Olympique Lande Blanche · 2008/09 Union Sportive Roche Bleue · 2009/10 Olympique Lande Blanche · 2010/11 Stade Tour Verte · 2011/12 Stade Tour Verte · 2012/13 Olympique Lande Blanche · 2013/14 Stade Tour Verte · 2014/15 Association Sportive Combe Profonde · 2015/16 Olympique Lande Blanche · 2016/17 Olympique Lande Blanche · 2017/18 Stade Phare Serein · 2018/19 Cercle Phare Doré · 2019/20 Association Sportive Combe Profonde · 2020/21 Union Sportive Lande Noire · 2021/22 Union Sportive Roche Bleue · 2022/23 Stade Pont Blanc · 2023/24 Stade Tour Verte · 2024/25 Stade Pont Blanc · 2025/26 Union Sportive Lande Noire

### Itália

Títulos: Virtus Colle Azzurro 8 · Virtus Monte Largo 5 · Quercia Grigia Rugball Club 5 · Atletico Lago Rosso 5 · Società Sportiva Piana Dorata 3 · Associazione Sportiva Colle Rosso 2 · Polisportiva Torre Larga 2 · Associazione Sportiva Ponte Sereno 2 · Atletico Poggio Grigio 1 · Unione Sportiva Ponte Chiaro 1 · Società Sportiva Piana Bianca 1 · Polisportiva Valle Dorata 1.

1990/91 Atletico Poggio Grigio · 1991/92 Unione Sportiva Ponte Chiaro · 1992/93 Virtus Monte Largo · 1993/94 Virtus Monte Largo · 1994/95 Società Sportiva Piana Bianca · 1995/96 Quercia Grigia Rugball Club · 1996/97 Virtus Monte Largo · 1997/98 Quercia Grigia Rugball Club · 1998/99 Virtus Monte Largo · 1999/00 Quercia Grigia Rugball Club · 2000/01 Quercia Grigia Rugball Club · 2001/02 Virtus Colle Azzurro · 2002/03 Virtus Colle Azzurro · 2003/04 Virtus Colle Azzurro · 2004/05 Virtus Colle Azzurro · 2005/06 Associazione Sportiva Colle Rosso · 2006/07 Associazione Sportiva Colle Rosso · 2007/08 Atletico Lago Rosso · 2008/09 Quercia Grigia Rugball Club · 2009/10 Società Sportiva Piana Dorata · 2010/11 Società Sportiva Piana Dorata · 2011/12 Virtus Colle Azzurro · 2012/13 Polisportiva Torre Larga · 2013/14 Società Sportiva Piana Dorata · 2014/15 Virtus Colle Azzurro · 2015/16 Virtus Colle Azzurro · 2016/17 Virtus Colle Azzurro · 2017/18 Polisportiva Torre Larga · 2018/19 Atletico Lago Rosso · 2019/20 Atletico Lago Rosso · 2020/21 Atletico Lago Rosso · 2021/22 Associazione Sportiva Ponte Sereno · 2022/23 Associazione Sportiva Ponte Sereno · 2023/24 Polisportiva Valle Dorata · 2024/25 Atletico Lago Rosso · 2025/26 Virtus Monte Largo

### Alemanha

Títulos: SV Silbergrund 14 · SV Wolfsfeld 9 · VfR Eichenstede 7 · SC Grausee 3 · Rugball-Club Wolfsbrück 2 · SC Wolfsheim 1.

1990/91 SV Silbergrund · 1991/92 SV Silbergrund · 1992/93 SV Wolfsfeld · 1993/94 SV Silbergrund · 1994/95 SV Silbergrund · 1995/96 SV Silbergrund · 1996/97 VfR Eichenstede · 1997/98 SV Silbergrund · 1998/99 SV Silbergrund · 1999/00 SV Silbergrund · 2000/01 SV Silbergrund · 2001/02 SV Silbergrund · 2002/03 SV Silbergrund · 2003/04 SV Silbergrund · 2004/05 SC Wolfsheim · 2005/06 Rugball-Club Wolfsbrück · 2006/07 VfR Eichenstede · 2007/08 SV Wolfsfeld · 2008/09 SC Grausee · 2009/10 SV Wolfsfeld · 2010/11 SV Wolfsfeld · 2011/12 SV Wolfsfeld · 2012/13 SV Wolfsfeld · 2013/14 SC Grausee · 2014/15 SV Wolfsfeld · 2015/16 Rugball-Club Wolfsbrück · 2016/17 SC Grausee · 2017/18 VfR Eichenstede · 2018/19 SV Silbergrund · 2019/20 VfR Eichenstede · 2020/21 VfR Eichenstede · 2021/22 VfR Eichenstede · 2022/23 VfR Eichenstede · 2023/24 SV Wolfsfeld · 2024/25 SV Wolfsfeld · 2025/26 SV Silbergrund

### Inglaterra

Títulos: Kestrelworth FC 13 · Sedgeby Wanderers 5 · Larchleigh Wanderers 3 · Elderleigh Albion 3 · Wrenhurst Athletic 3 · Greygate Rugball Club 2 · Ferncott Athletic 2 · Ravenholme Rovers 1 · Hawkcott Swifts 1 · Thorngate Athletic 1 · Kestrelleigh Swifts 1 · Greyleigh Rugball Club 1.

1990/91 Ravenholme Rovers · 1991/92 Hawkcott Swifts · 1992/93 Sedgeby Wanderers · 1993/94 Larchleigh Wanderers · 1994/95 Larchleigh Wanderers · 1995/96 Thorngate Athletic · 1996/97 Larchleigh Wanderers · 1997/98 Kestrelworth FC · 1998/99 Sedgeby Wanderers · 1999/00 Sedgeby Wanderers · 2000/01 Kestrelworth FC · 2001/02 Kestrelleigh Swifts · 2002/03 Kestrelworth FC · 2003/04 Kestrelworth FC · 2004/05 Kestrelworth FC · 2005/06 Kestrelworth FC · 2006/07 Kestrelworth FC · 2007/08 Kestrelworth FC · 2008/09 Kestrelworth FC · 2009/10 Kestrelworth FC · 2010/11 Kestrelworth FC · 2011/12 Kestrelworth FC · 2012/13 Greygate Rugball Club · 2013/14 Greygate Rugball Club · 2014/15 Elderleigh Albion · 2015/16 Elderleigh Albion · 2016/17 Elderleigh Albion · 2017/18 Kestrelworth FC · 2018/19 Ferncott Athletic · 2019/20 Ferncott Athletic · 2020/21 Wrenhurst Athletic · 2021/22 Sedgeby Wanderers · 2022/23 Greyleigh Rugball Club · 2023/24 Wrenhurst Athletic · 2024/25 Sedgeby Wanderers · 2025/26 Wrenhurst Athletic

### Escócia

Títulos: Bengowan Rovers 8 · Baldhu FC 5 · Tormuir Thistle 5 · Balholm FC 4 · Invershiel FC 4 · Balshiel Rugball Club 3 · Inverburn FC 2 · Torlinn Rugball Club 1 · Ardross Rovers 1 · Kinshiel Albion 1 · Ardholm Rugball Club 1 · Carholm Athletic 1.

1990/91 Bengowan Rovers · 1991/92 Baldhu FC · 1992/93 Bengowan Rovers · 1993/94 Balholm FC · 1994/95 Baldhu FC · 1995/96 Tormuir Thistle · 1996/97 Bengowan Rovers · 1997/98 Baldhu FC · 1998/99 Baldhu FC · 1999/00 Bengowan Rovers · 2000/01 Inverburn FC · 2001/02 Torlinn Rugball Club · 2002/03 Invershiel FC · 2003/04 Ardross Rovers · 2004/05 Invershiel FC · 2005/06 Tormuir Thistle · 2006/07 Baldhu FC · 2007/08 Kinshiel Albion · 2008/09 Tormuir Thistle · 2009/10 Balholm FC · 2010/11 Bengowan Rovers · 2011/12 Tormuir Thistle · 2012/13 Balholm FC · 2013/14 Ardholm Rugball Club · 2014/15 Balholm FC · 2015/16 Bengowan Rovers · 2016/17 Carholm Athletic · 2017/18 Balshiel Rugball Club · 2018/19 Bengowan Rovers · 2019/20 Bengowan Rovers · 2020/21 Tormuir Thistle · 2021/22 Balshiel Rugball Club · 2022/23 Balshiel Rugball Club · 2023/24 Inverburn FC · 2024/25 Invershiel FC · 2025/26 Invershiel FC

### País de Gales

Títulos: Aberfedw Dragons 5 · CPD Abercoed 5 · Brynonn Town 4 · Hafodonn Town 4 · Caerddu Rugball Club 4 · CPD Coedgoch 3 · Dolmaen Town 2 · Cwmfrân Town 2 · Trehir Town 1 · Penfawr Rugball Club 1 · Rhosfrân FC 1 · Aberglas Athletic 1 · Abergoch Dragons 1 · Clwb Maeswen 1 · Caerfedw FC 1.

1990/91 Aberfedw Dragons · 1991/92 Trehir Town · 1992/93 Dolmaen Town · 1993/94 Brynonn Town · 1994/95 Brynonn Town · 1995/96 Hafodonn Town · 1996/97 Caerddu Rugball Club · 1997/98 Aberfedw Dragons · 1998/99 Aberfedw Dragons · 1999/00 Caerddu Rugball Club · 2000/01 Caerddu Rugball Club · 2001/02 Caerddu Rugball Club · 2002/03 Penfawr Rugball Club · 2003/04 Aberfedw Dragons · 2004/05 Hafodonn Town · 2005/06 Hafodonn Town · 2006/07 Hafodonn Town · 2007/08 Brynonn Town · 2008/09 CPD Coedgoch · 2009/10 CPD Coedgoch · 2010/11 Rhosfrân FC · 2011/12 Cwmfrân Town · 2012/13 Cwmfrân Town · 2013/14 Brynonn Town · 2014/15 Aberglas Athletic · 2015/16 CPD Abercoed · 2016/17 CPD Abercoed · 2017/18 CPD Abercoed · 2018/19 Abergoch Dragons · 2019/20 Aberfedw Dragons · 2020/21 Clwb Maeswen · 2021/22 CPD Abercoed · 2022/23 Dolmaen Town · 2023/24 CPD Coedgoch · 2024/25 Caerfedw FC · 2025/26 CPD Abercoed

### Noruega

Títulos: Nordvoll BK 8 · SK Furuhaug 7 · IL Lyngstad 4 · Sølvstad BK 4 · Steindal Rugball 3 · Skjærvik IF 2 · Isvoll Rugball 2 · IL Sjøset 2 · Sjøheim Ballklubb 1 · Isnes BK 1 · IL Ulvnes 1 · FK Ismo 1.

1990/91 Nordvoll BK · 1991/92 Nordvoll BK · 1992/93 SK Furuhaug · 1993/94 Nordvoll BK · 1994/95 SK Furuhaug · 1995/96 Nordvoll BK · 1996/97 SK Furuhaug · 1997/98 Nordvoll BK · 1998/99 SK Furuhaug · 1999/00 IL Lyngstad · 2000/01 Nordvoll BK · 2001/02 IL Lyngstad · 2002/03 Sølvstad BK · 2003/04 Sjøheim Ballklubb · 2004/05 Skjærvik IF · 2005/06 Isvoll Rugball · 2006/07 IL Lyngstad · 2007/08 Skjærvik IF · 2008/09 IL Sjøset · 2009/10 IL Sjøset · 2010/11 Steindal Rugball · 2011/12 Isvoll Rugball · 2012/13 Isnes BK · 2013/14 Sølvstad BK · 2014/15 Sølvstad BK · 2015/16 Sølvstad BK · 2016/17 IL Ulvnes · 2017/18 Steindal Rugball · 2018/19 Nordvoll BK · 2019/20 FK Ismo · 2020/21 Nordvoll BK · 2021/22 Steindal Rugball · 2022/23 SK Furuhaug · 2023/24 SK Furuhaug · 2024/25 SK Furuhaug · 2025/26 IL Lyngstad

### Suécia

Títulos: Ekdal BK 11 · Korpstad SK 6 · Rönnäs Rugball 4 · GIF Vargnäs 3 · Norrnäs SK 2 · IF Falkberg 2 · Silvernäs BK 2 · GIF Rönvik 2 · Sjöby IK 2 · Korplund SK 1 · Silversund Rugball 1.

1990/91 Norrnäs SK · 1991/92 Norrnäs SK · 1992/93 Ekdal BK · 1993/94 Ekdal BK · 1994/95 Korpstad SK · 1995/96 Korpstad SK · 1996/97 Korpstad SK · 1997/98 Ekdal BK · 1998/99 Korpstad SK · 1999/00 Ekdal BK · 2000/01 GIF Vargnäs · 2001/02 Korpstad SK · 2002/03 IF Falkberg · 2003/04 GIF Vargnäs · 2004/05 Korpstad SK · 2005/06 Ekdal BK · 2006/07 Rönnäs Rugball · 2007/08 Silvernäs BK · 2008/09 Silvernäs BK · 2009/10 GIF Rönvik · 2010/11 Ekdal BK · 2011/12 Rönnäs Rugball · 2012/13 Korplund SK · 2013/14 IF Falkberg · 2014/15 GIF Rönvik · 2015/16 Sjöby IK · 2016/17 Rönnäs Rugball · 2017/18 Ekdal BK · 2018/19 Ekdal BK · 2019/20 Ekdal BK · 2020/21 Ekdal BK · 2021/22 Silversund Rugball · 2022/23 GIF Vargnäs · 2023/24 Ekdal BK · 2024/25 Rönnäs Rugball · 2025/26 Sjöby IK

### Dinamarca

Títulos: FC Falkegård 7 · Ravnerup IK 5 · Stentorp Rugballklub 5 · B Stengård 5 · Birkeby BK 2 · Falketorp Fremad 2 · B Bakkedal 1 · Grantorp Rugballklub 1 · Søsted Fremad 1 · FC Strandnæs 1 · Ålund BK 1 · Stenbjerg BK 1 · Birkeholm BK 1 · FC Sølvbjerg 1 · Søløse IF 1 · FC Egevang 1.

1990/91 Ravnerup IK · 1991/92 Stentorp Rugballklub · 1992/93 Birkeby BK · 1993/94 FC Falkegård · 1994/95 FC Falkegård · 1995/96 FC Falkegård · 1996/97 Birkeby BK · 1997/98 FC Falkegård · 1998/99 FC Falkegård · 1999/00 FC Falkegård · 2000/01 FC Falkegård · 2001/02 Stentorp Rugballklub · 2002/03 Stentorp Rugballklub · 2003/04 B Bakkedal · 2004/05 Stentorp Rugballklub · 2005/06 Stentorp Rugballklub · 2006/07 Ravnerup IK · 2007/08 Grantorp Rugballklub · 2008/09 Søsted Fremad · 2009/10 B Stengård · 2010/11 B Stengård · 2011/12 B Stengård · 2012/13 B Stengård · 2013/14 FC Strandnæs · 2014/15 Ålund BK · 2015/16 Falketorp Fremad · 2016/17 Stenbjerg BK · 2017/18 Birkeholm BK · 2018/19 Ravnerup IK · 2019/20 B Stengård · 2020/21 Ravnerup IK · 2021/22 FC Sølvbjerg · 2022/23 Søløse IF · 2023/24 Falketorp Fremad · 2024/25 Ravnerup IK · 2025/26 FC Egevang

### Finlândia

Títulos: FC Lumiranta 6 · Kuusikoski Pallo 6 · Seura Lumikoski 4 · Urheiluseura Haukkasalo 4 · IF Järvioja 2 · Urheiluseura Tammilehto 2 · Seura Jokilampi 2 · Kotkalahti RC 2 · Korppiniemi Pallo 1 · Järvimäki Rugball 1 · IF Järvivaara 1 · Kotkalehto Rugball 1 · IF Kivioja 1 · IF Jokisaari 1 · Urheiluseura Mäntysalo 1 · Seura Kotkaharju 1.

1990/91 IF Järvioja · 1991/92 Seura Lumikoski · 1992/93 IF Järvioja · 1993/94 Seura Lumikoski · 1994/95 Seura Lumikoski · 1995/96 FC Lumiranta · 1996/97 Kuusikoski Pallo · 1997/98 FC Lumiranta · 1998/99 FC Lumiranta · 1999/00 FC Lumiranta · 2000/01 Kuusikoski Pallo · 2001/02 Korppiniemi Pallo · 2002/03 Urheiluseura Tammilehto · 2003/04 Kuusikoski Pallo · 2004/05 Kuusikoski Pallo · 2005/06 Kuusikoski Pallo · 2006/07 Järvimäki Rugball · 2007/08 IF Järvivaara · 2008/09 Kotkalehto Rugball · 2009/10 Seura Jokilampi · 2010/11 IF Kivioja · 2011/12 Urheiluseura Tammilehto · 2012/13 FC Lumiranta · 2013/14 IF Jokisaari · 2014/15 Seura Jokilampi · 2015/16 Kotkalahti RC · 2016/17 Urheiluseura Mäntysalo · 2017/18 Urheiluseura Haukkasalo · 2018/19 Urheiluseura Haukkasalo · 2019/20 Urheiluseura Haukkasalo · 2020/21 Urheiluseura Haukkasalo · 2021/22 Seura Lumikoski · 2022/23 Kuusikoski Pallo · 2023/24 Kotkalahti RC · 2024/25 Seura Kotkaharju · 2025/26 FC Lumiranta

### EUA

Títulos: Kestrelrun Pioneers 9 · Hollowpoint Comets 8 · Graniterun Athletic 7 · Granitecreek Rugball Club 6 · Kestrelford Comets 3 · Hollowcreek FC 2 · Summitford Pioneers 1.

1990/91 Summitford Pioneers · 1991/92 Graniterun Athletic · 1992/93 Hollowpoint Comets · 1993/94 Hollowpoint Comets · 1994/95 Granitecreek Rugball Club · 1995/96 Granitecreek Rugball Club · 1996/97 Hollowpoint Comets · 1997/98 Hollowpoint Comets · 1998/99 Hollowpoint Comets · 1999/00 Hollowpoint Comets · 2000/01 Graniterun Athletic · 2001/02 Hollowpoint Comets · 2002/03 Kestrelrun Pioneers · 2003/04 Kestrelrun Pioneers · 2004/05 Graniterun Athletic · 2005/06 Kestrelrun Pioneers · 2006/07 Kestrelrun Pioneers · 2007/08 Kestrelrun Pioneers · 2008/09 Granitecreek Rugball Club · 2009/10 Hollowcreek FC · 2010/11 Graniterun Athletic · 2011/12 Hollowcreek FC · 2012/13 Graniterun Athletic · 2013/14 Kestrelrun Pioneers · 2014/15 Graniterun Athletic · 2015/16 Hollowpoint Comets · 2016/17 Granitecreek Rugball Club · 2017/18 Kestrelford Comets · 2018/19 Graniterun Athletic · 2019/20 Kestrelford Comets · 2020/21 Kestrelford Comets · 2021/22 Kestrelrun Pioneers · 2022/23 Granitecreek Rugball Club · 2023/24 Kestrelrun Pioneers · 2024/25 Granitecreek Rugball Club · 2025/26 Kestrelrun Pioneers

### Canadá

Títulos: Harborhaven Rugball Club 9 · Silverwood Athletic 8 · Copperwood Rugball Club 5 · Willowhaven Pioneers 4 · Union Sportive Combe Blanche 4 · Stade Bois Haut 3 · Prairieridge United 1 · Granitecreek Pioneers 1 · Willowridge United 1.

1990/91 Copperwood Rugball Club · 1991/92 Copperwood Rugball Club · 1992/93 Copperwood Rugball Club · 1993/94 Willowhaven Pioneers · 1994/95 Copperwood Rugball Club · 1995/96 Union Sportive Combe Blanche · 1996/97 Union Sportive Combe Blanche · 1997/98 Copperwood Rugball Club · 1998/99 Silverwood Athletic · 1999/00 Harborhaven Rugball Club · 2000/01 Harborhaven Rugball Club · 2001/02 Harborhaven Rugball Club · 2002/03 Harborhaven Rugball Club · 2003/04 Harborhaven Rugball Club · 2004/05 Harborhaven Rugball Club · 2005/06 Prairieridge United · 2006/07 Silverwood Athletic · 2007/08 Harborhaven Rugball Club · 2008/09 Silverwood Athletic · 2009/10 Harborhaven Rugball Club · 2010/11 Granitecreek Pioneers · 2011/12 Willowhaven Pioneers · 2012/13 Willowridge United · 2013/14 Silverwood Athletic · 2014/15 Silverwood Athletic · 2015/16 Silverwood Athletic · 2016/17 Silverwood Athletic · 2017/18 Union Sportive Combe Blanche · 2018/19 Willowhaven Pioneers · 2019/20 Union Sportive Combe Blanche · 2020/21 Harborhaven Rugball Club · 2021/22 Willowhaven Pioneers · 2022/23 Stade Bois Haut · 2023/24 Silverwood Athletic · 2024/25 Stade Bois Haut · 2025/26 Stade Bois Haut

### México

Títulos: Deportivo Pampa Verde 8 · Club Atlético Fuente Negra 6 · Médano Viejo Rugball Club 5 · Laguna Dorada Rugball Club 5 · Barranca Clara Rugball Club 5 · Club Quebrada Nueva 2 · Club Atlético Arroyo Bravo 2 · Club Social y Deportivo Peña Dorada 2 · Club Deportivo Torre Alta 1.

1990/91 Médano Viejo Rugball Club · 1991/92 Médano Viejo Rugball Club · 1992/93 Deportivo Pampa Verde · 1993/94 Club Quebrada Nueva · 1994/95 Club Quebrada Nueva · 1995/96 Laguna Dorada Rugball Club · 1996/97 Laguna Dorada Rugball Club · 1997/98 Laguna Dorada Rugball Club · 1998/99 Deportivo Pampa Verde · 1999/00 Deportivo Pampa Verde · 2000/01 Médano Viejo Rugball Club · 2001/02 Deportivo Pampa Verde · 2002/03 Club Atlético Fuente Negra · 2003/04 Deportivo Pampa Verde · 2004/05 Club Atlético Fuente Negra · 2005/06 Deportivo Pampa Verde · 2006/07 Club Atlético Arroyo Bravo · 2007/08 Club Atlético Fuente Negra · 2008/09 Club Atlético Arroyo Bravo · 2009/10 Médano Viejo Rugball Club · 2010/11 Barranca Clara Rugball Club · 2011/12 Barranca Clara Rugball Club · 2012/13 Barranca Clara Rugball Club · 2013/14 Club Social y Deportivo Peña Dorada · 2014/15 Barranca Clara Rugball Club · 2015/16 Club Social y Deportivo Peña Dorada · 2016/17 Club Deportivo Torre Alta · 2017/18 Laguna Dorada Rugball Club · 2018/19 Club Atlético Fuente Negra · 2019/20 Laguna Dorada Rugball Club · 2020/21 Club Atlético Fuente Negra · 2021/22 Deportivo Pampa Verde · 2022/23 Deportivo Pampa Verde · 2023/24 Barranca Clara Rugball Club · 2024/25 Club Atlético Fuente Negra · 2025/26 Médano Viejo Rugball Club

### Brasil

Títulos: Associação Atlética Bosque Fundo 13 · Clube Atlético Vale Bravo 8 · Grêmio Esportivo Ribeira Serena 3 · União Várzea Branca 3 · Clube Atlético Bosque Ruivo 2 · Esporte Clube Rocha Negra 2 · Sociedade Esportiva Fonte Negra 2 · Esporte Clube Lagoa Velha 1 · Clube Atlético Vale Negro 1 · Clube Atlético Ponte Brava 1.

1990/91 Esporte Clube Lagoa Velha · 1991/92 Clube Atlético Bosque Ruivo · 1992/93 Clube Atlético Vale Negro · 1993/94 Grêmio Esportivo Ribeira Serena · 1994/95 Associação Atlética Bosque Fundo · 1995/96 Associação Atlética Bosque Fundo · 1996/97 Associação Atlética Bosque Fundo · 1997/98 Associação Atlética Bosque Fundo · 1998/99 Associação Atlética Bosque Fundo · 1999/00 Esporte Clube Rocha Negra · 2000/01 Grêmio Esportivo Ribeira Serena · 2001/02 Grêmio Esportivo Ribeira Serena · 2002/03 Clube Atlético Vale Bravo · 2003/04 União Várzea Branca · 2004/05 Clube Atlético Vale Bravo · 2005/06 Esporte Clube Rocha Negra · 2006/07 Clube Atlético Vale Bravo · 2007/08 Clube Atlético Bosque Ruivo · 2008/09 Associação Atlética Bosque Fundo · 2009/10 Associação Atlética Bosque Fundo · 2010/11 Clube Atlético Vale Bravo · 2011/12 Clube Atlético Vale Bravo · 2012/13 Clube Atlético Vale Bravo · 2013/14 Associação Atlética Bosque Fundo · 2014/15 Clube Atlético Ponte Brava · 2015/16 Clube Atlético Vale Bravo · 2016/17 Associação Atlética Bosque Fundo · 2017/18 Associação Atlética Bosque Fundo · 2018/19 Clube Atlético Vale Bravo · 2019/20 Sociedade Esportiva Fonte Negra · 2020/21 União Várzea Branca · 2021/22 União Várzea Branca · 2022/23 Associação Atlética Bosque Fundo · 2023/24 Associação Atlética Bosque Fundo · 2024/25 Associação Atlética Bosque Fundo · 2025/26 Sociedade Esportiva Fonte Negra

### Argentina

Títulos: Club Llano Viejo 5 · Deportivo Arroyo Blanco 5 · Club Atlético Barranca Verde 5 · Club Deportivo Roca Alta 4 · Unión Monte Sereno 4 · Club Social y Deportivo Puente Alto 4 · Club Social y Deportivo Médano Verde 2 · Unión Cerro Nuevo 2 · Laguna Nueva Rugball Club 1 · Unión Roca Vieja 1 · Club Pampa Clara 1 · Fuente Honda Rugball Club 1 · Club Deportivo Barranca Clara 1.

1990/91 Club Llano Viejo · 1991/92 Club Llano Viejo · 1992/93 Club Llano Viejo · 1993/94 Laguna Nueva Rugball Club · 1994/95 Deportivo Arroyo Blanco · 1995/96 Club Deportivo Roca Alta · 1996/97 Club Deportivo Roca Alta · 1997/98 Club Atlético Barranca Verde · 1998/99 Club Deportivo Roca Alta · 1999/00 Club Deportivo Roca Alta · 2000/01 Club Llano Viejo · 2001/02 Unión Monte Sereno · 2002/03 Club Atlético Barranca Verde · 2003/04 Club Atlético Barranca Verde · 2004/05 Club Atlético Barranca Verde · 2005/06 Deportivo Arroyo Blanco · 2006/07 Unión Roca Vieja · 2007/08 Club Atlético Barranca Verde · 2008/09 Club Social y Deportivo Médano Verde · 2009/10 Club Social y Deportivo Médano Verde · 2010/11 Unión Monte Sereno · 2011/12 Unión Monte Sereno · 2012/13 Unión Cerro Nuevo · 2013/14 Unión Cerro Nuevo · 2014/15 Club Pampa Clara · 2015/16 Deportivo Arroyo Blanco · 2016/17 Club Llano Viejo · 2017/18 Club Social y Deportivo Puente Alto · 2018/19 Club Social y Deportivo Puente Alto · 2019/20 Fuente Honda Rugball Club · 2020/21 Club Social y Deportivo Puente Alto · 2021/22 Club Social y Deportivo Puente Alto · 2022/23 Deportivo Arroyo Blanco · 2023/24 Unión Monte Sereno · 2024/25 Deportivo Arroyo Blanco · 2025/26 Club Deportivo Barranca Clara

### Paraguai

Títulos: Unión Valle Bravo 5 · Club Deportivo Arroyo Ancho 3 · Arroyo Verde Rugball Club 3 · Puente Azul Rugball Club 3 · Deportivo Roca Nueva 3 · Club Cerro Ancho 3 · Deportivo Médano Azul 2 · Unión Laguna Colorada 2 · Club Social y Deportivo Médano Sereno 2 · Deportivo Barranca Azul 1 · Club Atlético Arroyo Negro 1 · Deportivo Fuente Vieja 1 · Barranca Verde Rugball Club 1 · Club Social y Deportivo Monte Alto 1 · Deportivo Médano Hondo 1 · Quebrada Nueva Rugball Club 1 · Club Monte Blanco 1 · Valle Dorado Rugball Club 1 · Unión Puente Negro 1.

1990/91 Club Deportivo Arroyo Ancho · 1991/92 Deportivo Médano Azul · 1992/93 Arroyo Verde Rugball Club · 1993/94 Unión Laguna Colorada · 1994/95 Unión Laguna Colorada · 1995/96 Unión Valle Bravo · 1996/97 Arroyo Verde Rugball Club · 1997/98 Deportivo Barranca Azul · 1998/99 Unión Valle Bravo · 1999/00 Club Atlético Arroyo Negro · 2000/01 Arroyo Verde Rugball Club · 2001/02 Deportivo Fuente Vieja · 2002/03 Unión Valle Bravo · 2003/04 Unión Valle Bravo · 2004/05 Barranca Verde Rugball Club · 2005/06 Unión Valle Bravo · 2006/07 Puente Azul Rugball Club · 2007/08 Puente Azul Rugball Club · 2008/09 Puente Azul Rugball Club · 2009/10 Club Deportivo Arroyo Ancho · 2010/11 Deportivo Roca Nueva · 2011/12 Club Social y Deportivo Monte Alto · 2012/13 Deportivo Médano Hondo · 2013/14 Quebrada Nueva Rugball Club · 2014/15 Club Cerro Ancho · 2015/16 Club Cerro Ancho · 2016/17 Deportivo Roca Nueva · 2017/18 Deportivo Médano Azul · 2018/19 Deportivo Roca Nueva · 2019/20 Club Social y Deportivo Médano Sereno · 2020/21 Club Social y Deportivo Médano Sereno · 2021/22 Club Monte Blanco · 2022/23 Valle Dorado Rugball Club · 2023/24 Club Deportivo Arroyo Ancho · 2024/25 Club Cerro Ancho · 2025/26 Unión Puente Negro

## Prémios Rugball

| Época | Melhor jogador | Melhor treinador | Futuro talento |
|---|---|---|---|
| 1990/91 | Christoph Dietrich (SV Silbergrund) | Enzo Furtado (Esporte Clube Lagoa Velha) | Wyatt Thornton (Kestrelwood United) |
| 1991/92 | Håkon Fossum (FK Isskog) | Rhys Barraclough (Hawkcott Swifts) | Wyatt Thornton (Kestrelwood United) |
| 1992/93 | Wyatt Thornton (Kestrelwood United) | Valentín Villalba (Clube Atlético Vale Negro) | Wyatt Thornton (Kestrelwood United) |
| 1993/94 | Ville Kallio (Stade Phare Serein) | Owen Fairbanks (Stade Phare Serein) | Gonçalo Valadares (SV Wolfsfeld) |
| 1994/95 | Sion Powell (Stentorp Rugballklub) | Mason Bancroft (Copperwood Rugball Club) | Anders Lund (Rugball-Club Wolfsbrück) |
| 1995/96 | Filip Sjöberg (Korpstad SK) | Finlay Fergusson (Thorngate Athletic) | Joe Thackeray (Sedgestow Wanderers) |
| 1996/97 | Gregor Dalgleish (Tormuir Thistle) | Kalle Virtanen (Hollowpoint Comets) | Hywel Pritchard (Kestrelleigh Swifts) |
| 1997/98 | Raffaele Marchetti (Associazione Sportiva Ponte Sereno) | Santiago Trejo (Copperwood Rugball Club) | Matheus Uchoa (Associação Atlética Bosque Fundo) |
| 1998/99 | Cai Prosser (SV Silbergrund) | Niko Niemi (Atlético Serra Nova) | Leonardo Núñez (Entente Étang Bleu) |
| 1999/00 | Raffaele Marchetti (Associazione Sportiva Ponte Sereno) | Óscar Navarro (Sociedad Deportiva Arena Blanca) | Leon Busch (Rugball-Club Rabenberg) |
| 2000/01 | Adrián Carrasco (Kestrelworth FC) | Elliot Lockwood (Kestrelworth FC) | Bruno Pellegrini (Quercia Grigia Rugball Club) |
| 2001/02 | Sion Powell (Stentorp Rugballklub) | Caetano Seixas (Harborhaven Rugball Club) | Macsen Nicholas (Caerddu Rugball Club) |
| 2002/03 | Til Pohl (Silverwood Athletic) | Caetano Seixas (Harborhaven Rugball Club) | Jaime Quintana (Sociedad Deportiva Arena Roja) |
| 2003/04 | Til Pohl (Silverwood Athletic) | Tomás Cuesta (Olympique Lande Blanche) | Til Dietrich (SC Grausee) |
| 2004/05 | Andrea Farina (Virtus Fiume Azzurro) | Óscar Navarro (Sociedad Deportiva Arena Blanca) | Mauro Amaral (Atlético Serra Nova) |
| 2005/06 | Til Pohl (Silverwood Athletic) | Derek Hayes (Prairieridge United) | Álvaro Aranda (Unión Sierra Dorada) |
| 2006/07 | Til Pohl (Silverwood Athletic) | Olli Virtanen (Järvimäki Rugball) | Thiago Leme (Associação Atlética Bosque Fundo) |
| 2007/08 | Garrett Ingram (Harborhaven Rugball Club) | Elliot Lockwood (Kestrelworth FC) | Fabio Caruso (Quercia Grigia Rugball Club) |
| 2008/09 | Tegid Nicholas (SV Wolfsfeld) | Konstantin Graf (Unión Sierra Dorada) | Nolan Fairbanks (Deportivo Quebrada Dorada) |
| 2009/10 | Tegid Nicholas (SV Wolfsfeld) | Ezequiel Salinas (B Stengård) | Joaquín Godoy (Granitehaven Rugball Club) |
| 2010/11 | Tegid Nicholas (SV Wolfsfeld) | Charlie Dobson (SV Wolfsfeld) | Thiago Godoy (Hawkcott Swifts) |
| 2011/12 | Tegid Nicholas (SV Wolfsfeld) | Charlie Dobson (SV Wolfsfeld) | Eero Hakala (Stade Tour Verte) |
| 2012/13 | Mathis Marais (Stade Tour Verte) | Marcelo Queiroz (Greygate Rugball Club) | Eero Hakala (Stade Tour Verte) |
| 2013/14 | Mathis Marais (Stade Tour Verte) | Rodrigo Pacheco (Greygate Rugball Club) | Mauricio Ríos (Atlético Mirador Claro) |
| 2014/15 | Mathis Marais (Stade Tour Verte) | Iván Domínguez (Club Pampa Clara) | Hugo Jacquet (Association Sportive Combe Profonde) |
| 2015/16 | Enzo Paixão (Rugball-Club Wolfsbrück) | Oliver Dalgaard (Falketorp Fremad) | Pontus Dahlgren (Associazione Sportiva Colle Rosso) |
| 2016/17 | Enzo Paixão (Rugball-Club Wolfsbrück) | Mathias Brekke (Elderleigh Albion) | Everton Albuquerque (União Várzea Branca) |
| 2017/18 | Nils Palmqvist (Korplund SK) | Henri Ahonen (Urheiluseura Haukkasalo) | Rasmus Jokinen (SV Silberhain) |
| 2018/19 | Emil Frederiksen (Ravnerup IK) | Shane Northcutt (Cercle Phare Doré) | Tiago Rebelo (Ekdal BK) |
| 2019/20 | Ezequiel Acosta (Kestrelford Comets) | Llŷr Howells (Ferncott Athletic) | Brandon Holloway (Harborcreek United) |
| 2020/21 | Harvey Thackeray (Kestrelford Comets) | Trygve Eide (Wrenhurst Athletic) | Sixten Ekström (Union Sportive Roche Bleue) |
| 2021/22 | Blake Sutton (União Várzea Branca) | Hampus Granqvist (Cerro Nuevo Rugball Club) | Jaime Valverde (Sociedad Deportiva Arena Blanca) |
| 2022/23 | Facundo Cabrera (Stade Pont Blanc) | Henri Ahonen (Greyleigh Rugball Club) | Ville Palmqvist (Club Atlético Fuente Negra) |
| 2023/24 | Philipp Albrecht (Rugball-Club Rabenberg) | Morgan Jenkins (Atlético Ribera Honda) | Finlay Dalgleish (Marshthwaite Rugball Club) |
| 2024/25 | Lauri Heikkilä (Cerro Nuevo Rugball Club) | Eero Tuominen (Seura Kotkaharju) | Linus Nyström (Rönnäs Rugball) |
| 2025/26 | Sebastián Ríos (Thundermere FC) | Gaëtan Bouchard (Sociedade Desportiva Serra Negra) | Leonardo Ledesma (Ravenbrook Rugball Club) |

## Acontecimentos

**1992/93**

- Investidor: o empresário Aled Hopkin (País de Gales) compra o Torre Verde Rugball Clube: cerca de 14 M€ por época durante 6 épocas
- Crise: Skjærvik IF: o presidente gastou acima das posses; 21 M€ de reservas afinal não existem, dívida de 21 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Hollowcreek FC: 6 talentos de uma vez (o maior, Grant Yates, potencial 92)
- Geração de ouro: Geração de ouro na academia do Sociedade Desportiva Ponte Dourada: 6 talentos de uma vez (o maior, Aurélio Pimentel, potencial 92)
- Geração de ouro: Geração de ouro na academia do Associazione Sportiva Fonte Nera: 6 talentos de uma vez (o maior, Samuele Pellegrini, potencial 92)
- Geração de ouro: Geração de ouro na academia do Atletico Prato Vecchio: 5 talentos de uma vez (o maior, Alessio Orlando, potencial 92)

**1993/94**

- Investidor: o empresário Sondre Isaksen (Noruega) compra o Club Deportivo Roca Brava: cerca de 3 M€ por época durante 9 épocas
- Investidor: o fundo de investimento Valadares Holdings compra o Grupo Desportivo Pedra Ruiva: cerca de 16 M€ por época durante 9 épocas
- Investidor: o grupo industrial Llorente Capital compra o Sociedad Deportiva Puente Negro: cerca de 27 M€ por época durante 5 épocas
- Investidor: o fundo de investimento Thackeray Holdings compra o Thorngate Athletic: cerca de 28 M€ por época durante 8 épocas
- Geração de ouro: Geração de ouro na academia do Polisportiva Poggio Azzurro: 6 talentos de uma vez (o maior, Gabriele Caruso, potencial 92)
- Geração de ouro: Geração de ouro na academia do SK Sjømo: 6 talentos de uma vez (o maior, Jostein Brekke, potencial 92)

**1994/95**

- Crise: Korppiniemi Pallo: auditoria revela contas falsificadas; 55 M€ de reservas afinal não existem, dívida de 19 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Ravencreek Ironmen: 6 talentos de uma vez (o maior, Garrett Ellison, potencial 92)
- Geração de ouro: Geração de ouro na academia do Club Deportivo Pampa Nueva: 4 talentos de uma vez (o maior, Federico Godoy, potencial 92)
- Geração de ouro: Geração de ouro na academia do Ardross Rovers: 5 talentos de uma vez (o maior, Craig Buchanan, potencial 92)
- Geração de ouro: Geração de ouro na academia do Mosehavn IF: 6 talentos de uma vez (o maior, Mads Kjær, potencial 92)
- Geração de ouro: Geração de ouro na academia do FC Strandnæs: 5 talentos de uma vez (o maior, Esben Enevoldsen, potencial 92)

**1995/96**

- Geração de ouro: Geração de ouro na academia do Granitehaven Rugball Club: 5 talentos de uma vez (o maior, Austin Underwood, potencial 92)

**1996/97**

- Investidor: o grupo industrial Juárez Holdings compra o Unión Roca Vieja: cerca de 8 M€ por época durante 7 épocas
- Crise: Deportivo Arroyo Blanco: o presidente gastou acima das posses; 112 M€ de reservas afinal não existem, dívida de 17 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Unión Cerro Colorado: 6 talentos de uma vez (o maior, Federico Villalba, potencial 92)
- Geração de ouro: Geração de ouro na academia do Arroyo Verde Rugball Club: 4 talentos de uma vez (o maior, Lautaro Godoy, potencial 92)
- Geração de ouro: Geração de ouro na academia do União Torre Azul: 6 talentos de uma vez (o maior, Afonso Falcão, potencial 92)
- Geração de ouro: Geração de ouro na academia do IF Haukkakoski: 5 talentos de uma vez (o maior, Matias Järvinen, potencial 92)
- Geração de ouro: Geração de ouro na academia do Nantfrân Town: 4 talentos de uma vez (o maior, Cai Prosser, potencial 92)

**1997/98**

- Investidor: o grupo industrial Lindgren Group compra o IF Röndal: cerca de 12 M€ por época durante 8 épocas
- Crise: Laguna Dorada Rugball Club: o presidente gastou acima das posses; 103 M€ de reservas afinal não existem, dívida de 37 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Social y Deportivo Torre Verde: 4 talentos de uma vez (o maior, Joaquín Cáceres, potencial 92)
- Geração de ouro: Geração de ouro na academia do Fonte Velha Rugball Clube: 6 talentos de uma vez (o maior, Valter Falcão, potencial 92)

**1998/99**

- Investidor sai: o empresário Aled Hopkin (País de Gales) deixa o Torre Verde Rugball Clube ao fim de 6 épocas
- Investidor sai: o grupo industrial Llorente Capital deixa o Sociedad Deportiva Puente Negro ao fim de 5 épocas
- Investidor: o empresário Adrián Aranda (Espanha) compra o IF Jokisaari: cerca de 10 M€ por época durante 9 épocas
- Crise: Virtus Monte Largo: o presidente gastou acima das posses; 246 M€ de reservas afinal não existem, dívida de 53 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**1999/00**

- Investidor: o empresário Íker Ibarra compra o Unión Laguna Dorada: cerca de 21 M€ por época durante 9 épocas

**2000/01**

- Investidor: o empresário Zachary Northcutt compra o Cedarcreek Comets: cerca de 22 M€ por época durante 9 épocas
- Investidor sai: o fundo de investimento Valadares Holdings sai de repente do Grupo Desportivo Pedra Ruiva
- Investidor: o fundo de investimento Montero Capital compra o Club Puente Rojo: cerca de 31 M€ por época durante 7 épocas
- Investidor: o empresário Sixten Wallin (Suécia) compra o Greyleigh Rugball Club: cerca de 26 M€ por época durante 5 épocas
- Investidor: o fundo de investimento Moen Capital compra o IL Fururud: cerca de 10 M€ por época durante 7 épocas
- Crise: Balholm FC: auditoria revela contas falsificadas; 200 M€ de reservas afinal não existem, dívida de 27 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Strathholm FC: 6 talentos de uma vez (o maior, Ross Wishart, potencial 92)

**2001/02**

- Investidor sai: o fundo de investimento Thackeray Holdings deixa o Thorngate Athletic ao fim de 8 épocas
- Investidor sai: o grupo industrial Lindgren Group sai de repente do IF Röndal
- Crise: Bengowan Rovers: auditoria revela contas falsificadas; 269 M€ de reservas afinal não existem, dívida de 22 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do SV Silberhain: 5 talentos de uma vez (o maior, Florian Pohl, potencial 92)

**2002/03**

- Investidor sai: o empresário Sondre Isaksen (Noruega) deixa o Club Deportivo Roca Brava ao fim de 9 épocas
- Geração de ouro: Geração de ouro na academia do Olympique Étang Vieux: 5 talentos de uma vez (o maior, Julien Sauvage, potencial 92)
- Geração de ouro: Geração de ouro na academia do Virtus Poggio Vecchio: 6 talentos de uma vez (o maior, Leonardo De Santis, potencial 92)
- Geração de ouro: Geração de ouro na academia do Heronleigh Athletic: 4 talentos de uma vez (o maior, Freddie Dobson, potencial 92)
- Geração de ouro: Geração de ouro na academia do Gransted Rugballklub: 4 talentos de uma vez (o maior, Lasse Skov, potencial 92)

**2003/04**

- Investidor sai: o grupo industrial Juárez Holdings deixa o Unión Roca Vieja ao fim de 7 épocas

**2004/05**

- Investidor: o empresário Toby Cartwright (Inglaterra) compra o B Stengård: cerca de 18 M€ por época durante 5 épocas
- Geração de ouro: Geração de ouro na academia do Club Fuente Nueva: 5 talentos de uma vez (o maior, Iván Zárate, potencial 92)
- Geração de ouro: Geração de ouro na academia do Club Atlético Torre Honda: 6 talentos de uma vez (o maior, Santiago Ibáñez, potencial 92)
- Geração de ouro: Geração de ouro na academia do Club Cerro Bravo: 6 talentos de uma vez (o maior, Emiliano Figueroa, potencial 92)
- Geração de ouro: Geração de ouro na academia do Club Médano Claro: 4 talentos de uma vez (o maior, Ezequiel Juárez, potencial 92)

**2005/06**

- Investidor sai: o empresário Sixten Wallin (Suécia) deixa o Greyleigh Rugball Club ao fim de 5 épocas
- Investidor sai: o fundo de investimento Moen Capital sai de repente do IL Fururud
- Crise: Kuusikoski Pallo: o presidente gastou acima das posses; 353 M€ de reservas afinal não existem, dívida de 35 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**2006/07**

- Investidor sai: o fundo de investimento Montero Capital sai de repente do Club Puente Rojo
- Geração de ouro: Geração de ouro na academia do IF Röndal: 6 talentos de uma vez (o maior, Kalle Rosén, potencial 92)

**2007/08**

- Investidor sai: o empresário Adrián Aranda (Espanha) deixa o IF Jokisaari ao fim de 9 épocas
- Investidor: o grupo industrial Villalba Group (Argentina) compra o Lyngheim BK: cerca de 18 M€ por época durante 6 épocas
- Geração de ouro: Geração de ouro na academia do Benbrae Swifts: 5 talentos de uma vez (o maior, Scott Galbraith, potencial 92)

**2008/09**

- Investidor sai: o empresário Íker Ibarra deixa o Unión Laguna Dorada ao fim de 9 épocas
- Crise: Deportivo Pampa Verde: o presidente gastou acima das posses; 624 M€ de reservas afinal não existem, dívida de 53 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Thornley Swifts: 6 talentos de uma vez (o maior, Reece Hollins, potencial 92)
- Geração de ouro: Geração de ouro na academia do CPD Abercoed: 4 talentos de uma vez (o maior, Dafydd Griffiths, potencial 92)

**2009/10**

- Investidor sai: o empresário Zachary Northcutt deixa o Cedarcreek Comets ao fim de 9 épocas
- Investidor sai: o empresário Toby Cartwright (Inglaterra) deixa o B Stengård ao fim de 5 épocas
- Crise: SK Furuhaug: auditoria revela contas falsificadas; 719 M€ de reservas afinal não existem, dívida de 27 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**2010/11**

- Crise: Granitecreek Rugball Club: o presidente gastou acima das posses; 364 M€ de reservas afinal não existem, dívida de 119 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Union Sportive Rive Neuve: 4 talentos de uma vez (o maior, Preston Sutton, potencial 92)
- Geração de ouro: Geração de ouro na academia do Hawkcott Swifts: 4 talentos de uma vez (o maior, Jack Ibbotson, potencial 92)
- Geração de ouro: Geração de ouro na academia do Heronwell FC: 4 talentos de uma vez (o maior, Rhys Netherton, potencial 92)
- Falência: Unione Sportiva Ponte Chiaro

**2011/12**

- Crise: Ekdal BK: auditoria revela contas falsificadas; 665 M€ de reservas afinal não existem, dívida de 46 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Deportivo Vega Clara: 4 talentos de uma vez (o maior, Íker Robles, potencial 92)
- Geração de ouro: Geração de ouro na academia do Laguna Clara Rugball Club: 5 talentos de uma vez (o maior, Ignacio Gallardo, potencial 92)
- Geração de ouro: Geração de ouro na academia do Union Sportive Lande Noire: 6 talentos de uma vez (o maior, Hugo Barbier, potencial 92)
- Geração de ouro: Geração de ouro na academia do Hawkcott Swifts: 5 talentos de uma vez (o maior, Toby Pennington, potencial 92)

**2012/13**

- Geração de ouro: Geração de ouro na academia do Outeiro Claro Rugball Clube: 6 talentos de uma vez (o maior, Lucas Campos, potencial 92)

**2013/14**

- Investidor: o empresário Bruno Cabrera compra o Deportivo Médano Azul: cerca de 8 M€ por época durante 5 épocas
- Investidor sai: o grupo industrial Villalba Group (Argentina) deixa o Lyngheim BK ao fim de 6 épocas
- Crise: Graniterun Athletic: auditoria revela contas falsificadas; 94 M€ de reservas afinal não existem, dívida de 146 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Greygate Rugball Club: 5 talentos de uma vez (o maior, Sam Thackeray, potencial 92)

**2014/15**

- Geração de ouro: Geração de ouro na academia do Club Médano Hondo: 4 talentos de uma vez (o maior, Iván Godoy, potencial 92)
- Geração de ouro: Geração de ouro na academia do Olympique Étang Profond: 4 talentos de uma vez (o maior, Théo Perrin, potencial 92)

**2015/16**

- Investidor sai: o empresário Bruno Cabrera sai de repente do Deportivo Médano Azul
- Crise: União Torre Nova: auditoria revela contas falsificadas; 457 M€ de reservas afinal não existem, dívida de 55 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Associação Desportiva Fonte Verde: 5 talentos de uma vez (o maior, Óscar Vilela, potencial 92)
- Geração de ouro: Geração de ouro na academia do Ardross Rovers: 6 talentos de uma vez (o maior, Angus MacAulay, potencial 92)
- Falência: Ravenholme Rovers

**2016/17**

- Crise: Clube Fonte Alta: o presidente gastou acima das posses; 697 M€ de reservas afinal não existem, dívida de 58 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Prairievale Ironmen: 5 talentos de uma vez (o maior, Mason Thornton, potencial 92)

**2017/18**

- Investidor: o fundo de investimento Arrieta Holdings compra o Vega Vieja Rugball Club: cerca de 49 M€ por época durante 5 épocas
- Geração de ouro: Geração de ouro na academia do Unión Cerro Colorado: 4 talentos de uma vez (o maior, Valentín Zárate, potencial 92)
- Geração de ouro: Geração de ouro na academia do CPD Abercoed: 6 talentos de uma vez (o maior, Gethin Prosser, potencial 92)

**2018/19**

- Investidor: o fundo de investimento Bermejo Capital (Espanha) compra o Wrengate FC: cerca de 75 M€ por época durante 6 épocas
- Crise: IF Kivioja: o presidente gastou acima das posses; 698 M€ de reservas afinal não existem, dívida de 34 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do União Rocha Dourada: 4 talentos de uma vez (o maior, Gilberto Vasconcelos, potencial 92)
- Geração de ouro: Geração de ouro na academia do Heronleigh Athletic: 5 talentos de uma vez (o maior, Charlie Ramsbottom, potencial 92)
- Geração de ouro: Geração de ouro na academia do Lindå IK: 6 talentos de uma vez (o maior, Sixten Palmqvist, potencial 92)

**2019/20**

- Geração de ouro: Geração de ouro na academia do Ravenbrook Rugball Club: 5 talentos de uma vez (o maior, Derek Sutton, potencial 92)
- Geração de ouro: Geração de ouro na academia do Club Deportivo Arena Nueva: 5 talentos de uma vez (o maior, Íker Lozano, potencial 92)
- Falência: Ravenholme Rovers

**2020/21**

- Investidor: o empresário Oliver Stanworth compra o Brambleley Wanderers: cerca de 62 M€ por época durante 5 épocas
- Crise: Korppiniemi Pallo: o presidente gastou acima das posses; 566 M€ de reservas afinal não existem, dívida de 36 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**2021/22**

- Crise: Union Sportive Combe Blanche: auditoria revela contas falsificadas; 660 M€ de reservas afinal não existem, dívida de 90 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Strathholm FC: 6 talentos de uma vez (o maior, Murray Moffat, potencial 92)

**2022/23**

- Investidor sai: o fundo de investimento Arrieta Holdings deixa o Vega Vieja Rugball Club ao fim de 5 épocas
- Investidor sai: o empresário Oliver Stanworth sai de repente do Brambleley Wanderers
- Crise: SV Silbergrund: auditoria revela contas falsificadas; 539 M€ de reservas afinal não existem, dívida de 131 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Deportivo Quebrada Vieja: 6 talentos de uma vez (o maior, Santiago Ibáñez, potencial 92)
- Geração de ouro: Geração de ouro na academia do Deportivo Fuente Vieja: 4 talentos de uma vez (o maior, Valentín Escobar, potencial 92)
- Geração de ouro: Geração de ouro na academia do Llano Alto Rugball Club: 4 talentos de uma vez (o maior, Adrián Echevarría, potencial 92)
- Geração de ouro: Geração de ouro na academia do TSV Graufeld: 4 talentos de uma vez (o maior, Benedikt Graf, potencial 92)
- Falência: Unione Sportiva Ponte Chiaro

**2023/24**

- Investidor: o grupo industrial Holanda Capital (Brasil) compra o Polisportiva Fonte Alta: cerca de 40 M€ por época durante 5 épocas
- Crise: Barranca Clara Rugball Club: o presidente gastou acima das posses; 904 M€ de reservas afinal não existem, dívida de 47 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Koivumäki RC: 4 talentos de uma vez (o maior, Rasmus Hakala, potencial 85)
- Falência: Summitford Pioneers
- Falência: Étang Serein Rugball Club
- Falência: Ravenholme Rovers

**2024/25**

- Investidor: o empresário Raul Amaral (Portugal) compra o VfR Tannengrund: cerca de 65 M€ por época durante 6 épocas
- Investidor sai: o fundo de investimento Bermejo Capital (Espanha) deixa o Wrengate FC ao fim de 6 épocas
- Crise: Deportivo Roca Nueva: auditoria revela contas falsificadas; 643 M€ de reservas afinal não existem, dívida de 13 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Maplebluff FC: 4 talentos de uma vez (o maior, Grant Calloway, potencial 92)

**2025/26**

- Investidor: o fundo de investimento Llewellyn Holdings (País de Gales) compra o Älvvik FF: cerca de 26 M€ por época durante 6 épocas
- Crise: Sjöby IK: auditoria revela contas falsificadas; 819 M€ de reservas afinal não existem, dívida de 84 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Björkdal SK: 4 talentos de uma vez (o maior, Casper Rosén, potencial 92)

## Contas dos clubes Platinum (valores a meio, em milhões de euros)

| Época | Receita | Salários / receita | Resultado / receita | Caixa no fim |
|---|---|---|---|---|
| 1990/91 | 12.8 | 44% | 39% | 8 |
| 1995/96 | 17.0 | 47% | 29% | 37 |
| 2000/01 | 22.7 | 41% | 28% | 70 |
| 2005/06 | 28.6 | 34% | 30% | 108 |
| 2010/11 | 33.3 | 34% | 33% | 148 |
| 2015/16 | 36.9 | 30% | 31% | 206 |
| 2020/21 | 44.7 | 31% | 31% | 267 |
| 2025/26 | 55.5 | 29% | 37% | 355 |

Os clubes acumulam dinheiro sem o gastar: é o principal defeito desta corrida, a corrigir na próxima (ver `docs/09-arquitetura.md`).

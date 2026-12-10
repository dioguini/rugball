# História do Rugball, 1990–2026 (semente `rugball-1990`)

Resumo da história completa simulada: 36 épocas, de 1990/91 a 2025/26, mais 9 Mundiais. As épocas até 1999/2000 são amadoras; o profissionalismo começa em 2000/01.

Tudo é inventado: clubes, pessoas, marcas e patrocinadores.

Esta é a quarta corrida. Em relação à segunda, os clubes gastam o dinheiro em vez de o acumular (salários pela riqueza do clube, obras e instalações, equipa técnica, fundação e imposto sobre o lucro) e adaptam-se: os treinadores mudam de estilo conforme os resultados, os presidentes ajustam os gastos e os clubes copiam os da frente. Em relação à terceira, o limite salarial conta com a prestação do estádio e a dívida, e a falência perdoa parte da dívida (a terceira teve 128 falências, esta tem 4).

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
| 1994 | Canadá | **Argentina** | Finlândia |
| 1998 | México | **Paraguai** | EUA |
| 2002 | Brasil | **México** | Itália |
| 2006 | Argentina | **Inglaterra** | França |
| 2010 | Paraguai | **Alemanha** | Suécia |
| 2014 | Portugal | **Escócia** | Dinamarca |
| 2018 | Espanha | **Portugal** | Escócia |
| 2022 | França | **Alemanha** | México |
| 2026 | Itália | **Paraguai** | Finlândia |

## Europeus

| Ano | Vencedor | Finalista vencido |
|---|---|---|
| 1992 | **Finlândia** | Suécia |
| 1996 | **Itália** | Suécia |
| 2000 | **Inglaterra** | França |
| 2004 | **Inglaterra** | França |
| 2008 | **Escócia** | Portugal |
| 2012 | **País de Gales** | Espanha |
| 2016 | **Noruega** | País de Gales |
| 2020 | **Finlândia** | Dinamarca |
| 2024 | **País de Gales** | Dinamarca |

## Taças das Américas de seleções

| Ano | Vencedor | Finalista vencido |
|---|---|---|
| 1992 | **Paraguai** | Brasil |
| 1996 | **Argentina** | Paraguai |
| 2000 | **Paraguai** | Canadá |
| 2004 | **Canadá** | EUA |
| 2008 | **Brasil** | EUA |
| 2012 | **México** | Argentina |
| 2016 | **Paraguai** | México |
| 2020 | **Argentina** | México |
| 2024 | **Paraguai** | Argentina |

## Provas de clubes

| Época | Champions Cup | European Trophy | Americas Cup | Americas Trophy | Intercontinental |
|---|---|---|---|---|---|
| 1990/91 | **—** | — | — | — | — |
| 1991/92 | **SV Wolfsfeld** | SV Silbergrund | Willowhaven Pioneers | Club Llano Viejo | Willowhaven Pioneers |
| 1992/93 | **IF Järvioja** | B Nordsted | Associação Atlética Bosque Fundo | Sociedade Esportiva Fonte Negra | IF Järvioja |
| 1993/94 | **Nordvoll BK** | Grupo Desportivo Pedra Branca | Médano Viejo Rugball Club | Unión Puente Negro | Nordvoll BK |
| 1994/95 | **Aberfedw Dragons** | Virtus Monte Largo | Silverwood Athletic | Willowhaven Pioneers | Aberfedw Dragons |
| 1995/96 | **IF Falkberg** | Korpstad SK | Willowhaven Pioneers | Deportivo Roca Nueva | Willowhaven Pioneers |
| 1996/97 | **Virtus Colle Azzurro** | Birkeby BK | Silverwood Athletic | Club Social y Deportivo Puente Verde | Virtus Colle Azzurro |
| 1997/98 | **Kestrelworth FC** | Atletico Lago Rosso | Union Sportive Combe Blanche | Club Atlético Fuente Negra | Union Sportive Combe Blanche |
| 1998/99 | **Atletico Lago Rosso** | FC Lumiranta | Willowhaven Pioneers | Laguna Dorada Rugball Club | Atletico Lago Rosso |
| 1999/00 | **Rönnäs Rugball** | FC Falkegård | Union Sportive Combe Blanche | Silverwood Athletic | Rönnäs Rugball |
| 2000/01 | **Brynonn Town** | B Nordsted | Laguna Dorada Rugball Club | Barranca Clara Rugball Club | Laguna Dorada Rugball Club |
| 2001/02 | **IF Kivioja** | Korpstad SK | Hollowpoint Comets | Hollowcreek FC | IF Kivioja |
| 2002/03 | **IF Falkberg** | Seura Lumikoski | Grêmio Esportivo Ribeira Serena | Laguna Dorada Rugball Club | Grêmio Esportivo Ribeira Serena |
| 2003/04 | **IF Järvioja** | Entente Mont Profond | Grêmio Esportivo Ribeira Serena | Harborhaven Rugball Club | IF Järvioja |
| 2004/05 | **IF Falkberg** | Virtus Monte Largo | Kestrelwood United | Laguna Nueva Rugball Club | IF Falkberg |
| 2005/06 | **Nordvoll BK** | Clwb Moeleithin | Deportivo Arroyo Blanco | Barranca Clara Rugball Club | Deportivo Arroyo Blanco |
| 2006/07 | **Virtus Monte Dorato** | Bengowan Rovers | Grêmio Esportivo Ribeira Serena | Club Deportivo Roca Alta | Grêmio Esportivo Ribeira Serena |
| 2007/08 | **Società Sportiva Piana Dorata** | Agrupación Deportiva Sierra Blanca | Harborstone United | Clube Atlético Bosque Ruivo | Harborstone United |
| 2008/09 | **IF Kivioja** | Atlético Serra Nova | Grêmio Esportivo Ribeira Serena | Willowhaven Pioneers | IF Kivioja |
| 2009/10 | **Baldhu FC** | Rugball-Club Wolfsbrück | Willowhaven Pioneers | Stade Bois Haut | Baldhu FC |
| 2010/11 | **Baldhu FC** | IF Kivioja | Grêmio Esportivo Ribeira Serena | Club Atlético Barranca Verde | Grêmio Esportivo Ribeira Serena |
| 2011/12 | **Aberfedw Dragons** | SC Wolfsheim | Clube Atlético Vale Bravo | Willowridge United | Clube Atlético Vale Bravo |
| 2012/13 | **União Torre Nova** | Korppiniemi Pallo | Willowhaven Ironmen | Graniterun Athletic | Willowhaven Ironmen |
| 2013/14 | **Pitmhor Swifts** | Sedgeby Wanderers | Club Llano Viejo | Associação Atlética Várzea Velha | Pitmhor Swifts |
| 2014/15 | **Dolmaen Town** | SV Silbergrund | Club Atlético Fuente Negra | Willowridge United | Dolmaen Town |
| 2015/16 | **Dolmaen Town** | Pitmhor Swifts | Grêmio Esportivo Ribeira Serena | Club Atlético Fuente Negra | Grêmio Esportivo Ribeira Serena |
| 2016/17 | **Dolmaen Town** | IL Lyngstad | Club Atlético Barranca Verde | Harborstone United | Dolmaen Town |
| 2017/18 | **Club Deportivo Vega Alta** | IF Järvivaara | Club Atlético Barranca Verde | Deportivo Arroyo Blanco | Club Deportivo Vega Alta |
| 2018/19 | **FC Falkegård** | Rocha Dourada Rugball Clube | Graniterun Athletic | Club Deportivo Roca Alta | Graniterun Athletic |
| 2019/20 | **Kestrelworth FC** | Marshthwaite Rugball Club | Willowhaven Pioneers | Willowridge United | Willowhaven Pioneers |
| 2020/21 | **Korppiniemi Pallo** | Atlético Serra Nova | Laguna Dorada Rugball Club | União Várzea Branca | Korppiniemi Pallo |
| 2021/22 | **SK Istun** | Stentorp Rugballklub | Laguna Dorada Rugball Club | Club Barranca Honda | Laguna Dorada Rugball Club |
| 2022/23 | **Stade Pont Blanc** | Sjøheim Ballklubb | Laguna Dorada Rugball Club | Quebrada Azul Rugball Club | Laguna Dorada Rugball Club |
| 2023/24 | **Killee Rovers** | Hafodonn Town | Laguna Dorada Rugball Club | Médano Viejo Rugball Club | Killee Rovers |
| 2024/25 | **Grupo Desportivo Pedra Branca** | Hafodonn Town | Laguna Dorada Rugball Club | Deportivo Pampa Verde | Laguna Dorada Rugball Club |
| 2025/26 | **Stentorp Rugballklub** | Bengowan Rovers | Club Atlético Barranca Verde | Granitecreek Rugball Club | Stentorp Rugballklub |

Mais Champions Cups: IF Falkberg (Suécia) 3 · Dolmaen Town (País de Gales) 3 · IF Järvioja (Finlândia) 2 · Nordvoll BK (Noruega) 2 · Aberfedw Dragons (País de Gales) 2 · Kestrelworth FC (Inglaterra) 2 · IF Kivioja (Finlândia) 2 · Baldhu FC (Escócia) 2.

## Campeões nacionais (Liga Platinum)

### Portugal

Títulos: Atlético Serra Nova 11 · Grupo Desportivo Pedra Branca 6 · União Torre Nova 5 · Clube Fonte Alta 4 · União Bosque Bravo 3 · Clube Cerro Negro 2 · Sociedade Desportiva Penedo Branco 2 · Grupo Desportivo Ribeira Ruiva 1 · Grupo Desportivo Pedra Nova 1 · Associação Desportiva Ponte Azul 1.

1990/91 União Bosque Bravo · 1991/92 União Torre Nova · 1992/93 Clube Fonte Alta · 1993/94 Clube Cerro Negro · 1994/95 Atlético Serra Nova · 1995/96 Atlético Serra Nova · 1996/97 Clube Fonte Alta · 1997/98 Atlético Serra Nova · 1998/99 Atlético Serra Nova · 1999/00 Grupo Desportivo Ribeira Ruiva · 2000/01 União Torre Nova · 2001/02 Atlético Serra Nova · 2002/03 Grupo Desportivo Pedra Branca · 2003/04 Atlético Serra Nova · 2004/05 União Torre Nova · 2005/06 União Torre Nova · 2006/07 União Bosque Bravo · 2007/08 Grupo Desportivo Pedra Branca · 2008/09 Grupo Desportivo Pedra Branca · 2009/10 Grupo Desportivo Pedra Branca · 2010/11 Atlético Serra Nova · 2011/12 União Torre Nova · 2012/13 Atlético Serra Nova · 2013/14 Atlético Serra Nova · 2014/15 Sociedade Desportiva Penedo Branco · 2015/16 União Bosque Bravo · 2016/17 Atlético Serra Nova · 2017/18 Sociedade Desportiva Penedo Branco · 2018/19 Grupo Desportivo Pedra Branca · 2019/20 Grupo Desportivo Pedra Nova · 2020/21 Clube Fonte Alta · 2021/22 Atlético Serra Nova · 2022/23 Associação Desportiva Ponte Azul · 2023/24 Grupo Desportivo Pedra Branca · 2024/25 Clube Cerro Negro · 2025/26 Clube Fonte Alta

### Espanha

Títulos: Cerro Nuevo Rugball Club 12 · Sociedad Deportiva Arena Roja 7 · Atlético Cerro Viejo 5 · Llano Claro Rugball Club 3 · Sociedad Deportiva Arena Blanca 2 · Agrupación Deportiva Puente Viejo 2 · Laguna Clara Rugball Club 1 · Atlético Mirador Claro 1 · Sierra Azul Rugball Club 1 · Agrupación Deportiva Sierra Blanca 1 · Atlético Ribera Honda 1.

1990/91 Sociedad Deportiva Arena Blanca · 1991/92 Laguna Clara Rugball Club · 1992/93 Cerro Nuevo Rugball Club · 1993/94 Cerro Nuevo Rugball Club · 1994/95 Sociedad Deportiva Arena Roja · 1995/96 Sociedad Deportiva Arena Roja · 1996/97 Sociedad Deportiva Arena Blanca · 1997/98 Sociedad Deportiva Arena Roja · 1998/99 Atlético Cerro Viejo · 1999/00 Atlético Mirador Claro · 2000/01 Sierra Azul Rugball Club · 2001/02 Cerro Nuevo Rugball Club · 2002/03 Cerro Nuevo Rugball Club · 2003/04 Llano Claro Rugball Club · 2004/05 Cerro Nuevo Rugball Club · 2005/06 Cerro Nuevo Rugball Club · 2006/07 Sociedad Deportiva Arena Roja · 2007/08 Sociedad Deportiva Arena Roja · 2008/09 Agrupación Deportiva Sierra Blanca · 2009/10 Cerro Nuevo Rugball Club · 2010/11 Cerro Nuevo Rugball Club · 2011/12 Cerro Nuevo Rugball Club · 2012/13 Agrupación Deportiva Puente Viejo · 2013/14 Cerro Nuevo Rugball Club · 2014/15 Llano Claro Rugball Club · 2015/16 Cerro Nuevo Rugball Club · 2016/17 Agrupación Deportiva Puente Viejo · 2017/18 Atlético Cerro Viejo · 2018/19 Atlético Cerro Viejo · 2019/20 Atlético Ribera Honda · 2020/21 Atlético Cerro Viejo · 2021/22 Llano Claro Rugball Club · 2022/23 Atlético Cerro Viejo · 2023/24 Cerro Nuevo Rugball Club · 2024/25 Sociedad Deportiva Arena Roja · 2025/26 Sociedad Deportiva Arena Roja

### França

Títulos: Olympique Lande Blanche 12 · Stade Phare Serein 7 · Union Sportive Fontaine Verte 4 · Cercle Pierre Haute 4 · Stade Plaine Profonde 3 · Entente Mont Doré 2 · Stade Tour Verte 2 · Association Sportive Lande Sereine 1 · Stade Pont Blanc 1.

1990/91 Olympique Lande Blanche · 1991/92 Entente Mont Doré · 1992/93 Stade Phare Serein · 1993/94 Entente Mont Doré · 1994/95 Stade Plaine Profonde · 1995/96 Stade Phare Serein · 1996/97 Stade Phare Serein · 1997/98 Stade Phare Serein · 1998/99 Stade Phare Serein · 1999/00 Stade Phare Serein · 2000/01 Stade Plaine Profonde · 2001/02 Stade Tour Verte · 2002/03 Stade Tour Verte · 2003/04 Olympique Lande Blanche · 2004/05 Olympique Lande Blanche · 2005/06 Olympique Lande Blanche · 2006/07 Union Sportive Fontaine Verte · 2007/08 Union Sportive Fontaine Verte · 2008/09 Union Sportive Fontaine Verte · 2009/10 Union Sportive Fontaine Verte · 2010/11 Olympique Lande Blanche · 2011/12 Olympique Lande Blanche · 2012/13 Cercle Pierre Haute · 2013/14 Stade Phare Serein · 2014/15 Olympique Lande Blanche · 2015/16 Association Sportive Lande Sereine · 2016/17 Olympique Lande Blanche · 2017/18 Olympique Lande Blanche · 2018/19 Olympique Lande Blanche · 2019/20 Olympique Lande Blanche · 2020/21 Olympique Lande Blanche · 2021/22 Cercle Pierre Haute · 2022/23 Cercle Pierre Haute · 2023/24 Stade Pont Blanc · 2024/25 Stade Plaine Profonde · 2025/26 Cercle Pierre Haute

### Itália

Títulos: Virtus Monte Largo 6 · Atletico Lago Rosso 6 · Associazione Sportiva Ponte Sereno 6 · Atletico Poggio Grigio 3 · Virtus Colle Azzurro 3 · Associazione Sportiva Colle Rosso 3 · Unione Sportiva Riva Nuova 3 · Virtus Monte Dorato 2 · Società Sportiva Piana Bianca 1 · Società Sportiva Piana Dorata 1 · Atletico Fiume Nero 1 · Unione Sportiva Ponte Chiaro 1.

1990/91 Atletico Poggio Grigio · 1991/92 Atletico Poggio Grigio · 1992/93 Virtus Monte Largo · 1993/94 Società Sportiva Piana Bianca · 1994/95 Virtus Monte Largo · 1995/96 Virtus Colle Azzurro · 1996/97 Virtus Colle Azzurro · 1997/98 Atletico Lago Rosso · 1998/99 Virtus Monte Largo · 1999/00 Atletico Lago Rosso · 2000/01 Atletico Lago Rosso · 2001/02 Atletico Lago Rosso · 2002/03 Virtus Colle Azzurro · 2003/04 Virtus Monte Dorato · 2004/05 Associazione Sportiva Colle Rosso · 2005/06 Virtus Monte Dorato · 2006/07 Società Sportiva Piana Dorata · 2007/08 Associazione Sportiva Colle Rosso · 2008/09 Associazione Sportiva Ponte Sereno · 2009/10 Associazione Sportiva Colle Rosso · 2010/11 Associazione Sportiva Ponte Sereno · 2011/12 Associazione Sportiva Ponte Sereno · 2012/13 Associazione Sportiva Ponte Sereno · 2013/14 Atletico Poggio Grigio · 2014/15 Atletico Fiume Nero · 2015/16 Unione Sportiva Ponte Chiaro · 2016/17 Atletico Lago Rosso · 2017/18 Associazione Sportiva Ponte Sereno · 2018/19 Atletico Lago Rosso · 2019/20 Virtus Monte Largo · 2020/21 Virtus Monte Largo · 2021/22 Unione Sportiva Riva Nuova · 2022/23 Virtus Monte Largo · 2023/24 Associazione Sportiva Ponte Sereno · 2024/25 Unione Sportiva Riva Nuova · 2025/26 Unione Sportiva Riva Nuova

### Alemanha

Títulos: Rugball-Club Wolfsbrück 9 · TSV Falkengrund 5 · TSV Felsensee 5 · VfR Eichenstede 3 · SC Grausee 2 · SC Wolfsheim 2 · FC Steinfeld 2 · Rugball-Club Felsenhain 2 · SV Silbergrund 2 · FC Steinsee 2 · SV Wolfsfeld 1 · Rugball-Club Felsenberg 1.

1990/91 SV Wolfsfeld · 1991/92 Rugball-Club Felsenberg · 1992/93 TSV Falkengrund · 1993/94 SC Grausee · 1994/95 TSV Falkengrund · 1995/96 Rugball-Club Wolfsbrück · 1996/97 TSV Felsensee · 1997/98 SC Wolfsheim · 1998/99 FC Steinfeld · 1999/00 FC Steinfeld · 2000/01 TSV Falkengrund · 2001/02 TSV Falkengrund · 2002/03 Rugball-Club Wolfsbrück · 2003/04 SC Wolfsheim · 2004/05 TSV Falkengrund · 2005/06 Rugball-Club Felsenhain · 2006/07 TSV Felsensee · 2007/08 SV Silbergrund · 2008/09 TSV Felsensee · 2009/10 TSV Felsensee · 2010/11 TSV Felsensee · 2011/12 FC Steinsee · 2012/13 VfR Eichenstede · 2013/14 Rugball-Club Wolfsbrück · 2014/15 FC Steinsee · 2015/16 VfR Eichenstede · 2016/17 Rugball-Club Wolfsbrück · 2017/18 Rugball-Club Wolfsbrück · 2018/19 VfR Eichenstede · 2019/20 SV Silbergrund · 2020/21 Rugball-Club Felsenhain · 2021/22 SC Grausee · 2022/23 Rugball-Club Wolfsbrück · 2023/24 Rugball-Club Wolfsbrück · 2024/25 Rugball-Club Wolfsbrück · 2025/26 Rugball-Club Wolfsbrück

### Inglaterra

Títulos: Marshthwaite Rugball Club 8 · Sedgeby Wanderers 7 · Larchleigh Wanderers 5 · Kestrelworth FC 4 · Kestrelleigh Swifts 4 · Ravenholme Rovers 3 · Elderleigh Albion 2 · Heronleigh Athletic 1 · Sedgecombe Swifts 1 · Wrenleigh Albion 1.

1990/91 Ravenholme Rovers · 1991/92 Heronleigh Athletic · 1992/93 Sedgecombe Swifts · 1993/94 Larchleigh Wanderers · 1994/95 Kestrelworth FC · 1995/96 Sedgeby Wanderers · 1996/97 Kestrelworth FC · 1997/98 Sedgeby Wanderers · 1998/99 Kestrelworth FC · 1999/00 Larchleigh Wanderers · 2000/01 Larchleigh Wanderers · 2001/02 Sedgeby Wanderers · 2002/03 Sedgeby Wanderers · 2003/04 Sedgeby Wanderers · 2004/05 Ravenholme Rovers · 2005/06 Ravenholme Rovers · 2006/07 Marshthwaite Rugball Club · 2007/08 Marshthwaite Rugball Club · 2008/09 Marshthwaite Rugball Club · 2009/10 Marshthwaite Rugball Club · 2010/11 Marshthwaite Rugball Club · 2011/12 Marshthwaite Rugball Club · 2012/13 Larchleigh Wanderers · 2013/14 Elderleigh Albion · 2014/15 Sedgeby Wanderers · 2015/16 Marshthwaite Rugball Club · 2016/17 Kestrelleigh Swifts · 2017/18 Sedgeby Wanderers · 2018/19 Kestrelworth FC · 2019/20 Kestrelleigh Swifts · 2020/21 Kestrelleigh Swifts · 2021/22 Larchleigh Wanderers · 2022/23 Kestrelleigh Swifts · 2023/24 Elderleigh Albion · 2024/25 Marshthwaite Rugball Club · 2025/26 Wrenleigh Albion

### Escócia

Títulos: Killee Rovers 7 · Bengowan Rovers 7 · Baldhu FC 7 · Pitmhor Swifts 6 · Torlinn Rugball Club 4 · Ardross Rovers 2 · Inverburn FC 1 · Dunbrae Thistle 1 · Balholm FC 1.

1990/91 Killee Rovers · 1991/92 Bengowan Rovers · 1992/93 Bengowan Rovers · 1993/94 Inverburn FC · 1994/95 Dunbrae Thistle · 1995/96 Baldhu FC · 1996/97 Baldhu FC · 1997/98 Ardross Rovers · 1998/99 Ardross Rovers · 1999/00 Baldhu FC · 2000/01 Pitmhor Swifts · 2001/02 Pitmhor Swifts · 2002/03 Pitmhor Swifts · 2003/04 Pitmhor Swifts · 2004/05 Bengowan Rovers · 2005/06 Torlinn Rugball Club · 2006/07 Bengowan Rovers · 2007/08 Baldhu FC · 2008/09 Baldhu FC · 2009/10 Baldhu FC · 2010/11 Pitmhor Swifts · 2011/12 Baldhu FC · 2012/13 Pitmhor Swifts · 2013/14 Killee Rovers · 2014/15 Killee Rovers · 2015/16 Killee Rovers · 2016/17 Torlinn Rugball Club · 2017/18 Torlinn Rugball Club · 2018/19 Torlinn Rugball Club · 2019/20 Bengowan Rovers · 2020/21 Bengowan Rovers · 2021/22 Killee Rovers · 2022/23 Killee Rovers · 2023/24 Balholm FC · 2024/25 Killee Rovers · 2025/26 Bengowan Rovers

### País de Gales

Títulos: Brynonn Town 11 · Aberfedw Dragons 9 · Trehir Town 3 · Hafodonn Town 3 · Dolmaen Town 3 · Clwb Moeleithin 2 · Caerddu Rugball Club 1 · Clwb Maeswen 1 · Caerwen Town 1 · Abergoch Dragons 1 · Nantfrân Town 1.

1990/91 Caerddu Rugball Club · 1991/92 Trehir Town · 1992/93 Clwb Maeswen · 1993/94 Brynonn Town · 1994/95 Brynonn Town · 1995/96 Aberfedw Dragons · 1996/97 Brynonn Town · 1997/98 Brynonn Town · 1998/99 Brynonn Town · 1999/00 Brynonn Town · 2000/01 Aberfedw Dragons · 2001/02 Brynonn Town · 2002/03 Brynonn Town · 2003/04 Hafodonn Town · 2004/05 Brynonn Town · 2005/06 Brynonn Town · 2006/07 Clwb Moeleithin · 2007/08 Aberfedw Dragons · 2008/09 Aberfedw Dragons · 2009/10 Aberfedw Dragons · 2010/11 Aberfedw Dragons · 2011/12 Dolmaen Town · 2012/13 Aberfedw Dragons · 2013/14 Dolmaen Town · 2014/15 Dolmaen Town · 2015/16 Aberfedw Dragons · 2016/17 Aberfedw Dragons · 2017/18 Brynonn Town · 2018/19 Caerwen Town · 2019/20 Abergoch Dragons · 2020/21 Clwb Moeleithin · 2021/22 Hafodonn Town · 2022/23 Trehir Town · 2023/24 Nantfrân Town · 2024/25 Trehir Town · 2025/26 Hafodonn Town

### Noruega

Títulos: Skjærvik IF 10 · SK Furuhaug 7 · Nordvoll BK 6 · Isnes BK 3 · IL Lyngstad 2 · SK Sjømo 1 · Sjøheim Ballklubb 1 · Sølvstad BK 1 · FK Isskog 1 · IL Sjøset 1 · Isdal Ballklubb 1 · IL Granvang 1 · SK Istun 1.

1990/91 Nordvoll BK · 1991/92 Nordvoll BK · 1992/93 Skjærvik IF · 1993/94 Isnes BK · 1994/95 SK Sjømo · 1995/96 IL Lyngstad · 1996/97 Skjærvik IF · 1997/98 IL Lyngstad · 1998/99 Nordvoll BK · 1999/00 Skjærvik IF · 2000/01 Skjærvik IF · 2001/02 Skjærvik IF · 2002/03 Skjærvik IF · 2003/04 Skjærvik IF · 2004/05 Sjøheim Ballklubb · 2005/06 Sølvstad BK · 2006/07 Nordvoll BK · 2007/08 FK Isskog · 2008/09 Nordvoll BK · 2009/10 Isnes BK · 2010/11 Nordvoll BK · 2011/12 IL Sjøset · 2012/13 Isdal Ballklubb · 2013/14 IL Granvang · 2014/15 Isnes BK · 2015/16 SK Furuhaug · 2016/17 SK Furuhaug · 2017/18 SK Furuhaug · 2018/19 SK Furuhaug · 2019/20 SK Furuhaug · 2020/21 SK Istun · 2021/22 SK Furuhaug · 2022/23 Skjærvik IF · 2023/24 SK Furuhaug · 2024/25 Skjærvik IF · 2025/26 Skjærvik IF

### Suécia

Títulos: Korpstad SK 15 · Sjöby IK 5 · IF Falkberg 5 · GIF Vargnäs 3 · Rönnäs Rugball 3 · Norrnäs SK 2 · Ekdal BK 2 · Falksund SK 1.

1990/91 Norrnäs SK · 1991/92 Norrnäs SK · 1992/93 GIF Vargnäs · 1993/94 Sjöby IK · 1994/95 GIF Vargnäs · 1995/96 GIF Vargnäs · 1996/97 Korpstad SK · 1997/98 Korpstad SK · 1998/99 Rönnäs Rugball · 1999/00 Rönnäs Rugball · 2000/01 Rönnäs Rugball · 2001/02 Korpstad SK · 2002/03 Korpstad SK · 2003/04 IF Falkberg · 2004/05 IF Falkberg · 2005/06 Korpstad SK · 2006/07 Korpstad SK · 2007/08 Korpstad SK · 2008/09 Ekdal BK · 2009/10 Korpstad SK · 2010/11 Korpstad SK · 2011/12 IF Falkberg · 2012/13 IF Falkberg · 2013/14 Korpstad SK · 2014/15 Ekdal BK · 2015/16 Korpstad SK · 2016/17 Korpstad SK · 2017/18 Sjöby IK · 2018/19 Korpstad SK · 2019/20 IF Falkberg · 2020/21 Sjöby IK · 2021/22 Falksund SK · 2022/23 Sjöby IK · 2023/24 Sjöby IK · 2024/25 Korpstad SK · 2025/26 Korpstad SK

### Dinamarca

Títulos: Stentorp Rugballklub 11 · Birkeby BK 7 · FC Falkegård 5 · B Bakkedal 5 · B Nordsted 4 · B Stengård 2 · Søløse IF 1 · Ravnerup IK 1.

1990/91 FC Falkegård · 1991/92 Birkeby BK · 1992/93 Stentorp Rugballklub · 1993/94 FC Falkegård · 1994/95 Stentorp Rugballklub · 1995/96 Stentorp Rugballklub · 1996/97 B Nordsted · 1997/98 Stentorp Rugballklub · 1998/99 Birkeby BK · 1999/00 Stentorp Rugballklub · 2000/01 Stentorp Rugballklub · 2001/02 Birkeby BK · 2002/03 Birkeby BK · 2003/04 Stentorp Rugballklub · 2004/05 Stentorp Rugballklub · 2005/06 B Nordsted · 2006/07 Birkeby BK · 2007/08 Birkeby BK · 2008/09 Birkeby BK · 2009/10 B Bakkedal · 2010/11 B Stengård · 2011/12 B Bakkedal · 2012/13 B Bakkedal · 2013/14 B Nordsted · 2014/15 Søløse IF · 2015/16 B Bakkedal · 2016/17 B Bakkedal · 2017/18 Ravnerup IK · 2018/19 FC Falkegård · 2019/20 FC Falkegård · 2020/21 FC Falkegård · 2021/22 Stentorp Rugballklub · 2022/23 B Stengård · 2023/24 B Nordsted · 2024/25 Stentorp Rugballklub · 2025/26 Stentorp Rugballklub

### Finlândia

Títulos: IF Kivioja 8 · Korppiniemi Pallo 6 · Kuusikoski Pallo 6 · IF Järvioja 5 · FC Lumiranta 4 · Seura Lumikoski 3 · IF Järvivaara 2 · Seura Susivuori 1 · Kotkamäki Pallo 1.

1990/91 Seura Susivuori · 1991/92 IF Järvioja · 1992/93 FC Lumiranta · 1993/94 FC Lumiranta · 1994/95 Korppiniemi Pallo · 1995/96 IF Kivioja · 1996/97 IF Kivioja · 1997/98 IF Kivioja · 1998/99 IF Kivioja · 1999/00 IF Kivioja · 2000/01 IF Kivioja · 2001/02 IF Kivioja · 2002/03 Seura Lumikoski · 2003/04 FC Lumiranta · 2004/05 IF Järvioja · 2005/06 IF Järvioja · 2006/07 Kuusikoski Pallo · 2007/08 Kuusikoski Pallo · 2008/09 Kuusikoski Pallo · 2009/10 IF Järvioja · 2010/11 IF Järvioja · 2011/12 Kotkamäki Pallo · 2012/13 Kuusikoski Pallo · 2013/14 FC Lumiranta · 2014/15 Korppiniemi Pallo · 2015/16 IF Järvivaara · 2016/17 Korppiniemi Pallo · 2017/18 Korppiniemi Pallo · 2018/19 IF Järvivaara · 2019/20 Korppiniemi Pallo · 2020/21 IF Kivioja · 2021/22 Seura Lumikoski · 2022/23 Korppiniemi Pallo · 2023/24 Kuusikoski Pallo · 2024/25 Seura Lumikoski · 2025/26 Kuusikoski Pallo

### EUA

Títulos: Granitecreek Rugball Club 8 · Hollowpoint Comets 6 · Harborstone United 6 · Graniterun Athletic 4 · Kestrelford Comets 3 · Summitford Pioneers 2 · Harborcreek United 2 · Willowhaven Ironmen 2 · Kestrelrun Pioneers 1 · Maplegate United 1 · Hollowhaven Athletic 1.

1990/91 Summitford Pioneers · 1991/92 Kestrelford Comets · 1992/93 Kestrelford Comets · 1993/94 Summitford Pioneers · 1994/95 Hollowpoint Comets · 1995/96 Harborcreek United · 1996/97 Hollowpoint Comets · 1997/98 Hollowpoint Comets · 1998/99 Harborcreek United · 1999/00 Kestrelrun Pioneers · 2000/01 Harborstone United · 2001/02 Maplegate United · 2002/03 Harborstone United · 2003/04 Harborstone United · 2004/05 Granitecreek Rugball Club · 2005/06 Granitecreek Rugball Club · 2006/07 Harborstone United · 2007/08 Harborstone United · 2008/09 Kestrelford Comets · 2009/10 Granitecreek Rugball Club · 2010/11 Granitecreek Rugball Club · 2011/12 Willowhaven Ironmen · 2012/13 Willowhaven Ironmen · 2013/14 Hollowpoint Comets · 2014/15 Hollowpoint Comets · 2015/16 Hollowhaven Athletic · 2016/17 Granitecreek Rugball Club · 2017/18 Granitecreek Rugball Club · 2018/19 Harborstone United · 2019/20 Granitecreek Rugball Club · 2020/21 Hollowpoint Comets · 2021/22 Graniterun Athletic · 2022/23 Graniterun Athletic · 2023/24 Granitecreek Rugball Club · 2024/25 Graniterun Athletic · 2025/26 Graniterun Athletic

### Canadá

Títulos: Willowhaven Pioneers 15 · Union Sportive Combe Blanche 5 · Silverwood Athletic 5 · Willowridge United 4 · Stade Bois Haut 3 · Harborhaven Rugball Club 3 · Prairieridge United 1.

1990/91 Willowhaven Pioneers · 1991/92 Willowhaven Pioneers · 1992/93 Union Sportive Combe Blanche · 1993/94 Silverwood Athletic · 1994/95 Willowhaven Pioneers · 1995/96 Willowhaven Pioneers · 1996/97 Union Sportive Combe Blanche · 1997/98 Silverwood Athletic · 1998/99 Union Sportive Combe Blanche · 1999/00 Silverwood Athletic · 2000/01 Willowhaven Pioneers · 2001/02 Willowhaven Pioneers · 2002/03 Willowhaven Pioneers · 2003/04 Willowhaven Pioneers · 2004/05 Stade Bois Haut · 2005/06 Stade Bois Haut · 2006/07 Willowhaven Pioneers · 2007/08 Prairieridge United · 2008/09 Harborhaven Rugball Club · 2009/10 Harborhaven Rugball Club · 2010/11 Willowhaven Pioneers · 2011/12 Willowridge United · 2012/13 Willowhaven Pioneers · 2013/14 Harborhaven Rugball Club · 2014/15 Willowhaven Pioneers · 2015/16 Union Sportive Combe Blanche · 2016/17 Willowhaven Pioneers · 2017/18 Willowhaven Pioneers · 2018/19 Willowhaven Pioneers · 2019/20 Stade Bois Haut · 2020/21 Silverwood Athletic · 2021/22 Willowridge United · 2022/23 Willowridge United · 2023/24 Union Sportive Combe Blanche · 2024/25 Willowridge United · 2025/26 Silverwood Athletic

### México

Títulos: Laguna Dorada Rugball Club 8 · Médano Viejo Rugball Club 7 · Barranca Clara Rugball Club 7 · Club Atlético Fuente Negra 6 · Deportivo Pampa Verde 5 · Club Deportivo Torre Alta 1 · Club Quebrada Nueva 1 · Club Social y Deportivo Peña Dorada 1.

1990/91 Médano Viejo Rugball Club · 1991/92 Médano Viejo Rugball Club · 1992/93 Médano Viejo Rugball Club · 1993/94 Club Atlético Fuente Negra · 1994/95 Barranca Clara Rugball Club · 1995/96 Médano Viejo Rugball Club · 1996/97 Médano Viejo Rugball Club · 1997/98 Médano Viejo Rugball Club · 1998/99 Club Atlético Fuente Negra · 1999/00 Laguna Dorada Rugball Club · 2000/01 Club Deportivo Torre Alta · 2001/02 Deportivo Pampa Verde · 2002/03 Deportivo Pampa Verde · 2003/04 Barranca Clara Rugball Club · 2004/05 Deportivo Pampa Verde · 2005/06 Barranca Clara Rugball Club · 2006/07 Barranca Clara Rugball Club · 2007/08 Deportivo Pampa Verde · 2008/09 Barranca Clara Rugball Club · 2009/10 Club Quebrada Nueva · 2010/11 Laguna Dorada Rugball Club · 2011/12 Club Atlético Fuente Negra · 2012/13 Médano Viejo Rugball Club · 2013/14 Club Atlético Fuente Negra · 2014/15 Club Social y Deportivo Peña Dorada · 2015/16 Club Atlético Fuente Negra · 2016/17 Barranca Clara Rugball Club · 2017/18 Club Atlético Fuente Negra · 2018/19 Laguna Dorada Rugball Club · 2019/20 Laguna Dorada Rugball Club · 2020/21 Barranca Clara Rugball Club · 2021/22 Laguna Dorada Rugball Club · 2022/23 Laguna Dorada Rugball Club · 2023/24 Laguna Dorada Rugball Club · 2024/25 Laguna Dorada Rugball Club · 2025/26 Deportivo Pampa Verde

### Brasil

Títulos: Grêmio Esportivo Ribeira Serena 18 · Esporte Clube Rocha Negra 11 · Clube Atlético Vale Bravo 5 · Associação Atlética Bosque Fundo 1 · Sociedade Esportiva Fonte Negra 1.

1990/91 Grêmio Esportivo Ribeira Serena · 1991/92 Grêmio Esportivo Ribeira Serena · 1992/93 Esporte Clube Rocha Negra · 1993/94 Esporte Clube Rocha Negra · 1994/95 Grêmio Esportivo Ribeira Serena · 1995/96 Associação Atlética Bosque Fundo · 1996/97 Esporte Clube Rocha Negra · 1997/98 Esporte Clube Rocha Negra · 1998/99 Grêmio Esportivo Ribeira Serena · 1999/00 Esporte Clube Rocha Negra · 2000/01 Esporte Clube Rocha Negra · 2001/02 Esporte Clube Rocha Negra · 2002/03 Grêmio Esportivo Ribeira Serena · 2003/04 Grêmio Esportivo Ribeira Serena · 2004/05 Grêmio Esportivo Ribeira Serena · 2005/06 Esporte Clube Rocha Negra · 2006/07 Grêmio Esportivo Ribeira Serena · 2007/08 Grêmio Esportivo Ribeira Serena · 2008/09 Grêmio Esportivo Ribeira Serena · 2009/10 Clube Atlético Vale Bravo · 2010/11 Grêmio Esportivo Ribeira Serena · 2011/12 Clube Atlético Vale Bravo · 2012/13 Esporte Clube Rocha Negra · 2013/14 Clube Atlético Vale Bravo · 2014/15 Grêmio Esportivo Ribeira Serena · 2015/16 Esporte Clube Rocha Negra · 2016/17 Sociedade Esportiva Fonte Negra · 2017/18 Clube Atlético Vale Bravo · 2018/19 Esporte Clube Rocha Negra · 2019/20 Grêmio Esportivo Ribeira Serena · 2020/21 Grêmio Esportivo Ribeira Serena · 2021/22 Clube Atlético Vale Bravo · 2022/23 Grêmio Esportivo Ribeira Serena · 2023/24 Grêmio Esportivo Ribeira Serena · 2024/25 Grêmio Esportivo Ribeira Serena · 2025/26 Grêmio Esportivo Ribeira Serena

### Argentina

Títulos: Club Atlético Barranca Verde 16 · Deportivo Arroyo Blanco 7 · Club Deportivo Roca Alta 5 · Club Llano Viejo 3 · Laguna Nueva Rugball Club 2 · Club Social y Deportivo Fuente Vieja 1 · Unión Monte Sereno 1 · Club Pampa Clara 1.

1990/91 Club Social y Deportivo Fuente Vieja · 1991/92 Laguna Nueva Rugball Club · 1992/93 Unión Monte Sereno · 1993/94 Deportivo Arroyo Blanco · 1994/95 Club Atlético Barranca Verde · 1995/96 Club Atlético Barranca Verde · 1996/97 Club Atlético Barranca Verde · 1997/98 Club Atlético Barranca Verde · 1998/99 Club Atlético Barranca Verde · 1999/00 Club Atlético Barranca Verde · 2000/01 Deportivo Arroyo Blanco · 2001/02 Deportivo Arroyo Blanco · 2002/03 Deportivo Arroyo Blanco · 2003/04 Club Atlético Barranca Verde · 2004/05 Deportivo Arroyo Blanco · 2005/06 Deportivo Arroyo Blanco · 2006/07 Deportivo Arroyo Blanco · 2007/08 Club Deportivo Roca Alta · 2008/09 Club Deportivo Roca Alta · 2009/10 Club Deportivo Roca Alta · 2010/11 Club Atlético Barranca Verde · 2011/12 Club Deportivo Roca Alta · 2012/13 Club Deportivo Roca Alta · 2013/14 Club Llano Viejo · 2014/15 Club Llano Viejo · 2015/16 Club Atlético Barranca Verde · 2016/17 Club Atlético Barranca Verde · 2017/18 Club Atlético Barranca Verde · 2018/19 Club Atlético Barranca Verde · 2019/20 Club Pampa Clara · 2020/21 Club Atlético Barranca Verde · 2021/22 Laguna Nueva Rugball Club · 2022/23 Club Atlético Barranca Verde · 2023/24 Club Llano Viejo · 2024/25 Club Atlético Barranca Verde · 2025/26 Club Atlético Barranca Verde

### Paraguai

Títulos: Deportivo Roca Nueva 10 · Unión Puente Negro 6 · Club Atlético Arroyo Negro 5 · Unión Laguna Colorada 4 · Unión Valle Bravo 3 · Club Monte Blanco 3 · Club Social y Deportivo Roca Verde 2 · Club Barranca Honda 1 · Puente Azul Rugball Club 1 · Club Peña Dorada 1.

1990/91 Unión Laguna Colorada · 1991/92 Unión Laguna Colorada · 1992/93 Deportivo Roca Nueva · 1993/94 Deportivo Roca Nueva · 1994/95 Unión Laguna Colorada · 1995/96 Deportivo Roca Nueva · 1996/97 Club Atlético Arroyo Negro · 1997/98 Unión Valle Bravo · 1998/99 Deportivo Roca Nueva · 1999/00 Club Monte Blanco · 2000/01 Deportivo Roca Nueva · 2001/02 Club Atlético Arroyo Negro · 2002/03 Club Barranca Honda · 2003/04 Club Atlético Arroyo Negro · 2004/05 Unión Puente Negro · 2005/06 Puente Azul Rugball Club · 2006/07 Unión Puente Negro · 2007/08 Club Social y Deportivo Roca Verde · 2008/09 Unión Valle Bravo · 2009/10 Club Social y Deportivo Roca Verde · 2010/11 Unión Laguna Colorada · 2011/12 Deportivo Roca Nueva · 2012/13 Unión Valle Bravo · 2013/14 Deportivo Roca Nueva · 2014/15 Deportivo Roca Nueva · 2015/16 Deportivo Roca Nueva · 2016/17 Deportivo Roca Nueva · 2017/18 Club Atlético Arroyo Negro · 2018/19 Club Atlético Arroyo Negro · 2019/20 Club Monte Blanco · 2020/21 Club Monte Blanco · 2021/22 Unión Puente Negro · 2022/23 Unión Puente Negro · 2023/24 Unión Puente Negro · 2024/25 Unión Puente Negro · 2025/26 Club Peña Dorada

## Prémios Rugball

| Época | Melhor jogador | Melhor treinador | Futuro talento |
|---|---|---|---|
| 1990/91 | Vidar Sæther (Elvli Rugball) | Dafydd Bevan (Caerddu Rugball Club) | Tadeo Salinas (Arroyo Verde Rugball Club) |
| 1991/92 | Owen Bancroft (Willowhaven Pioneers) | Malte Graf (Rugball-Club Felsenberg) | Gregor Dalgleish (Tormuir Thistle) |
| 1992/93 | Will Yardley (Club Social y Deportivo Puente Verde) | Kristoffer Myklebust (Skjærvik IF) | Axel Holmberg (Deportivo Roca Nueva) |
| 1993/94 | Gregor Dalgleish (Tormuir Thistle) | Valentín Salinas (Deportivo Arroyo Blanco) | Sebastián Salinas (Copperwood Rugball Club) |
| 1994/95 | Gregor Dalgleish (Tormuir Thistle) | Rune Eide (SK Sjømo) | Ramiro Ibáñez (Virtus Monte Largo) |
| 1995/96 | Troels Dalgaard (Stentorp Rugballklub) | Gregor Laidlaw (Harborcreek United) | Troels Kjær (FC Strandnæs) |
| 1996/97 | Tor Jonsson (GIF Vargnäs) | Mads Holst (B Nordsted) | Joaquín Juárez (Deportivo Pampa Verde) |
| 1997/98 | Casper Gregersen (Lyngby IK) | Struan Gilchrist (Ardross Rovers) | Iestyn Lewis (Agrupación Deportiva Puente Viejo) |
| 1998/99 | Gregor Dalgleish (Balholm FC) | Struan Gilchrist (Ardross Rovers) | Pontus Dahlgren (Älvberg Rugball) |
| 1999/00 | Tadeo Vera (Laguna Dorada Rugball Club) | Rodrigo Salinas (Rönnäs Rugball) | Davi Leme (Graniterun Athletic) |
| 2000/01 | Rasmus Ekström (Skjærvik IF) | Logan Bancroft (Harborstone United) | Telmo Amaral (União Torre Nova) |
| 2001/02 | Rasmus Ekström (Skjærvik IF) | Facundo Trejo (Maplegate United) | Travis Northcutt (Union Sportive Combe Blanche) |
| 2002/03 | Tor Jonsson (IF Falkberg) | Logan Bancroft (Harborstone United) | Adrián Bermejo (Wrenleigh Albion) |
| 2003/04 | Tor Jonsson (IF Falkberg) | Fábio Siqueira (Virtus Monte Dorato) | Raffaele Caruso (Virtus Monte Dorato) |
| 2004/05 | Wesley Toledo (Grêmio Esportivo Ribeira Serena) | Antoine Sauvage (Association Sportive Combe Profonde) | Aitor Urrutia (Agrupación Deportiva Puente Viejo) |
| 2005/06 | Gustav Jonsson (IF Silverlund) | Vidar Rønning (Rugball-Club Felsenhain) | Nolan Hayes (Atlético Serra Nova) |
| 2006/07 | Rasmus Ekström (FK Ismo) | Nolan Ellison (Marshthwaite Rugball Club) | Gael Cáceres (Rugball-Club Rabenberg) |
| 2007/08 | Niklas Voigt (Union Sportive Fontaine Verte) | Davi Aragão (Harborstone United) | Henrik Engel (SV Silbergrund) |
| 2008/09 | Tegid Howells (Ferncott Athletic) | Tadeo Herrera (Kestrelford Comets) | Thiago Villalba (Kestrelford Comets) |
| 2009/10 | Lautaro Godoy (Granitecreek Rugball Club) | Valerio Neri (Baldhu FC) | Valdemar Overgaard (B Bakkedal) |
| 2010/11 | Tegid Howells (Ferncott Athletic) | Fermín Salcedo (TSV Felsensee) | Malcolm Strachan (Hollowpoint Comets) |
| 2011/12 | Leonardo Ledesma (Unión Sierra Nueva) | Emil Engel (Rugball-Club Felsenberg) | Albin Palmqvist (Timberhill Pioneers) |
| 2012/13 | Aled Howells (Brynonn Town) | Simão Leitão (Willowhaven Ironmen) | Facundo Salinas (Grêmio Esportivo Ribeira Serena) |
| 2013/14 | Mikkel Thygesen (Sierra Azul Rugball Club) | Joonas Nurmi (IL Granvang) | Logan Langston (Harborhaven Rugball Club) |
| 2014/15 | Steffan Prosser (Rugball-Club Wolfsbrück) | Derek Yates (Dolmaen Town) | Marcelo Vasconcelos (Esporte Clube Rocha Negra) |
| 2015/16 | Fraser Imrie (Pitmhor Swifts) | Ramiro Vera (Marshthwaite Rugball Club) | Halfdan Bundgaard (Atlético Serra Nova) |
| 2016/17 | Aapo Peltonen (Kotkamäki Pallo) | Romain Arnaud (Atletico Lago Rosso) | Blake Ingram (Silverwood Athletic) |
| 2017/18 | Elia Orlando (Ravnerup IK) | Anders Damgaard (Älvvik FF) | Fabio Vitale (Atletico Colle Bianco) |
| 2018/19 | Jesper Öberg (Korpstad SK) | Viggo Thygesen (VfR Eichenstede) | Unai Lozano (Steindal Rugball) |
| 2019/20 | Danilo Paixão (Granitecreek Rugball Club) | Matías Juárez (Club Pampa Clara) | Shane Ellison (Entente Tour Dorée) |
| 2020/21 | Davi Uchoa (Clube Atlético Vale Bravo) | Eero Peltonen (SK Istun) | Néstor Ríos (Sociedade Esportiva Fonte Negra) |
| 2021/22 | Ivan Neri (Sølvtorp BK) | Björn Malmström (Falksund SK) | Gruffudd Lewis (Brynonn Town) |
| 2022/23 | Oliver Kjær (Gransted Rugballklub) | Caetano Fontes (Associação Desportiva Ponte Azul) | Viggo Kjær (Søløse IF) |
| 2023/24 | Facundo Salinas (B Nordsted) | Björn Malmström (Falksund SK) | Jonas Mortensen (B Nordsted) |
| 2024/25 | Bastien Gauthier (Laguna Dorada Rugball Club) | Llŷr Rees (Killee Rovers) | Agustín Ibáñez (Kestrelworth FC) |
| 2025/26 | Callum Bradshaw (Thorngate Athletic) | Jostein Sæther (Bengowan Rovers) | Tuomas Kallio (TSV Falkengrund) |

## Acontecimentos

**1990/91**

- Crise: Graniterun Athletic: o presidente gastou acima das posses; 24 M€ de reservas afinal não existem, dívida de 43 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Cerro Ancho: 6 talentos de uma vez (o maior, Gael Quiroga, potencial 90)
- Geração de ouro: Geração de ouro na academia do Olympique Étang Vieux: 6 talentos de uma vez (o maior, Antoine Barbier, potencial 89)
- Geração de ouro: Geração de ouro na academia do Hawkfold Rovers: 5 talentos de uma vez (o maior, Will Wainwright, potencial 90)
- Geração de ouro: Geração de ouro na academia do CPD Abercoed: 6 talentos de uma vez (o maior, Cai Maddox, potencial 92)

**1991/92**

- Geração de ouro: Geração de ouro na academia do Torlinn Rugball Club: 5 talentos de uma vez (o maior, Ross Abercrombie, potencial 91)
- Geração de ouro: Geração de ouro na academia do B Stengård: 6 talentos de uma vez (o maior, Mikkel Lund, potencial 92)

**1992/93**

- Investidor: o empresário Aled Hopkin (País de Gales) compra o União Cerro Fundo: cerca de 14 M€ por época durante 6 épocas
- Crise: Skjærvik IF: o presidente gastou acima das posses; 25 M€ de reservas afinal não existem, dívida de 23 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Clwb Maeswen: 4 talentos de uma vez (o maior, Ifan Watkins, potencial 90)
- Geração de ouro: Geração de ouro na academia do IL Sjøset: 6 talentos de uma vez (o maior, Njål Fossum, potencial 87)

**1993/94**

- Investidor: o empresário Sondre Isaksen (Noruega) compra o Club Barranca Honda: cerca de 3 M€ por época durante 9 épocas
- Investidor: o fundo de investimento Valadares Holdings compra o Atlético Bosque Novo: cerca de 12 M€ por época durante 9 épocas
- Investidor: o grupo industrial Llorente Capital compra o Agrupación Deportiva Puente Viejo: cerca de 30 M€ por época durante 5 épocas
- Investidor: o fundo de investimento Thackeray Holdings compra o Wrenhurst Athletic: cerca de 30 M€ por época durante 8 épocas
- Geração de ouro: Geração de ouro na academia do Cercle Rive Rouge: 6 talentos de uma vez (o maior, Damien Esnault, potencial 90)
- Geração de ouro: Geração de ouro na academia do Urheiluseura Lumioja: 5 talentos de uma vez (o maior, Otto Mäkelä, potencial 91)
- Geração de ouro: Geração de ouro na academia do Dunbrae Thistle: 4 talentos de uma vez (o maior, Callum Ogilvie, potencial 91)

**1994/95**

- Crise: Korppiniemi Pallo: auditoria revela contas falsificadas; 19 M€ de reservas afinal não existem, dívida de 21 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Associação Atlética Monte Fundo: 6 talentos de uma vez (o maior, Sandro Macedo, potencial 90)
- Geração de ouro: Geração de ouro na academia do Grupo Desportivo Ribeira Ruiva: 5 talentos de uma vez (o maior, Raul Brandão, potencial 90)
- Geração de ouro: Geração de ouro na academia do Norrhult IK: 4 talentos de uma vez (o maior, Malte Ahlberg, potencial 91)
- Geração de ouro: Geração de ouro na academia do FC Strandnæs: 6 talentos de uma vez (o maior, Casper Bundgaard, potencial 91)

**1995/96**

- Geração de ouro: Geração de ouro na academia do Caerwen Town: 4 talentos de uma vez (o maior, Huw Lewis, potencial 92)

**1996/97**

- Investidor: o grupo industrial Juárez Holdings compra o Club Deportivo Médano Colorado: cerca de 8 M€ por época durante 7 épocas
- Crise: Deportivo Arroyo Blanco: o presidente gastou acima das posses; 36 M€ de reservas afinal não existem, dívida de 23 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Monte Verde Rugball Club: 5 talentos de uma vez (o maior, Lautaro Godoy, potencial 92)

**1997/98**

- Investidor: o grupo industrial Lindgren Group compra o Lindå IK: cerca de 11 M€ por época durante 8 épocas
- Crise: Médano Viejo Rugball Club: auditoria revela contas falsificadas; 81 M€ de reservas afinal não existem, dívida de 39 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**1998/99**

- Investidor sai: o empresário Aled Hopkin (País de Gales) deixa o União Cerro Fundo ao fim de 6 épocas
- Investidor sai: o grupo industrial Llorente Capital deixa o Agrupación Deportiva Puente Viejo ao fim de 5 épocas
- Crise: Kuusikoski Pallo: o presidente gastou acima das posses; 25 M€ de reservas afinal não existem, dívida de 25 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do SK Sjønes: 5 talentos de uma vez (o maior, Torbjørn Moen, potencial 91)

**1999/00**

- Crise: Atlético Cerro Viejo: o presidente gastou acima das posses; 67 M€ de reservas afinal não existem, dívida de 77 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Olympique Étang Profond: 6 talentos de uma vez (o maior, Florian Vidal, potencial 91)
- Geração de ouro: Geração de ouro na academia do IL Granvang: 4 talentos de uma vez (o maior, Sindre Haugen, potencial 92)

**2000/01**

- Investidor: o empresário Zachary Northcutt compra o Silverstone Ironmen: cerca de 23 M€ por época durante 9 épocas
- Investidor: o empresário Ramiro Barrios (Paraguai) compra o Associação Desportiva Torre Clara: cerca de 16 M€ por época durante 9 épocas
- Investidor: o fundo de investimento Xavier Capital (Brasil) compra o Älvvik FF: cerca de 13 M€ por época durante 9 épocas
- Crise: Kestrelworth FC: auditoria revela contas falsificadas; 29 M€ de reservas afinal não existem, dívida de 104 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Peña Dorada: 4 talentos de uma vez (o maior, Matías Herrera, potencial 91)
- Geração de ouro: Geração de ouro na academia do SV Silberhain: 4 talentos de uma vez (o maior, Malte Möller, potencial 91)
- Geração de ouro: Geração de ouro na academia do Urheiluseura Lumioja: 6 talentos de uma vez (o maior, Eemeli Kallio, potencial 91)

**2001/02**

- Investidor sai: o fundo de investimento Thackeray Holdings deixa o Wrenhurst Athletic ao fim de 8 épocas
- Investidor: o grupo industrial Franke Holdings (Alemanha) compra o Oakwell Albion: cerca de 24 M€ por época durante 5 épocas
- Geração de ouro: Geração de ouro na academia do Grêmio Esportivo Ribeira Funda: 5 talentos de uma vez (o maior, Ícaro Guedes, potencial 91)
- Geração de ouro: Geração de ouro na academia do Club Barranca Honda: 4 talentos de uma vez (o maior, Bruno Figueroa, potencial 90)
- Geração de ouro: Geração de ouro na academia do SV Hochfurt: 4 talentos de uma vez (o maior, Florian Haas, potencial 91)
- Geração de ouro: Geração de ouro na academia do Lochlee Rugball Club: 5 talentos de uma vez (o maior, Fraser Galbraith, potencial 91)

**2002/03**

- Investidor sai: o empresário Sondre Isaksen (Noruega) deixa o Club Barranca Honda ao fim de 9 épocas
- Investidor sai: o fundo de investimento Valadares Holdings deixa o Atlético Bosque Novo ao fim de 9 épocas
- Investidor sai: o grupo industrial Lindgren Group sai de repente do Lindå IK
- Geração de ouro: Geração de ouro na academia do Wrenhurst Athletic: 4 talentos de uma vez (o maior, Dominic Ibbotson, potencial 90)

**2003/04**

- Investidor sai: o grupo industrial Juárez Holdings deixa o Club Deportivo Médano Colorado ao fim de 7 épocas
- Geração de ouro: Geração de ouro na academia do Fernden Swifts: 4 talentos de uma vez (o maior, Callum Sowerby, potencial 91)

**2005/06**

- Investidor: o grupo industrial Guedes Partners compra o Clube Atlético Monte Claro: cerca de 20 M€ por época durante 5 épocas
- Investidor: o grupo industrial Rennie Holdings compra o Benbrae Swifts: cerca de 12 M€ por época durante 6 épocas
- Investidor: o empresário Esben Bundgaard (Dinamarca) compra o Coedfawr Rugball Club: cerca de 12 M€ por época durante 9 épocas
- Crise: Virtus Monte Largo: auditoria revela contas falsificadas; 28 M€ de reservas afinal não existem, dívida de 86 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**2006/07**

- Investidor sai: o grupo industrial Franke Holdings (Alemanha) deixa o Oakwell Albion ao fim de 5 épocas
- Geração de ouro: Geração de ouro na academia do Sociedade Esportiva Ribeira Azul: 5 talentos de uma vez (o maior, Enzo Xavier, potencial 91)
- Falência: Höktorp IK

**2007/08**

- Geração de ouro: Geração de ouro na academia do Harborgate Comets: 4 talentos de uma vez (o maior, Caleb Brewer, potencial 92)
- Geração de ouro: Geração de ouro na academia do Tregwyn Rugball Club: 5 talentos de uma vez (o maior, Gethin Ellis, potencial 91)

**2008/09**

- Investidor: o empresário Kenzie MacAulay compra o Torlinn Rugball Club: cerca de 13 M€ por época durante 9 épocas
- Crise: Deportivo Pampa Verde: o presidente gastou acima das posses; 49 M€ de reservas afinal não existem, dívida de 54 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Maplestone Rugball Club: 4 talentos de uma vez (o maior, Nolan Jennings, potencial 91)
- Geração de ouro: Geração de ouro na academia do Atlético Fuente Clara: 6 talentos de uma vez (o maior, Unai Ferrer, potencial 91)
- Geração de ouro: Geração de ouro na academia do Norrhult IK: 4 talentos de uma vez (o maior, Tor Dahlgren, potencial 92)

**2009/10**

- Investidor sai: o empresário Zachary Northcutt deixa o Silverstone Ironmen ao fim de 9 épocas
- Investidor sai: o empresário Ramiro Barrios (Paraguai) deixa o Associação Desportiva Torre Clara ao fim de 9 épocas
- Investidor: o fundo de investimento Cadwaladr Group compra o Maesmaen FC: cerca de 14 M€ por época durante 9 épocas
- Investidor: o fundo de investimento Sæther Group compra o Skjærset Ballklubb: cerca de 21 M€ por época durante 7 épocas
- Investidor sai: o fundo de investimento Xavier Capital (Brasil) deixa o Älvvik FF ao fim de 9 épocas
- Geração de ouro: Geração de ouro na academia do Prairiefield Rugball Club: 5 talentos de uma vez (o maior, Garrett Fairbanks, potencial 90)
- Geração de ouro: Geração de ouro na academia do Granitevale FC: 5 talentos de uma vez (o maior, Derek Calloway, potencial 91)
- Geração de ouro: Geração de ouro na academia do Club Social y Deportivo Médano Sereno: 4 talentos de uma vez (o maior, Néstor Salinas, potencial 91)
- Geração de ouro: Geração de ouro na academia do União Cerro Fundo: 4 talentos de uma vez (o maior, Ivo Coutinho, potencial 92)

**2010/11**

- Investidor sai: o grupo industrial Guedes Partners deixa o Clube Atlético Monte Claro ao fim de 5 épocas
- Crise: Granitecreek Rugball Club: auditoria revela contas falsificadas; 84 M€ de reservas afinal não existem, dívida de 96 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**2011/12**

- Investidor sai: o grupo industrial Rennie Holdings deixa o Benbrae Swifts ao fim de 6 épocas
- Crise: Associação Atlética Bosque Fundo: auditoria revela contas falsificadas; 48 M€ de reservas afinal não existem, dívida de 46 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Valle Blanco: 6 talentos de uma vez (o maior, Federico Paredes, potencial 92)

**2013/14**

- Crise: Hollowpoint Comets: o presidente gastou acima das posses; 105 M€ de reservas afinal não existem, dívida de 129 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**2014/15**

- Investidor sai: o empresário Esben Bundgaard (Dinamarca) deixa o Coedfawr Rugball Club ao fim de 9 épocas
- Geração de ouro: Geração de ouro na academia do Unione Sportiva Riva Nuova: 6 talentos de uma vez (o maior, Giulio Serra, potencial 91)
- Geração de ouro: Geração de ouro na academia do Tammioja Rugball: 5 talentos de uma vez (o maior, Lauri Hakala, potencial 91)

**2015/16**

- Investidor: o grupo industrial Ødegård Partners (Noruega) compra o Clube Atlético Ponte Brava: cerca de 17 M€ por época durante 6 épocas
- Investidor: o empresário Aled Nicholas (País de Gales) compra o Club Monte Blanco: cerca de 13 M€ por época durante 6 épocas
- Geração de ouro: Geração de ouro na academia do Pampa Azul Rugball Club: 4 talentos de uma vez (o maior, Tadeo Núñez, potencial 92)
- Geração de ouro: Geração de ouro na academia do Grupo Desportivo Pedra Nova: 4 talentos de uma vez (o maior, Tiago Cardoso, potencial 91)
- Geração de ouro: Geração de ouro na academia do Nantfrân Town: 4 talentos de uma vez (o maior, Llŷr Hopkin, potencial 92)
- Geração de ouro: Geração de ouro na academia do FC Strandnæs: 6 talentos de uma vez (o maior, Valdemar Juhl, potencial 92)

**2016/17**

- Investidor sai: o empresário Aled Nicholas (País de Gales) sai de repente do Club Monte Blanco
- Investidor: o fundo de investimento Magalhães Partners compra o Grupo Desportivo Pedra Nova: cerca de 26 M€ por época durante 6 épocas
- Investidor: o grupo industrial Pritchard Partners compra o Caerwen Town: cerca de 15 M€ por época durante 5 épocas
- Investidor sai: o fundo de investimento Sæther Group deixa o Skjærset Ballklubb ao fim de 7 épocas

**2017/18**

- Investidor sai: o empresário Kenzie MacAulay deixa o Torlinn Rugball Club ao fim de 9 épocas
- Investidor: o empresário Niall McCrae compra o Ardburn Rugball Club: cerca de 32 M€ por época durante 5 épocas
- Geração de ouro: Geração de ouro na academia do Deportivo Barranca Azul: 5 talentos de uma vez (o maior, Leonardo Figueroa, potencial 92)

**2018/19**

- Investidor: o fundo de investimento Möller Capital (Alemanha) compra o Esporte Clube Fonte Branca: cerca de 29 M€ por época durante 9 épocas
- Investidor sai: o fundo de investimento Cadwaladr Group deixa o Maesmaen FC ao fim de 9 épocas
- Crise: Atletico Lago Rosso: o presidente gastou acima das posses; 60 M€ de reservas afinal não existem, dívida de 122 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Falência: Arroyo Verde Rugball Club

**2019/20**

- Crise: B Bakkedal: o presidente gastou acima das posses; 125 M€ de reservas afinal não existem, dívida de 55 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Falência: Atlético Mirador Claro

**2020/21**

- Crise: VfR Eichenstede: auditoria revela contas falsificadas; 49 M€ de reservas afinal não existem, dívida de 145 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Lindå IK: 6 talentos de uma vez (o maior, Viktor Åkesson, potencial 92)
- Falência: Club Deportivo Barranca Clara

**2021/22**

- Investidor sai: o grupo industrial Ødegård Partners (Noruega) deixa o Clube Atlético Ponte Brava ao fim de 6 épocas
- Investidor sai: o fundo de investimento Möller Capital (Alemanha) sai de repente do Esporte Clube Fonte Branca
- Investidor: o grupo industrial Ledesma Capital compra o Deportivo Barranca Azul: cerca de 12 M€ por época durante 8 épocas
- Investidor: o empresário Yannick Gauthier compra o Stade Pont Blanc: cerca de 50 M€ por época durante 9 épocas
- Investidor sai: o grupo industrial Pritchard Partners deixa o Caerwen Town ao fim de 5 épocas
- Crise: Willowhaven Pioneers: auditoria revela contas falsificadas; 201 M€ de reservas afinal não existem, dívida de 105 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Laguna Clara Rugball Club: 4 talentos de uma vez (o maior, Aitor Urrutia, potencial 91)

**2022/23**

- Investidor: o fundo de investimento McCrae Holdings (Escócia) compra o Grêmio Esportivo Cerro Novo: cerca de 23 M€ por época durante 9 épocas
- Investidor sai: o fundo de investimento Magalhães Partners deixa o Grupo Desportivo Pedra Nova ao fim de 6 épocas
- Investidor sai: o empresário Niall McCrae deixa o Ardburn Rugball Club ao fim de 5 épocas
- Crise: Llano Claro Rugball Club: o presidente gastou acima das posses; 100 M€ de reservas afinal não existem, dívida de 104 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas

**2023/24**

- Investidor: o grupo industrial Holanda Capital (Brasil) compra o Association Sportive Combe Claire: cerca de 52 M€ por época durante 5 épocas
- Geração de ouro: Geração de ouro na academia do Fuente Honda Rugball Club: 4 talentos de uma vez (o maior, Facundo Acosta, potencial 91)
- Geração de ouro: Geração de ouro na academia do Björkby BK: 6 talentos de uma vez (o maior, Edvin Norberg, potencial 92)

**2024/25**

- Investidor sai: o grupo industrial Ledesma Capital sai de repente do Deportivo Barranca Azul
- Investidor: o empresário Raul Amaral (Portugal) compra o Associazione Sportiva Colle Rosso: cerca de 69 M€ por época durante 6 épocas
- Geração de ouro: Geração de ouro na academia do Søsted Fremad: 5 talentos de uma vez (o maior, Tobias Lauridsen, potencial 92)

**2025/26**

- Investidor sai: o grupo industrial Holanda Capital (Brasil) sai de repente do Association Sportive Combe Claire
- Investidor: o empresário Tobias Dalgaard compra o Birkeholm BK: cerca de 28 M€ por época durante 8 épocas
- Crise: Brynonn Town: auditoria revela contas falsificadas; 301 M€ de reservas afinal não existem, dívida de 32 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Copperwood Rugball Club: 5 talentos de uma vez (o maior, Zachary Northcutt, potencial 91)
- Geração de ouro: Geração de ouro na academia do Clube Atlético Vale Negro: 6 talentos de uma vez (o maior, Thiago Rangel, potencial 90)

## Contas dos clubes Platinum (valores a meio, em milhões de euros)

| Época | Receita | Salários / receita | Resultado / receita | Caixa no fim |
|---|---|---|---|---|
| 1990/91 | 19.1 | 46% | 25% | 0.44 épocas de receita |
| 1995/96 | 24.7 | 52% | 14% | 0.69 épocas de receita |
| 2000/01 | 31.2 | 51% | 13% | 0.70 épocas de receita |
| 2005/06 | 34.7 | 50% | 14% | 0.71 épocas de receita |
| 2010/11 | 39.7 | 51% | 13% | 0.74 épocas de receita |
| 2015/16 | 45.7 | 51% | 13% | 0.74 épocas de receita |
| 2020/21 | 54.8 | 51% | 14% | 0.75 épocas de receita |
| 2025/26 | 58.4 | 50% | 14% | 0.77 épocas de receita |
| 2025/26 | 58.4 | 50% | 14% | 0.77 épocas de receita |

O lucro que sobra vai para obras e instalações (estádio, centro de treinos, academia, equipa técnica), impostos e fundações, por isso as reservas ficam abaixo de um ano de receita. Ver `docs/13-mercado-e-financas.md`.

## Estratégia dos clubes

Fatia de cada estilo de jogo nas ligas, treinadores que mudaram de estilo nesse defeso e presidentes que passaram a gastar mais ou menos.

| Época | Equilíbrio | Bombardeiro | Canhão | Carrossel | Cofre | Muralha | Mudaram de estilo | Presidentes +/− |
|---|---|---|---|---|---|---|---|---|
| 1990/91 | 30% | 14% | 13% | 14% | 15% | 15% | 48 | 62 / 65 |
| 1995/96 | 30% | 14% | 12% | 14% | 16% | 14% | 49 | 207 / 126 |
| 2000/01 | 30% | 17% | 11% | 13% | 18% | 12% | 52 | 192 / 149 |
| 2005/06 | 28% | 18% | 12% | 14% | 16% | 13% | 48 | 156 / 149 |
| 2010/11 | 24% | 17% | 13% | 14% | 17% | 14% | 44 | 167 / 134 |
| 2015/16 | 25% | 16% | 15% | 13% | 16% | 16% | 69 | 175 / 112 |
| 2020/21 | 26% | 15% | 16% | 11% | 16% | 16% | 66 | 152 / 120 |
| 2025/26 | 27% | 16% | 13% | 13% | 16% | 14% | 59 | 150 / 146 |
| 2025/26 | 27% | 16% | 13% | 13% | 16% | 14% | 59 | 150 / 146 |
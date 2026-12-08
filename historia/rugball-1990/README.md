# História do Rugball, 1990–2026 (semente `rugball-1990`)

Resumo da história completa simulada: 36 épocas, de 1990/91 a 2025/26, mais 9 Mundiais. As épocas até 1999/2000 são amadoras; o profissionalismo começa em 2000/01.

Tudo é inventado: clubes, pessoas, marcas e patrocinadores.

Esta é a terceira corrida. Em relação à anterior, os clubes gastam o dinheiro em vez de o acumular (salários pela riqueza do clube, obras e instalações, equipa técnica, fundação e imposto sobre o lucro) e adaptam-se: os treinadores mudam de estilo conforme os resultados, os presidentes ajustam os gastos e os clubes copiam os da frente.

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
| 1994 | Canadá | **Canadá** | Suécia |
| 1998 | México | **Inglaterra** | França |
| 2002 | Brasil | **Inglaterra** | Dinamarca |
| 2006 | Argentina | **Argentina** | Itália |
| 2010 | Paraguai | **Alemanha** | Dinamarca |
| 2014 | Portugal | **Suécia** | Paraguai |
| 2018 | Espanha | **País de Gales** | EUA |
| 2022 | França | **Dinamarca** | Noruega |
| 2026 | Itália | **México** | Escócia |

## Europeus

| Ano | Vencedor | Finalista vencido |
|---|---|---|
| 1992 | **Espanha** | Itália |
| 1996 | **Inglaterra** | Suécia |
| 2000 | **Alemanha** | Suécia |
| 2004 | **Itália** | Noruega |
| 2008 | **Alemanha** | Suécia |
| 2012 | **Portugal** | Finlândia |
| 2016 | **Inglaterra** | Dinamarca |
| 2020 | **País de Gales** | França |
| 2024 | **Dinamarca** | Escócia |

## Taças das Américas de seleções

| Ano | Vencedor | Finalista vencido |
|---|---|---|
| 1992 | **México** | Brasil |
| 1996 | **Brasil** | México |
| 2000 | **Canadá** | Argentina |
| 2004 | **México** | Canadá |
| 2008 | **Brasil** | México |
| 2012 | **Paraguai** | México |
| 2016 | **Paraguai** | Brasil |
| 2020 | **Canadá** | Paraguai |
| 2024 | **México** | Brasil |

## Provas de clubes

| Época | Champions Cup | European Trophy | Americas Cup | Americas Trophy | Intercontinental |
|---|---|---|---|---|---|
| 1990/91 | **—** | — | — | — | — |
| 1991/92 | **Larchleigh Wanderers** | Baldhu FC | Deportivo Roca Nueva | Clube Atlético Bosque Ruivo | Larchleigh Wanderers |
| 1992/93 | **Nordvoll BK** | FC Falkegård | Grêmio Esportivo Ribeira Serena | Hollowpoint Comets | Nordvoll BK |
| 1993/94 | **Llano Claro Rugball Club** | IF Kivioja | Laguna Nueva Rugball Club | Graniterun Athletic | Laguna Nueva Rugball Club |
| 1994/95 | **Stentorp Rugballklub** | Laguna Clara Rugball Club | Graniterun Athletic | Silverwood Athletic | Stentorp Rugballklub |
| 1995/96 | **Stade Phare Serein** | FC Falkegård | Willowhaven Pioneers | Médano Viejo Rugball Club | Willowhaven Pioneers |
| 1996/97 | **Olympique Lande Blanche** | Virtus Colle Azzurro | Laguna Nueva Rugball Club | Union Sportive Combe Blanche | Olympique Lande Blanche |
| 1997/98 | **Brynonn Town** | Hawkcott Swifts | Willowhaven Pioneers | Grêmio Esportivo Ribeira Serena | Brynonn Town |
| 1998/99 | **Korppiniemi Pallo** | Korpstad SK | Grêmio Esportivo Ribeira Serena | Unión Puente Negro | Korppiniemi Pallo |
| 1999/00 | **Virtus Monte Largo** | Virtus Colle Azzurro | Silverwood Athletic | Laguna Nueva Rugball Club | Virtus Monte Largo |
| 2000/01 | **Brynonn Town** | Stentorp Rugballklub | Grêmio Esportivo Ribeira Serena | Stade Bois Haut | Grêmio Esportivo Ribeira Serena |
| 2001/02 | **Cerro Nuevo Rugball Club** | IF Falkberg | Laguna Dorada Rugball Club | Grêmio Esportivo Cerro Novo | Cerro Nuevo Rugball Club |
| 2002/03 | **Stentorp Rugballklub** | Olympique Lande Blanche | Kestrelrun Pioneers | Clube Atlético Vale Bravo | Stentorp Rugballklub |
| 2003/04 | **TSV Falkengrund** | Olympique Lande Blanche | Harborgate Comets | Willowhaven Pioneers | TSV Falkengrund |
| 2004/05 | **Olympique Étang Vieux** | Elderleigh Albion | Deportivo Arroyo Blanco | União Várzea Branca | Deportivo Arroyo Blanco |
| 2005/06 | **Olympique Lande Blanche** | Association Sportive Combe Profonde | União Várzea Branca | Union Sportive Combe Blanche | Olympique Lande Blanche |
| 2006/07 | **Sjöby IK** | Ekdal BK | Club Atlético Fuente Negra | Club Quebrada Nueva | Sjöby IK |
| 2007/08 | **Ekdal BK** | B Bakkedal | Hollowcreek FC | Laguna Dorada Rugball Club | Ekdal BK |
| 2008/09 | **Ekdal BK** | Seura Lumikoski | Club Quebrada Nueva | Kestrelford Comets | Ekdal BK |
| 2009/10 | **IF Falkberg** | Ravnerup IK | Club Atlético Fuente Negra | Laguna Nueva Rugball Club | IF Falkberg |
| 2010/11 | **Virtus Monte Largo** | IF Falkberg | Harborhaven Rugball Club | Club Atlético Fuente Negra | Virtus Monte Largo |
| 2011/12 | **Sjöby IK** | FC Falkegård | Deportivo Fuente Vieja | Unión Monte Sereno | Sjöby IK |
| 2012/13 | **Stade Phare Serein** | Sjöby IK | Harborhaven Rugball Club | Willowhaven Pioneers | Stade Phare Serein |
| 2013/14 | **SV Wolfsfeld** | Società Sportiva Piana Dorata | Esporte Clube Rocha Negra | Union Sportive Combe Blanche | Esporte Clube Rocha Negra |
| 2014/15 | **Atletico Colle Bianco** | Sjöby IK | Club Quebrada Nueva | Union Sportive Combe Blanche | Club Quebrada Nueva |
| 2015/16 | **GIF Vargnäs** | Cerro Nuevo Rugball Club | Esporte Clube Rocha Negra | Sociedade Esportiva Fonte Negra | GIF Vargnäs |
| 2016/17 | **Olympique Lande Blanche** | Atlético Mirador Claro | Unión Monte Sereno | Deportivo Pampa Verde | Unión Monte Sereno |
| 2017/18 | **Atlético Serra Nova** | Killee Rovers | Club Llano Viejo | Harborhaven Rugball Club | Club Llano Viejo |
| 2018/19 | **Korppiniemi Pallo** | Cercle Pierre Haute | Unión Monte Sereno | Club Atlético Fuente Negra | Korppiniemi Pallo |
| 2019/20 | **Stentorp Rugballklub** | Cercle Pierre Haute | Kestrelford Comets | Club Monte Blanco | Kestrelford Comets |
| 2020/21 | **Quercia Grigia Rugball Club** | B Stengård | Club Monte Blanco | Club Atlético Fuente Negra | Club Monte Blanco |
| 2021/22 | **Stentorp Rugballklub** | União Bosque Bravo | Silverwood Athletic | Club Atlético Fuente Negra | Silverwood Athletic |
| 2022/23 | **Kestrelworth FC** | Korppiniemi Pallo | Club Monte Blanco | Harborhaven Rugball Club | Club Monte Blanco |
| 2023/24 | **Eintracht Lindenfeld** | Korpstad SK | Deportivo Pampa Verde | Club Quebrada Nueva | Eintracht Lindenfeld |
| 2024/25 | **Brynonn Town** | Larchleigh Wanderers | Granitecreek Rugball Club | Club Monte Blanco | Granitecreek Rugball Club |
| 2025/26 | **Kestrelworth FC** | Olympique Lande Blanche | Associação Atlética Várzea Velha | Club Monte Blanco | Kestrelworth FC |

Mais Champions Cups: Stentorp Rugballklub (Dinamarca) 4 · Olympique Lande Blanche (França) 3 · Brynonn Town (País de Gales) 3 · Stade Phare Serein (França) 2 · Korppiniemi Pallo (Finlândia) 2 · Virtus Monte Largo (Itália) 2 · Sjöby IK (Suécia) 2 · Ekdal BK (Suécia) 2.

## Campeões nacionais (Liga Platinum)

### Portugal

Títulos: Atlético Serra Nova 9 · União Torre Nova 5 · Grupo Desportivo Pedra Branca 5 · Clube Cerro Negro 5 · União Bosque Bravo 3 · União Penedo Bravo 2 · Clube Vale Fundo 2 · Clube Fonte Alta 2 · Grupo Desportivo Pedra Nova 1 · Grupo Desportivo Penedo Sereno 1 · Associação Desportiva Torre Clara 1.

1990/91 União Bosque Bravo · 1991/92 União Torre Nova · 1992/93 Grupo Desportivo Pedra Nova · 1993/94 Atlético Serra Nova · 1994/95 União Penedo Bravo · 1995/96 Atlético Serra Nova · 1996/97 União Penedo Bravo · 1997/98 Grupo Desportivo Pedra Branca · 1998/99 Atlético Serra Nova · 1999/00 Atlético Serra Nova · 2000/01 Atlético Serra Nova · 2001/02 Grupo Desportivo Pedra Branca · 2002/03 União Torre Nova · 2003/04 Atlético Serra Nova · 2004/05 Clube Vale Fundo · 2005/06 Clube Vale Fundo · 2006/07 Atlético Serra Nova · 2007/08 Grupo Desportivo Penedo Sereno · 2008/09 Atlético Serra Nova · 2009/10 União Bosque Bravo · 2010/11 União Torre Nova · 2011/12 Clube Cerro Negro · 2012/13 Clube Cerro Negro · 2013/14 União Torre Nova · 2014/15 Clube Fonte Alta · 2015/16 União Torre Nova · 2016/17 Atlético Serra Nova · 2017/18 Grupo Desportivo Pedra Branca · 2018/19 Clube Fonte Alta · 2019/20 União Bosque Bravo · 2020/21 Associação Desportiva Torre Clara · 2021/22 Grupo Desportivo Pedra Branca · 2022/23 Clube Cerro Negro · 2023/24 Clube Cerro Negro · 2024/25 Clube Cerro Negro · 2025/26 Grupo Desportivo Pedra Branca

### Espanha

Títulos: Llano Claro Rugball Club 8 · Atlético Cerro Viejo 7 · Cerro Nuevo Rugball Club 6 · Sociedad Deportiva Arena Roja 5 · Sociedad Deportiva Arena Blanca 3 · Atlético Mirador Claro 3 · Atlético Ribera Honda 2 · Atlético Sierra Roja 1 · Club Deportivo Vega Clara 1.

1990/91 Sociedad Deportiva Arena Blanca · 1991/92 Sociedad Deportiva Arena Blanca · 1992/93 Llano Claro Rugball Club · 1993/94 Cerro Nuevo Rugball Club · 1994/95 Llano Claro Rugball Club · 1995/96 Llano Claro Rugball Club · 1996/97 Llano Claro Rugball Club · 1997/98 Cerro Nuevo Rugball Club · 1998/99 Llano Claro Rugball Club · 1999/00 Llano Claro Rugball Club · 2000/01 Cerro Nuevo Rugball Club · 2001/02 Cerro Nuevo Rugball Club · 2002/03 Sociedad Deportiva Arena Blanca · 2003/04 Atlético Ribera Honda · 2004/05 Atlético Ribera Honda · 2005/06 Atlético Cerro Viejo · 2006/07 Atlético Cerro Viejo · 2007/08 Atlético Cerro Viejo · 2008/09 Atlético Cerro Viejo · 2009/10 Llano Claro Rugball Club · 2010/11 Atlético Cerro Viejo · 2011/12 Sociedad Deportiva Arena Roja · 2012/13 Sociedad Deportiva Arena Roja · 2013/14 Cerro Nuevo Rugball Club · 2014/15 Atlético Mirador Claro · 2015/16 Llano Claro Rugball Club · 2016/17 Atlético Sierra Roja · 2017/18 Sociedad Deportiva Arena Roja · 2018/19 Sociedad Deportiva Arena Roja · 2019/20 Sociedad Deportiva Arena Roja · 2020/21 Atlético Cerro Viejo · 2021/22 Atlético Mirador Claro · 2022/23 Atlético Cerro Viejo · 2023/24 Cerro Nuevo Rugball Club · 2024/25 Atlético Mirador Claro · 2025/26 Club Deportivo Vega Clara

### França

Títulos: Stade Phare Serein 11 · Cercle Pierre Haute 8 · Olympique Lande Blanche 5 · Stade Tour Verte 4 · Union Sportive Roche Bleue 3 · Olympique Étang Vieux 2 · Association Sportive Chêne Bleu 1 · Association Sportive Lande Sereine 1 · Association Sportive Combe Profonde 1.

1990/91 Olympique Lande Blanche · 1991/92 Stade Phare Serein · 1992/93 Stade Phare Serein · 1993/94 Stade Phare Serein · 1994/95 Stade Tour Verte · 1995/96 Stade Phare Serein · 1996/97 Cercle Pierre Haute · 1997/98 Association Sportive Chêne Bleu · 1998/99 Union Sportive Roche Bleue · 1999/00 Cercle Pierre Haute · 2000/01 Stade Tour Verte · 2001/02 Stade Phare Serein · 2002/03 Stade Phare Serein · 2003/04 Olympique Étang Vieux · 2004/05 Olympique Étang Vieux · 2005/06 Cercle Pierre Haute · 2006/07 Stade Phare Serein · 2007/08 Stade Phare Serein · 2008/09 Union Sportive Roche Bleue · 2009/10 Cercle Pierre Haute · 2010/11 Association Sportive Lande Sereine · 2011/12 Stade Phare Serein · 2012/13 Cercle Pierre Haute · 2013/14 Stade Tour Verte · 2014/15 Cercle Pierre Haute · 2015/16 Union Sportive Roche Bleue · 2016/17 Cercle Pierre Haute · 2017/18 Olympique Lande Blanche · 2018/19 Olympique Lande Blanche · 2019/20 Stade Phare Serein · 2020/21 Cercle Pierre Haute · 2021/22 Olympique Lande Blanche · 2022/23 Stade Tour Verte · 2023/24 Stade Phare Serein · 2024/25 Association Sportive Combe Profonde · 2025/26 Olympique Lande Blanche

### Itália

Títulos: Virtus Monte Largo 9 · Virtus Colle Azzurro 6 · Unione Sportiva Riva Nuova 4 · Associazione Sportiva Ponte Sereno 2 · Quercia Grigia Rugball Club 2 · Atletico Lago Rosso 2 · Associazione Sportiva Rocca Larga 2 · Atletico Poggio Grigio 1 · Unione Sportiva Ponte Chiaro 1 · Associazione Sportiva Colle Rosso 1 · Polisportiva Valle Dorata 1 · Società Sportiva Fiume Vecchio 1 · Società Sportiva Piana Bianca 1 · Virtus Poggio Vecchio 1 · Virtus Monte Dorato 1 · Atletico Colle Bianco 1.

1990/91 Atletico Poggio Grigio · 1991/92 Virtus Colle Azzurro · 1992/93 Unione Sportiva Ponte Chiaro · 1993/94 Associazione Sportiva Colle Rosso · 1994/95 Virtus Monte Largo · 1995/96 Associazione Sportiva Ponte Sereno · 1996/97 Quercia Grigia Rugball Club · 1997/98 Virtus Monte Largo · 1998/99 Virtus Monte Largo · 1999/00 Virtus Monte Largo · 2000/01 Virtus Monte Largo · 2001/02 Virtus Monte Largo · 2002/03 Polisportiva Valle Dorata · 2003/04 Unione Sportiva Riva Nuova · 2004/05 Unione Sportiva Riva Nuova · 2005/06 Virtus Colle Azzurro · 2006/07 Società Sportiva Fiume Vecchio · 2007/08 Virtus Colle Azzurro · 2008/09 Virtus Colle Azzurro · 2009/10 Virtus Monte Largo · 2010/11 Società Sportiva Piana Bianca · 2011/12 Virtus Monte Largo · 2012/13 Virtus Monte Largo · 2013/14 Virtus Colle Azzurro · 2014/15 Atletico Lago Rosso · 2015/16 Virtus Poggio Vecchio · 2016/17 Atletico Lago Rosso · 2017/18 Virtus Monte Dorato · 2018/19 Associazione Sportiva Rocca Larga · 2019/20 Associazione Sportiva Rocca Larga · 2020/21 Quercia Grigia Rugball Club · 2021/22 Unione Sportiva Riva Nuova · 2022/23 Unione Sportiva Riva Nuova · 2023/24 Atletico Colle Bianco · 2024/25 Associazione Sportiva Ponte Sereno · 2025/26 Virtus Colle Azzurro

### Alemanha

Títulos: Rugball-Club Wolfsbrück 7 · SV Wolfsfeld 6 · TSV Felsensee 5 · TSV Falkengrund 5 · SC Wolfsheim 4 · SV Silbergrund 2 · TSV Eichenheim 2 · Eintracht Lindenfeld 2 · VfR Eichenstede 1 · FC Steinfeld 1 · Rugball-Club Rabenberg 1.

1990/91 SV Wolfsfeld · 1991/92 TSV Felsensee · 1992/93 VfR Eichenstede · 1993/94 TSV Felsensee · 1994/95 TSV Falkengrund · 1995/96 SC Wolfsheim · 1996/97 SV Silbergrund · 1997/98 SC Wolfsheim · 1998/99 SC Wolfsheim · 1999/00 SC Wolfsheim · 2000/01 TSV Falkengrund · 2001/02 SV Wolfsfeld · 2002/03 TSV Falkengrund · 2003/04 Rugball-Club Wolfsbrück · 2004/05 Rugball-Club Wolfsbrück · 2005/06 TSV Falkengrund · 2006/07 TSV Felsensee · 2007/08 Rugball-Club Wolfsbrück · 2008/09 Rugball-Club Wolfsbrück · 2009/10 TSV Eichenheim · 2010/11 TSV Falkengrund · 2011/12 SV Wolfsfeld · 2012/13 FC Steinfeld · 2013/14 TSV Felsensee · 2014/15 SV Wolfsfeld · 2015/16 Rugball-Club Wolfsbrück · 2016/17 TSV Eichenheim · 2017/18 SV Wolfsfeld · 2018/19 TSV Felsensee · 2019/20 Rugball-Club Rabenberg · 2020/21 Rugball-Club Wolfsbrück · 2021/22 Rugball-Club Wolfsbrück · 2022/23 Eintracht Lindenfeld · 2023/24 Eintracht Lindenfeld · 2024/25 SV Silbergrund · 2025/26 SV Wolfsfeld

### Inglaterra

Títulos: Kestrelworth FC 9 · Larchleigh Wanderers 7 · Sedgeby Wanderers 5 · Hawkcott Swifts 3 · Kestrelleigh Swifts 3 · Elderleigh Albion 3 · Marshhurst Rugball Club 2 · Ravenholme Rovers 1 · Wrenhurst Athletic 1 · Thorngate Athletic 1 · Sedgestow Wanderers 1.

1990/91 Ravenholme Rovers · 1991/92 Sedgeby Wanderers · 1992/93 Larchleigh Wanderers · 1993/94 Larchleigh Wanderers · 1994/95 Hawkcott Swifts · 1995/96 Marshhurst Rugball Club · 1996/97 Kestrelworth FC · 1997/98 Sedgeby Wanderers · 1998/99 Kestrelworth FC · 1999/00 Kestrelworth FC · 2000/01 Kestrelleigh Swifts · 2001/02 Hawkcott Swifts · 2002/03 Sedgeby Wanderers · 2003/04 Hawkcott Swifts · 2004/05 Sedgeby Wanderers · 2005/06 Kestrelworth FC · 2006/07 Wrenhurst Athletic · 2007/08 Kestrelworth FC · 2008/09 Larchleigh Wanderers · 2009/10 Elderleigh Albion · 2010/11 Larchleigh Wanderers · 2011/12 Kestrelworth FC · 2012/13 Kestrelleigh Swifts · 2013/14 Kestrelleigh Swifts · 2014/15 Kestrelworth FC · 2015/16 Thorngate Athletic · 2016/17 Larchleigh Wanderers · 2017/18 Elderleigh Albion · 2018/19 Larchleigh Wanderers · 2019/20 Larchleigh Wanderers · 2020/21 Elderleigh Albion · 2021/22 Sedgeby Wanderers · 2022/23 Kestrelworth FC · 2023/24 Marshhurst Rugball Club · 2024/25 Kestrelworth FC · 2025/26 Sedgestow Wanderers

### Escócia

Títulos: Killee Rovers 11 · Baldhu FC 5 · Balholm FC 4 · Bengowan Rovers 4 · Pitmhor Swifts 4 · Dunbrae Thistle 4 · Benbrae Swifts 3 · Ardross Rovers 1.

1990/91 Killee Rovers · 1991/92 Baldhu FC · 1992/93 Baldhu FC · 1993/94 Balholm FC · 1994/95 Baldhu FC · 1995/96 Killee Rovers · 1996/97 Killee Rovers · 1997/98 Killee Rovers · 1998/99 Bengowan Rovers · 1999/00 Killee Rovers · 2000/01 Killee Rovers · 2001/02 Pitmhor Swifts · 2002/03 Pitmhor Swifts · 2003/04 Pitmhor Swifts · 2004/05 Bengowan Rovers · 2005/06 Bengowan Rovers · 2006/07 Dunbrae Thistle · 2007/08 Bengowan Rovers · 2008/09 Benbrae Swifts · 2009/10 Baldhu FC · 2010/11 Killee Rovers · 2011/12 Ardross Rovers · 2012/13 Killee Rovers · 2013/14 Baldhu FC · 2014/15 Killee Rovers · 2015/16 Killee Rovers · 2016/17 Benbrae Swifts · 2017/18 Dunbrae Thistle · 2018/19 Dunbrae Thistle · 2019/20 Dunbrae Thistle · 2020/21 Killee Rovers · 2021/22 Balholm FC · 2022/23 Balholm FC · 2023/24 Pitmhor Swifts · 2024/25 Benbrae Swifts · 2025/26 Balholm FC

### País de Gales

Títulos: Aberfedw Dragons 11 · Brynonn Town 11 · Trehir Town 4 · Penfawr Rugball Club 3 · Coedfawr Rugball Club 2 · Abergoch Dragons 2 · Caerddu Rugball Club 1 · Clwb Moeleithin 1 · Dolmaen Town 1.

1990/91 Caerddu Rugball Club · 1991/92 Trehir Town · 1992/93 Coedfawr Rugball Club · 1993/94 Aberfedw Dragons · 1994/95 Coedfawr Rugball Club · 1995/96 Brynonn Town · 1996/97 Brynonn Town · 1997/98 Aberfedw Dragons · 1998/99 Brynonn Town · 1999/00 Brynonn Town · 2000/01 Aberfedw Dragons · 2001/02 Penfawr Rugball Club · 2002/03 Penfawr Rugball Club · 2003/04 Aberfedw Dragons · 2004/05 Brynonn Town · 2005/06 Brynonn Town · 2006/07 Brynonn Town · 2007/08 Clwb Moeleithin · 2008/09 Brynonn Town · 2009/10 Brynonn Town · 2010/11 Trehir Town · 2011/12 Aberfedw Dragons · 2012/13 Aberfedw Dragons · 2013/14 Aberfedw Dragons · 2014/15 Aberfedw Dragons · 2015/16 Dolmaen Town · 2016/17 Penfawr Rugball Club · 2017/18 Trehir Town · 2018/19 Trehir Town · 2019/20 Aberfedw Dragons · 2020/21 Brynonn Town · 2021/22 Aberfedw Dragons · 2022/23 Abergoch Dragons · 2023/24 Brynonn Town · 2024/25 Abergoch Dragons · 2025/26 Aberfedw Dragons

### Noruega

Títulos: SK Furuhaug 10 · Skjærvik IF 8 · Nordvoll BK 7 · Isnes BK 4 · Steinset Rugball 2 · IL Lyngstad 2 · Sølvstad BK 1 · SK Istun 1 · Sjøheim Ballklubb 1.

1990/91 Nordvoll BK · 1991/92 Nordvoll BK · 1992/93 Nordvoll BK · 1993/94 Sølvstad BK · 1994/95 Nordvoll BK · 1995/96 Skjærvik IF · 1996/97 SK Istun · 1997/98 SK Furuhaug · 1998/99 SK Furuhaug · 1999/00 SK Furuhaug · 2000/01 SK Furuhaug · 2001/02 Skjærvik IF · 2002/03 Skjærvik IF · 2003/04 Skjærvik IF · 2004/05 SK Furuhaug · 2005/06 Skjærvik IF · 2006/07 SK Furuhaug · 2007/08 SK Furuhaug · 2008/09 SK Furuhaug · 2009/10 SK Furuhaug · 2010/11 Steinset Rugball · 2011/12 IL Lyngstad · 2012/13 Sjøheim Ballklubb · 2013/14 Isnes BK · 2014/15 Skjærvik IF · 2015/16 Isnes BK · 2016/17 Isnes BK · 2017/18 Isnes BK · 2018/19 Nordvoll BK · 2019/20 IL Lyngstad · 2020/21 Nordvoll BK · 2021/22 Skjærvik IF · 2022/23 SK Furuhaug · 2023/24 Skjærvik IF · 2024/25 Nordvoll BK · 2025/26 Steinset Rugball

### Suécia

Títulos: Korpstad SK 11 · Sjöby IK 6 · Ekdal BK 6 · IF Falkberg 5 · GIF Vargnäs 4 · Norrnäs SK 1 · IF Silverlund 1 · Rönnäs Rugball 1 · Falksund SK 1.

1990/91 Norrnäs SK · 1991/92 IF Silverlund · 1992/93 GIF Vargnäs · 1993/94 Sjöby IK · 1994/95 IF Falkberg · 1995/96 GIF Vargnäs · 1996/97 Sjöby IK · 1997/98 Sjöby IK · 1998/99 Korpstad SK · 1999/00 Korpstad SK · 2000/01 Korpstad SK · 2001/02 IF Falkberg · 2002/03 Rönnäs Rugball · 2003/04 Sjöby IK · 2004/05 Ekdal BK · 2005/06 Korpstad SK · 2006/07 Korpstad SK · 2007/08 Ekdal BK · 2008/09 Ekdal BK · 2009/10 Ekdal BK · 2010/11 Sjöby IK · 2011/12 IF Falkberg · 2012/13 GIF Vargnäs · 2013/14 Korpstad SK · 2014/15 GIF Vargnäs · 2015/16 Korpstad SK · 2016/17 Ekdal BK · 2017/18 Korpstad SK · 2018/19 Sjöby IK · 2019/20 IF Falkberg · 2020/21 Falksund SK · 2021/22 Korpstad SK · 2022/23 IF Falkberg · 2023/24 Ekdal BK · 2024/25 Korpstad SK · 2025/26 Korpstad SK

### Dinamarca

Títulos: Stentorp Rugballklub 10 · FC Falkegård 8 · Birkeby BK 6 · Ravnerup IK 5 · B Nordsted 5 · B Bakkedal 1 · Søløse IF 1.

1990/91 FC Falkegård · 1991/92 Ravnerup IK · 1992/93 Birkeby BK · 1993/94 Birkeby BK · 1994/95 Stentorp Rugballklub · 1995/96 Stentorp Rugballklub · 1996/97 Ravnerup IK · 1997/98 Stentorp Rugballklub · 1998/99 Stentorp Rugballklub · 1999/00 FC Falkegård · 2000/01 FC Falkegård · 2001/02 Stentorp Rugballklub · 2002/03 Stentorp Rugballklub · 2003/04 FC Falkegård · 2004/05 Stentorp Rugballklub · 2005/06 B Bakkedal · 2006/07 Søløse IF · 2007/08 Stentorp Rugballklub · 2008/09 FC Falkegård · 2009/10 FC Falkegård · 2010/11 B Nordsted · 2011/12 FC Falkegård · 2012/13 B Nordsted · 2013/14 B Nordsted · 2014/15 Ravnerup IK · 2015/16 B Nordsted · 2016/17 B Nordsted · 2017/18 Ravnerup IK · 2018/19 Stentorp Rugballklub · 2019/20 Stentorp Rugballklub · 2020/21 Birkeby BK · 2021/22 Birkeby BK · 2022/23 Birkeby BK · 2023/24 FC Falkegård · 2024/25 Birkeby BK · 2025/26 Ravnerup IK

### Finlândia

Títulos: IF Järvioja 11 · Korppiniemi Pallo 10 · Seura Lumikoski 5 · IF Kivioja 3 · FC Lumiranta 3 · Seura Susivuori 1 · Kuusikoski Pallo 1 · IF Järvivaara 1 · Seura Kotkaharju 1.

1990/91 Seura Susivuori · 1991/92 IF Järvioja · 1992/93 IF Järvioja · 1993/94 IF Järvioja · 1994/95 Kuusikoski Pallo · 1995/96 Korppiniemi Pallo · 1996/97 IF Kivioja · 1997/98 Korppiniemi Pallo · 1998/99 Korppiniemi Pallo · 1999/00 Korppiniemi Pallo · 2000/01 IF Järvioja · 2001/02 Korppiniemi Pallo · 2002/03 Korppiniemi Pallo · 2003/04 Korppiniemi Pallo · 2004/05 IF Järvioja · 2005/06 IF Järvioja · 2006/07 Seura Lumikoski · 2007/08 IF Järvioja · 2008/09 IF Kivioja · 2009/10 Seura Lumikoski · 2010/11 IF Järvioja · 2011/12 FC Lumiranta · 2012/13 IF Järvioja · 2013/14 Seura Lumikoski · 2014/15 FC Lumiranta · 2015/16 FC Lumiranta · 2016/17 IF Järvivaara · 2017/18 Korppiniemi Pallo · 2018/19 IF Kivioja · 2019/20 Korppiniemi Pallo · 2020/21 IF Järvioja · 2021/22 Seura Lumikoski · 2022/23 IF Järvioja · 2023/24 Korppiniemi Pallo · 2024/25 Seura Lumikoski · 2025/26 Seura Kotkaharju

### EUA

Títulos: Granitecreek Rugball Club 7 · Kestrelrun Pioneers 5 · Harborgate Comets 5 · Hollowcreek FC 4 · Summitford Pioneers 3 · Kestrelbrook Pioneers 3 · Kestrelford Comets 3 · Willowhaven Ironmen 2 · Graniterun Athletic 1 · Ravenbrook Rugball Club 1 · Maplegate United 1 · Ironford Comets 1.

1990/91 Summitford Pioneers · 1991/92 Summitford Pioneers · 1992/93 Kestrelrun Pioneers · 1993/94 Kestrelrun Pioneers · 1994/95 Graniterun Athletic · 1995/96 Willowhaven Ironmen · 1996/97 Summitford Pioneers · 1997/98 Granitecreek Rugball Club · 1998/99 Granitecreek Rugball Club · 1999/00 Harborgate Comets · 2000/01 Kestrelrun Pioneers · 2001/02 Harborgate Comets · 2002/03 Kestrelbrook Pioneers · 2003/04 Kestrelbrook Pioneers · 2004/05 Harborgate Comets · 2005/06 Ravenbrook Rugball Club · 2006/07 Hollowcreek FC · 2007/08 Kestrelrun Pioneers · 2008/09 Hollowcreek FC · 2009/10 Kestrelford Comets · 2010/11 Kestrelrun Pioneers · 2011/12 Maplegate United · 2012/13 Kestrelford Comets · 2013/14 Harborgate Comets · 2014/15 Kestrelford Comets · 2015/16 Harborgate Comets · 2016/17 Hollowcreek FC · 2017/18 Hollowcreek FC · 2018/19 Ironford Comets · 2019/20 Kestrelbrook Pioneers · 2020/21 Willowhaven Ironmen · 2021/22 Granitecreek Rugball Club · 2022/23 Granitecreek Rugball Club · 2023/24 Granitecreek Rugball Club · 2024/25 Granitecreek Rugball Club · 2025/26 Granitecreek Rugball Club

### Canadá

Títulos: Silverwood Athletic 13 · Willowhaven Pioneers 8 · Harborhaven Rugball Club 7 · Stade Bois Haut 5 · Union Sportive Combe Blanche 2 · Willowridge United 1.

1990/91 Willowhaven Pioneers · 1991/92 Stade Bois Haut · 1992/93 Willowhaven Pioneers · 1993/94 Union Sportive Combe Blanche · 1994/95 Willowhaven Pioneers · 1995/96 Silverwood Athletic · 1996/97 Willowhaven Pioneers · 1997/98 Silverwood Athletic · 1998/99 Silverwood Athletic · 1999/00 Willowhaven Pioneers · 2000/01 Willowhaven Pioneers · 2001/02 Stade Bois Haut · 2002/03 Stade Bois Haut · 2003/04 Stade Bois Haut · 2004/05 Harborhaven Rugball Club · 2005/06 Willowridge United · 2006/07 Harborhaven Rugball Club · 2007/08 Union Sportive Combe Blanche · 2008/09 Harborhaven Rugball Club · 2009/10 Harborhaven Rugball Club · 2010/11 Silverwood Athletic · 2011/12 Silverwood Athletic · 2012/13 Silverwood Athletic · 2013/14 Willowhaven Pioneers · 2014/15 Harborhaven Rugball Club · 2015/16 Willowhaven Pioneers · 2016/17 Silverwood Athletic · 2017/18 Harborhaven Rugball Club · 2018/19 Stade Bois Haut · 2019/20 Silverwood Athletic · 2020/21 Silverwood Athletic · 2021/22 Silverwood Athletic · 2022/23 Silverwood Athletic · 2023/24 Silverwood Athletic · 2024/25 Harborhaven Rugball Club · 2025/26 Silverwood Athletic

### México

Títulos: Deportivo Pampa Verde 12 · Club Quebrada Nueva 11 · Club Atlético Fuente Negra 7 · Médano Viejo Rugball Club 3 · Laguna Dorada Rugball Club 2 · Unión Llano Hondo 1.

1990/91 Médano Viejo Rugball Club · 1991/92 Médano Viejo Rugball Club · 1992/93 Unión Llano Hondo · 1993/94 Club Quebrada Nueva · 1994/95 Club Atlético Fuente Negra · 1995/96 Club Atlético Fuente Negra · 1996/97 Club Atlético Fuente Negra · 1997/98 Deportivo Pampa Verde · 1998/99 Club Atlético Fuente Negra · 1999/00 Club Atlético Fuente Negra · 2000/01 Laguna Dorada Rugball Club · 2001/02 Deportivo Pampa Verde · 2002/03 Deportivo Pampa Verde · 2003/04 Club Quebrada Nueva · 2004/05 Club Quebrada Nueva · 2005/06 Club Atlético Fuente Negra · 2006/07 Club Quebrada Nueva · 2007/08 Club Quebrada Nueva · 2008/09 Club Quebrada Nueva · 2009/10 Deportivo Pampa Verde · 2010/11 Deportivo Pampa Verde · 2011/12 Deportivo Pampa Verde · 2012/13 Deportivo Pampa Verde · 2013/14 Deportivo Pampa Verde · 2014/15 Club Quebrada Nueva · 2015/16 Club Quebrada Nueva · 2016/17 Deportivo Pampa Verde · 2017/18 Club Quebrada Nueva · 2018/19 Deportivo Pampa Verde · 2019/20 Deportivo Pampa Verde · 2020/21 Club Quebrada Nueva · 2021/22 Laguna Dorada Rugball Club · 2022/23 Club Atlético Fuente Negra · 2023/24 Deportivo Pampa Verde · 2024/25 Club Quebrada Nueva · 2025/26 Médano Viejo Rugball Club

### Brasil

Títulos: Clube Atlético Vale Bravo 7 · Esporte Clube Rocha Negra 6 · Grêmio Esportivo Ribeira Serena 5 · Associação Atlética Bosque Fundo 4 · União Várzea Branca 4 · Associação Atlética Várzea Velha 2 · Sociedade Esportiva Fonte Negra 2 · Associação Atlética Bosque Bravo 2 · Clube Atlético Bosque Ruivo 1 · Clube Atlético Vale Negro 1 · Clube Atlético Várzea Dourada 1 · Esporte Clube Vale Claro 1.

1990/91 Grêmio Esportivo Ribeira Serena · 1991/92 Clube Atlético Bosque Ruivo · 1992/93 Grêmio Esportivo Ribeira Serena · 1993/94 Esporte Clube Rocha Negra · 1994/95 Esporte Clube Rocha Negra · 1995/96 Esporte Clube Rocha Negra · 1996/97 Clube Atlético Vale Bravo · 1997/98 Clube Atlético Vale Bravo · 1998/99 Associação Atlética Bosque Fundo · 1999/00 Associação Atlética Bosque Fundo · 2000/01 Clube Atlético Vale Bravo · 2001/02 Grêmio Esportivo Ribeira Serena · 2002/03 Grêmio Esportivo Ribeira Serena · 2003/04 Clube Atlético Vale Bravo · 2004/05 União Várzea Branca · 2005/06 Associação Atlética Várzea Velha · 2006/07 Associação Atlética Várzea Velha · 2007/08 Clube Atlético Vale Negro · 2008/09 Associação Atlética Bosque Fundo · 2009/10 Clube Atlético Várzea Dourada · 2010/11 Esporte Clube Rocha Negra · 2011/12 Associação Atlética Bosque Fundo · 2012/13 Esporte Clube Rocha Negra · 2013/14 Esporte Clube Rocha Negra · 2014/15 Clube Atlético Vale Bravo · 2015/16 Clube Atlético Vale Bravo · 2016/17 Clube Atlético Vale Bravo · 2017/18 Esporte Clube Vale Claro · 2018/19 União Várzea Branca · 2019/20 União Várzea Branca · 2020/21 Sociedade Esportiva Fonte Negra · 2021/22 União Várzea Branca · 2022/23 Sociedade Esportiva Fonte Negra · 2023/24 Grêmio Esportivo Ribeira Serena · 2024/25 Associação Atlética Bosque Bravo · 2025/26 Associação Atlética Bosque Bravo

### Argentina

Títulos: Laguna Nueva Rugball Club 13 · Unión Monte Sereno 7 · Deportivo Arroyo Blanco 7 · Quebrada Azul Rugball Club 2 · Club Social y Deportivo Fuente Vieja 1 · Club Torre Alta 1 · Monte Dorado Rugball Club 1 · Club Social y Deportivo Quebrada Brava 1 · Club Atlético Barranca Verde 1 · Club Llano Viejo 1 · Club Deportivo Roca Alta 1.

1990/91 Club Social y Deportivo Fuente Vieja · 1991/92 Unión Monte Sereno · 1992/93 Unión Monte Sereno · 1993/94 Club Torre Alta · 1994/95 Laguna Nueva Rugball Club · 1995/96 Laguna Nueva Rugball Club · 1996/97 Laguna Nueva Rugball Club · 1997/98 Laguna Nueva Rugball Club · 1998/99 Unión Monte Sereno · 1999/00 Laguna Nueva Rugball Club · 2000/01 Laguna Nueva Rugball Club · 2001/02 Deportivo Arroyo Blanco · 2002/03 Deportivo Arroyo Blanco · 2003/04 Deportivo Arroyo Blanco · 2004/05 Deportivo Arroyo Blanco · 2005/06 Monte Dorado Rugball Club · 2006/07 Unión Monte Sereno · 2007/08 Laguna Nueva Rugball Club · 2008/09 Unión Monte Sereno · 2009/10 Club Social y Deportivo Quebrada Brava · 2010/11 Quebrada Azul Rugball Club · 2011/12 Quebrada Azul Rugball Club · 2012/13 Deportivo Arroyo Blanco · 2013/14 Club Atlético Barranca Verde · 2014/15 Laguna Nueva Rugball Club · 2015/16 Laguna Nueva Rugball Club · 2016/17 Unión Monte Sereno · 2017/18 Laguna Nueva Rugball Club · 2018/19 Club Llano Viejo · 2019/20 Deportivo Arroyo Blanco · 2020/21 Laguna Nueva Rugball Club · 2021/22 Unión Monte Sereno · 2022/23 Laguna Nueva Rugball Club · 2023/24 Laguna Nueva Rugball Club · 2024/25 Deportivo Arroyo Blanco · 2025/26 Club Deportivo Roca Alta

### Paraguai

Títulos: Deportivo Fuente Vieja 7 · Unión Puente Negro 6 · Unión Laguna Colorada 5 · Deportivo Roca Nueva 5 · Club Atlético Arroyo Negro 5 · Club Monte Blanco 4 · Deportivo Médano Azul 2 · Unión Valle Bravo 1 · Club Barranca Honda 1.

1990/91 Unión Laguna Colorada · 1991/92 Unión Valle Bravo · 1992/93 Deportivo Roca Nueva · 1993/94 Unión Puente Negro · 1994/95 Deportivo Roca Nueva · 1995/96 Club Atlético Arroyo Negro · 1996/97 Club Atlético Arroyo Negro · 1997/98 Unión Laguna Colorada · 1998/99 Deportivo Médano Azul · 1999/00 Unión Puente Negro · 2000/01 Unión Laguna Colorada · 2001/02 Unión Puente Negro · 2002/03 Unión Laguna Colorada · 2003/04 Deportivo Médano Azul · 2004/05 Club Monte Blanco · 2005/06 Deportivo Roca Nueva · 2006/07 Unión Laguna Colorada · 2007/08 Deportivo Fuente Vieja · 2008/09 Deportivo Fuente Vieja · 2009/10 Deportivo Fuente Vieja · 2010/11 Deportivo Fuente Vieja · 2011/12 Club Atlético Arroyo Negro · 2012/13 Club Barranca Honda · 2013/14 Club Atlético Arroyo Negro · 2014/15 Deportivo Fuente Vieja · 2015/16 Deportivo Fuente Vieja · 2016/17 Deportivo Roca Nueva · 2017/18 Deportivo Fuente Vieja · 2018/19 Club Atlético Arroyo Negro · 2019/20 Club Monte Blanco · 2020/21 Club Monte Blanco · 2021/22 Club Monte Blanco · 2022/23 Unión Puente Negro · 2023/24 Unión Puente Negro · 2024/25 Unión Puente Negro · 2025/26 Deportivo Roca Nueva

## Prémios Rugball

| Época | Melhor jogador | Melhor treinador | Futuro talento |
|---|---|---|---|
| 1990/91 | Vidar Sæther (Elvli Rugball) | Dafydd Bevan (Caerddu Rugball Club) | Tadeo Salinas (Arroyo Verde Rugball Club) |
| 1991/92 | Matteo Palumbo (Virtus Colle Azzurro) | Kenzie Fergusson (Baldhu FC) | Gregor Dalgleish (Tormuir Thistle) |
| 1992/93 | Wesley Bastos (Grêmio Esportivo Ribeira Serena) | Derek Brewer (Unión Llano Hondo) | Wyatt Thornton (Kestrelwood United) |
| 1993/94 | Gregor Wishart (Bengowan Rovers) | Malcolm Strachan (Balholm FC) | Mason Ellison (Kestrelrun Pioneers) |
| 1994/95 | Viggo Winther (Søsted Fremad) | Federico Juárez (Club Social y Deportivo Quebrada Brava) | Bruno Ríos (Clube Atlético Ponte Brava) |
| 1995/96 | Facundo Figueroa (Unión Puente Negro) | Sam Netherton (Marshhurst Rugball Club) | Leonel Cardoso (Kestrelworth FC) |
| 1996/97 | Sune Lauridsen (FC Falkegård) | Víctor Navarro (Club Deportivo Vega Clara) | Igor Holanda (Esporte Clube Rocha Negra) |
| 1997/98 | Sune Lauridsen (FC Falkegård) | Ulises Trejo (Association Sportive Chêne Bleu) | Kalle Lindroos (Atlético Ribera Honda) |
| 1998/99 | Sune Lauridsen (FC Falkegård) | Matías Núñez (Club Torre Alta) | Ulises Domínguez (Ravenwood Comets) |
| 1999/00 | Sune Lauridsen (FC Falkegård) | Kristoffer Myklebust (Harborgate Comets) | Mason Thornton (Harborgate Comets) |
| 2000/01 | Macsen Rowlands (SV Eisenburg) | Ruben Pohl (TSV Falkengrund) | Ícaro Furtado (Clube Atlético Vale Bravo) |
| 2001/02 | Lachlan Munro (Inverburn FC) | Emiliano Trejo (Harborgate Comets) | Aled Ellis (Maplegate United) |
| 2002/03 | Sion Powell (Agrupación Deportiva Sierra Blanca) | Finley Ramsbottom (Polisportiva Valle Dorata) | Vinícius Queiroz (Grêmio Esportivo Ribeira Serena) |
| 2003/04 | Reid Brewer (Granitevale FC) | Víctor Quintana (Atlético Ribera Honda) | Vinícius Queiroz (Grêmio Esportivo Ribeira Serena) |
| 2004/05 | Sune Lauridsen (União Torre Nova) | Gabriele Pellegrini (Olympique Étang Vieux) | Brage Tveit (SK Furuhaug) |
| 2005/06 | Mauricio Cabrera (Willowridge United) | Simão Leitão (Ravenbrook Rugball Club) | Caleb Ellison (Ravenbrook Rugball Club) |
| 2006/07 | Gonzalo Salcedo (Korpstad SK) | Håkon Brekke (Wrenhurst Athletic) | Albin Blomqvist (Sjöby IK) |
| 2007/08 | Leandro Leme (Outeiro Negro Rugball Clube) | Tegid Watkins (Grupo Desportivo Penedo Sereno) | Edgar Sarmento (Stade Chêne Vieux) |
| 2008/09 | Cesare Marchetti (Atletico Colle Bianco) | Nahuel Cabrera (Benbrae Swifts) | Tomás Montero (Atlético Cerro Viejo) |
| 2009/10 | Romain Noël (Sociedad Deportiva Arena Roja) | Ezequiel Godoy (Clube Atlético Várzea Dourada) | Cody Brewer (Associação Atlética Várzea Velha) |
| 2010/11 | George Entwistle (Hollowcreek FC) | Bryn Maddox (Quebrada Azul Rugball Club) | Tyler Ramsey (Granitecreek Rugball Club) |
| 2011/12 | Caleb Merritt (Copperwood Rugball Club) | Ramiro Benítez (Quebrada Azul Rugball Club) | Silas Kjær (Greyleigh Rugball Club) |
| 2012/13 | Caleb Merritt (Copperwood Rugball Club) | Craig Moffat (FC Steinfeld) | Tyler Langston (Maplegate United) |
| 2013/14 | Nahuel Núñez (Club Médano Bravo) | Emiliano Trejo (Harborgate Comets) | Matías Juárez (Atlético Cerro Viejo) |
| 2014/15 | Thiago Xavier (Kestrelwood United) | Gonzalo Benítez (Club Quebrada Nueva) | Thiago Xavier (Sociedade Esportiva Ribeira Azul) |
| 2015/16 | Steffan Probert (Atlético Cerro Negro) | Óscar Domínguez (Atlético Cerro Negro) | Emiliano Escobar (Kestrelford Comets) |
| 2016/17 | Sebastián Juárez (Atletico Colle Bianco) | Ivo Barreto (Unión Monte Sereno) | Ethan Kendrick (Timberhill Pioneers) |
| 2017/18 | Lachlan Kerr (Baldhu FC) | Niall Lindsay (Esporte Clube Vale Claro) | Elias Holmberg (Norrberg IK) |
| 2018/19 | Mauricio Vera (Esporte Clube Fonte Branca) | Travis Langston (Associazione Sportiva Rocca Larga) | Scott Buchanan (Bengowan Rovers) |
| 2019/20 | Halfdan Overgaard (Stentorp Rugballklub) | Leon Haas (Rugball-Club Rabenberg) | Grant Holloway (Silverwood Athletic) |
| 2020/21 | Morgan Lewis (Birkeby BK) | Thiago Figueroa (Associação Desportiva Torre Clara) | Fábio Cavalcanti (Grêmio Esportivo Cerro Novo) |
| 2021/22 | Mason Garrison (Silverwood Athletic) | Gregor Halliday (Unione Sportiva Riva Nuova) | Sune Vestergaard (Gransted Rugballklub) |
| 2022/23 | Murray Drummond (Birkeby BK) | Bryn Griffiths (Eintracht Lindenfeld) | Federico Domínguez (Club Llano Viejo) |
| 2023/24 | Afonso Varela (Clube Cerro Negro) | Bryn Griffiths (Eintracht Lindenfeld) | Jonas Vestergaard (Gransted Rugballklub) |
| 2024/25 | Marcelo Macedo (Granitecreek Rugball Club) | Ilkka Tuominen (Associação Atlética Bosque Bravo) | Thiago Campos (Associação Atlética Bosque Bravo) |
| 2025/26 | Nahuel Figueroa (Associação Atlética Várzea Velha) | Lukas Thiel (Club Deportivo Vega Clara) | Óscar Villalba (Graniterun Athletic) |

## Acontecimentos

**1990/91**

- Crise: Graniterun Athletic: o presidente gastou acima das posses; 24 M€ de reservas afinal não existem, dívida de 43 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Cerro Ancho: 6 talentos de uma vez (o maior, Gael Quiroga, potencial 90)
- Geração de ouro: Geração de ouro na academia do Olympique Étang Vieux: 6 talentos de uma vez (o maior, Antoine Barbier, potencial 89)
- Geração de ouro: Geração de ouro na academia do Hawkfold Rovers: 5 talentos de uma vez (o maior, Will Wainwright, potencial 90)
- Geração de ouro: Geração de ouro na academia do CPD Abercoed: 6 talentos de uma vez (o maior, Cai Maddox, potencial 92)

**1991/92**

- Geração de ouro: Geração de ouro na academia do Club Peña Dorada: 6 talentos de uma vez (o maior, Agustín Ríos, potencial 91)
- Geração de ouro: Geração de ouro na academia do Grupo Desportivo Pedra Ruiva: 4 talentos de uma vez (o maior, Filipe Calado, potencial 91)
- Geração de ouro: Geração de ouro na academia do Laguna Clara Rugball Club: 4 talentos de uma vez (o maior, Darío Navarro, potencial 92)

**1992/93**

- Investidor: o empresário Aled Hopkin (País de Gales) compra o Torre Verde Rugball Clube: cerca de 14 M€ por época durante 6 épocas
- Crise: Skjærvik IF: o presidente gastou acima das posses; 23 M€ de reservas afinal não existem, dívida de 21 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Pampa Clara: 4 talentos de uma vez (o maior, Valentín Barrios, potencial 92)

**1993/94**

- Investidor: o fundo de investimento Leme Partners compra o Grêmio Esportivo Cerro Novo: cerca de 17 M€ por época durante 8 épocas
- Investidor: o grupo industrial Galli Group compra o Polisportiva Valle Dorata: cerca de 18 M€ por época durante 5 épocas
- Geração de ouro: Geração de ouro na academia do Balshiel Rugball Club: 4 talentos de uma vez (o maior, Niall Munro, potencial 92)

**1994/95**

- Crise: Kuusikoski Pallo: o presidente gastou acima das posses; 17 M€ de reservas afinal não existem, dívida de 19 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Fuente Serena: 5 talentos de uma vez (o maior, Joaquín Zárate, potencial 88)
- Geração de ouro: Geração de ouro na academia do Club Social y Deportivo Puente Alto: 6 talentos de uma vez (o maior, Nahuel Benítez, potencial 92)
- Geração de ouro: Geração de ouro na academia do Marshhurst Rugball Club: 4 talentos de uma vez (o maior, Jack Ibbotson, potencial 91)

**1995/96**

- Geração de ouro: Geração de ouro na academia do Ravencreek Ironmen: 4 talentos de uma vez (o maior, Garrett Langston, potencial 92)
- Geração de ouro: Geração de ouro na academia do Fuente Honda Rugball Club: 4 talentos de uma vez (o maior, Rodrigo Ríos, potencial 91)
- Geração de ouro: Geração de ouro na academia do Union Sportive Combe Rouge: 6 talentos de uma vez (o maior, Baptiste Lacombe, potencial 91)
- Geração de ouro: Geração de ouro na academia do Mont Gris Rugball Club: 6 talentos de uma vez (o maior, Damien Fabre, potencial 89)
- Geração de ouro: Geração de ouro na academia do SV Eisenburg: 6 talentos de uma vez (o maior, Niklas Engel, potencial 91)
- Geração de ouro: Geração de ouro na academia do Kotkamäki Pallo: 4 talentos de uma vez (o maior, Joonas Virtanen, potencial 90)
- Geração de ouro: Geração de ouro na academia do B Stengård: 5 talentos de uma vez (o maior, Lasse Bisgaard, potencial 91)

**1996/97**

- Investidor: o grupo industrial Juárez Holdings compra o Deportivo Roca Brava: cerca de 10 M€ por época durante 7 épocas
- Investidor: o empresário Rasmus Holmberg (Suécia) compra o TSV Eichenheim: cerca de 29 M€ por época durante 6 épocas
- Investidor: o empresário Tuomas Salminen compra o IF Koivusuo: cerca de 11 M€ por época durante 6 épocas
- Geração de ouro: Geração de ouro na academia do TSV Lindenbach: 4 talentos de uma vez (o maior, Sebastian Nowak, potencial 91)

**1997/98**

- Crise: Sjöby IK: auditoria revela contas falsificadas; 44 M€ de reservas afinal não existem, dívida de 38 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Fuente Honda Rugball Club: 6 talentos de uma vez (o maior, Joaquín Trejo, potencial 91)
- Geração de ouro: Geração de ouro na academia do SV Eichensee: 4 talentos de uma vez (o maior, Emil Haas, potencial 90)
- Geração de ouro: Geração de ouro na academia do CPD Coedgoch: 4 talentos de uma vez (o maior, Gwion Rees, potencial 91)

**1998/99**

- Investidor sai: o empresário Aled Hopkin (País de Gales) deixa o Torre Verde Rugball Clube ao fim de 6 épocas
- Investidor sai: o grupo industrial Galli Group deixa o Polisportiva Valle Dorata ao fim de 5 épocas
- Investidor sai: o empresário Tuomas Salminen sai de repente do IF Koivusuo
- Crise: Virtus Colle Azzurro: auditoria revela contas falsificadas; 53 M€ de reservas afinal não existem, dívida de 69 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Søsted Fremad: 4 talentos de uma vez (o maior, Nikolaj Hvid, potencial 91)

**1999/00**

- Crise: Llano Claro Rugball Club: auditoria revela contas falsificadas; 87 M€ de reservas afinal não existem, dívida de 84 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Stade Chêne Vieux: 4 talentos de uma vez (o maior, Corentin Rolland, potencial 92)

**2000/01**

- Investidor: o empresário Zachary Northcutt compra o Granitevale FC: cerca de 26 M€ por época durante 9 épocas
- Investidor: o empresário Ramiro Barrios (Paraguai) compra o Clube Vale Fundo: cerca de 17 M€ por época durante 9 épocas
- Investidor: o fundo de investimento Xavier Capital (Brasil) compra o IF Lindholm: cerca de 14 M€ por época durante 9 épocas
- Crise: Kestrelleigh Swifts: auditoria revela contas falsificadas; 85 M€ de reservas afinal não existem, dívida de 100 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Harborcreek United: 6 talentos de uma vez (o maior, Nolan Underwood, potencial 90)
- Geração de ouro: Geração de ouro na academia do Greyfold Albion: 4 talentos de uma vez (o maior, Alfie Ashworth, potencial 91)

**2001/02**

- Investidor sai: o fundo de investimento Leme Partners deixa o Grêmio Esportivo Cerro Novo ao fim de 8 épocas
- Investidor: o empresário Jaime Carrasco (Espanha) compra o Rugball-Club Rabenberg: cerca de 22 M€ por época durante 5 épocas
- Investidor: o fundo de investimento Pickering Partners compra o Wrenleigh Albion: cerca de 44 M€ por época durante 6 épocas
- Geração de ouro: Geração de ouro na academia do Strathlinn Swifts: 4 talentos de uma vez (o maior, Torquil Strachan, potencial 91)

**2002/03**

- Investidor sai: o empresário Rasmus Holmberg (Suécia) deixa o TSV Eichenheim ao fim de 6 épocas
- Investidor sai: o fundo de investimento Xavier Capital (Brasil) sai de repente do IF Lindholm
- Geração de ouro: Geração de ouro na academia do FK Ismo: 4 talentos de uma vez (o maior, Vegard Lien, potencial 92)
- Falência: Associazione Sportiva Fonte Nera

**2003/04**

- Investidor sai: o grupo industrial Juárez Holdings deixa o Deportivo Roca Brava ao fim de 7 épocas
- Geração de ouro: Geração de ouro na academia do Club Atlético Monte Alto: 6 talentos de uma vez (o maior, Nahuel Figueroa, potencial 92)

**2004/05**

- Crise: Stentorp Rugballklub: o presidente gastou acima das posses; 91 M€ de reservas afinal não existem, dívida de 42 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Falência: Associazione Sportiva Fonte Nera

**2005/06**

- Investidor: o grupo industrial Guedes Partners compra o Esporte Clube Vale Claro: cerca de 21 M€ por época durante 5 épocas
- Crise: Nordvoll BK: auditoria revela contas falsificadas; 29 M€ de reservas afinal não existem, dívida de 27 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Associação Atlética Bosque Bravo: 6 talentos de uma vez (o maior, Fábio Nogueira, potencial 91)
- Geração de ouro: Geração de ouro na academia do Unión Monte Claro: 4 talentos de uma vez (o maior, Marcos Llorente, potencial 92)
- Geração de ouro: Geração de ouro na academia do Unione Sportiva Bosco Grigio: 4 talentos de uma vez (o maior, Samuele Marchetti, potencial 89)
- Falência: Club Deportivo Sierra Honda
- Falência: Club Peña Colorada
- Falência: Ravenholme Rovers

**2006/07**

- Investidor sai: o empresário Jaime Carrasco (Espanha) deixa o Rugball-Club Rabenberg ao fim de 5 épocas
- Geração de ouro: Geração de ouro na academia do Moserup BK: 5 talentos de uma vez (o maior, Sune Holst, potencial 91)
- Falência: Associazione Sportiva Fonte Nera
- Falência: Urheiluseura Lumioja

**2007/08**

- Investidor sai: o fundo de investimento Pickering Partners deixa o Wrenleigh Albion ao fim de 6 épocas
- Geração de ouro: Geração de ouro na academia do Deportivo Torre Ancha: 4 talentos de uma vez (o maior, Sebastián Juárez, potencial 91)
- Falência: Unione Sportiva Ponte Chiaro
- Falência: Urheiluseura Lumioja

**2008/09**

- Crise: Club Quebrada Nueva: auditoria revela contas falsificadas; 115 M€ de reservas afinal não existem, dívida de 68 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Falência: Urheiluseura Lumioja

**2009/10**

- Investidor sai: o empresário Zachary Northcutt deixa o Granitevale FC ao fim de 9 épocas
- Investidor sai: o empresário Ramiro Barrios (Paraguai) deixa o Clube Vale Fundo ao fim de 9 épocas
- Crise: B Bakkedal: o presidente gastou acima das posses; 93 M€ de reservas afinal não existem, dívida de 45 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Coedfrân FC: 5 talentos de uma vez (o maior, Bryn Thomas, potencial 92)
- Falência: Thundercreek Athletic
- Falência: Harborbluff FC
- Falência: Club Peña Colorada
- Falência: Sociedade Desportiva Vale Dourado
- Falência: Urheiluseura Lumioja
- Falência: Auchburn FC

**2010/11**

- Investidor sai: o grupo industrial Guedes Partners deixa o Esporte Clube Vale Claro ao fim de 5 épocas
- Crise: Kestrelrun Pioneers: o presidente gastou acima das posses; 75 M€ de reservas afinal não existem, dívida de 105 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Kotkalehto Rugball: 5 talentos de uma vez (o maior, Ville Karjalainen, potencial 92)
- Geração de ouro: Geração de ouro na academia do Steinset Rugball: 6 talentos de uma vez (o maior, Njål Lien, potencial 91)
- Falência: Club Social y Deportivo Roca Negra
- Falência: Club Social y Deportivo Roca Verde
- Falência: Grupo Desportivo Ribeira Ruiva
- Falência: Associazione Sportiva Fonte Nera
- Falência: Urheiluseura Lumioja
- Falência: Ravenholme Rovers
- Falência: Drumbrae Thistle
- Falência: Caerhir Town

**2011/12**

- Crise: IF Falkberg: o presidente gastou acima das posses; 95 M€ de reservas afinal não existem, dívida de 75 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Maplehill Athletic: 6 talentos de uma vez (o maior, Dalton Northcutt, potencial 91)
- Geração de ouro: Geração de ouro na academia do Korpås Rugball: 6 talentos de uma vez (o maior, Nils Lundqvist, potencial 92)
- Falência: Club Deportivo Sierra Honda

**2012/13**

- Falência: Thundercreek Athletic
- Falência: Club Social y Deportivo Roca Verde
- Falência: Grupo Desportivo Ribeira Clara
- Falência: Urheiluseura Lumioja
- Falência: Caerhir Town

**2013/14**

- Crise: Granitecreek Rugball Club: auditoria revela contas falsificadas; 76 M€ de reservas afinal não existem, dívida de 130 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Entente Pont Blanc: 4 talentos de uma vez (o maior, Dalton Brewer, potencial 89)
- Geração de ouro: Geração de ouro na academia do Atletico Colle Bianco: 5 talentos de uma vez (o maior, Davide Mancini, potencial 92)
- Falência: Harborbluff FC
- Falência: Grupo Desportivo Ribeira Clara
- Falência: Eintracht Hochstede
- Falência: Ravenholme Rovers
- Falência: Glenshiel Athletic
- Falência: Auchburn FC
- Falência: Höktorp IK

**2014/15**

- Geração de ouro: Geração de ouro na academia do Quebrada Azul Rugball Club: 5 talentos de uma vez (o maior, Mauricio Zárate, potencial 91)
- Falência: Étang Serein Rugball Club
- Falência: Associazione Sportiva Fonte Nera
- Falência: SC Wolfsheim
- Falência: Urheiluseura Lumioja
- Falência: Caerhir Town
- Falência: GIF Granås

**2015/16**

- Investidor: o grupo industrial Ødegård Partners (Noruega) compra o União Outeiro Novo: cerca de 16 M€ por época durante 6 épocas
- Investidor: o empresário Aled Nicholas (País de Gales) compra o Club Deportivo Barranca Clara: cerca de 13 M€ por época durante 6 épocas
- Geração de ouro: Geração de ouro na academia do Club Atlético Llano Sereno: 6 talentos de uma vez (o maior, Joaquín Herrera, potencial 92)
- Geração de ouro: Geração de ouro na academia do IF Järvivaara: 6 talentos de uma vez (o maior, Mikko Koskinen, potencial 92)
- Geração de ouro: Geração de ouro na academia do Sølvhaug IF: 5 talentos de uma vez (o maior, Brage Nygård, potencial 92)
- Falência: Thundercreek Athletic
- Falência: Summitgate Ironmen
- Falência: Club Peña Colorada
- Falência: Club Social y Deportivo Roca Verde
- Falência: Grupo Desportivo Ribeira Clara
- Falência: Polisportiva Valle Profonda
- Falência: Falkeløse Fremad

**2016/17**

- Investidor sai: o empresário Aled Nicholas (País de Gales) sai de repente do Club Deportivo Barranca Clara
- Investidor: o fundo de investimento Magalhães Partners compra o Grupo Desportivo Monte Ruivo: cerca de 29 M€ por época durante 6 épocas
- Geração de ouro: Geração de ouro na academia do Deportivo Laguna Verde: 5 talentos de uma vez (o maior, Bruno Paredes, potencial 91)
- Falência: Club Monte Blanco
- Falência: Urheiluseura Lumioja
- Falência: Ravenholme Rovers
- Falência: Glenshiel Athletic
- Falência: Caerhir Town

**2017/18**

- Geração de ouro: Geração de ouro na academia do Valle Dorado Rugball Club: 6 talentos de uma vez (o maior, Gael Ibáñez, potencial 92)
- Geração de ouro: Geração de ouro na academia do Clwb Hafodwen: 6 talentos de uma vez (o maior, Gruffudd Meredith, potencial 92)
- Geração de ouro: Geração de ouro na academia do SK Sjømo: 5 talentos de uma vez (o maior, Sindre Sæther, potencial 91)
- Falência: Thundercreek Athletic
- Falência: Harborbluff FC
- Falência: Club Deportivo Sierra Honda
- Falência: Club Deportivo Roca Brava
- Falência: Drumbrae Thistle

**2018/19**

- Investidor sai: o grupo industrial Ødegård Partners (Noruega) sai de repente do União Outeiro Novo
- Crise: FC Lumiranta: auditoria revela contas falsificadas; 134 M€ de reservas afinal não existem, dívida de 41 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Unión Ribera Vieja: 5 talentos de uma vez (o maior, Borja Carrasco, potencial 89)
- Falência: Sociedade Desportiva Vale Dourado
- Falência: Grupo Desportivo Ribeira Clara
- Falência: Étang Serein Rugball Club
- Falência: Unione Sportiva Ponte Chiaro
- Falência: Associazione Sportiva Fonte Nera
- Falência: Nordtorp IK

**2019/20**

- Investidor: o empresário Mateo Gallardo compra o Unión Torre Nueva: cerca de 49 M€ por época durante 5 épocas
- Investidor: o fundo de investimento Dalgaard Partners compra o Mosehavn IF: cerca de 20 M€ por época durante 6 épocas
- Crise: Sociedad Deportiva Arena Roja: o presidente gastou acima das posses; 92 M€ de reservas afinal não existem, dívida de 161 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Falência: Thundercreek Athletic
- Falência: Thunderbrook Comets
- Falência: Club Deportivo Sierra Honda
- Falência: Club Monte Blanco
- Falência: Grupo Desportivo Ribeira Ruiva
- Falência: Entente Pierre Blanche
- Falência: Eintracht Hochstede
- Falência: Ravenholme Rovers
- Falência: Glenshiel Athletic
- Falência: Pengarn Athletic
- Falência: Granheim Ballklubb
- Falência: Rönnäs Rugball
- Falência: B Ravneholm

**2020/21**

- Investidor: o grupo industrial Bach Holdings compra o Gransted Rugballklub: cerca de 26 M€ por época durante 5 épocas
- Crise: VfR Eichenstede: o presidente gastou acima das posses; 63 M€ de reservas afinal não existem, dívida de 149 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Club Cerro Ancho: 5 talentos de uma vez (o maior, Joaquín Acosta, potencial 91)
- Geração de ouro: Geração de ouro na academia do Sedgeden Rugball Club: 5 talentos de uma vez (o maior, Oliver Fairclough, potencial 92)
- Geração de ouro: Geração de ouro na academia do FC Sølvbjerg: 5 talentos de uma vez (o maior, Valdemar Bisgaard, potencial 91)
- Falência: Club Peña Colorada
- Falência: Unión Laguna Dorada
- Falência: Union Sportive Pierre Large
- Falência: Cwmerw Dragons
- Falência: SK Lyngvik
- Falência: Älvholm FF
- Falência: FC Grangård
- Falência: Nordtorp IK

**2021/22**

- Crise: Rugball-Club Wolfsbrück: o presidente gastou acima das posses; 158 M€ de reservas afinal não existem, dívida de 185 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Silverstone Ironmen: 4 talentos de uma vez (o maior, Mason Dempsey, potencial 98)
- Geração de ouro: Geração de ouro na academia do TSV Silberfurt: 6 talentos de uma vez (o maior, Felix Ziegler, potencial 91)
- Falência: Thundercreek Athletic
- Falência: Club Monte Blanco
- Falência: Club Atlético Peña Brava
- Falência: Associazione Sportiva Prato Azzurro
- Falência: IF Koivusuo
- Falência: Drumbrae Thistle

**2022/23**

- Investidor sai: o fundo de investimento Magalhães Partners deixa o Grupo Desportivo Monte Ruivo ao fim de 6 épocas
- Investidor sai: o empresário Mateo Gallardo sai de repente do Unión Torre Nueva
- Investidor: o fundo de investimento Imrie Group compra o Glenshiel Athletic: cerca de 25 M€ por época durante 5 épocas
- Crise: IF Järvioja: o presidente gastou acima das posses; 186 M€ de reservas afinal não existem, dívida de 46 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Rocha Dourada Rugball Clube: 4 talentos de uma vez (o maior, Martim Fontes, potencial 92)
- Falência: Club Atlético Peña Brava
- Falência: Grupo Desportivo Ribeira Clara
- Falência: Grupo Desportivo Pedra Ruiva
- Falência: Unión Laguna Dorada
- Falência: Unione Sportiva Fiume Bianco
- Falência: Associazione Sportiva Fonte Nera
- Falência: Eintracht Hochstede
- Falência: Granheim Ballklubb

**2023/24**

- Investidor: o fundo de investimento Bouchard Capital compra o Entente Chêne Vert: cerca de 47 M€ por época durante 5 épocas
- Crise: Laguna Dorada Rugball Club: o presidente gastou acima das posses; 85 M€ de reservas afinal não existem, dívida de 96 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Silverwood FC: 4 talentos de uma vez (o maior, Nolan Merritt, potencial 92)
- Geração de ouro: Geração de ouro na academia do Strandholm IF: 5 talentos de uma vez (o maior, Lasse Mortensen, potencial 91)
- Falência: Harborbluff FC
- Falência: Thundercreek Athletic
- Falência: Deportivo Roca Brava
- Falência: Club Atlético Peña Brava
- Falência: SC Wolfsheim
- Falência: Eintracht Nordau
- Falência: IF Koivusuo
- Falência: Elderthwaite FC
- Falência: Myrli Ballklubb
- Falência: Älvholm FF
- Falência: FC Grangård

**2024/25**

- Investidor: o grupo industrial Villalba Holdings (Paraguai) compra o Atlético Roca Clara: cerca de 41 M€ por época durante 8 épocas
- Investidor: o fundo de investimento Santis Holdings compra o Fiume Alto Rugball Club: cerca de 51 M€ por época durante 5 épocas
- Crise: Unión Puente Negro: auditoria revela contas falsificadas; 178 M€ de reservas afinal não existem, dívida de 23 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Falência: Thunderbrook Comets
- Falência: Club Deportivo Sierra Honda
- Falência: Unión Laguna Dorada
- Falência: Tour Large Rugball Club
- Falência: Ravenholme Rovers
- Falência: Lochlee Rugball Club
- Falência: Cwmerw Dragons
- Falência: Granheim Ballklubb
- Falência: Höktorp IK

**2025/26**

- Investidor: o grupo industrial Olivier Holdings compra o Stade Chêne Vieux: cerca de 87 M€ por época durante 9 épocas
- Investidor: o empresário Trygve Brekke compra o Isset BK: cerca de 30 M€ por época durante 8 épocas
- Investidor sai: o fundo de investimento Dalgaard Partners deixa o Mosehavn IF ao fim de 6 épocas
- Investidor sai: o grupo industrial Bach Holdings deixa o Gransted Rugballklub ao fim de 5 épocas
- Crise: Elderleigh Albion: auditoria revela contas falsificadas; 86 M€ de reservas afinal não existem, dívida de 179 M€ a pagar em 3 épocas, patrocinadores afastam-se, proibição de contratar e vendas forçadas
- Geração de ouro: Geração de ouro na academia do Kinbrae Swifts: 5 talentos de uma vez (o maior, Malcolm Imrie, potencial 91)
- Geração de ouro: Geração de ouro na academia do Clwb Hafodwen: 5 talentos de uma vez (o maior, Cai Maddox, potencial 92)
- Falência: Thundercreek Athletic
- Falência: Club Deportivo Arroyo Ancho
- Falência: Grupo Desportivo Ribeira Clara
- Falência: Olympique Pierre Grise
- Falência: Unione Sportiva Ponte Chiaro
- Falência: Mäntyvuori Pallo
- Falência: Pengarn Athletic

## Contas dos clubes Platinum (valores a meio, em milhões de euros)

| Época | Receita | Salários / receita | Resultado / receita | Caixa no fim |
|---|---|---|---|---|
| 1990/91 | 19.1 | 46% | 25% | 0.44 épocas de receita |
| 1995/96 | 26.7 | 51% | 16% | 0.74 épocas de receita |
| 2000/01 | 29.4 | 52% | 13% | 0.67 épocas de receita |
| 2005/06 | 34.2 | 49% | 14% | 0.68 épocas de receita |
| 2010/11 | 36.9 | 51% | 13% | 0.68 épocas de receita |
| 2015/16 | 46.9 | 51% | 13% | 0.72 épocas de receita |
| 2020/21 | 52.0 | 52% | 13% | 0.74 épocas de receita |
| 2025/26 | 56.7 | 51% | 14% | 0.75 épocas de receita |
| 2025/26 | 56.7 | 51% | 14% | 0.75 épocas de receita |

O lucro que sobra vai para obras e instalações (estádio, centro de treinos, academia, equipa técnica), impostos e fundações, por isso as reservas ficam abaixo de um ano de receita. Ver `docs/13-mercado-e-financas.md`.

## Estratégia dos clubes

Fatia de cada estilo de jogo nas ligas, treinadores que mudaram de estilo nesse defeso e presidentes que passaram a gastar mais ou menos.

| Época | Equilíbrio | Bombardeiro | Canhão | Carrossel | Cofre | Muralha | Mudaram de estilo | Presidentes +/− |
|---|---|---|---|---|---|---|---|---|
| 1990/91 | 30% | 14% | 13% | 14% | 15% | 15% | 48 | 62 / 65 |
| 1995/96 | 29% | 14% | 12% | 13% | 17% | 15% | 60 | 192 / 123 |
| 2000/01 | 29% | 16% | 12% | 12% | 17% | 14% | 72 | 157 / 194 |
| 2005/06 | 27% | 15% | 12% | 13% | 18% | 15% | 42 | 177 / 150 |
| 2010/11 | 26% | 15% | 13% | 12% | 17% | 17% | 53 | 135 / 168 |
| 2015/16 | 28% | 15% | 13% | 12% | 16% | 16% | 51 | 149 / 143 |
| 2020/21 | 30% | 16% | 14% | 12% | 15% | 14% | 59 | 158 / 152 |
| 2025/26 | 29% | 16% | 15% | 12% | 16% | 12% | 55 | 152 / 141 |
| 2025/26 | 29% | 16% | 15% | 12% | 16% | 12% | 55 | 152 / 141 |
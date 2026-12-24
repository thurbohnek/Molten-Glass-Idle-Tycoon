# Plan: et eget spill på jorden (2026-12-24)

Mål: spillet skal ikke kunne forveksles med Molten Mill Idle. Nytt kart, skrå verden, eget spillgrep, egne mål og egen slutt.

## 1. Slik er layouten i dag
- Verden er rektangler (`ZONES`) på rekke fra venstre mot høyre langs y = 600. Posisjonene ligger i `POS` og flere tabeller, og mange tall står rett i tegnekoden.
- Rekkefølgen er lik Moltens: råvare, ovn, forherd, to formehaller, salg, kjøling, kutting, utlasting. Gamle ovner står i en rad under, framtidsanleggene i en kolonne til venstre, romfart i et bånd nederst.
- Kameraet er samlet på få steder. Derfor kan hele verden legges på skrå uten at simuleringen endres.

## 2. Skrå verden: 23 grader
Bakken og øst–vest-linjene faller 23° mot høyre (`VSL`). Loddrette kanter forblir loddrette, så piper og folk står rett. Folk, vogner, kjøpsruter, skilt og målere tegnes rett (`up`, `upA/upB`). En ekte rotasjon ble forkastet fordi pipene da ville lent seg.

## 3. Nytt kart
Hver hall er en blokk som flyttes hel (`BLK` i `1_core.js`). Den varme kjernen ligger i nordvest, og glasset går i sving rundt den.

| Område | Før | Nå |
|---|---|---|
| Kjernen: skårgård, ovn, forherd, flaskehall, planglass, salg | i midten | nordvest, uendret innbyrdes |
| Mengehuset | vest for skårgården | sør for skårgården |
| Blåseverkstedet (nytt) | – | rett sør for ovnen |
| Prosjektplassen (ny) | – | sør for blåseverkstedet |
| Kjøling, planglasslinje, herding | øst for salget | sør for planglasshallen; linja svinger ned og så øst |
| Spesiallinjer, laminering, kapp | nord og øst | sør for linja |
| Jernbane og kai | helt i øst | sørøst |
| Gamle ovner | rad i sør | tun i nordøst |
| Framtidsovnene | kolonne i vest | nordøst og en rad i sør |
| Månen, asteroiden, romhavna | bånd i sør | fjernet |

Utenfor hallene er det eng, trær og veier i stedet for en rektangulær plate. Omrisset blir ujevnt og vokser med verket.

## 4. Verdensrommet er borte
Mars, skipet, månen, asteroiden, romhavna og epokene 2085 og 2100 fjernes. Spillet har 13 epoker, 1885 til 2070.

## 5. Gigaprosjekter på jorden
Ett prosjekt per epoke. Hvert bygges i fem trinn av glass verket leverer, og hvert trinn krever et mesterstykke fra blåsebenken. Ingen firmanavn, ingen ekte bygninger ved navn.

| Epoke | Prosjekt |
|---|---|
| 1885 | Palmehuset |
| 1895 | Fyrlinsa |
| 1905 | Stasjonshallen |
| 1927 | Speilet til observatoriet |
| 1955 | Glasstårnet |
| 1962 | Konserthuset ved vannet |
| 1977 | Kabelen under havet |
| 1991 | Museumspyramiden og glasshagen |
| 2024 | Soltårnet i ørkenen |
| 2035 | Drivhusdalen |
| 2050 | Kvartsarkivet |
| 2060 | Kjempeteleskopet |
| 2070 | Byen under glass (slutten) |

## 6. Blåsebenken er spillkjernen
Spilleren samler glass, blåser til omriss, vender i takt, former, farger og kjøler. Kvaliteten gir pris, ordrebonus og mesterstykker til prosjektene. Verktøyet skifter med tida. Verket kan fortsatt drives uten benken, men går saktere framover.

## 7. Egen framdrift og eget skjermbilde
- Egne priser og tider, med prosjekter og ordrer som motor.
- Fast rad nederst: verk, ordrer, benk, prosjekter, meny.

## 8. Rekkefølge
1. Skrå visning (ferdig). 2. Fjerne rommet, bygge benk, prosjekter, scener og skjermbilde hver for seg. 3. Flytte blokkene, ny grunn og nye forbindelser. 4. Økonomi og ordrebok. 5. Bilder av alle epoker, alle testene, ytelse, logg og testlenke.

## Åpent for Ørjan
Nytt navn uten «Molten», og egne butikktekster og bilder.

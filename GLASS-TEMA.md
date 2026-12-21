# Nytt visuelt tema – konsept

**Status 21.12:** bygget: lyse paneler, glasskule som penger, serif i overskrifter, Works Plan, glasslinser og kjøpsruter av glass med lysglimt. Også bygget: Pattern Book, kort med dugg for ny ovn, Cold repair, emaljeskilt og nye lyder. Lyden er ikke hørt på av noen ennå. Ikke bygget: varmeflimmer.

Mål: et eget spill med en egen identitet. Strukturen og kjernen i Molten beholdes: bæring, plasser, hjelpere, epoker, rutevalg, inntekt mens borte og 2×. Alt man ser og leser skal være nytt.
Prøve: `tema-prove.html` / `tema-prove.png` (statisk mockup, ikke spillet).

## 1. Stemning
| Molten | Glass |
|---|---|
| Mørkt, grått stålgulv, natt og gnister | Varmt dagslys i en teglkjegle: flagstein, tegl, tre |
| Gult/svart varsel, oransje vest og hjelm | Sjøglass-turkis, rav, koboltblått, krem |
| Mørke bokser for menyer | Frostet glass: lyse, gjennomsiktige paneler med en hvit lyskant |
| Rubik (rund sans) | Serif til titler (som etiketten på en flaske), en rolig sans til tall |
| Gnistregn, smelt som renner | Varmeflimmer, bobler i glasset, lysglimt som glir over glass |

Fargene ligger i dag som CSS-variabler i `0_head.html` (`--floor`, `--hazard`, `--panel`, `--coin` …), og `1_core.js` leser dem inn i `C`. Paletten kan derfor byttes på ett sted. Epokene kan få hver sin variant: 1880 varm tegl → 1950 lys fabrikkhall → 2050 kjølig hvitt og blått.

## 2. Ting som byttes
- **Plasser (pads):** en rund glasslinse med lysrefleks. Når man betaler, fylles linsen med smeltet glass (en menisk som stiger), og det kommer et lysglimt når den er full. Salgsplassen har en rav kant i stedet for gul og svart. Plasser som mangler noe: frostet og matt.
- **Penger:** ikonet er en glasskule (marmorkule) i stedet for en gullmynt. Dollartegnet beholdes, så tallene er lette å lese.
- **Menyer:**
  - Oppgraderinger → **Pattern Book** (mønsterbok) med fanene Furnace / Crew / Ware.
  - Kartet → **Works Plan** tegnet som en etsning på glass.
  - Epokeskifte → **New Furnace** med en overgang der glasset dugger og tørkes klart.
- **Prestige** → **Cold repair / New campaign**. Dette er ekte: en glassovn går en «kampanje» på mange år og blir så revet og bygget opp igjen.
- **Navn:** «Phase 1 · Level 1» → «Furnace I · Campaign 1». Hjelperne heter det de het i verket: taking-in boys, gatherers, lehr boys, senere operators.
- **Gulv:** flagstein og tegl i epoke 1, betong med malte linjer i fabrikkepokene. Ikke de gule og svarte stripene.
- **Lyd:** lav kullfyr, klirr av glass når kasser settes ned, en klokkeklang når et kjøp er ferdig (i stedet for metallsmell).

## 3. Bevegelse
- Varmeflimmer over ovnshullene. Bobler som stiger i smelta (lutring).
- Et lysglimt glir over glassting og fulle plasser med noen sekunders mellomrom.
- Varer som bæres, gynger litt. Flasker klirrer når de settes i kassa.
- Kjøp: en ring av lys og små glassbiter som glitrer, ikke gnister.
- Epoke 1 har ingen gnister i det hele tatt.

## 4. Nye ideer (ekte glassfag, kan bli spillmekanikk)
- **Fargebatch:** jern gir grønt, kobolt gir blått, mangan fjerner fargen (bleker). Dette kan bli et rutevalg: billig grønt flaskeglass eller dyrere klart glass. *Må kildesjekkes før det bygges.*
- **Brekkasje:** kjøling i lehren avgjør hvor mange flasker som sprekker. Dette er en kvalitetsmåler i stedet for «kapp» på stålblokker.
- **Skår (cullet):** knust glass smelter lettere og sparer brensel. Det er allerede med; det kan få sin egen synlige haug og bonus.

## 5. Hva som må bestemmes av Ørjan
1. Lyst tema (som prøven) eller mørkt med varme farger?
2. Serif til titler – ja eller nei? Skriften må bygges inn i fila (lisens: OFL), slik Rubik er i dag.
3. Skal navnene (Pattern Book, Works Plan, New Furnace, Cold repair) brukes?

## 6. Rekkefølge når det er godkjent
1. Palett og skrift (CSS-variabler, `FONT`).
2. Plasser og pengeikon (2_gfx / pad-tegning).
3. HUD og menyer (`0_head.html`).
4. Gulv og bevegelse.
5. Lyd.
6. Tekster og navn.

Hvert steg får tester og skjermbilder.

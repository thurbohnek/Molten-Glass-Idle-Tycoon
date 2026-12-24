# CHANGES – Claude (nyeste øverst)

## 2026-12-24 – Nytt appikon: glødende glass på blåsepipa (gren `claude/glass-look`)
- `app-assets/icon.svg` er tegnet på nytt. `node tools-icon.cjs` lager alle størrelsene: iOS, oppstartsbilder, Android (vanlig, rund, tilpasset lag) og `android/play-icon-512.png` til Play Console.
- Skriptet kjører `studio-kit/tools/app-icons.py` og tegner så Android-ikonene om i fulle farger. Kjøres bare kit-verktøyet, blir Android-ikonet en liten firkant med stripete farger igjen.
- `iconBackground` i `studio.config.json` er `#17635C`. Versjonen er ikke rørt.

## 2026-12-23 – Molten 7.16.8–7.18.0 er tatt inn, og hele spillet har fått ny grafikk (gren `claude/glass-look`)
Motoren er flettet fra Molten `33e4cc3..ff385df`. Ni agenter tegnet hver sin del på nytt som glassverk. Moltens stålfiler (`5p_arc`, `5p_iron`, `5p_late`, `5p_mills`, `5p_rest`) er ikke med.
- **Fra motoren:** dybde, lys og skygger (`5o_depth`, `5p_look`), kvalitetstrinn (`5q_quality`), Battery saver, bakken som ett hvilebilde, vask som ser søl, bestillingskort som krymper, Mars (`5n_*`) og byskipet (`5r_*`). Felles tegneverktøy ligger i `5p_kit.js`.
- **1885–1905:** rund pottovn med lys i hullene, flammer i tankovnene, blanderom, batch-tårn, hestevogn.
- **1927–1977:** fire tankovner i snitt, glasskanaler, flaskemaskin, paneler og nedlagte ovner.
- **Produktlinjer og biprodukter:** planglass, plateglass, herding, fiber, skjermglass, glassknuser, varmtvannskjel og filtre.
- **1991–2100:** hver epoke har sin egen ovn. Månen og bane-fabrikken er tegnet på nytt.
- **Bakke, folk, kjøretøy:** jord, brostein, betong og hvite haller etter epoke. Elv, vei og landskap i stedet for svart kant. Nedlagte tomter er parker. Kvinner i staben fra 1962.
- **Mars:** glassby med kobolt i stedet for sjeldne metaller. Kvinner, menn og familier; barn bare hjemme, på torget og i mathallen.
- **Byskip og reise:** skip av glass, seks planeter med egen sand og eget glass, og et nytt hjem med den første ovnen på stranden.
- **Rettet:** gulvruter som viste samme hjørne, svart område rundt verket når kameraet står stille, stum lyd ved tapping, gulvsmuss i full styrke i lyse haller, sjefer som gikk gjennom flaskemaskinen, skiltet MOTHBALLED over spilleren, to navneskilt som ble skjult.
- **Tegnearbeid:** skjermflater malt per bilde på nært hold 9,96 → 4,83 (1885), 7,11 → 4,59 (1955) og 4,10 → 2,09 (2035), målt mot `774cb3a`.
- **Tester:** flowtest6 792 tilstander uten feil, padlabel alle 15 epoker, endgame, helpertest6, harness6 60 og resten av hurtigtestene består. Nye fra Molten: batterytest, groundtest, cleantest, payfps, soundtest, marstest, marswalk, marsbugs, voyagetest, planetwalk. zoomtest6 er fortsatt utdatert.
- **Lange simuleringer:** harness6 480 og 720 består. harness6 1080 stryker på tempokravet (når 2035, ikke 2050), uten feil i spillet. Molten 7.18.0 og `774cb3a` stryker likt; kravet er fra før LATEK gjorde sene bygg dyrere.
- **Ikke prøvd:** ekte telefon. Ingen har spilt reisen helt fram til det nye hjemmet; prøvespilleren kom til planet 3.
- **Til den felles chatten:** `.github/play/notes.json` og butikktekstene er fortsatt stålspillets.

## 22.12 – Molten 7.16.5–7.16.7 taken over; the whole game checked by six agents (branch claude/glass-era1)
- **From Molten:** late builds ×1.5 → ×5.5 (LATEK), second copy of the save (`glass.save6b`, new tests/savebackup.js), goal line from 1927 no longer points at heaps you cannot carry from, wider toasts, larger signs on desks, switches and the pot card.
- **Words from 2024 on:** `eraTexts()` never read `ERATXT[99]`, so eras 8–14 showed the 1885 names (LEHR, GATHER, Gatherer). Now applied before the era's own words.
- **Goal line:** while saving for a bottleneck it now points at the next job instead of nothing.
- **Order book:** book orders no longer stop the urgent orders' timer; least pay 15/45/120 s of income; stars 1/2/5, four stars per reputation point; urgent orders ×0.65 in size in eras 0–1; the button appears after the first sale with one toast; Escape closes it. Pot wear .036 → .12 a melt (a crack was never seen before).
- **Looks:** furnaces of 1895–1977 get sooty (`glDirt`); the seven furnaces 2024–2100 have their own body, colour and year on the floor (`leRefFloor/Body/Top`); bottle machine stays when the furnace stops; steel-game puddles gone; black coal smoke in 1885; belts, channels and sol-gel hall stand still when idle; no rails under rubber-tyred cars; ending film stops at the plant it names, 1905 has its right name.
- **Texts and menus:** years of shut-down plants, effect of night shift, shift supervisor, second cullet heap, lips, transformer and CO₂ upgrades, GLASS TYCOON on the title card, no Norwegian surnames, larger prices on tiles, "Tap to walk" above the Orders button.
- **For the shared chat:** kit 1.4.13 (delete-my-data also deletes play statistics; SQL migration), the game id `glass` must exist in the shared Supabase tables before an app build. Molten has the same wrong upgrade effects and the same goal line without an arrow.
- Tests: automationtest passes again (harness6 counts every route choice as seen, as in Molten; the card paused the game). glasswordtest, orderstest, contracttest, era14test and savebackup are in the npm scripts. zoomtest6 is out of date (also in Molten).
- LICENSE and THIRD_PARTY_NOTICES name this game. Icon in app-assets, `.github/play/notes.json` and the store texts are still the steel game's.

## 2026-12-21 – hele spillet er gjort om til glassverk, epoke 1–15 (spill-chatten, gren `claude/glass-era1`)
Åtte agenter bygde hver sin del. `GLASS-KART.md` er fasiten for hva hver plass i motoren er i glassverket. Nye filer lastes etter `5z_glass.js` i denne rekkefølgen:
- `5za_orders.js`: ordrebok, smelteskive, potteslitasje og skårandel (epoke 1).
- `5zb_tanks.js`: tankovnene fra 1895 og 1905, batch-tårn, ferdigverksted og kjøletunnel.
- `5zc_modern.js`: ovnene fra 1927 til 1962, glasskanaler, forherd, flaskemaskin og panelrom.
- `5zd_lines.js`: planglass, plateglass, herding, glassfiber, veving, isolerruter, skjermglass og dekkglass.
- `5ze_late.js`: gjenvinning 1977, forvarmer og oksygenovn 1991, helelektrisk hall 2024, neddykket forbrenning 2035, sol-gel 2050.
- `5zf_future.js`: glassbånd 2060, godsterminal 2070, måneglass 2085, banefiber 2100 og avslutningen.
- `5zg_works.js`: folk, gulv, vegger, lys, smuss, kjøretøy, taljer og omgivelser for hver epoke. Stiplede soner, gule piler og oransje vester er borte.
- `5zh_words.js`: ord, Pattern Book, kort for ny ovn, kald reparasjon, skilt og papirlapper. Lyden i `2s_sound.js` er laget på nytt.
- `5zi_byprod.js`: biproduktområdet med glassknuser, varmtvannskjel og støvfilter (CO₂-fangst fra 2024). Skalamodell i stedet for digital tvilling før 1991.

Etter sammenslåingen:
- Kartvisningene er lyse, og linjevisningen klemmes ikke lenger bort på lave skjermer (`4m_mapviews.js`, `0_head.html`).
- Hvert hallskilt tegnes bare én gang (`2_gfx.js`).
- `eraTexts()` gjelder nå også epoke 8 og senere, og kjøres ikke under lasting.
- Ny test `tests/glasswordtest.js`: leter etter stålord i alle tekster i alle epoker. `tests/orderstest.js` tester ordreboka.
- Endrede tester: årstall og navn er oppdatert, og noen tester lukker nå kortet for rutevalg slik en spiller ville gjort. `flowtest6.js` godtar at råvaretilførselen heter «batch».

## 2026-12-21 – gjennomgang av epoke 1 og lyst tema (spill-chatten, gren `claude/glass-era1`)
- Lyst tema på HUD, menyer, kart og dialoger (nederst i stilarket i `0_head.html`). Lyse kjøpsruter og navnelapper på banen (`glassTile`, `drawUpPads` i 5z). Kartets farger byttes i `glassMap`.
- `ERATXT` i 5z: ord som bare gjelder i én epoke, settes inn når epoken starter og tas ut når den er over.
- Rettet tekster som fortsatt beskrev skip, dampheis, gripekran og jernvogner.
- Stålnavn er borte fra kart, prisliste og statistikk i epoke 1. Varer og oppgraderinger som ikke er åpne ennå, vises ikke i prislista og kartpanelet.
- Sand og skår tegnes som hauger (`drawYard`).

## 2026-12-21 – epoke 1 etter den nye planen, del 2 (spill-chatten, gren `claude/glass-era1`)
- Plassene er glasslinser i messingring (`padRing` i 5z).
- Nye figurer i epoke 1 og 2 (`drawPerson` i 5z). Operatørpulten er byttet til en benk (`desk`, `drawSeated`).
- Batch på trillebår over planker (`drawTorps`), hestekjerrer med sand (`drawOreTrain`), skår på trillebår (`drawCharge`). Skinnene er borte fra gulvet i epoke 1 (`bakeOn` i 2_gfx).
- Navn: Furnace/Campaign, Hands, DESPATCH og yrkesnavn i stedet for Phase/Level, Helpers og SALE.

## 2026-12-21 – epoke 1 etter den nye planen, del 1 (spill-chatten, gren `claude/glass-era1`)
- Ørjans beslutninger er skrevet inn i `GLASS-PLAN.md`, kapittel 11.
- Skip, heis, grabbkraner og transportbånd er ute av epoke 1. Inn kommer vekt, trillebårmenn, lavt blanderom og sodaskur.
- Epoke 0–2: jordgulv, lave murer og tråkket sti i stedet for betong, stiplede linjer og gule piler (`GLASSYARD` i 5h, `bakeOn` i 2_gfx).
- Verket er mørkt i de første epokene og lysere for hver epoke fram til epoke 5 (`darkPass` i 5z, kalt fra `draw`).
- Ingen gutter i tekstene lenger, bare voksne menn.
- `tests/flowtest6.js`: `SHARD=i/n` deler tilstandene så testen kan kjøres i flere deler samtidig. Uten `SHARD` er den som før.

## 2026-12-21 – research med seks agenter og ny plan (spill-chatten, gren `claude/glass-era1`)
- `GLASS-FORSKNING.md`: faktagrunnlag for alle ledd. Hvert punkt har kilde og er merket kildesjekket, ikke sjekket eller framtid. Leddene:
  - råvarer
  - ovn
  - hulglass
  - planglass
  - spesialglass
  - kjøling, pakking, frakt, gjenvinning og arbeidsfolk
- `GLASS-PLAN.md` er skrevet på nytt:
  - alle ledd, med hvordan de blir i spillet
  - 15 epoker fra 1885 til 2090; plasma og maglev er tatt ut
  - produktlinjer, rutevalg og mekanikker fra ekte glassverk
  - navn, endringer i motoren, rekkefølge og spørsmål til Ørjan
- `GLASS-EPOKE1.md` og `epoke1-kart.html`: skissen av epoke 1 (ingen skip, trillebår, vekt og blandegulv).

## 2026-12-21 – fire realisme-punkter i epoke 1 (spill-chatten, gren `claude/glass-era1`)
- Damplastebilen er byttet til hest og vogn med flaskekasser, uten damp (`truckBake`, `truckAxles`, `vPuffs`, `drawTruckV` i 5z).
- Varselstriper er fjernet i epoke 1 (`hazardBar` i 2_gfx.js).
- Sandtørkere er byttet til sandvaskere (vasketrau med rennende vann). Sinterverk heter nå «Weighing room».
- Sekket batch er byttet til vasket sand for salg. Varmholdsmasse/halm er byttet til pakkekasser.
- Kraner er beholdt (Priestman-grabb 1878). Kilder står i GLASS-REALISME.md.

## 2026-12-21 – epoke 1 bygget om etter research (spill-chatten, gren `claude/glass-era1`)
- `GLASS-PLAN.md`: ny tidslinje sjekket mot kilder:
  - 0: pottovn 1880
  - 1: regenerativ tankovn 1895
  - 2: flaskemaskin 1905
  - 3: dråpemater/seksjonsmaskin 1925
  - 5: float 1960
  - 6: oxy-fuel 1990
  - 7: hydrogen 2030 …
- Ny tabell for hva epoke 0 blir, og hvorfor.
- `GLASS-REALISME.md`: status, kilder og det som gjenstår.
- Blanderom i stedet for frittovnen: murbygning med dampheis for sanden, trerenne, kalde batchvogner og en batchkasse som skyves til ovnen (ingen kran, ingen glød). Sandtørkere i stedet for vedovner. Sekket batch selges i stedet for glasurfritte.
- Pottovnen står i en glasskjegle (murfoten tegnes i gulvet). Ved uttak arbeider et flaskelag ved glory hole (samler, blåser over jernform, marver). Øsa er nå et brett med flasker som to gutter bærer til kjøletunnelen. Øsekranen tegnes ikke i epoke 0.
- Kjøletunnel (lehr) i stedet for blåsebenken: fyrt ende, jernpanner som går gjennom, flaskene kjøles fra varme til grønne. Kokiller → panner, kanalstein → kull, hettepulver → halm. Pannestativet er i tre.
- Epoke 0 har ingen gnistpartikler, glødestrømmer eller lysbuer. Ovnen gir bare noen få gløder fra pipa, og lyden er en lav kullflamme. Glorien rundt varme flasker er dempet.
- Rettet feil: varme flasker ble tegnet svarte (`rgba()` på `mix()`-farge).
- Tester: `bottest6`- og `flowtest6`-sjekkene godtar/sjekker «batch».
- Blåsebenken fra tidligere i dag er fjernet.

## 2026-12-21 – epoke 1 pusset (spill-chatten, gren `claude/glass-era1`)
- Blåsebenken (blokkplassen, epoke 0–2): tregulv med steinkant, marmorbord (marver) i midten, blåserør ut til formene og en glødende glassklump som bæres ut. Formene er hengslede jernformer med rund flaskehulrom. Når de åpnes, kommer flaska ut. Formstativet er et trestativ uten rust.
- Gnister i epoke 0: ingen gnistregn fra pottovnen. I stedet kommer noen få langsomme gløder fra glory holes og toppen, og litt ved uttak, på benken og ved frittovnen. Senere epoker har fortsatt stålgnistene.
- Sandtoget: trevognene har lyst sandstøv i stedet for rust og rødt malmstøv, og lasta er finkornet sand.

## 2026-12-20 – glass-epoke 1 (spill-chatten, gren `claude/glass-era1`)
- `GLASS-PLAN.md`: plan for hva epoker, stasjoner, produkter og materialer blir (stål → glass).
- Ny `src/5z_glass.js` (lagt inn i `build.sh` etter `5b_info.js`): engelske glasstekster for epoke 1 (startkort, soner, oppgraderinger, hjelpere, info-tekster, rutevalg), og glasstegninger: pottovn (bikubeovn med glory holes) i stedet for Bessemer, frittovn i stedet for masovn, vedovner i stedet for cowpere, frittvogn, leirpotte i stedet for øse, sandhaug, sodaaske, skårhaug (cullet) og flasker i blåsehallen.
- Glasstemperatur bare i visning (`gT()` i `1_core.js`, ≈ 1450 °C ved tapping). Malmfarger → sandfarger. Tittel «Molten Glass Idle Tycoon», logo «GLASS».
- `tests/harness6.js`: boten lukker modaler (portet fiks fra Molten 7.16.5 – ellers står den fast på rutevalget). `bottest6.js`: regex godtar «frit».
- Tester: harness 60 PASS, bottest6 PASS og resten som før. automationtest, future3test og endingtest feiler også på den uendrede kopien (`e34ad1d`), og er ikke rørt.
- Gjenstår i epoke 1: blåsebenken er fortsatt stålplata, toget har stålfarger, gnistregn fra ovnen. Epoke 2–15 er fortsatt stål.

## 2026-12-20 – repoet startet (felles chat)
- Kopiert fra Molten Mill Idle v7.16.4 (`121a7be`), uten Molten sine butikkfiler (`.github/asc/*`, `store/`) og rapport-workflows.
- `studio.config.json`: id `glass`, navn «Molten Glass» / «Molten Glass Idle Tycoon», `storagePrefix` `glass.`, pakke/bundle `app.grane.moltenglass`, nettsted studio.grane.app/glass/, appversjon 1.0.0. AdMob/RevenueCat tomme og `admob.test=true`. Produkt `glass_income2x`.
- Lagringsnøkler `molten.*` → `glass.*`. Import av gamle «smelteverket»-lagringer og legacy-bonus er slått av (samme nettsted som Molten).
- What's New tomt (`WN_ID` 0.1.0); `whatsNew()` viser ingenting når lista er tom.
- privacy.html: spillnavnet byttet. Resten av teksten er fortsatt Molten sin og må sjekkes før lansering.
- `studio-kit/ci/scripts/play.py`: godtar `PLAY_SA_JSON` med linjeskift inne i nøkkelen (`json.loads(..., strict=False)`).
- Innholdet (stål, epoker, tekster, ikon) er IKKE byttet ennå.

# CHANGES – Claude (nyeste øverst)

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

# CHANGES – Claude (nyeste øverst)

## 2026-12-20 – repoet startet (felles chat)
- Kopiert fra Molten Mill Idle v7.16.4 (`121a7be`), uten Molten sine butikkfiler (`.github/asc/*`, `store/`) og rapport-workflows.
- `studio.config.json`: id `glass`, navn «Molten Glass» / «Molten Glass Idle Tycoon», `storagePrefix` `glass.`, pakke/bundle `app.grane.moltenglass`, nettsted studio.grane.app/glass/, appversjon 1.0.0. AdMob/RevenueCat tomme og `admob.test=true`. Produkt `glass_income2x`.
- Lagringsnøkler `molten.*` → `glass.*`. Import av gamle «smelteverket»-lagringer og legacy-bonus er slått av (samme nettsted som Molten).
- What's New tomt (`WN_ID` 0.1.0); `whatsNew()` viser ingenting når lista er tom.
- privacy.html: spillnavnet byttet. Resten av teksten er fortsatt Molten sin og må sjekkes før lansering.
- `studio-kit/ci/scripts/play.py`: godtar `PLAY_SA_JSON` med linjeskift inne i nøkkelen (`json.loads(..., strict=False)`).
- Innholdet (stål, epoker, tekster, ikon) er IKKE byttet ennå.

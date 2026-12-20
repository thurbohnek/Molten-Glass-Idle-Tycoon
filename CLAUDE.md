# Molten Glass Idle Tycoon – regler for Claude-chatter (Studio.grane, fra 20.12.2026)

Denne fila leses av alle Claude-chatter som jobber i repoet. Svar Ørjan på norsk bokmål.

## Hva dette er
- Nytt idle-spill: et **glassverk** (sand → smelteovn → glassblåsing/maskiner → flasker, vinduer, linser, kunstglass → fiberoptikk/skjermglass).
- Startet 20.12.2026 som en kopi av Molten Mill Idle (`thurbohnek/Molten-Mill-Idle`, v7.16.4). Motoren er den samme (bæring, plasser, hjelpere, epoker, rutevalg, inntekt mens borte, 2×-videoer). Innholdet er fortsatt stål og skal byttes til glass.
- Molten-repoet skal ikke endres herfra. Fiks som også gjelder Molten, nevnes for den felles chatten.

## Status og dokumenter
- Status og beslutninger ligger i claude.ai-prosjektet **«Stable»** (`claude/NESTE-SPILL-HURTIGSTART.md`, `claude/OPPSKRIFT-NESTE-SPILL.md`, `claude/OPPSKRIFT-LIVE-OPPDATERING.md`).
- Skriv hva du har gjort i `CHANGES-CLAUDE.md` (nyeste øverst, dato + kort liste).

## Arbeidsflyt
1. `git pull --rebase` på `main` før hver endring – flere chatter pusher samtidig. Spill-chatten jobber på egne grener; den felles chatten fletter.
2. Bygg: `npm install` i `studio-kit/` (én gang), så `sh build.sh`. Live-siden er **`index.html`** og skal ligge i git.
3. Kjør spillets tester før push (mange tester er Molten-spesifikke og må skrives om etter hvert som innholdet byttes).
4. Appene skal hente spillet fra **studio.grane.app/glass/** (grenen `live`), men det er ikke satt opp i «Games live» ennå.

## Status skal være sjekket, ikke husket
- Sjekk mot GitHub (`git ls-remote origin refs/heads/live refs/heads/main`). Skriv commit-hash når noe er «live», ellers «ikke sjekket».

## Ikke rør
- `"version"` i `studio.config.json` (appversjonen i butikkene).
- `.github/asc/`, `.github/workflows/studio-*.yml`, `studio-kit/` – eies av den felles chatten.
- Secrets (8 stk.) og variabelen `ANDROID_KEY_ALIAS=upload` er lagt inn og testet 20.12 (workflow «Check secrets»).

## Ikke satt opp ennå (felles chat / Ørjan)
- Appene i App Store Connect og Play Console (pakkenavn foreslått `app.grane.moltenglass` – endelig først når appen opprettes).
- AdMob-app og annonse-ID-er, RevenueCat og produktet `glass_income2x`. Til da: `admob.test=true`, tomme ID-er.
- Ikon, butikkbilder og What's New.

## Spillregler
- Bare engelsk i spillet, ingen referanser til Norge, stålverket eller firmanavn.
- Utviklerverktøy bare på file:/localhost eller med `Studio.dev(true)`.
- Statistikk sendes bare etter at spilleren har sagt ja (game id `glass`).
- Lagringsnøkler bruker prefikset `glass.` (samme nettsted som Molten, så de må ikke krysse).
- Ikke påstå hvordan koden virker uten å ha lest den.

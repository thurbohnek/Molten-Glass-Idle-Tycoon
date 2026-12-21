# Epoke 1 på nytt: flaskeverket rundt 1885 (plan, ikke bygget)

Ørjan 21.12: «Fantes skip? Rutene er for likt molten. Vi må følge hvordan ting var. Ikke gjenbruk navn. Nye figurer, ny bakke og tekst.»
Skisse: `epoke1-kart.html` / `epoke1-kart.png`.

## Svar: skip
Nei. Skipheis (vogn i en skråbane opp på toppen) er masovnsteknikk. Ingen kilde viser skip i et glassverk.
I Glassboro 1889: «Large wooden wheelbarrows come and go, stopping long enough only to have their weight taken, and to dump their … contents into one of the bins.» Blandinga: «Patient old men, with hoe and shovel, mechanically mix together the stuff for the 'batch'.» (Popular Science Monthly, des. 1889, Glass-Making III)
Skipen, kranene, skinnevognene for batch og «batch house» med heishus skal derfor ut av epoke 1.

## Flyten slik den var (kilde i parentes)
| # | Stasjon | Hvem | Kilde |
|---|---|---|---|
| 1 | Sandhaug (sand fra nærområdet) | – | PSM 1889 |
| 2 | Vekt: trillebårene veies | wheelers | PSM 1889 |
| 3 | Blandegulv med binger (sand, soda, marmorstøv) | batch mixers, «old men with hoe and shovel» | PSM 1889, UToledo |
| 4 | Batch til ovnen, 1,5 tonn hver 3. time (tankovn) | – | PSM 1889 |
| 5 | Ovn med arbeidshull; pottene fylles gjennom åpningen | furnace tenders | PSM 1889, historisk skilt (Pot House) |
| 6 | Verksted («shop»): 2 blåsere, gaffer, 4 gutter | gatherer, blower, gaffer, snapper, carry-in boy | PSM 1889, UToledo |
| 7 | Flasken veies, og de som er feil, kastes | snapper | PSM 1889 |
| 8 | Kjøletunnel: jernvogner på spor, 80 fot, 48–60 t | lehr tenders, carry-in boy | PSM 1889 |
| 9 | Pakking i kasser; laget på bestilling, lite lager | packers, box-makers | PSM 1889, UToledo |
| 10 | Kull til gassgeneratorer, ca. 6 t per ovn per døgn | – | PSM 1889 |

**Ikke kildesjekket ennå:** potterom (leirpotter som tørker), skårhaug (cullet), jernbanesidespor, hest og vogn ut fra despatch. Disse sjekkes før de bygges.

## Hva som byttes (alt i epoke 1)
| Molten nå | Nytt |
|---|---|
| Skip + heis + kran | Trillebår til **Weigh beam**, så **Mixing floor** med tre binger |
| Batch-vogner på skinner | Trillebårer på **barrow planks** inn i kjeglen |
| Gule chevroner på stiplet linje | Hjulspor og fotspor i bakken |
| Grått betonggulv med sprekker | Tråkket jord og grus ute, flagstein inne i kjeglen, plankegolv i skurene |
| Gule/svarte plasser og SALE-ring | Glasslinser (se `GLASS-TEMA.md`); salget heter **Order book** ved **Despatch yard** |
| Oransje vest og hjelm | Skjorte, vest og skyggelue; guttene mindre; spilleren er bestyrer med bowlerhatt |
| «Phase 1 · Level 1», «helper», «SKIP 10/20 t» | «Furnace I · Campaign 1», yrkesnavn (wheeler, mixer, gatherer, snapper …), «SCALE 10/20 t» |
| Molten-oppgaveteksten «Fetch … from the … pit» | Egne tekster i verkets språk |

## Hvordan det gjøres i koden
Motoren (plasser, bæring, hjelpere, økonomi) beholdes. Det som er nytt:
- Egne posisjoner for epoke 1 (`POS`), så kartet kan legges om. Dette må gjøres forsiktig, for flowtest sjekker alle stasjoner.
- Ny gulvbake, ny tegning av personer (spiller og hjelpere), ny plass-tegning, nye flytmerker.
- Egne tekster i stedet for Molten-oversettelsene.

## Rekkefølge
1. Bakke og flytmerker (hjulspor).
2. Skip, kran og skinner ut; vekt, blandegulv og trillebårer inn.
3. Nye figurer.
4. Plasser, HUD og menyer etter temaet.
5. Tekster og navn.
6. Tester og skjermbilder etter hvert steg.

# Hva motorens plasser er i glassverket (fasit for alle som bygger)

Motoren har faste plasser, varer og byggetrinn fra et annet spill. Her står hva hver av dem **er** i glassverket. Alle tekster og tegninger skal følge dette.
Fakta og kilder: `GLASS-FORSKNING.md`. Hele planen: `GLASS-PLAN.md`. Der planen og dette kartet er ulike, gjelder kartet.

## Epoker (`era()`)
| era | År | Ovnen i spillet (engelsk navn) | Motorens type |
|---|---|---|---|
| 0 | 1885 | Pot furnace (ferdig) | conv |
| 1 | 1895 | Regenerative tank furnace, fyrt med generatorgass | sm |
| 2 | 1905 | Machine tank furnace, for flaskemaskinen | conv (LD) |
| 3 | 1927 | Gob-feeder tank furnace | eaf |
| 4 | 1955 | Electric-boosted tank furnace (elektroder i glasset, molybden) | eaf (UHP) |
| 5 | 1962 | Float furnace (batch og skår på bånd) | eaf (belt) |
| 6 | 1977 | High-cullet furnace (glass fra glasscontainere) | eaf (belt) + `h2`/`dri` |
| 7 | 1991 | Oxy-fuel furnace | conv + `esf` |
| 8 | 2024 | All-electric melting hall (mange elektriske celler, kald topp) | `moe` + hold |
| 9 | 2035 | Submerged combustion melter, fyrt med hydrogen | `pls` + hold |
| 10 | 2050 | Sol-gel hall: glassplater vokser fra løsning ved lav varme (framtid, forskning) | `ew` + ind |
| 11 | 2060 | Flexible glass ribbon (tynt glass på rull) | `strip`, `eroll` |
| 12 | 2070 | Automated freight terminal | `mag` |
| 13 | 2085 | Lunar solar-furnace glassworks | `lpad`, `moon` |
| 14 | 2100 | Orbital fibre works (ZBLAN-fiber i vektløshet) | `ast`, `smir` |

## Plasser og bygg
| Motor (id) | Glassverket (engelsk) | Merknad |
|---|---|---|
| `rj` masovn | Mixing room | ferdig i era 0 |
| `elrj` | Batch tower (1915): siloer, vekt og roterende blander | erstatter blanderommet |
| `koks` / `cowper` / `sinter` | Soda store / Sand washers / Weighing room | |
| `torp` torpedovogn | era 0: batch barrows. era 1–2: batch wagons på spor. era 7: preheated batch wagons | |
| nedlegging av råjern i era 3 | Batchen kommer ferdig blandet fra det nye **Batch plant** | se `kalk` |
| `kalk` | Batch plant (siloer med sand, soda og kalk) | forsyning til ovnen |
| `o2` | era 2–6: Gas main (fyrgass og forbrenningsluft). fra era 7: Oxygen plant | |
| `kull` | Boost transformer (strøm til elektrodene) | ikke kull |
| `lans` og elektroder | Burners / boost electrodes | |
| slagg (`slag*`) | Cullet spill: skår og avskum fra ovnen («skimmings»), kjøres bort | glassovner har ikke slagg |
| skrap (`skrap`, `y0`, `y1`, `kran`, `magnet`) | Cullet | ingen magnetkran på glass: bruk grab eller front loader fra era 3 |
| `ovn` | Furnace hall | |
| `lf` | Finishing shop (glory hole, leppa formes). Fra era 3: Forehearth (temperatur og farge styres i glasset) | |
| øse, øsekran | era 0–2: bottle trays og carriers. fra era 3: glasset går i en **feeder channel**; «øsa» er en **gob car** | ingen støpeøser |
| `blokk`, vare `ingot` | Bottle shop + lehr, vare **Bottles**. era 0: håndblåst. era 1: semi-automatic. era 2: rotary bottle machine (1903/05). fra era 3: **IS machine** med dråper (gobs) | hovedproduktet |
| `strang`, vare `billet` | **Sheet line**, vare **Sheet glass**. før era 5: vertikal trekkemaskin. fra era 5: **Float line** med tinnbad | flere «strenger» = flere trekkemaskiner/bredere bånd |
| `gjv` | Annealing lehr (planglasset kjøles sakte) | gjør glasset spenningsfritt |
| `vv`, vare `rebar` | **Plate works**: sliping, polering og kapping, vare **Plate glass** | fra era 5: cutting line |
| `tc`, vare `tcore` | **Toughening line** (1929), vare **Toughened glass**: varmes og blåses brått kaldt med luft | ekte bråkjøling |
| `kob`, vare `bent` | **Glazing shop**, vare **Insulating units** | per byggeprosjekt |
| `stel`, vare `coil` | **Fibre line**, vare **Glass fibre** på spoler | |
| `nett`, vare `mesh` | **Weaving shop**, vare **Fibreglass mat** | vevd av fiber |
| `endl` / `rob`, varene `ebar` / `cage` | **Display glass line** (fusion draw, 2007) / **Cover glass** (salt bath) | |
| `utlast`, `dock` | Despatch yard. era 0–2: horse wagon. fra era 3: lorry | |
| `tog` / `kai` / `mag` | Rail siding / Container port / Automated freight terminal | |
| `dri` + `pel` + `h2` (era 6) | **Recycling plant**: bottle-bank lorries (pel) → optical sorter (h2) → crusher and washer (dri). Vare inn i ovnen: clean cullet | |
| `esf` (era 7) | **Batch & cullet preheater**: varmer med avgass fra ovnen | |
| `moe` (era 8) | All-electric melting hall | hver celle er en smelter med elektroder |
| `hold`, `ind` | Refining tank | |
| `pls` (era 9) | Submerged combustion melter; `h2` blir Electrolyser (hydrogen) | |
| `ew` (era 10) | Sol-gel hall; roboter løfter plater ut av badene | |
| `strip` / `eroll` | Ribbon line / Thinning rolls (varmtrekking) | vare: Glass ribbon |
| `moon` / `ast` / `smir` | Lunar glassworks / Orbital fibre works / Solar mirrors | |
| prestige | **Cold repair**: ovnen rives og bygges bedre, ny kampanje | |
| hjelpere | Hands, med yrkesnavn | |

## Regler
- Bare engelsk i spillet. Aldri steel, iron (unntatt iron moulds/pans/pipes), ingot, billet, scrap, ladle, slag, rebar, converter, rolling mill, helper, phase, skip. Ingen Norge, ingen firmanavn, heller ikke navn på ekte glassfirmaer.
- Ingen barn. Bare voksne menn i era 0–3, deretter voksne av alle slag.
- Ingen gnister. Det som gløder er åpninger, dråper, bånd og brennere.
- Lys: era 0–2 mørkt, 3–4 elektrisk lys, 5–8 lyst med malte gulv, 9+ helt lyst og rent.
- Årstall og hendelser må finnes i `GLASS-FORSKNING.md`. Framtid omtales som framtid.
- Ikke finn på tall om virkeligheten. Finnes det ikke kilde, dropp tallet.

/* ---------- Molten Glass: eras 6 to 10: recycling plant, preheater and oxy-fuel furnace, all-electric hall, submerged combustion, sol-gel hall ----------
   Loaded after 5z_glass.js. See GLASS-KART.md for what each engine station is in the glassworks.
   What the engine numbers mean here:
     era 6–7  pellets (t) = bottles in the yard, H₂ store = glass that is sorted and waits in the bunkers (shown as tonnes of cullet:
              H₂ / H2_PER), electrolyser MW = sorting speed (t/min), shaft = crusher and washer, DRI bin = clean cullet silo;
     era 7    ESF MW = heat taken back from the exhaust gas, its hearth = warm batch, its by-product = sieved glass dust;
     era 8    kA per cell = current in the electrodes, anode availability = share of the time a cell melts, O₂ sold = hot water sold;
     era 9    the same H₂ plant makes hydrogen again (MW and t H₂ are real units now), ore fines = sand and batch;
     era 10   cathode stock = glass plates growing in the baths. */

/* ===== texts ===== */
/* two table names shared a dictionary key with something else: point them at a key of their own */
MBU.esf.n='bygg§Elektrisk smelteovn';
Object.assign(EN,{
 /* --- era 6: the recycling plant --- */
 'HYDROGEN-DRI':'RECYCLING PLANT','Hydrogen-DRI':'High-cullet furnace','fase§Hydrogen-DRI':'Recycling plant','Hydrogen-DRI-anlegg':'Recycling plant',
 'DRI-BÅNDOVN':'HIGH-CULLET TANK','kart§DRI-BÅNDOVN':'HIGH CULLET',
 'Elektrolyse lager hydrogen som reduserer jernmalmpellets til DRI. Varm DRI mates inn i båndovnen.':'Lorries bring glass from the bottle banks. It is sorted by colour, crushed and washed, and the clean cullet goes by belt to the furnace.',
 'Elektrolysører':'Sorting machines','H₂-lager':'Sorted-glass bunkers','Større fjellhall':'Bigger cullet bays','Større sjaktovn':'Bigger crusher & washer','Pellettilførsel':'Bottle-bank lorries','DRI-bånd':'Faster cullet belt',
 'DRI-operatør':'Recycling operator','DRI-andel':'Cullet share','Pellettype':'Bottles','sw§Masovn':'Mixed','sw§DR-grad':'Clear','Masovnspellets':'Mixed colours','DR-pellets':'Clear only','Masovnspellets (billigere)':'Mixed colours (cheaper)',
 'Fjellhall: ×{0} lager':'Covered bays: ×{0} storage','t H₂':'t','+{0} % pellets':'+{0}% bottles',
 'Flaskehals: elektrolyse':'Bottleneck: optical sorter','Flaskehals: H₂-lager':'Bottleneck: sorted-glass bunkers','Flaskehals: sjaktovn':'Bottleneck: crusher & washer','Flaskehals: pellettilførsel':'Bottleneck: bottle deliveries','Flaskehals: DRI-bånd':'Bottleneck: cullet belt',
 'DRI-lageret er fullt':'Cullet silo full','{0} t/min DRI · {1} % i chargen':'{0} t/min cullet · {1}% of the melt','{0} t/min DRI':'{0} t/min cullet','Venter på DRI':'Waiting for cullet',
 'sjaktovnen':'the recycling plant','Du styrer sjaktovnen fra pulten (+10 % DRI)':'You run the recycling plant from the desk (+10% cullet)',
 'Pelletlager':'Bottle yard','Hydrogen':'Sorted glass','Sjaktovn':'Crusher & washer','Pellets':'Bottles','DRI (jernsvamp)':'Clean cullet','Elektrolyse':'Optical sorter','DRI-lager':'Cullet silo','{0} av {1} t/min DRI':'{0} of {1} t/min cullet','DRI-andel {0} %':'cullet share {0}%','{0} t/t stål':'{0} t/t glass',
 /* (era 6–7 numbers of the sorter and its bunkers: see leNum) */
 'le§{0} t/min sortert':'{0} t/min sorted','le§{0} av {1} t sortert':'{0}/{1} t sorted · up to {2} t/min out',
 'Hydrogen erstatter kull':'Glass from the bottle banks',
 'Elektrolysører lager hydrogen. I sjaktovnen reduserer hydrogenet jernmalmpellets til jernsvamp (DRI) – pipa slipper ut vanndamp, ikke CO₂.':'Used bottles and jars come by lorry from the bottle banks. Cameras and air jets sort the glass by colour. Then it is crushed and washed.',
 'Varm DRI går på et galleribånd til chargeringsbåndet og blandes med skrapet. Mer DRI gir renere stål og lavere CO₂ (bedre grønn pris), men trenger mer strøm og kalk. Velg andelen på bryteren.':'The clean cullet rides a long belt to the furnace. More recycled glass means less CO₂ and a better price, but the furnace needs more from its supply plants. Set the share on the switch.',
 'Anlegget kjøres fra pulten i DRI-anlegget. Trykk for å lukke.':'The plant is run from the desk in the recycling plant. Tap to close.',
 /* --- era 7: preheater and oxy-fuel furnace --- */
 'ELEKTRISK SMELTEOVN':'BATCH & CULLET PREHEATER','Elektrisk smelteovn':'Oxy-fuel furnace','bygg§Elektrisk smelteovn':'Batch & cullet preheater','El. smelteovn':'Preheater',
 'Smelter DRI til grønt råjern. Start LD-konverteren igjen for å raffinere det.':'Exhaust gas from the furnace warms batch and cullet before they are melted. The old tank is rebuilt with oxygen burners.',
 'Mer effekt (MW)':'More heat plates (MW)','Større torpedovogner':'Bigger batch wagons','Venter på LD-konverteren':'Waiting for the oxy-fuel furnace','Flaskehals: ovnseffekt (MW)':'Bottleneck: heat plates (MW)','{0} MW · {1} t/min råjern':'{0} MW of heat · {1} t/min warm batch','{0} t i ovnen':'{0} t warm batch',
 'Start igjen':'Rebuild & start','{0} startes igjen':'{0}: up and running',
 'Grønt råjern fra den elektriske smelteovnen går med torpedovogn til konverteren':'Warm batch from the preheater goes by insulated wagon to the furnace','Skrapet på båndet går tilbake til skrapplassen':'The cullet on the belt goes back to the cullet yard',
 'Den elektriske smelteovnen trenger konverteren: grønt råjern går med torpedovogn til LD-konverteren.':'Warm batch needs a new kind of furnace: rebuild the old tank with oxygen burners.',
 'Elektrisk smelteovn + LD-konverter':'Oxygen instead of air',
 'Den elektriske smelteovnen smelter DRI til grønt råjern med seks elektroder på rad. Slagget renner kontinuerlig ut i den ene enden og selges til sementverket.':'The burners now get pure oxygen instead of air. The flames are short and hot, and far less exhaust gas leaves the furnace. An oxygen plant stands next door.',
 'LD-konverteren er startet igjen: torpedovogner frakter råjernet til den, og den blåser det til stål med litt skrap – akkurat som før. Billigere pellets går nå også an.':'The exhaust heat is not wasted: it warms batch and cullet in the preheater, and wagons take them to the furnace. Cheaper mixed bottles can be used now too.',
 'Båndovnen er lagt ned på en reservetomt. Trykk for å lukke.':'The old high-cullet furnace stands mothballed on a spare plot. Tap to close.',
 /* --- era 8: the all-electric melting hall and the refining tank --- */
 'SMELTEELEKTROLYSE':'ALL-ELECTRIC MELTING HALL','Smelteelektrolyse':'All-electric melting hall','Cellehall':'Electric hall','fase§Cellehall':'Electric hall','HOLDEOVN':'REFINING TANK','kart§HOLDEOVN':'REFINING','Holdeovn':'Refining tank','fase§Holdeovn':'Refining tank',
 'En lang hall med elektrolyseceller: likestrøm splitter jernmalm til flytende stål og oksygen.':'A long hall of electric melters. Current flows through the glass itself, under a cold crust of batch. No flame at all.',
 'En induksjonsovn i stålverket tar imot stålet fra cellehallen og tapper det i støpeøsene. LD-konverteren legges ned.':'A calm, heated tank in the furnace hall. Bubbles rise out of the glass from the electric hall before it goes to the machines. The oxy-fuel furnace is shut down.',
 'Celleoperatør':'Melter operator','Flere celler':'More melter cells','Likeretter':'Bigger transformer','Anoderobot':'Service robot','O₂-kompressor':'Heat recovery','Større overføringsøse':'Bigger glass cars','Ekstra overføringsvogn':'Extra glass car',
 'celler':'melters','O₂-pris ×{0}':'Hot-water price ×{0}','cellehallen':'electric hall','Flaskehals: overføringsvogner':'Bottleneck: glass cars','Venter på stålverket':'Waiting for the furnace hall','{0} t/min stål · {1} celler':'{0} t/min of glass · {1} melters',
 'Hviler – stålet lages av malm':'Resting – no cullet needed here now','Hviler – ingen kalk eller kull trengs':'Resting – not needed now',
 'Celler':'Melters','Anodebytte':'Electrodes','Oksygen':'Hot water','{0} t i renna':'{0} t in the channel','{0} t/min O₂':'{0} t/min hot water','Klar – venter på holdeovnen':'Ready – waiting for the refining tank',
 'Du styrer cellehallen fra pulten (+10 % strøm)':'You run the electric hall from the desk (+10% current)',
 'Holdeovnen venter på stål fra anlegget':'The refining tank is waiting for glass','Holdeovnen fylles … <span>{0} %</span>':'The refining tank is filling … <span>{0}%</span>','STÅL?':'GLASS?','PLATER?':'PLATES?',
 'Stål av malm og strøm':'Glass melted by electricity',
 'Cellehallen splitter jernmalm med likestrøm: flytende stål samles i bunnen av cellene, oksygen stiger opp ved anodene og selges.':'Each melter is heated by current through the glass. Batch lies on top as a dark, cold crust and keeps the heat in. You only see the glow where the glass runs out.',
 'Overføringsvogner kjører stålet til en induksjonsholdeovn i stålverket, som tapper det i støpeøsene. Kjøp flere celler og mer strøm.':'Heated cars take the glass to the refining tank in the furnace hall, where the last bubbles rise out. Buy more melters and more current.',
 'LD-konverteren, smelteovnen og DRI-anlegget er lagt ned. Trykk for å lukke.':'The oxy-fuel furnace, the preheater and the recycling plant are shut down. Tap to close.',
 '{0} t stål fra den gamle linja støpes til blokker':'{0} t of glass left in the old line is made into bottles',
 'Inntekt <b>{0}</b> · Flytende stål <b>{1} t/min</b>':'Income <b>{0}</b> · Liquid glass <b>{1} t/min</b>',
 /* --- era 9: submerged combustion with hydrogen --- */
 'PLASMAREAKTOR':'SUBMERGED COMBUSTION MELTER','Hydrogenplasma':'Submerged combustion','Hydrogenplasma-reaktor':'Submerged combustion melter','Plasmareaktor':'Submerged melter','fase§Plasmareaktor':'Submerged melter',
 'Malmstøv blåses inn i en lysbue av hydrogenplasma: flytende stål og vanndamp. Start elektrolysørene igjen for hydrogenet.':'Hydrogen flames burn under the surface of the glass, so it boils and melts very fast. The old recycling plant is rebuilt to make the hydrogen.',
 'Plasmaoperatør':'Burner operator','Plasmaeffekt (MW)':'Burner power (MW)','Flere plasmabrennere':'More burners','Malmstøvtilførsel':'Sand and batch supply','Dampkondensator':'Steam condenser','brennere':'burners','+{0} % malmstøv':'+{0}% sand and batch',
 '{0} t/min H₂ til plasmareaktoren':'{0} t/min H₂ to the melter','plasmareaktoren':'submerged melter','Flaskehals: malmstøv':'Bottleneck: sand and batch','{0} t/min stål · {1} MW':'{0} t/min of glass · {1} MW','{0} MW · {1} brennere':'{0} MW · {1} burners','Malmstøv':'Sand and batch','Klar – start elektrolysørene':'Ready – start the electrolyser',
 'Du styrer plasmareaktoren fra pulten (+10 % effekt)':'You run the melter from the desk (+10% power)',
 'Hydrogenet går til plasmareaktoren – dampen kondenseres og vannet går tilbake til elektrolysørene':'The hydrogen goes to the melter – its steam is turned back into water for the electrolyser',
 'Plasmareaktoren trenger hydrogen: start elektrolysørene i det gamle DRI-anlegget igjen.':'The submerged combustion melter needs hydrogen: rebuild the old recycling plant as an electrolyser.',
 'Malmstøv blåses inn i en lysbue av hydrogenplasma. Reduksjon og smelting skjer i samme kar – ut kommer flytende stål og vanndamp.':'The burners sit at the bottom and fire straight up into the glass. The gas stirs it like boiling water, so sand and batch melt in a fraction of the time.',
 'Elektrolysørene i det gamle DRI-anlegget lager hydrogenet. Dampkondensatoren gjør vanndampen til vann igjen og sender det tilbake – en sirkel du kan se.':'The electrolyser makes the hydrogen from water. When it burns it turns into steam, and the condenser sends the water back. The refining tank takes out the many bubbles.',
 'Cellehallen er lagt ned. Trykk for å lukke.':'The all-electric hall is shut down. Tap to close.',
 /* --- era 10: the sol-gel hall and the finishing melter --- */
 'KALD ELEKTROLYSE':'SOL-GEL HALL','Kald elektrolyse':'Sol-gel hall','Karhall':'Sol-gel hall','fase§Karhall':'Sol-gel hall','INDUKSJONSOVN':'FINISHING MELTER','kart§INDUKSJON':'FINISHING','Induksjonsovn':'Finishing melter','fase§Induksjonsovn':'Finishing melter',
 'Jern felles ut som plater i lunkne kar. Roboter høster platene; de smeltes i en induksjonsovn.':'Glass plates grow from a clear solution in warm baths, without a big fire. Robots lift them out.',
 'Holdeovnen bygges om til en kraftig induksjonsovn som smelter jernplatene fra karhallen.':'The refining tank is rebuilt into a strong electric melter for the plates from the sol-gel hall.',
 'Karoperatør':'Bath operator','Jernplater':'Glass plates','Flere elektrolysekar':'More baths','Strømtetthet':'Richer solution','Høsterobot':'Lifting robot','Induksjonseffekt':'Melter power','kar':'baths','karhallen':'sol-gel hall','{0} t/min plater · {1} kar':'{0} t/min plates · {1} baths',
 'Flaskehals: høsterobot':'Bottleneck: lifting robot','Flaskehals: elektrolysekar':'Bottleneck: baths','Klar – venter på induksjonsovnen':'Ready – waiting for the finishing melter','Induksjonsovnen venter på jernplater':'The finishing melter is waiting for glass plates','Du styrer karhallen fra pulten (+10 % strøm)':'You run the sol-gel hall from the desk (+10% growth)',
 'Kar':'Baths','Høsting':'Lifting','På katodene':'Growing in the baths',
 'Jernmalm løses i en lut på rundt 110 °C, og strømmen setter rent jern av som plater på katodene. Roboter høster platene.':'Imagine glass that grows. A clear solution sets into a gel in warm baths and hardens into plates. Today this is done in the laboratory; here it fills a hall.',
 'Platevogner kjører platene til stålverket, der holdeovnen nå er en kraftig induksjonsovn som smelter dem. Nå er det ovnen som er flaskehalsen.':'Wagons take the plates to the furnace hall. There the finishing melter turns them into liquid glass for the machines. Now that melter sets the pace.',
 'Plasmareaktoren og DRI-anlegget er lagt ned. Trykk for å lukke.':'The submerged combustion melter and the electrolyser are shut down. Tap to close.'});

/* tap-to-explain texts, valid in every era unless ERATXT below says otherwise */
{const e=(o,k,v)=>{if(o&&o[k])o[k][1]=v},e4=(o,k,t,d)=>{if(o&&o[k]){o[k][2]=t;o[k][3]=d}},U=IX.up,Z=IX.zone,M=IX.misc;
 e(U,'elyz','More sorting machines on the belts. A camera sees the colour of each piece, and a puff of air blows it to the right side.');
 e(U,'h2st','Bunkers for glass that is sorted by colour. First round bunkers, then covered bays. With more in store, more can go to the washer at a time.');
 e(U,'shaft','A bigger crusher and washing drum: more clean cullet per minute.');
 e(U,'pellet','More lorries bring glass from the bottle banks. Labels, caps and stones are taken out, so the yard needs more tonnes than the cullet it gives.');
 e(U,'dribelt','A faster belt for clean cullet from the silo to the furnace.');
 e(U,'esfmw','More plates in the preheater. Warm exhaust gas flows between them and heats the batch and cullet that sink down past them.');
 e(U,'etorp','Bigger and faster insulated wagons between the preheater and the furnace.');
 e(U,'etorpn','One more batch wagon, so warm batch never waits for an empty one.');
 e(U,'cells','One more electric melter in the hall, with its own electrodes and its own outlet.');
 e(U,'rect','A bigger transformer sends more current through the glass in every melter. More current melts more batch.');
 e(U,'anode','A faster service robot. It keeps the batch crust even and pushes worn electrodes further in, so each melter stands still for less time.');
 e(U,'o2c','The melters are cooled with water. Heat recovery makes that water hot enough to sell. Each level earns more per tonne.');
 e(U,'ltc','Bigger cars between the melters and the furnace hall. They also run a little faster.');
 e(U,'ltcn','One more car on the line, so the plant never waits for an empty one.');
 e(U,'indmw','More electric power in the finishing melter: the glass plates melt faster.');
 e(U,'pmw','More gas to the burners under the glass: more sand and batch melts per minute.');
 e(U,'ptorch','One more burner in the bottom of the melter.');
 e(U,'fines','More sand and batch into the silo per minute. Some of its weight leaves as gas when it melts, so the melter needs more batch than the glass it gives.');
 e(U,'cond','Burnt hydrogen turns into steam. The condenser makes it water again and sends it back to the electrolyser. More water back gives more hydrogen.');
 e(U,'tanks','One more warm bath in the sol-gel hall, with its own set of glass plates.');
 e(U,'ewcur','A richer solution in the baths: the plates grow faster.');
 e(U,'harv','A faster robot lifts the finished plates out of the baths and stacks them for the wagons.');
 e(IX.op,'dri','Recycling operators run the sorter, the washer and the belts from the desk. Each operator gives a little more clean cullet.');
 e(IX.op,'moe','Melter operators watch current and temperature from the desk. Each operator gives a little more glass.');
 e(IX.op,'pls','Burner operators run the melter from the desk. Each operator gives a little more glass.');
 e(IX.op,'ew','Bath operators watch the solution and the robots from the desk. Each operator gives a few more plates.');
 e(IX.hire,'dri','Recycling operators sit at the desk in the recycling plant. Nobody carries anything here.');
 e(IX.hire,'moe','Melter operators sit at the desk in the electric hall. Nobody carries anything here.');
 e(IX.hire,'pls','Burner operators sit at the desk by the melter. Nobody carries anything here.');
 e(IX.hire,'ew','Bath operators sit at the desk in the sol-gel hall. The robots lift the plates.');
 e(Z,'dri','The recycling plant: lorries bring glass from the bottle banks. The optical sorter splits it by colour, and the crusher and washer turn it into clean cullet for the furnace.');
 e(Z,'esf','The preheater: warm exhaust gas from the furnace heats batch and cullet before they are melted. The furnace then needs less fuel.');
 e(Z,'moe','The all-electric melting hall: a row of melters heated by current through the glass. Cold batch covers the top, so there is no flame and almost no glow.');
 e(Z,'pls','The submerged combustion melter: hydrogen burns under the surface of the glass and stirs it hard. It melts very fast, but the glass is full of bubbles. Today this is still at the research stage.');
 e(Z,'ew','The sol-gel hall: glass plates grow from a clear solution in warm baths. This is an idea for the future, built on laboratory work.');
 const E=IX.era;
 E[6][1]='The high-cullet furnace: the furnace now takes a large share of recycled glass. The UK got its first bottle banks in August 1977. Ten per cent more cullet saves about 2.5 to 3 per cent of the energy.';
 E[7][1]='The oxy-fuel furnace: the burners get pure oxygen instead of air. The flames are short and hot. In a furnace converted in 1990–91 the harmful nitrogen gases fell by about 90 per cent. Warm batch and some cullet go in at one end, glass runs out at the other.';
 E[8][1]='The refining tank: heated cars bring glass from the electric hall. Here it stands calm and hot while the last bubbles rise out. A large all-electric glass furnace opened in 2024.';
 E[9][1]='The refining tank takes glass from the submerged combustion melter. In tests such a melter needs less than 3 hours, against about 25 in a normal furnace. The hard part is getting the bubbles out.';
 E[10][1]='The finishing melter: glass plates from the sol-gel hall are melted here with electricity and run on to the machines. A picture of the future, not something that exists today.';
 e(IX.sw,'drimix','Switch: how much of the melt is recycled cullet: 30, 50 or 70%. More cullet means less CO₂ and a better price, but the supply plants must keep up. Stand on it to flip.');
 e(IX.sw,'pgrade','Switch: clear bottles only, or cheaper bottles in mixed colours. Mixed loads are bigger, but more is lost in sorting and more dust must be sieved out. Stand on it to flip.');
 e4(M,'torp7','Batch wagon','An insulated wagon that takes warm batch and cullet from the preheater to the furnace.');
 e4(M,'rebuild','Rebuild','The old tank was torn down. The preheater needs a furnace: a new one with oxygen burners is built here in the furnace hall.');
 e4(M,'rst','Rebuild & start','A mothballed plant can come back when a later furnace needs it. The old tank returns with oxygen burners when the preheater stands.');
 e4(M,'ltcar','Glass car','A driverless car with a closed, heated pot. It fetches liquid glass at the melter and pours it into the refining tank.');
 e4(M,'pwag','Plate wagon','A flat wagon with racks of glass plates from the sol-gel hall. The plates are fed into the finishing melter.');
 e4(M,'mb','Mothballed','This plant is cold and shut down. It costs a little upkeep every minute. Demolish it to free the plot and get some cullet back.');
 e4(M,'dem','Demolish','Pay to take down the old plant. The plot is free, the upkeep stops, and some cullet goes back to the cullet yard.');
 e4(M,'rstdri','Rebuild & start','The submerged combustion melter needs hydrogen. The old recycling plant is rebuilt as an electrolyser with hydrogen tanks.');
 e4(M,'rebuilddri','Rebuild','The recycling plant was torn down. The melter needs hydrogen, so an electrolyser with tanks is built here.');
 e4(M,'ctl_moe','Melter desk','The electric hall is run from here. Tap the desk to take over: +10% current. Leave it and the automation takes over again.');
 e4(M,'ctl_pls','Burner desk','The melter is run from here. Tap the desk to take over: +10% power. Leave it and the automation takes over again.');
 e4(M,'ctl_ew','Bath desk','The sol-gel hall is run from here. Tap the desk to take over: +10% growth. Leave it and the automation takes over again.');
 e(IX.drop,'none','Nothing is charged here now: the glass arrives melted from the new plant.');
 e(IX.drop,'plate','Nothing is charged here now: the finishing melter gets its glass plates by wagon.');
 const P=IX.p4,Q=IX.p5;
 e4(P,'hall','Optical sorter','Broken bottles run on belts under bright light. Cameras see green, amber or clear, and air jets blow each piece to its own side.');
 e4(P,'tank','Sorted-glass bunkers','Glass that is sorted by colour waits here until the washer has room.');
 e4(P,'cav','Covered bays','A bay for each colour, under a roof. They hold much more than the round bunkers.');
 e4(P,'shaft','Crusher & washer','Two rollers crush the glass to even pieces. Then it is washed in a turning drum until labels and sugar are gone.');
 e4(P,'stack','Water cleaner','The dirty wash water is cleaned here and used again.');
 e4(P,'bin','Clean cullet silo','Clean, crushed glass, ready for the furnace.');
 e4(P,'pyard','Bottle yard','Lorries from the bottle banks tip used bottles and jars here. A belt takes them up to the sorter.');
 e4(P,'gal','Cullet belt','A long belt takes clean cullet from the silo to the furnace, up to the share you chose.');
 e4(P,'esf','Batch & cullet preheater','Exhaust gas from the furnace flows between rows of plates. Batch and cullet sink slowly past them and come out warm.');
 e4(P,'esfbin','Hoppers','Batch in the middle, clean cullet on both sides. They keep the preheater full.');
 e4(P,'esfslag','Dust sieve','Fine glass dust is sieved out here, so it does not blow around in the furnace. The dust is sold.');
 e4(P,'esftap','Warm batch outlet','Warm batch and cullet run down into an insulated wagon that takes them to the furnace.');
 e4(Q,'rect','Transformers','They turn the high voltage of the grid into the strong current that heats the glass.');
 e4(Q,'hall','Electric melters','Each cell is a small tank. Electrodes send current through the glass, and the glass itself gets hot. New batch lies on top as a cold, dark crust.');
 e4(Q,'launder','Heated channel','Glass runs out low down in every melter and along this heated channel to the car.');
 e4(Q,'robot','Service robot','It spreads new batch over the crust and pushes worn electrodes further in.');
 e4(Q,'o2','Heat recovery','Cooling water from the melters is made hotter by a heat pump and sold as hot water.');
 e4(Q,'silo','Sand & batch silo','Mixed batch, mostly clean sand. A screw feeds it straight into the melter.');
 e4(Q,'reactor','Submerged combustion melter','Hydrogen and oxygen burn in the bottom, under the glass. The gas makes it boil and throw up big bubbles, so new batch melts at once.');
 e4(Q,'cond','Steam condenser','When hydrogen burns it turns into steam. Here the steam is cooled to water and sent back to the electrolyser.');
 e4(Q,'pipes','Hydrogen and water','Hydrogen goes down to the melter. Water from the condenser goes back up to the electrolyser.');
 e4(Q,'leach','Solution tank','The clear solution that turns into glass is mixed here and kept warm.');
 e4(Q,'tankh','Sol-gel baths','The solution sets into a gel in the warm baths and hardens into clear plates that slowly grow.');
 e4(Q,'harv','Lifting robot','The robot lifts finished plates out of the baths and sets them in the rack.');
 e4(Q,'stack','Plate rack','Glass plates stand here until the wagons fetch them.');
 e4(Q,'line','Car line','Two tracks: full cars out on one, empty cars back on the other.');
 e4(Q,'feed','Inlet','The glass car pours into a covered channel that leads into the refining tank. From 2050 a feeder takes glass plates instead.')}

/* words that are true only in some of the eras (merged: other files may add to the same eras) */
{const add=(n,en,ix)=>{const E=ERATXT[n]||(ERATXT[n]={en:{},ix:{}});E.en=E.en||{};E.ix=E.ix||{};Object.assign(E.en,en);for(const k in ix||{})E.ix[k]=Object.assign(E.ix[k]||{},ix[k])};
 const oxy={'LD-KONVERTER':'OXY-FUEL FURNACE','kart§LD':'OXY-FUEL','LD-konverter':'Oxy-fuel furnace'};
 add(7,Object.assign({'Oksygenanlegg':'Oxygen plant','oksygen':'oxygen','Oksygen':'Oxygen','+{0} % O₂':'+{0}% oxygen','Kraftigere O₂-lanse':'Stronger oxygen burners','Større konverter':'Bigger tank','Tappeautomatikk':'Automatic outlet',
  'Torpedovogner':'Batch wagons','Større torpedovogn':'Bigger batch wagons','Ekstra torpedovogn':'Extra batch wagon','Torpedovogna kommer':'The batch wagon is on its way','Venter på torpedovogn':'Waiting for a batch wagon','Flaskehals: torpedovogner':'Bottleneck: batch wagons',
  'RÅJERN':'WARM BATCH','RÅJERN?':'BATCH?','venter på råjern':'waiting for batch',
  'Konverteren tippes: skrap og <span>råjern</span> chargeres':'<span>Warm batch</span> and cullet go into the furnace','Konverteren blåser luft gjennom råjernet … <span>{0} °C</span>':'The oxygen burners melt the batch … <span>{0} °C</span>','Venter på <span>råjern</span> fra masovnen ({0} t klart)':'Waiting for <span>warm batch</span> from the preheater ({0} t ready)'},oxy),
  {up:{o2:['The oxygen plant takes pure oxygen out of the air. The burners can’t burn more fuel than it has oxygen for.'],power:['Stronger oxygen burners: short, hot flames that melt the batch faster.'],furnace:['A bigger oxy-fuel tank: more glass per melt. It also needs more warm batch, cullet and oxygen.'],
   tapauto:['An automatic outlet: the glass flows on to the machines sooner, and less time is lost between melts.']},
   drop:{conv:['Cullet box: a belt takes this cullet straight into the furnace.']},
   misc:{hmL:['Charging hopper','The wagons tip warm batch into this hopper. A screw feeds it into the end of the furnace.'],torp:['Batch wagon','An insulated wagon that takes warm batch and cullet from the preheater to the furnace.']}});
 for(const n of[8,9,10,11,12,13,14])add(n,oxy);
 /* from era 9 the plant on the recycling plot makes hydrogen */
 const h2={'HYDROGEN-DRI':'ELECTROLYSER','Hydrogen-DRI-anlegg':'Electrolyser','Elektrolysører':'Electrolyser stacks','H₂-lager':'Hydrogen storage','Større fjellhall':'Bigger underground store','DRI-operatør':'Hydrogen operator','Fjellhall: ×{0} lager':'Underground store: ×{0} storage','t H₂':'t H₂',
  'Flaskehals: elektrolyse':'Bottleneck: electrolyser','Flaskehals: H₂-lager':'Bottleneck: hydrogen storage','Hydrogen':'Hydrogen','Elektrolyse':'Electrolyser'};
 const h2x={up:{elyz:['More electrolyser stacks. Electricity splits water into hydrogen and oxygen; each level makes more hydrogen for the burners.'],h2st:['Hydrogen storage: tanks first, then an underground store. A bigger store can send more hydrogen per minute to the melter.']},
  op:{dri:['Hydrogen operators watch the electrolyser from the desk. Each operator gives a little more hydrogen.']},hire:{dri:['Hydrogen operators sit at the desk by the electrolyser. Nobody carries anything here.']},
  zone:{dri:['The electrolyser: electricity splits water into hydrogen and oxygen. The hydrogen is burned under the glass in the submerged combustion melter.']},
  p4:{hall:['Electrolyser hall','Rows of stacks split water into hydrogen and oxygen with electricity. The hydrogen goes to the tanks.'],tank:['Hydrogen tanks','They fill when the melter needs less and empty when it needs more.'],cav:['Underground store','A lined store under the ground. It holds much more hydrogen than the tanks.'],
   shaft:['Pure water tank','The electrolyser needs very clean water. Water from the condenser comes back here.'],stack:['Cooler','Electrolysers get warm. The heat is led away here.'],bin:['Hydrogen compressor','It presses the hydrogen into the tanks and on to the melter.'],pyard:['Power yard','Transformers give the electrolyser its electricity.']}};
 for(const n of[9,10,11,12,13,14])add(n,h2,h2x)}

/* the engine's hydrogen numbers shown as sorted glass while the plant recycles bottles */
const LENUM={'{0} MW · {1} t H₂/min':()=>t_('le§{0} t/min sortert',tf(h2Rate()*60/H2_PER)),
 '{0}/{1} t H₂ · uttak {2} t/min':()=>t_('le§{0} av {1} t sortert',tf(S.dri.h2/H2_PER),tf(h2Cap()/H2_PER),tf(h2Draw()*60/H2_PER)),
 '{0}/{1} t · uttak {2} t/min':()=>t_('le§{0} av {1} t sortert',tf(S.dri.h2/H2_PER),tf(h2Cap()/H2_PER),tf(h2Draw()*60/H2_PER))};
{const T0=t_;t_=function(s,...a){if(a.length&&LENUM[s]&&era()<9)return LENUM[s]();return T0(s,...a)};
 const U0=upSub;upSub=function(u){if(era()<9){const l=lv(u.id);if(u.id==='elyz')return tf(h2Rate()*60/H2_PER)+' → '+tf(h2Rate()*60/H2_PER*elyMW(l+1)/elyMW(l))+' '+t_('t/min');
   if(u.id==='h2st'&&l!==2)return tf(h2Cap()/H2_PER)+' → '+tf(h2Cap(l+1)/H2_PER)+' t'}return U0(u)};
 const N0=p4Nums;p4Nums=function(id){if(era()>=9&&(id==='shaft'||id==='stack'||id==='bin'||id==='pyard'))return'';return N0(id)}}
/* the words follow the era at once (the toasts and the era card come before the next HUD pass) */
{const L0=eraLayout;eraLayout=function(...a){const r=L0(...a);eraTexts();return r};
 const C0=eraCard;eraCard=function(...a){eraTexts();return C0(...a)}}
/* ===== drawing kit =====
   View from the front, slightly above (see 5p_look): every machine stands on its old footprint, shows its front face and its top, and
   is lit from the left. Still bodies are painted once with laS()/laHC(); per frame only what moves, glows or fills. The shadows of these
   shapes are cast by the DPG group at the end of this file. */
const LEG=['#5fa777','#b0702c','#d3ebe8'],LEGD=['#3f7a55','#7c4a1a','#9cc4c2'],LEGL=['#a8e0bb','#e6a95c','#ffffff'];/* green, amber, clear glass: body, shaded side, lit edge */
const LEH='#ff9a3d',LEHI='#ffe9b0';/* hot glass */
const LEHG=['#ffe9a8','#ffb245','#d96a1c'],LECG=['#8d7a68','#6d5a4c','#4c3d34'];/* honey glass behind a window, warm and cold */
/* one shard: a sharp three- or four-cornered flake with a lit edge */
function leShard(q,x,y,s,a,c,d){const b=a+2+.5*Math.sin(a*7),e=a+4+.5*Math.cos(a*5);q.fillStyle=c;q.beginPath();q.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);q.lineTo(x+Math.cos(b)*s*.8,y+Math.sin(b)*s*.8);q.lineTo(x+Math.cos(e)*s*.9,y+Math.sin(e)*s*.9);q.closePath();q.fill();
 if(d){q.strokeStyle='rgba(255,255,255,.6)';q.lineWidth=.6;q.beginPath();q.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);q.lineTo(x+Math.cos(b)*s*.8,y+Math.sin(b)*s*.8);q.stroke()}}
/* one steady speed whatever the load, and still when the belt stands: ph = [key, running] keeps the place it stopped at */
const LEPH={};function lePhase(key,run){const o=LEPH[key]||(LEPH[key]={t:T,p:0});const d=T-o.t;o.t=T;if(run&&d>0&&d<1)o.p+=d;return o.p}
/* belt loads (local frame along the belt): shards of one colour or mixed (c = -1), warm batch (c = 'b') */
const leItems=(k,c,sz,ph)=>(q,L,w,t)=>{if(k<.02)return;if(ph)t=lePhase(ph[0],ph[1]);const n=max(4,floor(L/9));for(let i=0;i<n;i++){if(hsh(i*3.7)>k+.25)continue;const p=((RM?i/n:t*16/L+i/n)%1)*L,y=(hsh(i)-.5)*w*.6;
 if(c==='b'){q.fillStyle=i%3?BATCH:i%2?LEG[2]:BATCH2;circ(p,y,2.2,q);q.fill()}else{const j=c<0?floor(hsh(i*1.9)*3):c;leShard(q,p,y,sz||3,i,i%3?LEG[j]:LEGL[j])}}};
/* a conveyor on legs: frame, dark rubber, a lit edge. Lifted z px; the load (if any) moves on top. p = points, o.f = the white glazed kind */
const LEBZ=9;
function leBelt(a,b,w,items,o){const f=o&&o.f,z=o&&o.z!=null?o.z:LEBZ,L=hyp(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(an)*(w/2+2.5),ny=Math.cos(an)*(w/2+2.5),x0=min(a[0],b[0])-w,x1=max(a[0],b[0])+w,y0=min(a[1],b[1])-w-z,y1=max(a[1],b[1])+w+8;
 if(!inView((x0+x1)/2,(y0+y1)/2,max(x1-x0,y1-y0)/2+10))return;
 lkPut(laS('bt'+[a[0]|0,a[1]|0,b[0]|0,b[1]|0,w,z,f?1:0],x0,y0,x1,y1,q=>{const Q=(d,c)=>{q.fillStyle=c;q.beginPath();q.moveTo(a[0]+nx,a[1]+ny-z+d);q.lineTo(b[0]+nx,b[1]+ny-z+d);q.lineTo(b[0]-nx,b[1]-ny-z+d);q.lineTo(a[0]-nx,a[1]-ny-z+d);q.closePath();q.fill()};
  /* legs */for(let s=12;s<L-4;s+=42){const x=a[0]+Math.cos(an)*s,y=a[1]+Math.sin(an)*s;for(const m of[-1,1]){q.fillStyle=f?'#8d99a6':'#4a5356';q.fillRect(x+nx*m*.9-1.6,y+ny*m*.9-z,3.2,z+4)}}
  Q(5,f?'#8d99a6':'#3c4447');Q(2.5,f?'#b9c4ce':'#59646a');Q(0,f?'#f4f7f9':'#a9b3b4');
  const k=(w/2-1)/(w/2+2.5),ix=nx*k,iy=ny*k,R=(c,d)=>{q.fillStyle=c;q.beginPath();q.moveTo(a[0]+ix,a[1]+iy-z+d);q.lineTo(b[0]+ix,b[1]+iy-z+d);q.lineTo(b[0]-ix,b[1]-iy-z+d);q.lineTo(a[0]-ix,a[1]-iy-z+d);q.closePath();q.fill()};R(f?'#8fb4c4':'#2a2f31',0);
  q.save();q.translate(a[0],a[1]-z);q.rotate(an);const G2=q.createLinearGradient(0,-w/2,0,w/2);G2.addColorStop(0,'rgba(0,0,0,.35)');G2.addColorStop(.3,'rgba(255,255,255,.06)');G2.addColorStop(1,'rgba(0,0,0,.12)');q.fillStyle=G2;q.fillRect(0,-w/2+1,L,w-2);q.fillStyle='rgba(255,255,255,.5)';q.fillRect(0,-w/2-2.2,L,1);q.restore();
  /* end drums */for(const e of[a,b]){q.save();q.translate(e[0],e[1]-z);q.rotate(an);q.fillStyle=f?'#dfe6ec':'#7c878a';rr(-3,-w/2-1,6,w+2,2.6,q);q.fill();q.fillStyle='rgba(255,255,255,.45)';q.fillRect(-1.6,-w/2,1.4,w);q.restore()}}),0,0);
 if(items){g.save();g.translate(a[0],a[1]-z);g.rotate(an);items(g,L,w,T);g.restore()}}
function leBelts(path,w,k,c,o){for(let i=1;i<path.length;i++)leBelt(path[i-1],path[i],w,leItems(k,c),o)}
/* a heap of shards and whole bottles that rises h px from its ellipse */
function leMound(q,x,y,rx,ry,h,n,cs,bottles){if(rx<4)return;const mix3=cs.length>1,b0=mix3?'#6f8f7a':LEG[cs[0]],k=q.createRadialGradient(x-rx*.4,y-h*.8,2,x,y-h*.2,rx*1.15);k.addColorStop(0,lkL(b0,.25));k.addColorStop(.5,b0);k.addColorStop(1,lkL(b0,-.55));q.fillStyle=k;
 q.beginPath();q.moveTo(x+rx,y);q.ellipse(x,y,rx,ry,0,0,PI);q.bezierCurveTo(x-rx*.92,y-ry*.55-h*.45,x-rx*.45,y-h-ry*.3,x,y-h-ry*.18);q.bezierCurveTo(x+rx*.45,y-h-ry*.3,x+rx*.92,y-ry*.55-h*.45,x+rx,y);q.fill();
 const L=[];for(let i=0;i<n;i++){const a=hsh(i*1.3+x)*TAU,r=Math.sqrt(hsh(i*2.7+y))*.95;L.push([Math.sin(a)*r,a,r,i])}L.sort((a,b)=>a[0]-b[0]);
 for(const[s,a,r,i]of L){const c=cs[floor(hsh(i*5.1)*cs.length*.999)],px=x+Math.cos(a)*r*rx,py=y+s*ry-h*(1-Math.pow(r,1.7)),lit=-Math.cos(a)*r+.25-hsh(i)*.5,col=lit>.25?LEGL[c]:lit>-.35?LEG[c]:LEGD[c];
  if(bottles&&i%4===0){q.save();q.translate(px,py);q.rotate(hsh(i*7)*TAU);q.fillStyle=LEGD[c];rr(-6,-2.6,9,5.2,1.8,q);q.fill();q.fillRect(2.6,-1.1,4.4,2.2);q.fillStyle=col;rr(-5.4,-2.2,7.6,2.6,1.2,q);q.fill();q.fillStyle='rgba(255,255,255,.75)';q.fillRect(-4,-1.7,4.4,.8);q.restore()}
  else leShard(q,px,py,2.3+hsh(i*3)*2.6,i,col,i%3===0)}}
/* an upright silo or bin on its footprint circle: foot at y + r·.45 */
const leCan=(q,x,y,r,H,col,o)=>lkCyl(q,x,y+r*.42,r,H/OK,col,Object.assign({k:.44},o));
const leTop=(y,r,H)=>y+r*.42-H;/* the screen y of its rim's middle */
/* an open silo: the mouth and what lies in it. c = colours of glass, or null for batch */
function leMouth(q,x,yt,r,k,cs){q.fillStyle='#2b3235';q.beginPath();q.ellipse(x,yt,r,r*.44,0,0,TAU);q.fill();const s=q.createLinearGradient(x-r,0,x+r,0);s.addColorStop(0,'rgba(0,0,0,.5)');s.addColorStop(1,'rgba(255,255,255,.16)');q.fillStyle=s;q.fill();
 if(k<.02)return;q.save();q.beginPath();q.ellipse(x,yt,r,r*.44,0,0,PI);q.lineTo(x-r,yt-r*1.4);q.lineTo(x+r,yt-r*1.4);q.closePath();q.clip();const y=yt+(1-k)*r*.3;if(cs)leMound(q,x,y,r*(.72+.26*k),r*.42*(.72+.26*k),r*.5*k,floor(26+60*k),cs);else{const R=r*(.72+.26*k),G2=q.createRadialGradient(x-R*.35,y-R*.4,1,x,y,R);G2.addColorStop(0,'#fffdf4');G2.addColorStop(.5,BATCH);G2.addColorStop(1,lkL(BATCH2,-.25));q.fillStyle=G2;q.beginPath();q.ellipse(x,y,R,R*.42,0,0,PI);q.quadraticCurveTo(x-R*.5,y-R*.62*k-R*.2,x,y-R*.62*k-R*.12);q.quadraticCurveTo(x+R*.5,y-R*.62*k-R*.2,x+R,y);q.fill()}q.restore()}
/* a slim level glass on the front of a tank (still part; the level is painted live by leLevel) */
function leGauge(q,x,y,h){q.fillStyle='#39454c';rr(x-4.4,y-1.6,8.8,h+3.2,4,q);q.fill();q.fillStyle='#10171b';rr(x-2.6,y,5.2,h,2.4,q);q.fill()}
function leLevel(x,y,h,k,c){k=clamp(k,0,1);if(k<.01)return;g.fillStyle=c;rr(x-2.2,y+h*(1-k),4.4,h*k,2);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-1.4,y+h*(1-k)+1,1,max(0,h*k-2))}
/* a hall with its roof taken off: back wall with windows, side walls, floor; leHallF() is the low front wall, drawn over the machines */
function leHallB(q,x0,y0,x1,y1,H,o){const w=x1-x0,W=o.wall,T0=o.top||lkL(W,.3);
 q.fillStyle=o.floor;q.fillRect(x0+2,y0-2,w-4,y1-y0);const k=q.createLinearGradient(x0,y0,x1,y1);k.addColorStop(0,'rgba(255,255,255,.18)');k.addColorStop(1,'rgba(0,0,0,.16)');q.fillStyle=k;q.fillRect(x0+2,y0-2,w-4,y1-y0);
 if(o.grid){q.strokeStyle=o.grid;q.lineWidth=1;q.beginPath();for(let x=x0+40;x<x1-8;x+=40){q.moveTo(x,y0);q.lineTo(x,y1)}for(let y=y0+36;y<y1-6;y+=36){q.moveTo(x0+4,y);q.lineTo(x1-4,y)}q.stroke()}
 const b=q.createLinearGradient(0,y0-H,0,y0);b.addColorStop(0,W);b.addColorStop(1,lkL(W,-.25));q.fillStyle=b;q.fillRect(x0,y0-H,w,H);q.fillStyle=T0;q.fillRect(x0,y0-H-4.5,w,5);
 for(let x=x0+16;x<x1-26;x+=36)lkWin(q,x,y0-H+3,24,H-7,o.lit);
 const s=q.createLinearGradient(0,y0,0,y0+12);s.addColorStop(0,'rgba(0,0,0,.28)');s.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=s;q.fillRect(x0+5,y0,w-10,12);const s2=q.createLinearGradient(x0+6,0,x0+26,0);s2.addColorStop(0,'rgba(0,0,0,.26)');s2.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=s2;q.fillRect(x0+6,y0,20,y1-y0-4);
 for(const x of[x0,x1-6]){q.fillStyle=lkL(W,x===x0?.05:-.3);q.fillRect(x,y0-H,6,y1-y0+H);q.fillStyle=T0;q.fillRect(x,y0-H-4.5,6,y1-y0+H-10)}}
function leHallF(q,x0,y1,x1,h,o){const w=x1-x0,k=q.createLinearGradient(x0,0,x1,0);k.addColorStop(0,lkL(o.wall,.12));k.addColorStop(.6,o.wall);k.addColorStop(1,lkL(o.wall,-.25));q.fillStyle=k;q.fillRect(x0,y1-h,w,h);q.fillStyle=lkL(o.wall,.45);q.fillRect(x0,y1-h-4,w,4.5);q.fillStyle='rgba(20,30,34,.3)';q.fillRect(x0,y1-3,w,3);if(o.ac){q.fillStyle=o.ac;q.fillRect(x0,y1-h+2.5,w,2.4)}}

/* ===== eras 6–8: the recycling plant ===== */
/* the floor of the yard: a concrete slab with a drive-in lane and low push walls round the bay (era 9 on: a clean pad for the transformers) */
var LEOK;/* the floor may be baked while the files are still loading (a save): the old floor then, and once more at the end of this file */
function leYardFloor(f){if(!LEOK||!B_('h2')||mbSt('dri')==='gone')return false;const Y=P4G.yard,el=era()>=9,w=Y.x1-Y.x0;
 if(el){f.fillStyle='rgba(255,255,255,.6)';SK.rr(f,Y.x0,Y.y0+10,w,Y.y1-Y.y0-20,12);f.fill();return true}
 const r=seeded(6177);f.fillStyle='#8b8d88';f.fillRect(WX0+8,P4G.rail-30,-1392-WX0,62);f.fillStyle='#979993';SK.rr(f,Y.x0,Y.y0+44,w,Y.y1-Y.y0-46,4);f.fill();
 f.strokeStyle='rgba(60,62,58,.35)';f.lineWidth=1;for(let x=Y.x0+62;x<Y.x1;x+=62){f.beginPath();f.moveTo(x,Y.y0+46);f.lineTo(x,Y.y1-4);f.stroke()}for(let i=0;i<60;i++){f.fillStyle=`rgba(60,62,55,${.05+.07*r()})`;SK.circ(f,Y.x0+r()*w,Y.y0+50+r()*150,2+r()*9);f.fill()}
 /* tyre marks and the lane's edge */
 f.strokeStyle='rgba(40,42,40,.22)';f.lineWidth=5;for(const o of[-11,11]){f.beginPath();f.moveTo(WX0+10,P4G.rail+o);f.lineTo(-1440,P4G.rail+o);f.stroke()}
 f.fillStyle='rgba(245,245,235,.7)';for(let x=WX0+16;x<-1400;x+=30)f.fillRect(x,P4G.rail-29,16,2);
 /* push walls: concrete blocks on three sides, with a front face and a lit top */
 const blk=(x,y,bw,bd)=>{const H=11;f.fillStyle='#7f827c';f.fillRect(x,y+bd-H,bw,H);f.fillStyle='rgba(0,0,0,.2)';f.fillRect(x,y+bd-3,bw,3);f.fillStyle='#c9cbc4';f.fillRect(x,y-H,bw,bd);f.fillStyle='rgba(255,255,255,.4)';f.fillRect(x,y-H,bw,1.4);f.fillRect(x,y-H,1.4,bd)};
 for(let y=Y.y0+58;y<Y.y1-20;y+=26)blk(Y.x0,y,10,25);for(let x=Y.x0;x<Y.x1-70;x+=28)blk(x,Y.y1-14,27,10);
 for(let i=0;i<70;i++)leShard(f,Y.x0+20+r()*(w-30),Y.y0+54+r()*140,1.2+r()*1.6,r()*6,LEG[floor(r()*3)]);
 return true}
/* a bottle-bank lorry seen from the side, its cab to the west; tip 0–1 lifts the body round its tail */
function leLorry(x,y,tip,load){const wh=(q,a)=>{q.fillStyle='#17191b';circ(a,14,7.4,q);q.fill();q.fillStyle='#c3cacb';circ(a,14,3.4,q);q.fill();q.fillStyle='#5b6467';circ(a,14,1.4,q);q.fill()};
 lkPut(laS('lyC',-70,-40,72,26,q=>{q.fillStyle='rgba(8,8,10,.35)';q.beginPath();q.ellipse(2,20,66,6,0,0,TAU);q.fill();q.fillStyle='#2b2f33';q.fillRect(-56,5,116,7);q.fillStyle='#4a5156';q.fillRect(-56,5,116,2);
  /* cab */const k=q.createLinearGradient(0,-28,0,12);k.addColorStop(0,'#ffffff');k.addColorStop(.5,'#e9e6da');k.addColorStop(1,'#a9a89c');q.fillStyle=k;q.beginPath();q.moveTo(-63,12);q.lineTo(-63,-8);q.quadraticCurveTo(-61,-27,-54,-28);q.lineTo(-36,-28);q.lineTo(-36,12);q.closePath();q.fill();q.fillStyle='#fff';rr(-56,-33,20,6,3,q);q.fill();
  const v=q.createLinearGradient(0,-23,0,-8);v.addColorStop(0,'#bfe4ee');v.addColorStop(1,'#4d7f92');q.fillStyle=v;q.beginPath();q.moveTo(-60,-8);q.quadraticCurveTo(-59,-22,-54,-23);q.lineTo(-41,-23);q.lineTo(-41,-8);q.closePath();q.fill();q.fillStyle='#3f8f6a';q.fillRect(-63,-3,27,4);q.fillStyle='#ffe9a8';q.fillRect(-63.5,3,3,4);wh(q,-48);wh(q,28);wh(q,46)}),x,y);
 const lk=Math.round(clamp(load,0,1)*6);g.save();g.translate(x+58,y+5);g.rotate(tip*.62);g.translate(-58,-5);
 lkPut(laS('lyB'+lk,-40,-46,70,10,q=>{if(lk)leMound(q,14,-16,40,6,3+lk*1.7,30+lk*12,[0,1,2],1);const k=q.createLinearGradient(0,-19,0,5);k.addColorStop(0,'#5cb88a');k.addColorStop(.6,'#3f8f6a');k.addColorStop(1,'#265c44');q.fillStyle=k;q.beginPath();q.moveTo(-32,-19);q.lineTo(62,-19);q.lineTo(58,5);q.lineTo(-30,5);q.closePath();q.fill();q.fillStyle='#a3e0c0';q.fillRect(-33,-20.5,96,2.4);q.fillStyle='rgba(10,40,26,.35)';for(let a=-16;a<56;a+=15)q.fillRect(a,-17,2.4,21);
  q.fillStyle='#f3f6f2';circ(14,-7,6,q);q.fill();q.strokeStyle='#3f8f6a';q.lineWidth=1.8;q.beginPath();q.arc(14,-7,3.4,.6,5.4);q.stroke()}),0,0);g.restore();
 if(tip>.03){g.strokeStyle='#d5dbde';g.lineWidth=4;g.beginPath();g.moveTo(x+2,y+6);const a=tip*.62;g.lineTo(x+58-46*Math.cos(a),y+5-46*Math.sin(a));g.stroke()}}
/* a bottle bank: a round igloo with posting holes */
function leIgloo(q,x,y,c){q.fillStyle='rgba(10,12,12,.3)';q.beginPath();q.ellipse(x+3,y+9,15,6,0,0,TAU);q.fill();lkDome(q,x,y+7,13.5,40,lkL(c,.22),.42);q.fillStyle=lkL(c,.5);q.beginPath();q.ellipse(x,y-8,5.6,4.6,0,0,TAU);q.fill();q.fillStyle='#12181a';q.beginPath();q.ellipse(x,y-7.6,4.2,3.4,0,0,TAU);q.fill();q.fillStyle='rgba(255,255,255,.85)';rr(x-5,y+1,10,5,1.5,q);q.fill();q.fillStyle=lkL(c,-.35);circ(x,y-19,2.4,q);q.fill()}
const LELY=[106,152,198],LELZ=8;/* the three sorting lanes in the hall, and how high their belts are */
const leGate=i=>[P4G.hall.x0+62+floor(i/3)*28,LELY[i%3]];
const LEHS={wall:'#d3dcd4',ac:'#3f8f6a',floor:'#7d8784',grid:'rgba(30,40,38,.12)',lit:1};
function leHallArt(q,n,on){const h=P4G.hall,W2=h.x1-h.x0,sh=(x,y,w,d)=>{q.fillStyle='rgba(10,16,16,.28)';q.fillRect(x+5,y+3,w,d)};
 leHallB(q,h.x0,h.y0,h.x1,h.y1,11,Object.assign({},LEHS,{lit:on?1:0}));
 /* the feeder: along the south wall and up the west end */
 const lane=(x,y,w,d,c)=>{sh(x,y+LELZ,w,d);q.fillStyle='#48535a';q.fillRect(x,y+d-LELZ,w,LELZ+4);q.fillStyle='rgba(0,0,0,.35)';for(let a=x+8;a<x+w-4;a+=30)q.fillRect(a,y+d-LELZ+3,20,LELZ);q.fillStyle='#c3cbcc';q.fillRect(x,y-LELZ,w,d);q.fillStyle='#23292c';q.fillRect(x,y-LELZ+2,w,d-4);q.fillStyle='rgba(255,255,255,.1)';q.fillRect(x,y-LELZ+2,w,3);if(c){q.fillStyle=c;q.fillRect(x,y+d-LELZ+.5,w,2.4)}};
 lane(h.x0+12,LELY[0]-13,20,h.y1-28-LELY[0]+18);
 for(let k=0;k<3;k++){const y=LELY[k];/* reject trough in front of the lane */q.fillStyle='#1a2023';q.fillRect(h.x0+40,y+13,W2-50,9);q.fillStyle='#5d686c';q.fillRect(h.x0+40,y+21,W2-50,2.4);lane(h.x0+34,y-12,W2-42,23,LEG[k]);
  /* the end chute in the colour of the glass */const c=LEG[k];q.fillStyle=lkL(c,-.35);q.fillRect(h.x1-12,y-14,13,24);q.fillStyle=c;q.fillRect(h.x1-12,y-22,13,20);q.fillStyle=LEGL[k];q.fillRect(h.x1-12,y-22,13,2)}
 lane(h.x0+12,h.y1-28,W2-34,15);
 for(let i=0;i<27;i++){const[x,y]=leGate(i);if(i>=n){q.fillStyle='rgba(255,255,255,.14)';q.fillRect(x-5,y+12,10,3);continue}
  /* a sorting head: a white portal over the belt, its camera looks down */q.fillStyle='#5b666b';q.fillRect(x-7,y-20,2.6,18);q.fillRect(x+4.4,y-20,2.6,18);laBox(q,x-8,y-22,16,8,9,{r:2.5,p:['#ffffff','#dde3e2','#8c9896']});q.fillStyle='#20262a';rr(x-5,y-20.6,10,4,1.6,q);q.fill();q.fillStyle='#6ee7c8';q.fillRect(x-3.6,y-19.4,2,1.5)}
 leHallF(q,h.x0,h.y1,h.x1,9,LEHS)}
function leHall(sort){const h=P4G.hall,n=min(27,4+lv('elyz')),W2=h.x1-h.x0,L0=h.x0+34,L1=W2-46,on=sort>.01,v=RM?.35:.35+.055*lePhase('hall',on);if(!inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,230))return;
 lkPut(laS('rh'+n+(on?1:0),h.x0-4,h.y0-18,h.x1+8,h.y1+4,q=>leHallArt(q,n,on)),0,0);
 /* mixed glass on the feeder */
 for(let i=0;i<30;i++){const p=(v*1.6+i/30)%1,s=p*(W2-34+150),a=W2-34,x=s<a?h.x1-22-s:h.x0+22,y=s<a?h.y1-28.5:h.y1-28.5-(s-a);if(y<LELY[0]-18)continue;leShard(g,x+(hsh(i)-.5)*6,y+(hsh(i*3)-.5)*8,3.2,i,LEG[floor(hsh(i*1.7)*3)],i%2)}
 /* the lanes: wrong colours are blown off at one of the gates, the right colour runs on to its chute */
 for(let k=0;k<3;k++){const y=LELY[k]-LELZ,gt=floor((n-1-k)/3)+1;for(let i=0;i<26;i++){const p=(v+i/26+k*.13)%1,x=L0+p*L1,c=floor(hsh(i*2.9+k*7)*3),py=y+(hsh(i*4.7+k)-.5)*15;let dy=0;
   if(c!==k&&gt>0){const j=floor(hsh(i*6.1+k)*gt),gx=leGate(j*3+k)[0],d=(x-gx)/15;if(d>1)continue;if(d>0){dy=(y+25-py)*d*d;if(on){g.strokeStyle=`rgba(255,255,255,${.75*(1-d)})`;g.lineWidth=2.4;g.beginPath();g.moveTo(gx,y-9);g.lineTo(gx+4,y+10);g.stroke()}}}
   leShard(g,x,py+dy,3.3,i+k,LEG[c],1)}}
 /* light beams across the lanes */
 if(on){g.fillStyle=`rgba(225,250,255,${RM?.45:.35+.12*Math.sin(T*5)})`;g.beginPath();for(let i=0;i<n;i++){const[x,y]=leGate(i);g.moveTo(x-1.5,y-15);g.lineTo(x+1.5,y-15);g.lineTo(x+6,y+2);g.lineTo(x-6,y+2)}g.fill()}}
function leRecycle(){if(!B_('h2')||mbSt('dri')==='gone')return;const P_=P4G,D=S.dri,e=era(),mb=mbOn('dri'),on=!mb&&DRI.rate>.01,sort=mb?0:clamp(+DRI.h2run||0,0,1),wk=on?clamp(DRI.rate/max(.01,shaftCap()),.15,1):0;
 leHall(sort);
 /* yard: the pile, the lorry, the bottle banks and the feeder belt */
 if(inView(-1430,390,250)){const k=clamp(D.pel/pelCap(),0,1),kl=k<.01?0:Math.ceil(k*12)/12,p=P_.pile;
  lkPut(laS('ry'+kl,-1590,330,-1256,500,q=>{leIgloo(q,-1330,470,LEG[0]);leIgloo(q,-1302,474,LEG[1]);leIgloo(q,-1274,470,'#e8efee');if(kl)leMound(q,p.x-22,p.y+12,34+78*Math.sqrt(kl),20+34*Math.sqrt(kl),6+26*kl,floor(120+620*kl),[0,1,2],1)}),0,0);
  const full=D.pel>=pelCap()-1,c=mb||RM?0:DRI.trainT%10,X0=-1462,W0=WX0-90;let x=X0,tip=0,load=1;
  if(!mb){if(full||RM){load=1}else if(c<2.2){x=lerp(W0,X0,ease(c/2.2))}else if(c<7){tip=ease(clamp((c-2.2)/1.4,0,1))*(1-ease(clamp((c-6)/1,0,1)));load=1-clamp((c-3)/2.6,0,1)}else{load=0;x=lerp(X0,W0,ease(clamp((c-7.2)/2.4,0,1)))}
   g.save();g.beginPath();g.rect(WX0+6,P_.rail-80,420,120);g.clip();leLorry(x,P_.rail,tip,load);g.restore();
   if(tip>.6&&load>.03&&load<1)for(let i=0;i<16;i++){const f=(T*1.7+i/16)%1,c2=i%3,px=x+60+f*12+(hsh(i)-.5)*18,py=lerp(P_.rail,p.y-16,f*f);g.save();g.translate(px,py);g.rotate(i+T*5);g.fillStyle=LEGD[c2];rr(-4.5,-2,7,4,1.4);g.fill();g.fillStyle=LEGL[c2];g.fillRect(-4,-1.5,8,1.4);g.restore()}}
  leBelt([-1289,392],[-1289,250],13,leItems(sort>0?.8:.2,-1,0,['bank',sort>0]));
  lkPut(laS('rhp'+(k>.02?1:0),-1312,366,-1266,424,q=>{laBox(q,-1307,386,36,34,16,{r:3,p:['#aab4b6','#7e8a8d','#3a4346']});q.fillStyle='#20262a';rr(-1303,373,28,26,2,q);q.fill();if(k>.02)leMound(q,-1289,390,12,7,7,24,[0,1,2])}),0,0)}
 /* bunkers and covered bays for the sorted glass */
 const fk=clamp(D.h2/max(1e-6,h2Cap()),0,1),kb=Math.ceil(fk*10)/10,nt=nTank();
 if(inView(-1170,180,150)){leBelts([[-1250,120],[-1196,120]],11,sort>0?.7:0,0);if(nt>1)leBelts([[-1250,204],[-1196,204]],11,sort>0?.7:0,2);
  P_.tank.slice(0,nt).forEach((t,i)=>{const H=34,yt=leTop(t.y,t.r,H);lkPut(laS('rb'+i+kb,t.x-34,yt-34,t.x+34,t.y+32,q=>{leCan(q,t.x,t.y,t.r,H,'#aab5b2',{bands:[[4,5,LEG[i?2:0],.6],[44,5,'#d9e0dd',1]]});leMouth(q,t.x,yt,t.r-3,kb,[i?2:0]);leGauge(q,t.x,yt+15,26)}),0,0);leLevel(t.x,yt+15,26,fk,i?'#d3ebe8':'#6fc795')});
  if(lv('h2st')>=3){const c=P_.cav;lkPut(laS('rc'+kb,c.x-6,c.y-26,c.x+c.w+8,c.y+c.h+6,q=>{const y1=c.y+c.h;q.fillStyle='#59625f';q.fillRect(c.x,c.y-2,c.w,c.h);for(let i=0;i<3;i++){const x=c.x+3+i*36.5;q.fillStyle='#3a4245';q.fillRect(x,c.y,33,c.h-3);if(kb>.02)leMound(q,x+16.5,y1-11,7+8.5*kb,4+4*kb,5+14*kb,floor(20+44*kb),[i])}
    for(let i=0;i<4;i++){const x=c.x-2+i*36.8;q.fillStyle='#8d9490';q.fillRect(x,c.y-6,5,c.h+6);q.fillStyle='#d5d9d3';q.fillRect(x,c.y-6,5,c.h-6)}
    /* the green roof over the back half */const k=q.createLinearGradient(0,c.y-22,0,c.y+2);k.addColorStop(0,'#7cc7a0');k.addColorStop(1,'#3f8f6a');q.fillStyle=k;q.fillRect(c.x-5,c.y-22,c.w+10,23);q.fillStyle='rgba(255,255,255,.25)';for(let x=c.x;x<c.x+c.w;x+=8)q.fillRect(x,c.y-22,1.2,23);q.fillStyle='rgba(0,0,0,.3)';q.fillRect(c.x-5,c.y+1,c.w+10,2.4)}),0,0)}}
 leBelts([[-1138,nt>1?194:120],[-974,nt>1?204:190]],12,wk,-1);
 /* crusher and washer: glass drops between two rollers, then tumbles through a turning wash drum over a water trough */
 const s=P_.shaft;if(inView(s.x,s.y,140)){const dy=s.y-22;leBelts([[s.x-26,s.y+40],[P_.bin.x+12,P_.bin.y-14]],11,wk,2);
  lkTall(s.y+46,[s.x-62,s.y-78,s.x+62,s.y+50],()=>{lkPut(laS('rw',s.x-66,s.y-84,s.x+70,s.y+54,q=>{
    /* the trough with its frame */laBox(q,s.x-50,s.y+6,104,40,20,{r:4,p:['#c9d5d8','#93a5ab','#455358']});const w=q.createLinearGradient(0,s.y-10,0,s.y+18);w.addColorStop(0,'#5a94a5');w.addColorStop(1,'#a9dce6');q.fillStyle=w;rr(s.x-44,s.y-9,92,28,4,q);q.fill();
    q.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<22;i++){circ(s.x-40+hsh(i)*84,s.y+8+hsh(i*3)*9,1+hsh(i*7)*2.4,q);q.fill()}
    /* the drum lying on its rollers */const k=q.createLinearGradient(0,dy-26,0,dy+26);k.addColorStop(0,'#eef4f5');k.addColorStop(.35,'#b9c8cd');k.addColorStop(1,'#51646c');q.fillStyle=k;q.beginPath();q.ellipse(s.x-38,dy,8,26,0,PI/2,PI*1.5);q.lineTo(s.x+44,dy-26);q.ellipse(s.x+44,dy,8,26,0,-PI/2,PI/2);q.closePath();q.fill();q.fillStyle='#39484f';q.beginPath();q.ellipse(s.x+44,dy,8,26,0,0,TAU);q.fill();q.fillStyle='#1d282d';q.beginPath();q.ellipse(s.x+44.5,dy,5.6,21,0,0,TAU);q.fill();
    for(const a of[-26,28]){const b=q.createLinearGradient(0,dy-28,0,dy+28);b.addColorStop(0,'#ffe29a');b.addColorStop(.4,'#e0a93a');b.addColorStop(1,'#7a5512');q.fillStyle=b;rr(s.x+a-4,dy-28,8,56,3,q);q.fill()}
    /* the crusher box with its hopper, at the inlet */laBox(q,s.x-62,s.y-18,34,34,44,{r:3,p:['#f3c65e','#dba23a','#7a5416']});q.fillStyle='#1d2225';rr(s.x-58,s.y-58,26,24,2,q);q.fill();q.fillStyle='#22282b';rr(s.x-58,s.y-22,26,16,2,q);q.fill();
    /* spray pipe over the drum */lkPipe(q,[[s.x-24,dy-32],[s.x+50,dy-32],[s.x+58,dy-32],[s.x+58,s.y+40]],5,'#5f9fc4')}),0,0);
   const w0=RM?.4:lePhase('drum',on)*1.2;/* holes that pass over the drum as it turns, glass seen through them */
   for(let j=0;j<6;j++){const a=((w0+j/6*PI)%PI),y=dy-Math.cos(a)*23,h=Math.max(.6,3*Math.sin(a));for(let i=0;i<7;i++){const x=s.x-17+i*6.2+(j%2)*3;if(x>s.x+22)continue;g.fillStyle=(i+j)%3?'#2f4047':LEG[(i+j)%2?2:0];g.fillRect(x,y-h/2,3.8,h)}}
   for(const d of[-1,1]){const x=s.x-45+d*6.4,a=w0*4*d;g.fillStyle='#aab3b8';circ(x,s.y-14,5.6);g.fill();g.strokeStyle='#4c565c';g.lineWidth=1.5;g.beginPath();for(let i=0;i<3;i++){const b=a+i*TAU/3;g.moveTo(x,s.y-14);g.lineTo(x+Math.cos(b)*5,s.y-14+Math.sin(b)*5)}g.stroke()}
   if(on){for(let i=0;i<6;i++)leShard(g,s.x-45+(hsh(i)-.5)*16,lerp(s.y-70,s.y-44,RM?.5:(T*1.5+i/6)%1),3,i+T,LEG[i%3],1);if(!RM){g.strokeStyle='rgba(220,244,250,.6)';g.lineWidth=1.1;g.beginPath();for(let i=0;i<7;i++){const x=s.x-14+i*9;g.moveTo(x,dy-30);g.lineTo(x+(i%2?2:-2),dy-24)}g.stroke()}
    for(let i=0;i<8;i++){const f=RM?.5:(T*.6+i/8)%1;leShard(g,s.x-40+f*80,s.y+3+2*Math.sin(f*20+i),2.8,i+T,LEG[2],1)}}})}
 /* water cleaner: a slim blue-and-white column */
 const st=P_.stack;SK.pipe(g,[[s.x+58,s.y+32],[st.x-30,s.y+32],[st.x-30,st.y+12],[st.x-6,st.y+12]],5,'#5f9fc4',T,{flow:on?'#d9f2fb':null,speed:22});
 if(inView(st.x,st.y-30,90))lkTall(st.y+14,[st.x-18,st.y-74,st.x+18,st.y+12],()=>lkPut(laS('rs',st.x-24,st.y-88,st.x+24,st.y+20,q=>{leCan(q,st.x,st.y,16,62,'#dfeaf0',{bands:[[10,7,'#3f86b0',.8],[44,7,'#3f86b0',.8],[78,7,'#3f86b0',.8]],dome:18});leGauge(q,st.x,st.y-42,30);q.fillStyle='#8fd0ea';rr(st.x-2.2,st.y-34,4.4,22,2,q);q.fill()}),0,0));
 /* clean cullet silo and the belts to the furnace */
 const b=P_.bin,bk=clamp(D.bin/binCap(),0,1),bq=Math.ceil(bk*10)/10;
 if(e===6)leBelts(P_.gal,12,clamp(DRI.beltOut/max(.01,driBelt()),0,1),2);else if(B_('esf'))leBelts(P_.feed,12,e===7?clamp(ESF.rate/max(.01,esfRate()),0,1):0,2);
 if(inView(b.x,b.y,120)){const H=44,yt=leTop(b.y,b.r,H);lkTall(b.y+12,[b.x-30,yt-14,b.x+30,b.y+14],()=>{lkPut(laS('rn'+bq,b.x-34,yt-34,b.x+34,b.y+30,q=>{leCan(q,b.x,b.y,b.r,H,'#b4c6ba',{bands:[[4,6,'#3f8f6a',.6],[60,5,'#dfe9e2',1]]});leMouth(q,b.x,yt,b.r-3,bq,[2,2,0]);leGauge(q,b.x,yt+15,34)}),0,0);leLevel(b.x,yt+15,34,bk,'#d3ebe8')})}
 if(e===9)leWaterPipes();
 if(mb){const h=P_.hall;mbVeil(h.x0-10,h.y0-14,-790,P_.yard.y1+8,-1180,330)}}
/* hydrogen down to the melter and its water back */
function leWaterPipes(){if(!B_('pls')||mbSt('pls')==='gone')return;const h=P4G.hall,f=era()===9&&PLS.rate>.01;SK.pipe(g,[[-1222,262],[-1222,276],[-1600,276],[-1600,1604]],5,'#cfd8e3',T,{flow:f?'#4fd8ff':null,speed:26});SK.pipe(g,[[-1607,1580],[-1607,284],[-1596,284],[-1596,240],[h.x0,240]],4,'#8fc0ea',T,{flow:f?'#ffffff':null,speed:22})}

/* ===== era 9 on: the same plot rebuilt as an electrolyser ===== */
const LEW={wall:'#eef2f4',top:'#ffffff',floor:'#d3dde2',grid:'rgba(90,120,140,.14)'};/* the white halls of 2024 and later */
const LEWA=['#e6fbff','#8fdcf2','#3f9fc6'];/* clear water behind glass */
function leElectro(){const P_=P4G,D=S.dri,h=P_.hall,n=min(27,4+lv('elyz')),mb=mbOn('dri'),hr=mb?0:DRI.h2run,W2=h.x1-h.x0,on=hr>.05,s=P_.shaft,st=P_.stack,b=P_.bin,Y=P_.yard,at=i=>[h.x0+22+(i%9)*34,h.y0+34+floor(i/9)*58];
 if(inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,260)){laHC('eh'+n,h.x0-4,h.y0-18,h.x1+4,h.y1+4,on?1:0,(q,v)=>{leHallB(q,h.x0,h.y0,h.x1,h.y1,11,Object.assign({lit:v},LEW));
   for(let r=0;r<3;r++){const y=h.y0+34+r*58;/* a skid with the water main along each row */q.fillStyle='rgba(60,90,110,.22)';rr(h.x0+18,y+20,W2-30,12,4,q);q.fill();lkPipe(q,[[h.x0+14,y+29],[h.x1-14,y+29]],4.4,'#8fc0ea')}
   for(let i=0;i<27;i++){const[x,y]=at(i);if(i>=n){q.fillStyle='rgba(255,255,255,.55)';rr(x,y+8,26,16,3,q);q.fill();continue}
    /* a stack: many thin cells pressed between two end plates, a gas drum on top */
    laBox(q,x-1,y-2,28,26,18,{r:3});for(let k=0;k<7;k++){q.fillStyle=k%2?'#2f7fa3':v?'#8fe6ff':'#7fb3c6';q.fillRect(x+3+k*3,y+8,2.4,12)}q.fillStyle='#8d99a6';q.fillRect(x-1,y+6,3,16);q.fillRect(x+24,y+6,3,16);
    const c=q.createLinearGradient(0,y-20,0,y-9);c.addColorStop(0,'#ffffff');c.addColorStop(1,'#8fa3b2');q.fillStyle=c;rr(x+2,y-20,22,10,5,q);q.fill();laLamp(q,x+21,y-1,1.7,FPAL.g,v)}
   leHallF(q,h.x0,h.y1,h.x1,9,{wall:'#eef2f4',ac:FPAL.c})});
  if(on&&!RM){g.fillStyle='rgba(225,250,255,.9)';g.beginPath();for(let i=0;i<n;i++){const[x,y]=at(i),f=(T*.8+hsh(i))%1,X=x+5+16*hsh(i*3+floor(T*.8+hsh(i)));g.moveTo(X+1.3,y+19-f*11);g.arc(X,y+19-f*11,1.3,0,TAU)}g.fill()}}
 /* water in, hydrogen out: tanks, compressor, underground store */
 SK.pipe(g,[[s.x-s.R+4,s.y+20],[-1000,s.y+20],[-1000,278],[-1240,278],[-1240,238],[h.x1,238]],4,'#8fc0ea',T,{flow:on?'#ffffff':null,speed:20});
 SK.pipe(g,[[h.x1,140],[-1208,140],[-1208,262]],5,'#cfd8e3',T,{flow:on?'#4fd8ff':null,speed:24});
 if(inView(-1170,170,140)){const fk=clamp(D.h2/max(1e-6,h2Cap()),0,1);P_.tank.slice(0,nTank()).forEach((t,i)=>{/* a ball tank on four legs */lkPut(laS('et'+i,t.x-36,t.y-50,t.x+36,t.y+34,q=>{q.fillStyle='rgba(44,58,74,.28)';q.beginPath();q.ellipse(t.x,t.y+20,27,9,0,0,TAU);q.fill();for(const a of[-20,-8,8,20]){q.fillStyle='#8d99a6';q.fillRect(t.x+a-1.8,t.y-2,3.6,24+(Math.abs(a)<10?3:-1))}mzBall(q,t.x,t.y-12,28,MZW);q.save();circ(t.x,t.y-12,28,q);q.clip();q.fillStyle=rgba(FPAL.c,.85);q.beginPath();q.ellipse(t.x,t.y-12,29,9,0,0,PI);q.ellipse(t.x,t.y-15.5,29,9,0,PI,0,true);q.fill();q.restore();q.font=`800 11px ${FONT}`;q.textAlign='center';q.fillStyle='#3b5064';q.fillText('H₂',t.x,t.y-18);leGauge(q,t.x,t.y+1.5,11);lkStairs(q,t.x+19,t.y+22,7,34,6)}),0,0);leLevel(t.x,t.y+1.5,11,fk,FPAL.c)});
  if(lv('h2st')>=3){const c=P_.cav;lkPut(laS('ec',c.x-4,c.y-14,c.x+c.w+6,c.y+c.h+6,q=>{/* the hatch over the underground store */laBox(q,c.x,c.y+2,c.w,c.h-2,9,{r:7,ac:FPAL.c});q.fillStyle='#5b6b79';rr(c.x+8,c.y+2,c.w-40,14,6,q);q.fill();q.fillStyle='#1f2d37';rr(c.x+10,c.y+4,c.w-44,10,5,q);q.fill();mzCyl(q,c.x+c.w-16,c.y+18,10,8,MZW,.42);mzDome(q,c.x+c.w-16,c.y+10,9,8,MZW,1)}),0,0);g.fillStyle=FPAL.c;rr(c.x+11.5,c.y+5.5,max(5,(c.w-47)*fk),7,3.5);if(fk>.01)g.fill()}}
 /* pure-water tank with a big window */
 if(inView(s.x,s.y,140))lkTall(s.y+40,[s.x-50,s.y-66,s.x+50,s.y+44],()=>{lkPut(laS('ew',s.x-60,s.y-84,s.x+60,s.y+56,q=>{leCan(q,s.x,s.y,50,62,'#eef2f5',{bands:[[5,7,'#4fa9d8',.8],[88,6,'#4fa9d8',.8]],dome:26,top:'#ffffff'});q.fillStyle='#cfd8e0';rr(s.x-5,s.y-66,10,6,2,q);q.fill();laGl(q,s.x-25,s.y-10,50,32,9,LEWA,.86);lkStairs(q,s.x+36,s.y+34,9,84,11)}),0,0);if(on)laBub(s.x-20,s.y+20,40,24,6,.35,5,'#ffffff')});
 /* cooler and compressor */
 const fan=(k,x,y,w)=>{lkPut(laS('ef'+k,x-w/2-4,y-52,x+w/2+4,y+28,q=>{laBox(q,x-w/2,y-22,w,46,36,{r:7,ac:'#4fa9d8'});laFanP(q,x-(k?10:0),y+1,14);if(k){lkCyl(q,x+18,y+12,7,34,'#dfe6ec',{dome:9});q.fillStyle=FPAL.c;q.fillRect(x+11,y+2,14,2.4)}}),0,0);laFan(x-(k?10:0),y+1,14,on?8:0)};
 fan(0,st.x,st.y,46);SK.pipe(g,[[-1222,262],[-1222,300],[b.x,300],[b.x,b.y-26]],4,'#cfd8e3',T,{flow:on?'#4fd8ff':null,speed:22});fan(1,b.x,b.y,60);
 /* power yard: transformers where the lorries used to tip */
 if(inView((Y.x0+Y.x1)/2,400,220))laHC('ep',WX0+6,Y.y0-6,Y.x1+6,Y.y1,on?1:0,(q,v)=>{laBox(q,WX0+12,P4G.rail-14,Y.x1-WX0-14,30,7,{r:5,seam:9});for(let i=0;i<4;i++){const x=Y.x0+20+i*72,y=Y.y0+70;lkPipe(q,[[x+30,y+30],[x+30,P4G.rail+14]],6,'#c9d3db');laBox(q,x,y+22,60,54,40,{r:6});q.fillStyle='#8d99a6';for(let k=0;k<9;k++)rr(x+5+k*5.7,y+42,3.6,28,1.4,q),q.fill();q.fillStyle='rgba(255,255,255,.7)';for(let k=0;k<9;k++)q.fillRect(x+5+k*5.7,y+42,1.2,28);for(const d of[14,30,46]){mzCyl(q,x+d,y+2,3.6,13,['#ffffff','#c9b8a6','#7a5a44'],.4);q.fillStyle='#c98a4a';circ(x+d,y-12,2.4,q);q.fill()}laLamp(q,x+53,y+33+4,2,FPAL.c,v)}});
 leWaterPipes();if(mb)mbVeil(h.x0-10,h.y0-14,-790,Y.y1+8,-1180,330)}
{const D0=drawDRI;drawDRI=function(){if(!B_('h2')||mbSt('dri')==='gone')return D0();const e=era();if(e>=10||e===9&&!mbOn('dri'))leElectro();else leRecycle()}}

/* ===== era 7: the batch & cullet preheater ===== */
const LEPX=i=>ESFG.x0+(i+.5)*(ESFG.x1-ESFG.x0)/6,LEPY=768,LEPD=50;/* six windows in the front of the housing: middle x, top and height */
function lePreArt(q,np,hot){const E=ESFG,W2=E.x1-E.x0,yb=E.y1+4;
 /* the clad housing: insulated panels, a red-brown foot rail, a walkway on the roof */
 laBox(q,E.x0,E.y0,W2,E.y1-E.y0+4,64,{r:9,p:['#f1f3f0','#cdd3d0','#6f7a78']});q.strokeStyle='rgba(70,84,84,.2)';q.lineWidth=1.2;q.beginPath();for(let x=E.x0+14;x<E.x1-6;x+=14){q.moveTo(x,E.y0-60);q.lineTo(x,yb-66)}q.stroke();q.fillStyle='#b5603c';q.fillRect(E.x0+4,yb-7,W2-8,4);
 lkGrate(q,E.x0+20,E.y0-22,W2-40,18,'#59656a');lkRail(q,E.x0+20,E.y0-4,E.x1-20,E.y0-4,0,'#e0a93a');
 /* windows onto the plates: warm gas goes up between them, the batch sinks past */
 for(let i=0;i<6;i++){const x0=LEPX(i)-25,w=50/np;q.fillStyle='#59656a';rr(x0-6,LEPY-6,62,LEPD+12,6,q);q.fill();q.fillStyle='rgba(255,255,255,.4)';q.fillRect(x0-2,LEPY-6,54,1.4);q.fillStyle='#241d1a';rr(x0-1,LEPY-1,52,LEPD+2,3,q);q.fill();
  for(let k=0;k<np;k++){const x=x0+k*w;if(k%2){const c=q.createLinearGradient(0,LEPY+LEPD,0,LEPY);c.addColorStop(0,hot?'#ffa24a':'#40332c');c.addColorStop(1,hot?'#8a3d1c':'#33291f');q.fillStyle=c;q.fillRect(x+.8,LEPY,w-1.6,LEPD)}
   else{const c=q.createLinearGradient(0,LEPY,0,LEPY+LEPD);c.addColorStop(0,BATCH2);c.addColorStop(1,hot?'#d8925a':lkL(BATCH2,-.2));q.fillStyle=c;q.fillRect(x+.8,LEPY,w-1.6,LEPD);for(let j=0;j<9;j++)leShard(q,x+w*(.25+.5*hsh(j+k)),LEPY+4+hsh(j*3+k+i)*(LEPD-8),2,j,j%3?BATCH:LEG[2])}q.fillStyle='#e3e8e7';q.fillRect(x-.8,LEPY,1.6,LEPD)}
  q.fillStyle='rgba(255,255,255,.16)';q.beginPath();q.moveTo(x0+6,LEPY);q.lineTo(x0+18,LEPY);q.lineTo(x0+4,LEPY+LEPD);q.lineTo(x0-1,LEPY+LEPD);q.lineTo(x0-1,LEPY+24);q.fill()}
 /* the outlet box at the east end, with its chute */
 laBox(q,E.x1-4,E.cy-22,32,30,30,{r:4,p:['#d7dddb','#a8b0af','#4c5554']});q.fillStyle='#2b2522';rr(E.x1+3,E.cy-18,19,16,3,q);q.fill();if(hot){q.fillStyle='#c98a5a';rr(E.x1+5,E.cy-14,15,10,3,q);q.fill()}
 /* the dust sieve at the west end: a duct from the housing, a round sieve on a cone, a sack */
 const s=E.slag;lkPipe(q,[[s.x,s.y-30],[E.x0+8,s.y-30]],11,'#c9cfcf');lkCone(q,s.x,s.y+14,7,22,22,'#aab3b2',{k:.44});lkCyl(q,s.x,s.y,23,28,'#d5dad8',{k:.44,bands:[[6,5,'#b5603c',.6]],dome:12});laBox(q,s.x-15,s.y+18,30,24,20,{r:8,p:['#fbf8ee','#e6dcc2','#95876a']});q.fillStyle='#b5603c';q.fillRect(s.x-6,s.y+27,12,2.4)}
function lePreDuct(q){const E=ESFG,y=E.trafo.y+14,x0=E.trafo.x0-14,x1=E.trafo.x1+72;for(let x=x0+16;x<x1;x+=62){q.fillStyle='#525c5e';q.fillRect(x,y,8,18)}
 lkPipe(q,[[x0,y],[x1,y]],25,'#cdd3d1');q.fillStyle='rgba(50,62,62,.3)';for(let x=x0+20;x<x1;x+=34)q.fillRect(x,y-12,2.4,24);
 lkCyl(q,x1+6,y+16,17,46,'#8f989a',{k:.44,open:'#20262a',bands:[[8,5,'#b5603c',.6]]});
 for(let i=0;i<3;i++){const x=LEFX(i);laBox(q,x-19,E.trafo.y+4,38,32,28,{r:5,p:['#f4f6f3','#d6dbd8','#7c8785']});laFanP(q,x,E.trafo.y+21,11)}}
const LEFX=i=>ESFG.trafo.x0+20+i*((ESFG.trafo.x1-ESFG.trafo.x0-40)/2);
function lePreheat(){if(!B_('esf')||mbSt('esf')==='gone')return;const E=ESFG,e7=era()===7,mb=mbOn('esf'),run=e7?ESF.heat:0,on=e7&&ESF.rate>.01,cx=(E.x0+E.x1)/2;if(!inView(cx-60,E.cy,340))return;
 const np=4+min(5,floor(lv('esfmw')/3)),k=clamp(S.dri.bin/binCap(),0,1),kb=Math.ceil(k*5)/5,H=50;
 /* hoppers behind the housing: batch in the middle, clean cullet on both sides */
 E.bins.forEach((x,j)=>{const b=j===1?1:kb;lkPut(laS('pb'+(j===1?'b':'')+b,-28,-78,28,24,q=>{leCan(q,0,0,21,H,'#c4ccc9',{bands:[[4,4,'#b5603c',.6]]});leMouth(q,0,leTop(0,21,H),18,b,j===1?null:[2,2,0])}),x,E.binY)});
 lkTall(E.y1+4,[E.slag.x-24,E.y0-64,E.x1+30,E.y1+4],()=>{laHC('ph'+np,E.slag.x-34,E.y0-76,E.x1+36,E.y1+10,run,(q,h)=>lePreArt(q,np,h));
  if(on&&!RM){for(let i=0;i<6;i++){const x0=LEPX(i)-25,w=50/np;for(let c=0;c<np;c++){const x=x0+c*w;if(c%2){const f=(T*.9+hsh(i*3+c))%1;g.fillStyle=`rgba(255,226,170,${.5*Math.sin(f*PI)})`;g.fillRect(x+1.4,LEPY+(LEPD-9)*(1-f),w-2.8,9)}else for(let j=0;j<3;j++){const f=(j/3+hsh(i+c*2)+T*.09)%1;leShard(g,x+w*(.3+.4*hsh(j+c)),LEPY+3+f*(LEPD-6),2.3,j,j%3?BATCH:LEGL[2])}}}
   const s=E.slag;g.fillStyle='rgba(240,232,212,.85)';for(let i=0;i<3;i++){circ(s.x+(hsh(i)-.5)*8,s.y+10+((T*1.3+i/3)%1)*12,1.7);g.fill()}}});
 lkTall(E.trafo.y+E.trafo.h+4,[E.trafo.x0-16,E.trafo.y-10,E.trafo.x1+96,E.trafo.y+36],()=>{lkPut(laS('pd',E.trafo.x0-30,E.trafo.y-26,E.trafo.x1+100,E.trafo.y+42,lePreDuct),0,0);for(let i=0;i<3;i++)laFan(LEFX(i),E.trafo.y+21,11,on?9:0)});
 if(mb)mbVeil(E.slag.x-30,E.binY-36,E.trafo.x1+98,E.trafo.y+E.trafo.h+8,cx,E.cy)}
drawESF=lePreheat;

/* ===== era 7: the oxy-fuel furnace, its wagons, charging and oxygen plant ===== */
const LE7=()=>era()===7&&ET()==='conv';
{const P0=SK2.convPt,T0=SK2.convTap,M=(x,y)=>era()===7&&x===F.x&&y===F.y;
 SK2.convPt=function(x,y,R,tl,s){return M(x,y)?(s>1?[x-84,y+18]:[x,y]):P0(x,y,R,tl,s)};SK2.convTap=function(x,y,R,tl){return M(x,y)?[x+122,y+8]:T0(x,y,R,tl)}}
/* the insulated batch wagon, from the side; it tips toward the hopper */
{const W0=SK2.torpedo;SK2.torpedo=function(q,x,y,L,k,t,o){if(era()!==7)return W0(q,x,y,L,k,t,o);const tl=o&&o.tilt||0,kk=Math.round(clamp(k,0,1)*6);
  lkPut(laS('wgC',-60,-14,60,20,c=>{c.fillStyle='rgba(8,8,10,.35)';c.beginPath();c.ellipse(3,14,56,5,0,0,TAU);c.fill();c.fillStyle='#2b3134';rr(-54,-1,108,8,2,c);c.fill();c.fillStyle='#5b666a';c.fillRect(-54,-1,108,2);for(const d of[-38,-22,22,38]){c.fillStyle='#15181a';circ(d,9,6,c);c.fill();c.fillStyle='#a3adb0';circ(d,9,2.6,c);c.fill()}}),x,y,q);
  q.save();q.translate(x+(tl?14:0),y-2-10*tl);if(tl)q.rotate(.3*tl);
  lkPut(laS('wgB'+kk,-58,-46,58,4,c=>{/* the open top with warm batch */c.fillStyle='#39423f';rr(-47,-39,94,20,6,c);c.fill();if(kk){const K=c.createRadialGradient(-14,-36,2,0,-30,48);K.addColorStop(0,'#fffaf0');K.addColorStop(.5,'#f0d3b0');K.addColorStop(1,'#a9713f');c.fillStyle=K;c.beginPath();c.ellipse(0,-27,42,7,0,0,PI);c.quadraticCurveTo(-20,-34-kk*1.6,0,-33-kk*1.6);c.quadraticCurveTo(22,-34-kk*1.6,42,-27);c.fill();for(let i=0;i<14+kk*3;i++)leShard(c,-34+hsh(i*3.3)*68,-33+hsh(i*5.7)*9-kk*.8,2.6,i,i%3?'#e2bb8d':LEGL[2],i%3===0)}
   const K=c.createLinearGradient(-54,0,54,0);K.addColorStop(0,'#ffffff');K.addColorStop(.6,'#d7ddda');K.addColorStop(1,'#87928f');c.fillStyle=K;c.beginPath();c.moveTo(-54,-26);c.lineTo(54,-26);c.lineTo(47,1);c.lineTo(-47,1);c.closePath();c.fill();c.fillStyle='rgba(0,0,0,.12)';c.fillRect(-47,-5,94,6);c.fillStyle='#fff';rr(-55,-28.5,110,3.4,1.6,c);c.fill();c.fillStyle='#b5603c';c.fillRect(-50,-9,100,3.4);c.fillStyle='rgba(70,84,84,.3)';for(let i=-42;i<48;i+=12)c.fillRect(i,-24,1.3,22);laLamp(c,40,-18,2,LEH,kk>0)}),0,0,q);
  q.restore()}}
{const TO=drawTorps;drawTorps=function(){if(era()!==7)return TO();G.torpPour=null;if(!inView(-200,700,900))return;
  for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),y=onA?POS.torpA:POS.torpB;if(!inView(t.x,y,90))continue;const pour=t.st==='pour'&&t.pouring;SK2.torpedo(g,t.x,y,130,t.load/max(1,torpCap()),T,{tilt:pour?.9:0});if(pour)G.torpPour=[t.x+62,y-12];
   if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:t.x-w/2,y:y-60,w,h:15,pr:0,ax:t.x,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.ui,800,'center',3)})}}
  const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow)batchFall(ESFG.x1+18,ESFG.cy-30,tc.x,POS.torpA-26,1)};
 /* the charging hopper stands still; a screw in a raised tube takes the batch up to the end of the furnace */
 const ST=drawHMStation;drawHMStation=function(){if(era()!==7)return ST();if(!usesHM()||!inView(POS.hmL.x,POS.hmL.y,200))return;const hp=POS.hmL,f=clamp(S.hm/hmCap(),0,1),c=F.ch,go=c&&c.hm>0&&c.t/c.dur>.3,ax=hp.x+8,ay=hp.y-12,bx=F.x-96,by=F.y+22,L=hyp(bx-ax,by-ay),an=Math.atan2(by-ay,bx-ax),fq=Math.ceil(f*8)/8;
  lkPut(laS('hs',min(ax,bx)-20,min(ay,by)-24,max(ax,bx)+20,max(ay,by)+24,q=>{for(const u of[.35,.75]){const x=lerp(ax,bx,u),y=lerp(ay,by,u);q.fillStyle='#59646a';q.fillRect(x-7,y,3,20);q.fillRect(x+4,y,3,20)}lkPipe(q,[[ax,ay],[bx,by]],19,'#cdd4d2');q.save();q.translate(ax,ay);q.rotate(an);q.fillStyle='#3a4346';rr(10,-6,L-24,10,4,q);q.fill();q.restore()}),0,0);
  g.save();g.translate(ax,ay);g.rotate(an);rr(11,-5,L-26,8,3.4);g.clip();if(go||f>.05){g.fillStyle='#e6c39a';g.fillRect(8,-4,L-16,7)}g.strokeStyle='#eef1f0';g.lineWidth=2.2;const o=RM||!go?0:(T*46)%11;g.beginPath();for(let i=-1;i<L/11+1;i++){g.moveTo(i*11+o,-6);g.lineTo(i*11+o+6,5)}g.stroke();g.restore();
  lkPut(laS('hh'+fq,hp.x-40,hp.y-58,hp.x+40,hp.y+30,q=>{laBox(q,hp.x-31,hp.y-22,62,47,20,{r:6,p:['#f7f8f5','#d5dbd8','#76817f']});q.fillStyle='#b5603c';q.fillRect(hp.x-30,hp.y+16,60,3.6);q.fillStyle='#2e3638';rr(hp.x-25,hp.y-37,50,36,5,q);q.fill();const s=q.createLinearGradient(0,hp.y-37,0,hp.y-20);s.addColorStop(0,'rgba(0,0,0,.5)');s.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=s;q.fillRect(hp.x-25,hp.y-37,50,17);
   if(fq){const r=.45+.55*fq,K=q.createRadialGradient(hp.x-9,hp.y-26-fq*8,2,hp.x,hp.y-14,26);K.addColorStop(0,'#fffaf0');K.addColorStop(.5,'#eccfa9');K.addColorStop(1,'#a87444');q.fillStyle=K;q.beginPath();q.ellipse(hp.x,hp.y-13,23*r,10*r,0,0,PI);q.quadraticCurveTo(hp.x-9*r,hp.y-20-18*fq,hp.x,hp.y-18-16*fq);q.quadraticCurveTo(hp.x+11*r,hp.y-20-15*fq,hp.x+23*r,hp.y-13);q.fill();for(let i=0;i<12;i++){const a=i*2.4,d=Math.sqrt(i/12)*r;leShard(q,hp.x+Math.cos(a)*18*d,hp.y-15-8*fq*(1-d)+Math.sin(a)*8*d,2.6,i,LEGL[2],1)}}}),0,0);
  const t=t_('RÅJERN')+' '+tf(S.hm)+'/'+Math.round(hmCap())+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;LBL.push({k:'hm',x:hp.x-w/2,y:hp.y+30,w,h:15,pr:1,ax:hp.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,F.waitHM>1.5?C.danger:C.ui,800,'center',3)})};
 const HP=drawHMPour;drawHMPour=function(){if(era()!==7)return HP();if(!usesHM())return;if(G.torpPour&&inView(POS.hmL.x,POS.hmL.y,220))batchFall(G.torpPour[0],G.torpPour[1],POS.hmL.x,POS.hmL.y-22,1.2);const c=F.ch;if(c&&c.hm>0&&c.t/c.dur>.3)batchFall(F.x-94,F.y+18,F.x-70,F.y+16,.7)};
 const CC=drawConvCharge;drawConvCharge=function(){if(era()!==7)return CC()};
 /* cullet: a box at the drop point and a belt straight into the furnace */
 const CH=drawCharge;drawCharge=function(){if(!LE7())return CH();const cx=POS.drop.x,cy=POS.drop.y;if(!inView(cx+150,cy,320))return;const k=clamp(S.chg/chgCap(),0,1),kb=Math.ceil(k*8)/8,c=F.ch,go=c&&c.s>0&&c.t/c.dur<.6;
  leBelt([cx+76,cy],[F.x-92,cy],19,leItems(go?1:k*.5,-1,4,['charge',go]));
  lkPut(laS('cb'+kb,cx+28,cy-56,cx+102,cy+32,q=>{laBox(q,cx+36,cy-24,58,50,20,{r:5,p:['#c3cccd','#8f9a9d','#3d474a']});q.fillStyle='#20272a';rr(cx+42,cy-39,46,38,4,q);q.fill();if(kb)leMound(q,cx+65,cy-14,12+10*kb,5+6*kb,4+14*kb,floor(16+60*kb),[0,1,2])}),0,0)}}
/* the furnace: a low brick tank in a steel frame, its crown cut open so the glass and the short, hot oxygen flames are seen.
   LEOB = the bath inside the rim */
const LEOB={x0:-75,x1:75,y0:-48,y1:30};
function leOxyArt(q,nb,hot){const x=F.x,y=F.y,B=LEOB,yb=y+84,H=42;
 /* the frame's foot, then the front wall of brick */
 q.fillStyle='rgba(8,8,10,.4)';rr(x-104,yb-6,212,12,5,q);q.fill();
 const k=q.createLinearGradient(x-98,0,x+98,0);k.addColorStop(0,'#efcf9f');k.addColorStop(.55,'#cfa673');k.addColorStop(1,'#8a6239');q.fillStyle=k;q.fillRect(x-98,yb-H,196,H-4);
 q.strokeStyle='rgba(104,64,34,.4)';q.lineWidth=.9;q.beginPath();for(let j=0;j<5;j++){const yy=yb-H+j*8;q.moveTo(x-98,yy);q.lineTo(x+98,yy);for(let i=0;i<13;i++){const a=x-94+i*16+(j%2)*8;if(a>x+97)continue;q.moveTo(a,yy);q.lineTo(a,yy+8)}}q.stroke();
 if(hot){const w=q.createLinearGradient(0,yb-H,0,yb-H+18);w.addColorStop(0,'rgba(255,170,80,.35)');w.addColorStop(1,'rgba(255,150,60,0)');q.fillStyle=w;q.fillRect(x-98,yb-H,196,18)}
 /* the rim: refractory blocks seen from above, open in the middle */
 const t=q.createLinearGradient(x-100,y-100,x+90,y+42);t.addColorStop(0,'#fbe9cb');t.addColorStop(1,'#c79c6c');q.fillStyle=t;rr(x-100,y-100,200,142,8,q);q.fill();q.strokeStyle='rgba(120,80,46,.35)';q.lineWidth=1;q.beginPath();for(let a=x-84;a<x+90;a+=22){q.moveTo(a,y-100);q.lineTo(a,y-76);q.moveTo(a,y+B.y1);q.lineTo(a,y+42)}for(let a=y-80;a<y+30;a+=20){q.moveTo(x-100,a);q.lineTo(x+B.x0,a);q.moveTo(x+B.x1,a);q.lineTo(x+100,a)}q.stroke();q.fillStyle='rgba(255,255,255,.55)';q.fillRect(x-94,y-100,188,1.5);
 /* the inside: the far wall glows, the near wall hides nothing */
 q.fillStyle='#2a1710';rr(x+B.x0-3,y-80,B.x1-B.x0+6,B.y1+83,7,q);q.fill();const w=q.createLinearGradient(0,y-78,0,y+B.y0);w.addColorStop(0,hot?'#c9602a':'#6b4a36');w.addColorStop(1,hot?'#ffc06a':'#54392a');q.fillStyle=w;q.fillRect(x+B.x0,y-77,B.x1-B.x0,B.y0+77);q.strokeStyle=hot?'rgba(120,44,12,.4)':'rgba(20,10,6,.4)';q.beginPath();for(let j=0;j<3;j++){q.moveTo(x+B.x0,y-70+j*9);q.lineTo(x+B.x1,y-70+j*9)}q.stroke();
 q.fillStyle=hot?'#a8501f':'#3a2a20';q.fillRect(x+B.x0,y+B.y0,B.x1-B.x0,B.y1-B.y0);
 /* steel buckstays with tie bars */
 for(const d of[-92,-46,0,46,92]){const c=q.createLinearGradient(x+d-5,0,x+d+5,0);c.addColorStop(0,'#aab6ba');c.addColorStop(.4,'#7c898e');c.addColorStop(1,'#39454a');q.fillStyle=c;q.fillRect(x+d-4.5,yb-H-10,9,H+8);q.fillStyle='#c3cccf';q.fillRect(x+d-4.5,yb-H-12,9,3)}
 lkPipe(q,[[x-100,yb-H-3],[x+100,yb-H-3]],5,'#6d7a80');
 /* spout to the east, charging door to the west */
 laBox(q,x+94,y-4,36,30,16,{r:4,p:['#c3ccce','#8b979b','#39454a']});q.fillStyle='#4a3226';q.fillRect(x+76,y-1,54,13);q.fillStyle='#f0d3a6';q.fillRect(x+94,y-3.5,36,2.4);laBox(q,x-114,y+4,20,44,24,{r:3,p:['#c3ccce','#8b979b','#39454a']});q.fillStyle='#221c1a';q.fillRect(x-111,y+10,14,22);
 /* burner blocks on the near side, with gas (yellow) and oxygen (blue); the far ones hang on the back rim */
 for(let i=0;i<8;i++){const up=i%2===0,bx=x-56+i*16,by=up?y-90:yb-22;if(i>=nb){q.fillStyle='rgba(70,44,28,.55)';circ(bx,by,3.2,q);q.fill();continue}
  if(up){laBox(q,bx-6,y-94,12,10,9,{r:2.5});lkPipe(q,[[bx-3,y-100],[bx-3,y-112]],3,'#4f9ee0');lkPipe(q,[[bx+3,y-100],[bx+3,y-108]],2.6,'#e8c23a')}else{q.fillStyle='#39454a';circ(bx,by,8,q);q.fill();q.fillStyle='#e6ecee';circ(bx-.6,by-.8,6.4,q);q.fill();q.fillStyle=hot?'#fff2c4':'#59656a';circ(bx,by,2.8,q);q.fill();lkPipe(q,[[bx-4,by+4],[bx-4,yb-6]],3,'#4f9ee0');lkPipe(q,[[bx+4,by+4],[bx+4,yb-10]],2.6,'#e8c23a')}}
 lkPipe(q,[[x-66,y-112],[x+110,y-112],[x+110,y-26]],5,'#4f9ee0');lkPipe(q,[[x-70,yb-5],[x+116,yb-5],[x+116,y+30]],5,'#4f9ee0')}
function leOxyStack(q){const x=F.x,y=F.y;/* one small insulated flue: far less gas than before */lkCyl(q,x+14,y-104,13,92,'#d5dad8',{k:.42,open:'#23292c',bands:[[6,6,'#b5603c',.8],[78,5,'#8f999b',.8]]});lkPipe(q,[[x-32,y-90],[x-32,y-122],[x+2,y-122]],11,'#c9cfcd')}
function leOxy(){const x=F.x,y=F.y,B=LEOB,nb=3+min(5,floor(lv('power')/3)),k=clamp((F.bath+F.solid)/fcap(),0,1),bk=clamp(F.bath/fcap(),0,1),blow=convBlow(),tap=F.state==='tapping'&&F.tapT>.6,hot=clamp(.35+bk+(blow?.4:0),0,1);
 laLit(x+10,y+90,150,40,'#ffa03c',.3*hot);
 lkTall(y+86,[x-104,y-168,x+104,y+86],()=>{lkPut(laS('os',x-46,y-176,x+34,y-84,leOxyStack),0,0);laHC('ox'+nb,x-122,y-124,x+136,y+92,hot,(q,h)=>leOxyArt(q,nb,h));
 g.save();g.beginPath();g.rect(x+B.x0,y-77,B.x1-B.x0,B.y1+77);g.clip();
 /* the glass: bright near the spout, hidden under batch at the west end */
 if(k>.01){const dy=(1-k)*9,ga=g.globalAlpha;lkPut(laS('ob',x-80,y-60,x+80,y+50,q=>{const c=q.createLinearGradient(x-75,0,x+75,0);c.addColorStop(0,'#d9691f');c.addColorStop(.5,'#ffad45');c.addColorStop(1,'#ffe39a');q.fillStyle=c;q.fillRect(x-75,y+B.y0,150,B.y1-B.y0+20);const s=q.createLinearGradient(0,y+B.y0,0,y+B.y1);s.addColorStop(0,'rgba(255,246,210,.55)');s.addColorStop(.3,'rgba(255,246,210,0)');s.addColorStop(1,'rgba(150,50,10,.28)');q.fillStyle=s;q.fillRect(x-75,y+B.y0,150,B.y1-B.y0+20);q.fillStyle='rgba(255,252,230,.8)';q.fillRect(x-75,y+B.y0,150,1.6)}),0,dy);g.globalAlpha=ga;
  if(!RM&&(blow||bk>.05)){g.strokeStyle='rgba(255,246,212,.28)';g.lineWidth=5;g.beginPath();for(let i=0;i<4;i++){const f=(T*.05+i/4)%1,cx=x-46+f*108;g.moveTo(cx+4,y+B.y0+6);g.quadraticCurveTo(cx+16,y-8+dy,cx+2,y+B.y1)}g.stroke()}}
 const sk=clamp(F.solid/fcap(),0,1);if(sk>.02){const n=floor(8+22*sk);for(let i=0;i<n;i++){const d=hsh(i*2.9),px=x-70+d*d*(40+70*sk),py=y-38+hsh(i*5.3)*64,r=5+5*hsh(i);g.fillStyle='rgba(140,60,20,.55)';g.beginPath();g.ellipse(px+1.5,py+3,r+1,r*.6,0,0,TAU);g.fill();g.fillStyle=i%2?BATCH:'#eab98a';g.beginPath();g.ellipse(px,py,r,r*.55,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(px-r*.3,py-r*.2,r*.4,r*.18,0,0,TAU);g.fill()}}
 /* the flames */
 if(k>.01||blow)for(let i=0;i<nb;i++){const up=i%2===0,bx=x-56+i*16,by=up?y-60:y+B.y1,s=up?1:-1,fl=RM||!blow?1:.88+.12*Math.sin(T*23+i*2.1),L=(blow?1:.34)*fl,w=blow?1:.5;g.save();g.translate(bx,by);g.scale(w,s*L);lkPut(laS('of',-12,-2,12,46,q=>{const f=q.createLinearGradient(0,0,0,44);f.addColorStop(0,'rgba(205,234,255,1)');f.addColorStop(.3,'rgba(255,253,236,.96)');f.addColorStop(.7,'rgba(255,226,140,.65)');f.addColorStop(1,'rgba(255,200,90,0)');q.fillStyle=f;q.beginPath();q.moveTo(-2.5,0);q.quadraticCurveTo(-10,22,0,44);q.quadraticCurveTo(10,22,2.5,0);q.fill()}),0,0);g.restore()}
 g.restore();
 g.fillStyle=tap?'#ffb24a':bk>.05?'#a85a2a':'#3a2a22';g.fillRect(x+75,y+1,55,9);if(tap){g.fillStyle='rgba(255,244,200,.9)';g.fillRect(x+75,y+4,55,3)}})}
{const F0=drawFurnace;drawFurnace=function(){if(!LE7())return F0();if(inView(F.x,F.y,260))leOxy()};
 /* supply strip of era 7: batch silos, oxygen plant (cold box tower and tanks), booster transformer */
 const S0=drawSupply;drawSupply=function(){if(!LE7())return S0();if(!inView(800,240,420))return;const u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,lim=F.lim,no=lv('o2')?1+min(2,floor(lv('o2')/6)):0,nk=lv('kalk')?min(3,1+floor(lv('kalk')/6)):0;
  if(nk)leBelts([[930,150],[930,206],[690,206],[690,560],[712,584]],10,u('kalk'),'b');
  lkPut(laS('os2'+no+nk+(lv('kull')?1:0),660,-6,1060,176,q=>{
   for(let i=0;i<nk;i++){const sx=948+i*36;leCan(q,sx,110,16,58,'#e9ebe4',{bands:[[5,5,'#b5603c',.5]],dome:9});leGauge(q,sx,72,34);q.fillStyle=i===1?LEG[2]:BATCH;rr(sx-2.2,80,4.4,26,2,q);q.fill()}if(nk)laBox(q,922,120,114,20,8,{r:4,p:['#c3cbcb','#97a2a3','#434d50']});
   if(no){/* the cold box: a tall insulated tower where the air is split */laBox(q,790,112,44,40,86,{r:3,p:['#ffffff','#e7edf0','#8fa0ab']});q.strokeStyle='rgba(80,100,115,.28)';q.lineWidth=1.2;q.beginPath();for(let y=84;y<150;y+=20){q.moveTo(790,y);q.lineTo(834,y)}q.moveTo(812,68);q.lineTo(812,150);q.stroke();q.fillStyle='#4f9ee0';q.fillRect(790,74,44,6);txt2(q,'O₂',812,106,14,'#2f6fa8');lkRail(q,792,64,832,64,0,'#8fa0ab');
    for(let i=0;i<no;i++)leCan(q,858+i*32,122,14,54,'#f1f5f7',{bands:[[60,8,'#4f9ee0',.5]],dome:12})}
   if(lv('kull')){laBox(q,672,84,88,48,40,{r:5,p:['#c9d1cb','#98a39c','#465049']});q.fillStyle='#6d7871';for(let i=0;i<11;i++){rr(678+i*7.2,98,4,28,1.6,q);q.fill()}q.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<11;i++)q.fillRect(678+i*7.2,98,1.2,28);for(let i=0;i<3;i++){const X=692+i*24;mzCyl(q,X,62,4.4,14,['#fff6e6','#d8a878','#7a4a26'],.4);q.fillStyle='#c98a4a';circ(X,46,2.8,q);q.fill()}}}),0,0);
  if(no){const f=u('o2')>.01;SK.pipe(g,[[832,140],[862,140],[862,250],[F.x+110,300],[F.x+110,F.y-108]],6,'#6fb0e8',T,{flow:f?'#f4fbff':null,speed:16+50*u('o2')});lkPut(laS('om',844,188,880,238,q=>{laBox(q,848,204,28,28,12,{r:4});q.fillStyle='#2f6fa8';circ(862,205,8,q);q.fill();q.fillStyle='#4f9ee0';circ(861.5,204.4,6.6,q);q.fill()}),0,0);g.strokeStyle='#fff';g.lineWidth=1.6;const a=RM||!f?0:T*2;g.beginPath();g.moveTo(862,205);g.lineTo(862+Math.cos(a)*6,205+Math.sin(a)*6);g.stroke()}
  if(lv('kull')){const f=u('kull')>.01;SK.pipe(g,[[716,132],[716,470],[F.x-60,F.y-96]],4,'#c98a4a',T,{flow:f?'#ffe9b0':null,speed:30})}
  if(lim==='kalk')limTag(928,68,112,56);if(lim==='o2')limTag(786,56,150,104);if(lim==='kull')limTag(666,60,98,108)}}
function txt2(q,s,x,y,z,c){q.fillStyle=c;q.font=`800 ${z}px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillText(s,x,y)}

/* the arrows in the floor follow the glass: yard, sorter, bunkers, washer, silo */
{const F0=flowPaths;flowPaths=function(){const o=F0(),e=era();if(e!==6&&e!==7)return o;const P_=P4G,b=[P_.bin.x,P_.bin.y],i=o.findIndex(q=>q.p[0][0]===P_.pile.x);
  if(i>=0){const tail=e===6?P_.gal:[];o[i].p=[[P_.pile.x,P_.pile.y],[-1289,404],[-1289,268],[-1239,268],[-1239,196],[-1130,196],[P_.shaft.x,P_.shaft.y],b].concat(tail)}return o}}

/* ===== era 8: the all-electric melting hall ===== */
const LEM={x:null},LEMF=26;/* the service robot's place; the height of a melter's front */
/* one electric melter: a white box, a crust of batch that hides the glass, a window in the front, electrodes through both long walls */
function leCellArt(q,v,h){const w=35,y0=1214,y1=1360,f=y1-LEMF;laBox(q,0,y0,w,y1-y0,LEMF,{r:5});
 q.fillStyle='#b98d68';rr(3,y0-LEMF+4,w-6,y1-y0-10,4,q);q.fill();q.save();rr(5.5,y0-LEMF+7,w-11,y1-y0-16,3,q);q.clip();const k=q.createLinearGradient(5,0,30,0);k.addColorStop(0,'#cdbfa4');k.addColorStop(1,'#8f8068');q.fillStyle=k;q.fillRect(0,y0-LEMF,w,y1-y0);
 for(let i=0;i<70;i++){const a=hsh(i*3.1+v),b=hsh(i*5.3+v*2),X=5+a*25,Y=y0-LEMF+8+b*(y1-y0-18),r=2+3*hsh(i);q.fillStyle='rgba(70,54,38,.4)';q.beginPath();q.ellipse(X+.8,Y+1.4,r,r*.6,a*3,0,TAU);q.fill();q.fillStyle=i%3===0?'#efe6d0':i%3===1?'#a5967c':'#cbbd9f';q.beginPath();q.ellipse(X,Y,r,r*.6,a*3,0,TAU);q.fill()}
 const s=q.createLinearGradient(0,y0-LEMF+6,0,y0-LEMF+18);s.addColorStop(0,'rgba(40,26,14,.5)');s.addColorStop(1,'rgba(40,26,14,0)');q.fillStyle=s;q.fillRect(0,y0-LEMF,w,20);q.restore();if(h){q.strokeStyle='rgba(255,150,70,.55)';q.lineWidth=1.5;rr(5.5,y0-LEMF+7,w-11,y1-y0-16,3,q);q.stroke()}
 /* electrode holders with cooled cables */for(const u of[.2,.46,.72])for(const d of[-1,1]){const ey=y0-LEMF+(y1-y0)*u,ex=d<0?0:w;q.fillStyle='#39454f';q.fillRect(d<0?ex-5:ex-5,ey,10,5);q.fillStyle='#8fa0ae';q.fillRect(d<0?ex-5:ex-5,ey,10,1.5);q.fillStyle=h?FPAL.c:FPAL.t;q.fillRect(d<0?ex-5:ex+3,ey,2,5)}
 /* the window and the outlet */laGl(q,6,f+5,w-12,12,3,h?LEHG:LECG,1);q.fillStyle='#8a5a3a';rr(w/2-6,y1-6,12,7,2,q);q.fill();q.fillStyle=h?LEHI:'#4a3a32';q.fillRect(w/2-3,y1-4,6,5)}
function leMeltHallArt(q,n,h){const m=P5G.moe,x0=m.hx0;
 /* transformers and the switch room at the west end */
 for(const yy of[m.hy0+6,m.hy0+86]){laBox(q,m.yx0,yy+10,80,56,34,{r:6,ac:'#f2b84b'});q.fillStyle='#8d99a6';for(let k=0;k<10;k++){rr(m.yx0+7+k*6.8,yy+36,4,20,1.6,q);q.fill()}q.fillStyle='rgba(255,255,255,.7)';for(let k=0;k<10;k++)q.fillRect(m.yx0+7+k*6.8,yy+36,1.2,20);for(const d of[18,40,62]){mzCyl(q,m.yx0+d,yy-2,3.8,11,['#ffffff','#c9b8a6','#7a5a44'],.4);q.fillStyle='#c98a4a';circ(m.yx0+d,yy-14,2.4,q);q.fill()}}
 laBox(q,m.yx0,m.hy1-44,80,42,26,{r:6});laGl(q,m.yx0+8,m.hy1-23,64,11,3,['#2a4a5c','#1d3646','#142734'],1);
 leHallB(q,x0,m.hy0,m.hx1,m.hy1,12,Object.assign({lit:h},LEW));
 /* cable trays along the back wall and in front of the melters */
 for(const y of[m.hy0+3,m.cy1+6]){q.fillStyle='#8d99a6';q.fillRect(x0+8,y+3,m.hx1-x0-16,3);q.fillStyle='#dfe6ec';q.fillRect(x0+8,y-2,m.hx1-x0-16,5);q.fillStyle=FPAL.t;q.fillRect(x0+8,y-.6,m.hx1-x0-16,1.6)}
 for(let i=0;i<12;i++){const X=x0+12+m.pitch*i;if(i>=n){q.fillStyle='rgba(255,255,255,.4)';rr(X,m.cy0-2,35,m.cy1-m.cy0,6,q);q.fill();q.fillStyle='rgba(80,104,124,.35)';q.fillRect(X+11,m.cy0+66,13,2);q.fillRect(X+16.5,m.cy0+60.5,2,13);continue}
  q.save();q.translate(X,0);leCellArt(q,i%4,h);q.restore()}
 leHallF(q,x0,m.hy1+2,m.hx1,8,{wall:'#eef2f4',ac:'#f2b84b'});
 /* the heated channel: a white trough with an open slot on top, out to the wagons */
 laBox(q,x0+10,m.tapY-9,m.hx1-x0-14,17,4,{r:5});laBox(q,m.hx1-4,m.tapY-9,P5G.A-8-m.hx1,17,4,{r:5});for(const px of[m.hx1+30,m.hx1+80]){q.fillStyle='#8d99a6';q.fillRect(px-3,m.tapY+8,6,8)}q.fillStyle='#7d5d4b';q.fillRect(x0+16,m.tapY-9,W_(x0+16,m.hx1),7);q.fillRect(m.hx1,m.tapY-9,P5G.A-16-m.hx1,7)}
const W_=(a,b)=>b-a;
function leMelters(){if(!B_('moe')||mbSt('moe')==='gone')return;const m=P5G.moe;if(!inView((m.yx0+m.hx1)/2,(m.hy0+m.hy1)/2,460))return;
 const run=era()===8,live=run?MOE.heat:0,mb=mbOn('moe'),n=nCell(),A=P5.an,flow=run&&MOE.rate>.01,H2=m.hy1-m.hy0,ty=m.tapY-6;
 laHC('mh'+n,m.yx0-6,m.hy0-26,P5G.A-6,m.hy1+20,live,(q,h)=>leMeltHallArt(q,n,h));
 laLamps(m.yx0+13,m.hy1-31,6,11,2,FPAL.g,flow);
 for(let i=0;i<n;i++){const x0=m.hx0+12+m.pitch*i,w=35,cx=x0+w/2,chg=flow&&A.st==='change'&&A.i===i;
  /* fresh pale batch lands on the crust and slowly darkens */
  if(run)for(let k=0;k<3;k++){const f=((RM||!flow?.4:T*.05)+k/3+hsh(i*3.1))%1,s=floor((RM?0:T*.05)+k/3+hsh(i*3.1)),X=cx+(hsh(k*3+i+s)-.5)*13,Y=m.cy0-LEMF+16+hsh(k*7+i*2+s)*108;g.globalAlpha=(f<.08?f/.08:1-f)*.95;g.fillStyle=BATCH;g.beginPath();g.ellipse(X,Y,6.5,4,0,0,TAU);g.fill();g.fillStyle='#fffdf4';g.beginPath();g.ellipse(X-1.5,Y-1.4,3,1.6,0,0,TAU);g.fill()}g.globalAlpha=1;
  if(flow&&!chg){laBub(x0+9,m.cy1-11,17,9,2,.4,i,'#fff6d8');g.fillStyle=LEH;g.fillRect(cx-2,m.cy1,4,ty-m.cy1-2);g.fillStyle=LEHI;g.fillRect(cx-.8,m.cy1,1.6,ty-m.cy1-2)}
  /* current runs in the cables: a small pulse of light at the holders */
  if(flow&&!chg&&!RM){g.fillStyle=`rgba(255,255,255,${.45+.45*Math.sin(T*4+i)})`;for(const u of[.2,.46,.72]){const ey=m.cy0-LEMF+146*u;g.fillRect(x0-5,ey,2,5);g.fillRect(x0+w+3,ey,2,5)}}}
 const ch=(x0,x1,on)=>{if(!on)return;g.fillStyle=LEH;g.fillRect(x0,ty-3,x1-x0,6);g.fillStyle=LEHI;g.fillRect(x0,ty-1.2,x1-x0,2.2);if(!RM){g.fillStyle='rgba(255,255,255,.55)';for(let x=x0+(T*34)%46;x<x1-12;x+=46)g.fillRect(x,ty-2,12,1.2)}};ch(m.hx0+16,m.hx1-8,flow||live>.4);ch(m.hx1,P5G.A-16,flow&&RJ.tapping);
 /* the service robot on its bridge over the melters: spreads batch over the crust, pushes electrodes in */
 if(!mb){if(flow||LEM.x==null)LEM.x=run?A.x:m.hx0+60;const ax=LEM.x,busy=flow&&A.st==='change',k=busy?clamp(A.t/(4/(1+.4*lv('anode'))),0,1):0,yy=lerp(m.cy0-4,m.cy1-60,busy?.5-.5*Math.cos(k*TAU):.5);
  lkPut(laS('mr',-16,m.hy0-46,18,m.hy1+4,q=>{q.fillStyle='rgba(30,44,58,.22)';q.fillRect(3,m.hy0,12,H2-20);for(const y of[m.hy0-2,m.hy1-10]){q.fillStyle='#7f8d9a';q.fillRect(-9,y-24,4,26);q.fillRect(5,y-24,4,26)}q.fillStyle='#8d99a6';rr(-8,m.hy0-34,16,H2-2,4,q);q.fill();const c=q.createLinearGradient(-8,0,8,0);c.addColorStop(0,'#ffffff');c.addColorStop(1,'#cdd6de');q.fillStyle=c;rr(-8,m.hy0-38,16,H2-2,4,q);q.fill();q.fillStyle=FPAL.t;q.fillRect(-1,m.hy0-32,2,H2-14)}),ax,0);
  lkPut(laS('mt'+(busy?1:0),-20,-26,22,30,q=>{q.fillStyle='rgba(30,44,58,.25)';rr(-11,2,30,22,6,q);q.fill();laBox(q,-15,-9,30,24,14,{r:6});mzEye(q,0,8,4,busy?FPAL.c:'#90a0ae');q.fillStyle='#59656f';q.beginPath();q.moveTo(-8,15);q.lineTo(8,15);q.lineTo(4,23);q.lineTo(-4,23);q.fill()}),ax,yy);
  if(busy&&!RM){g.fillStyle='rgba(248,240,220,.85)';for(let i=0;i<10;i++){const f=(T*1.8+i/10)%1;circ(ax+(hsh(i)-.5)*26*f,yy+22+f*16,1.8);g.fill()}}}
 /* heat recovery: warm cooling water, a heat pump with its fan, the hot-water tank, a pipe to the buyer */
 const o=m.o2;SK.pipe(g,[[m.hx1-10,m.hy0+16],[o.x,m.hy0+16],[o.x,o.y-o.r]],5,'#f0b9a4',T,{flow:flow?'#ff8a5a':null,speed:24});SK.pipe(g,[[o.x+o.r-4,o.y-6],[o.x+o.r+16,o.y-6],[o.x+o.r+16,ZN.moe.y0+12]],5,'#f0b9a4',T,{flow:flow?'#ff8a5a':null,speed:24});
 lkPut(laS('mw',o.x-32,o.y-62,o.x+32,o.y+28,q=>{leCan(q,o.x,o.y,o.r,42,'#f0f3f5',{bands:[[5,5,'#ff8a5a',.6],[56,5,'#ff8a5a',.6]],dome:14});laGl(q,o.x-8,o.y-19,16,20,6,['#ffe1cf','#ffad85','#e8703c'],.8)}),0,0);
 lkPut(laS('mf',-946,1248,-888,1322,q=>{laBox(q,-940,1276,46,40,26,{r:7,ac:'#ff8a5a'});laFanP(q,-917,1302,10)}),0,0);laFan(-917,1302,10,flow?8:0);
 if(mb)mbVeil(m.yx0-10,m.hy0-10,m.hx1+60,m.hy1+12,(m.hx0+m.hx1)/2,(m.hy0+m.hy1)/2)}
drawMOE=leMelters;

/* ===== eras 8–14: the refining tank and the finishing melter in the furnace hall ===== */
const LEACC={8:'#f2b84b',9:'#a779e0',10:'#3fb8e0',11:'#2fb58c',12:'#4f7fe0',13:'#e0a21c',14:'#e0669f'};
/* paint on the floor: a ring, ticks and the era's year */
function leRefFloor(q,e,ac){const k=q.createRadialGradient(0,6,40,0,6,112);k.addColorStop(0,'rgba(255,255,255,.8)');k.addColorStop(.8,'rgba(255,255,255,.34)');k.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=k;circ(0,6,112,q);q.fill();q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=7;circ(0,0,104,q);q.stroke();q.strokeStyle=rgba(ac,.8);q.lineWidth=3;circ(0,0,104,q);q.stroke();q.strokeStyle='rgba(90,108,126,.4)';q.lineWidth=1.5;q.beginPath();for(let i=0;i<36;i++){const a=i*TAU/36;q.moveTo(Math.cos(a)*94,Math.sin(a)*94);q.lineTo(Math.cos(a)*99,Math.sin(a)*99)}q.stroke();q.font='900 22px '+FONT;q.textAlign='center';q.textBaseline='middle';q.fillStyle=rgba(mix(ac,'#24323d',.45),.75);q.fillText(String(ERA[e].yr),0,128)}
/* where the glass is seen, per era: x, y, w, h, corner. The refining tank of 2024 is a long window in a brick-lined box; in 2035 the glass
   is lifted through two legs into a vacuum vessel; from 2050 clear plates melt in the finishing melter */
const LEWN={8:[-54,8,108,34,7],9:[-46,-56,92,26,13],10:[-52,10,104,32,6],11:[-54,6,108,36,14],12:[-52,10,104,32,4],13:[-52,10,104,32,16],14:[-46,20,92,20,10]};
const leWin3=(q,W,c,lv)=>laGl(q,W[0],W[1],W[2],W[3],W[4],c,lv);
/* the still body; h = hot */
function leRefArt(q,e,ac,h){const W=LEWN[e],top=['#f7f9fa','#cfd9e1','#74828f'];
 q.fillStyle='rgba(38,52,70,.42)';rr(-72,50,148,14,7,q);q.fill();
 /* the outlet snout toward the heated channel */
 const snout=()=>{q.fillStyle='#75828f';rr(58,2,30,12,4,q);q.fill();const k=q.createLinearGradient(0,-9,0,9);k.addColorStop(0,'#ffffff');k.addColorStop(1,'#b5c1cb');q.fillStyle=k;rr(56,-10,32,17,5,q);q.fill();q.fillStyle=ac;q.fillRect(82,-9,3,15);q.fillStyle='#5d4c43';q.fillRect(60,-5,28,8)};
 if(e===9){/* the trough below, two legs, the vacuum vessel on top */
  laBox(q,-70,0,140,58,26,{r:9,ac});q.fillStyle='#6d5a4e';rr(-58,-18,116,30,6,q);q.fill();q.fillStyle=h?'#ffb44a':'#4a3a32';rr(-54,-14,108,22,5,q);q.fill();
  if(h){const g0=q.createLinearGradient(0,-14,0,8);g0.addColorStop(0,'rgba(255,240,190,.7)');g0.addColorStop(1,'rgba(200,80,20,.3)');q.fillStyle=g0;rr(-54,-14,108,22,5,q);q.fill()}
  for(const s of[-34,34]){q.fillStyle=mzLG(q,s-13,s+13,MZW);rr(s-13,-38,26,42,4,q);q.fill();q.fillStyle='#49545f';rr(s-4.5,-28,9,26,4,q);q.fill();q.fillStyle=h?'#ffc766':'#5a4a40';rr(s-2.8,-26,5.6,22,2.6,q);q.fill();q.fillStyle=ac;q.fillRect(s-14,-8,28,3)}
  /* the vessel: a lying white tank with round ends */const k=q.createLinearGradient(0,-80,0,-18);k.addColorStop(0,'#ffffff');k.addColorStop(.45,'#e9eef2');k.addColorStop(1,'#7f8d9b');q.fillStyle=k;rr(-70,-80,140,62,29,q);q.fill();for(const a of[-52,52]){q.fillStyle='rgba(90,106,122,.3)';q.fillRect(a-3,-79,2,60);q.fillStyle='rgba(255,255,255,.8)';q.fillRect(a-1,-79,1.4,60)}q.fillStyle=ac;q.fillRect(-46,-24,92,3);
  /* the vacuum pump and its pipe */lkPipe(q,[[-48,-78],[-48,-96],[-20,-96],[-20,-80]],8,'#c3ced8');mzCyl(q,20,-76,12,16,MZW,.4);mzDome(q,20,-92,11,8,MZW,1);leWin3(q,W,LEHG,0);snout();return}
 if(e===14){/* a round pedestal with the platinum pot, a bell of glass full of dry nitrogen over it */
  mzCyl(q,0,30,68,30,MZW,.42);mzBand(q,0,24,68.6,4,ac,.42);q.fillStyle='#c3cdd6';q.beginPath();q.ellipse(0,0,60,24,0,0,TAU);q.fill();q.fillStyle='#93a1ae';q.beginPath();q.ellipse(0,1,50,19,0,0,TAU);q.fill();
  mzCyl(q,0,2,30,34,['#ffffff','#cfd6dc','#6d7883'],.42);mzBand(q,0,-22,31,5,'#f4f7f9',.42);q.fillStyle='#4a4f56';q.beginPath();q.ellipse(0,-32,27,10.5,0,0,TAU);q.fill();if(h){const c=q.createRadialGradient(-5,-34,1,0,-32,26);c.addColorStop(0,'#fffbe6');c.addColorStop(.5,'#ffd070');c.addColorStop(1,'#e88a34');q.fillStyle=c;q.beginPath();q.ellipse(0,-31,24.5,9,0,0,TAU);q.fill()}
  for(const s of[-1,1])lkPipe(q,[[s*60,26],[s*66,8],[s*54,-4]],5,'#d5dde4');leWin3(q,W,LEHG,0);snout();return}
 laBox(q,-68,-26,136,84,54,{r:e===12?5:11,p:top,ac});
 /* insulation blocks round the window in 2024, a lit edge later */
 if(e===8){q.fillStyle='#d9b98f';rr(-62,2,124,46,5,q);q.fill();q.strokeStyle='rgba(110,72,40,.4)';q.lineWidth=1;q.beginPath();for(let j=0;j<4;j++){q.moveTo(-62,2+j*11.5);q.lineTo(62,2+j*11.5);for(let i=0;i<8;i++){q.moveTo(-54+i*17+(j%2)*8,2+j*11.5);q.lineTo(-54+i*17+(j%2)*8,13.5+j*11.5)}}q.stroke()}
 else{q.fillStyle='#fff';rr(W[0]-7,W[1]-7,W[2]+14,W[3]+14,W[4]+6,q);q.fill();q.strokeStyle=rgba(ac,.7);q.lineWidth=1.6;q.stroke()}
 leWin3(q,W,LEHG,0);
 /* electrodes under the window */
 if(e<13)for(const d of e===8?[-34,0,34]:[-42,-14,14,42]){q.fillStyle='#49545f';rr(d-5,47,10,10,2,q);q.fill();q.fillStyle=h?ac:'#8b98a4';q.fillRect(d-3,49,6,2.4)}
 if(e===8){/* an arched crown of pale blocks with three spy holes */const k=q.createLinearGradient(0,-98,0,-18);k.addColorStop(0,'#fffaf0');k.addColorStop(.4,'#eadcc2');k.addColorStop(1,'#a88d68');q.fillStyle=k;rr(-58,-98,116,78,16,q);q.fill();q.strokeStyle='rgba(120,92,60,.4)';q.lineWidth=1.1;q.beginPath();for(let i=1;i<6;i++){q.moveTo(-58+i*19.3,-97);q.lineTo(-58+i*19.3,-21)}q.stroke();for(const a of[-39,0,39]){q.fillStyle='#6d5a4e';circ(a,-46,7,q);q.fill();q.fillStyle=h?'#ffd27a':'#3a2f2a';circ(a,-46,4.6,q);q.fill();if(h){q.fillStyle='#fff6d8';circ(a-1,-47,2,q);q.fill()}}for(const a of[-64,59]){q.fillStyle='#7f8d9a';q.fillRect(a,-88,5,70)}}
 else if(e===10){/* glow bars over the open bath */q.fillStyle='#49545f';rr(-56,-70,112,64,8,q);q.fill();q.fillStyle=h?'#a8501f':'#3a3231';rr(-52,-66,104,56,6,q);q.fill();if(h){const c=q.createRadialGradient(0,-38,4,0,-38,56);c.addColorStop(0,'#ffcf70');c.addColorStop(1,'rgba(190,80,24,0)');q.fillStyle=c;rr(-52,-66,104,56,6,q);q.fill()}for(let i=0;i<5;i++){const a=-40+i*20;q.fillStyle='#d5dde4';rr(a-4,-74,8,10,2,q);q.fill();rr(a-4,-12,8,10,2,q);q.fill();q.fillStyle=h?'#ff9a3a':'#8a7a70';rr(a-2.6,-66,5.2,56,2.4,q);q.fill();q.fillStyle=h?'#fff0c0':'#b3a59b';q.fillRect(a-1,-65,1.8,54)}}
 else if(e===11){/* a long clear vault over the bath */q.fillStyle='#49545f';rr(-56,-60,112,54,8,q);q.fill();q.fillStyle=h?'#e8883a':'#4a4240';rr(-52,-56,104,46,6,q);q.fill();if(h){const c=q.createLinearGradient(-52,0,52,0);c.addColorStop(0,'rgba(200,80,20,.4)');c.addColorStop(1,'rgba(255,236,160,.8)');q.fillStyle=c;rr(-52,-56,104,46,6,q);q.fill()}
  const k=q.createLinearGradient(0,-104,0,-8);k.addColorStop(0,'rgba(240,255,250,.85)');k.addColorStop(.3,'rgba(170,235,215,.42)');k.addColorStop(.7,'rgba(150,225,205,.22)');k.addColorStop(1,'rgba(90,180,160,.55)');q.fillStyle=k;rr(-60,-104,120,98,22,q);q.fill();q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=1.8;q.stroke();q.strokeStyle=rgba(ac,.8);q.lineWidth=3;q.beginPath();for(const a of[-2,2]){q.moveTo(a,-103);q.lineTo(a,-7)}q.stroke();q.fillStyle='rgba(255,255,255,.75)';rr(-50,-96,40,4,2,q);q.fill();rr(14,-96,30,4,2,q);q.fill()}
 else if(e===12){/* the open bath under a stirring robot (its arm is live) */q.fillStyle='#49545f';rr(-54,-68,108,60,5,q);q.fill();q.fillStyle=h?'#d9702a':'#4a4240';rr(-50,-64,100,52,4,q);q.fill();if(h){const c=q.createRadialGradient(0,-38,4,0,-36,54);c.addColorStop(0,'#fff0b8');c.addColorStop(.5,'#ffb245');c.addColorStop(1,'rgba(200,80,24,.2)');q.fillStyle=c;rr(-50,-64,100,52,4,q);q.fill()}}
 else if(e===13){/* sunlight comes down eight guides into a round lens */for(let i=0;i<8;i++){const b=(i+.5)*TAU/8,X=Math.cos(b)*50,Y=-44+Math.sin(b)*24;if(Y<-44){lkPipe(q,[[X,Y],[X*1.02,Y-44]],9,'#e6ebf0');q.fillStyle=h?'#fff3b0':'#b9ab7a';q.beginPath();q.ellipse(X*1.02,Y-46,4.4,2,0,0,TAU);q.fill()}}
  mzCyl(q,0,-34,44,14,MZW,.46);mzBand(q,0,-36,44.6,4,ac,.46);mzDome(q,0,-48,36,24,h?['#fffdf0','#ffe28a','#d99a2c']:['#e8eef2','#b9c6d1','#73828f'],0);q.strokeStyle='rgba(255,255,255,.8)';q.lineWidth=2;q.beginPath();q.ellipse(-10,-62,14,6,-.3,PI,TAU);q.stroke();for(let i=0;i<8;i++){const b=(i+.5)*TAU/8,X=Math.cos(b)*50,Y=-44+Math.sin(b)*24;if(Y>=-44){lkPipe(q,[[X,Y],[X*1.05,Y-36]],9,'#f4f7f9');q.fillStyle=h?'#fff3b0':'#b9ab7a';q.beginPath();q.ellipse(X*1.05,Y-38,4.4,2,0,0,TAU);q.fill();q.fillStyle=ac;q.fillRect(X-4.5,Y-6,9,2.4)}}}
 snout()}
drawIndF=function(){const x=F.x,y=F.y,ind=ET()==='ind',fk=clamp(F.bath/fcap(),0,1),on=F.arc>0||fk>.02,e=era(),ac=LEACC[e]||LEACC[14],W=LEWN[e]||LEWN[14],arc=F.arc>0;if(!inView(x,y,210))return;
 lkPut(laS('rf'+e,x-114,y-112,x+114,y+146,q=>{q.save();q.translate(x,y);leRefFloor(q,e,ac);q.restore()}),0,0);laLit(x+4,y+72,120,40,'#ffb04a',.34*fk);
 lkTall(y+58,[x-72,y-118,x+72,y+62],()=>{
 /* the inlet from the car line: a covered hot channel, or a feeder with clear plates */
 {const ax=694,ay=688,bx=x-62,by=y+22,flow=ind?S.hm>1&&F.solid>0:TORPS.some(t=>t.st==='pour'&&t.pouring),a=Math.atan2(by-ay,bx-ax),L=hyp(bx-ax,by-ay);
  lkPut(laS('ri'+(ind?1:0),ax-24,by-26,bx+20,ay+32,q=>{for(const u of[.18,.72]){const X=lerp(ax,bx,u),Y=lerp(ay,by,u);q.fillStyle='#8d99a6';q.fillRect(X-2.5,Y,5,22)}q.save();q.translate(ax,ay);q.rotate(a);q.fillStyle='#7f8d9a';rr(-8,-7,L+14,21,8,q);q.fill();const k=q.createLinearGradient(0,-13,0,9);k.addColorStop(0,'#ffffff');k.addColorStop(1,'#cbd5dd');q.fillStyle=k;rr(-8,-13,L+14,22,8,q);q.fill();q.fillStyle=ind?'#8fb9c9':'#7d5d4b';rr(0,-8,L-2,11,4,q);q.fill();q.fillStyle='rgba(0,0,0,.18)';q.fillRect(2,-8,L-6,2.6);q.restore();
   if(!ind){mzCyl(q,ax,ay+8,14,12,MZW,.5);q.fillStyle='#5a463c';q.beginPath();q.ellipse(ax,ay-4,10.5,5.2,0,0,TAU);q.fill()}}),0,0);
  g.save();g.translate(ax,ay);g.rotate(a);if(ind){const sh=RM||!flow?0:(T*26)%16;if(S.hm>=1)for(let i=0;i<L/16;i++)lePlate(g,(i*16+sh)%(L-12)+6,-3,3.4,12)}
  else if(flow){g.fillStyle=LEH;rr(2,-6.5,L-6,8,3);g.fill();g.fillStyle=LEHI;g.fillRect(3,-4,L-8,2.6)}g.restore();if(!ind&&flow){g.fillStyle=LEHI;g.beginPath();g.ellipse(ax,ay-4,8.4,3.8,0,0,TAU);g.fill()}}
 g.save();g.translate(x,y);g.rotate(F.tilt*.06);
 laHC('rb'+e,-78,-128,92,68,clamp(fk*4,0,1)*.7+(on?.3:0),(q,h)=>leRefArt(q,e,ac,h));
 /* the glass behind the window: fuller = higher */
 if(fk>.02){const Y0=W[1]+W[3]*(1-clamp(.16+fk*.84,0,1));g.save();rr(W[0],W[1],W[2],W[3],W[4]);g.clip();g.beginPath();g.moveTo(W[0]-2,W[1]+W[3]+2);for(let i=W[0]-2;i<=W[0]+W[2]+2;i+=6)g.lineTo(i,Y0+(RM||!on||fk>.97?0:Math.sin(i*.13+T*1.6)*.9));g.lineTo(W[0]+W[2]+2,W[1]+W[3]+2);g.clip();
  lkPut(laS('rg'+e,W[0]-4,W[1]-4,W[0]+W[2]+4,W[1]+W[3]+4,q=>{leWin3(q,W,LEHG,1);const k=q.createLinearGradient(W[0],0,W[0]+W[2],0);k.addColorStop(0,'rgba(200,80,20,.32)');k.addColorStop(.5,'rgba(255,200,90,0)');k.addColorStop(1,'rgba(255,250,214,.5)');q.fillStyle=k;q.fillRect(W[0],W[1],W[2],W[3])}),0,0);
  if(ind){/* clear plates come in from the west and melt away */const n=F.solid>.5?min(7,2+floor(F.solid/fcap()*14)):0;for(let i=0;i<n;i++){const f=((RM?.3:T*.12)+i/n)%1;g.globalAlpha=.85*(1-f);g.save();g.translate(lerp(W[0]+10,W[0]+W[2]*.7,f),lerp(Y0+4,W[1]+W[3]-8,f)+hsh(i)*4);g.rotate(.5*(hsh(i)-.5)+f*.6);lePlate(g,0,0,15*(1-f*.5),8*(1-f*.4));g.restore();g.globalAlpha=1}}
  /* calm glass: the last bubbles rise, grow and are gone */
  if(!RM&&on){g.lineWidth=1.1;for(let i=0;i<(ind?6:13);i++){const u=T*(.3+.25*hsh(i))+hsh(i*2.3),f=u%1,c=floor(u);g.strokeStyle=`rgba(255,252,232,${.9*Math.sin(f*PI)})`;circ(W[0]+6+hsh(i*1.7+c*3.1)*(W[2]-12),lerp(W[1]+W[3]-3,Y0+3,f),.8+2.2*f);g.stroke()}}
  g.restore();g.fillStyle='rgba(255,255,255,.5)';rr(W[0]+4,W[1]+2.2,W[2]*.34,2,1);g.fill()}
 if(e===12){/* the stirring robot: a bridge, a head, a turning stirrer */const a=arc&&!RM?T*2:.5;g.strokeStyle='#e6ecf0';g.lineWidth=4;g.beginPath();for(let k=0;k<3;k++){const b=a+k*TAU/3;g.moveTo(0,-34);g.lineTo(Math.cos(b)*28,-34+Math.sin(b)*13)}g.stroke();lkPut(laS('rr',-80,-124,80,-6,q=>{for(const s of[-70,63]){q.fillStyle=s<0?'#dfe6ec':'#a9b6c2';q.fillRect(s,-92,7,70)}q.fillStyle='#8d99a6';rr(-72,-88,144,10,4,q);q.fill();q.fillStyle='#f4f7f9';rr(-72,-98,144,13,4,q);q.fill();q.fillStyle=ac;q.fillRect(-66,-90,132,2.4);q.fillStyle=mzLG(q,-4,4,MZW);q.fillRect(-4,-84,8,50);laBox(q,-15,-100,30,18,16,{r:6});mzEye(q,0,-90,4,ac)}),0,0)}
 if(e===13&&arc&&!RM){g.globalAlpha=.35+.15*Math.sin(T*2);g.drawImage(glowSpr('#fff0a0'),-70,-112,140,120);g.globalAlpha=1}
 if(e===14)lkPut(laS('rd',-66,-116,66,28,q=>{mzGlass(q,0,6,56,104,{rim:3});for(const s of[-34,34]){mzCyl(q,s,-92+Math.abs(s)*.4,5,7,MZW,.4)}mzCyl(q,0,-98,8,9,MZW,.4);q.fillStyle=ac;q.fillRect(-7.6,-101,15,2.4)}),0,0);
 const tap=F.state==='tapping'&&F.tapT>.6;if(fk>.02){g.fillStyle=tap?LEH:mix('#8a5a34',LEH,.5);g.fillRect(60,-5,28,8);if(tap){g.fillStyle=LEHI;g.fillRect(60,-2.4,28,3)}}
 laLamps(-60,e===14?46:54.5,3,8,1.8,ac,on);g.restore()})};
/* one clear glass plate: pale blue-green, a lit edge, a glint */
function lePlate(q,x,y,w,h){q.fillStyle='rgba(190,232,240,.72)';q.fillRect(x-w/2,y-h/2,w,h);q.strokeStyle='#6fb8c6';q.lineWidth=.9;q.strokeRect(x-w/2,y-h/2,w,h);if(w>8){q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=1.1;q.beginPath();q.moveTo(x-w*.3,y+h*.3);q.lineTo(x-w*.02,y-h*.32);q.moveTo(x-w*.05,y+h*.3);q.lineTo(x+w*.12,y-h*.1);q.stroke()}}
/* the cars: a closed heated pot with a lit window, or a rack of clear plates standing on edge. They stay upright round the corner */
function leCarArt(q,pl,v,k){const w=v?40:112,d=v?96:32,x=-w/2,y=v?-46:-16;q.fillStyle='rgba(38,52,70,.4)';rr(x+3,y+8,w,d+2,10,q);q.fill();if(v)for(const a of[-30,-10,14,34])for(const s of[-1,1]){q.fillStyle='#2b333d';rr(s*20-3,a-5,6,11,2.4,q);q.fill()}else for(const a of[-40,-24,24,40]){q.fillStyle='#27313b';circ(a,16,6,q);q.fill();q.fillStyle='#a9b6c2';circ(a,16,2.5,q);q.fill()}
 laBox(q,x,y,w,d,9,{r:10,ac:FPAL.a});
 if(pl){/* the rack */const L=v?72:92,D=v?26:22,rx=v?-13:-46,n=Math.round(k*8);if(v){q.fillStyle='#8d99a6';rr(rx,-44,D,L+4,4,q);q.fill();for(let i=0;i<n;i++){const Y=-36+i*8.6;q.fillStyle='rgba(196,236,244,.62)';q.fillRect(-11,Y-17,22,18);q.strokeStyle='#6fb8c6';q.lineWidth=.9;q.strokeRect(-11,Y-17,22,18);q.strokeStyle='#fff';q.lineWidth=1.3;q.beginPath();q.moveTo(-7,Y-2);q.lineTo(3,Y-15);q.stroke()}for(const Y of[-46,30]){q.fillStyle=FPAL.t;q.fillRect(-14,Y-14,3,18);q.fillRect(11,Y-14,3,18)}}
  else{q.fillStyle='#8d99a6';rr(rx,-20,L,13,3,q);q.fill();for(let i=0;i<n;i++){const X=-40+i*10;q.fillStyle='rgba(196,236,244,.7)';q.beginPath();q.moveTo(X,-10);q.lineTo(X+8,-17);q.lineTo(X+8,-46);q.lineTo(X,-39);q.closePath();q.fill();q.strokeStyle='#5fa9b8';q.lineWidth=.9;q.stroke();q.strokeStyle='#fff';q.lineWidth=1.3;q.beginPath();q.moveTo(X+.8,-38);q.lineTo(X+.8,-11);q.moveTo(X+2.4,-20);q.lineTo(X+6.4,-38);q.stroke()}for(const X of[-48,45]){q.fillStyle=FPAL.t;rr(X,-42,3.4,34,1.5,q);q.fill()}}return}
 /* the pot */mzCyl(q,0,-3,24,24,MZW,.42);mzBand(q,0,-8,24.4,3,FPAL.a,.42);mzDome(q,0,-27,22,13,MZW,1);q.fillStyle='#8d99a6';rr(18,-27,16,8,3,q);q.fill();q.fillStyle='#eef2f5';rr(17,-30,16,8,3,q);q.fill();laGl(q,-9,-22,18,11,5,k>.02?LEHG:LECG,k>.02?.3+.7*k:0);mzCyl(q,0,-38,5,4,MZG,.4)}
drawP5Cars=function(){const pl=era()>=10;
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),[x,y,a]=tlPt(t.x,onA);if(!inView(x,y,90))continue;
  const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring,mv=t.st==='go'||t.st==='back',vert=Math.abs(Math.sin(a))>.5,kb=Math.ceil(clamp(k,0,1)*8)/8;dpB(x-(vert?20:56),y-(vert?46:14),vert?40:112,vert?96:32,24);
  lkPut(laS('ca'+(pl?1:0)+(vert?1:0)+kb,-62,-66,62,64,q=>leCarArt(q,pl,vert,kb)),x,y);
  if(mv){const s=Math.sign(Math.cos(a)||1);if(vert){laLamp(g,x-12,y+45,2,FPAL.c,1);laLamp(g,x+12,y+45,2,FPAL.c,1)}else{laLamp(g,x+50*s,y+5,2.2,FPAL.c,1);laLamp(g,x-50*s,y+5,2.2,FPAL.r,1)}}
  if(pour&&!pl)stream(x+34,y-26,700,684,.5);
  if(t.load>.5){const s2=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s2).width+8,lx=vert?x:min(x,TL.A[2][0]-72),ly=vert?y-82:y-64;LBL.push({k:'tp'+t.i,x:lx-w/2,y:ly,w,h:15,pr:0,ax:lx,f:(qx,qy)=>txt(s2,qx+w/2,qy+7,10,pl?C.ui:C.moltenhi,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping){const[cx,cy]=tlPt(tc.x,true);if(!pl)stream(cx-22,TL.yF-6,cx-4,cy-34,.5)}};

/* ===== era 9: the submerged combustion melter ===== */
ZN.pls.col=HIRE.pls.col=ROUTES.pls.col='#f0a45a';
/* a round water-cooled vessel; the glass boils in its open top, the burners stand in a ring round its foot. LESB: foot, height, bath */
const LESB={k:.56,H:58,y:36,r:70};
function leSubArt(q,nt,h){const R=P5G.pls.R,B=LESB,yb=R.y+B.y,yt=yb-B.H,r=R.r;q.fillStyle='rgba(38,52,70,.36)';q.beginPath();q.ellipse(R.x+3,yb+3,r+5,(r+5)*B.k,0,0,TAU);q.fill();
 mzCyl(q,R.x,yb,r,B.H,MZW,B.k);/* cooling panels: seams that follow the curve */q.strokeStyle='rgba(90,108,126,.32)';q.lineWidth=1.3;q.beginPath();for(let i=1;i<12;i++){const a=i/12*PI,X=R.x+Math.cos(a)*r,Y=Math.sin(a)*r*B.k;q.moveTo(X,yt+Y+2);q.lineTo(X,yb+Y-3)}q.stroke();mzBand(q,R.x,yt+9,r+.6,5,'#f0a45a',B.k);
 /* small windows round the vessel */for(let i=0;i<5;i++){const a=PI*(.2+i*.15),X=R.x+Math.cos(a)*r,Y=yt+Math.sin(a)*r*B.k+17,w=15*Math.sin(a)+2;laGl(q,X-w/2,Y,w,11,4,h?LEHG:LECG,1)}
 /* the rim and the bath */q.fillStyle='#ffffff';q.beginPath();q.ellipse(R.x,yt,r,r*B.k,0,0,TAU);q.fill();q.strokeStyle='#8d99a6';q.lineWidth=1.2;q.stroke();for(let i=0;i<24;i++){const a=i/24*TAU;q.strokeStyle='rgba(90,108,126,.4)';q.beginPath();q.moveTo(R.x+Math.cos(a)*(B.r+3),yt+Math.sin(a)*(B.r+3)*B.k);q.lineTo(R.x+Math.cos(a)*(r-2),yt+Math.sin(a)*(r-2)*B.k);q.stroke()}q.strokeStyle='#8fc0ea';q.lineWidth=2.4;q.beginPath();q.ellipse(R.x,yt,B.r+7,(B.r+7)*B.k,0,0,TAU);q.stroke();
 q.fillStyle='#6b4330';q.beginPath();q.ellipse(R.x,yt,B.r+2,(B.r+2)*B.k,0,0,TAU);q.fill();q.save();q.beginPath();q.ellipse(R.x,yt,B.r,B.r*B.k,0,0,TAU);q.clip();const c=q.createRadialGradient(R.x-10,yt+4,4,R.x,yt+6,B.r);if(h){c.addColorStop(0,'#ffe08a');c.addColorStop(.55,'#ffa034');c.addColorStop(1,'#c9501a')}else{c.addColorStop(0,'#6a4a3a');c.addColorStop(1,'#3c2a22')}q.fillStyle=c;q.fillRect(R.x-r,yt-r,2*r,2*r);/* the far wall inside */const w=q.createLinearGradient(0,yt-B.r*B.k,0,yt-B.r*B.k+16);w.addColorStop(0,h?'rgba(120,40,10,.75)':'rgba(20,12,8,.7)');w.addColorStop(1,'rgba(120,40,10,0)');q.fillStyle=w;q.fillRect(R.x-r,yt-r,2*r,r*.9);q.restore();
 /* gas and oxygen ring main with a burner at every branch */q.strokeStyle='#5c8fb5';q.lineWidth=7;q.beginPath();q.ellipse(R.x,yb-6,r+4,(r+4)*B.k,0,.25,PI-.25);q.stroke();q.strokeStyle='#a9d3f0';q.lineWidth=4;q.beginPath();q.ellipse(R.x,yb-7,r+4,(r+4)*B.k,0,.25,PI-.25);q.stroke();
 for(let i=0;i<nt;i++){const a=PI*.14+i*PI*.72/max(1,nt-1),X=R.x+Math.cos(a)*(r+4),Y=yb-7+Math.sin(a)*(r+4)*B.k;q.fillStyle='#7f8d9a';rr(X-6,Y-6,12,16,3,q);q.fill();q.fillStyle='#fff';rr(X-6,Y-9,11,15,3,q);q.fill();q.fillStyle=h?FPAL.c:'#90a0ae';circ(X-.5,Y-2,3,q);q.fill()}}
const lePlsBurn=(i,n)=>{const R=P5G.pls.R,B=LESB,a=i*TAU/n+.5;return[R.x+Math.cos(a)*B.r*.52,R.y+B.y-B.H+Math.sin(a)*B.r*.52*B.k]};
function leSub(){if(!B_('pls')||mbSt('pls')==='gone')return;const q=P5G.pls;if(!inView(-1220,1760,460))return;
 const run=era()===9,live=run?PLS.heat:0,mb=mbOn('pls'),on=run&&PLS.rate>.01,hk=clamp(PLS.rate/max(.01,plsCap()),0,1),R=q.R,B=LESB,yb=R.y+B.y,ty=yb-B.H,ri=B.r,nt=nTorch();
 SK.pipe(g,[[-1600,1604],[-1600,1640],[-1300,1640],[-1300,R.y+40],[R.x-R.r+6,R.y+40]],5,'#cfd8e3',T,{flow:on?'#4fd8ff':null,speed:26});SK.pipe(g,[[q.cond.x0+20,q.cond.y0],[q.cond.x0+20,1614],[-1607,1614],[-1607,1580]],4,'#8fc0ea',T,{flow:on?'#ffffff':null,speed:22});
 /* outlet to the car line */
 const tpy=q.tapY,hc=on&&RJ.tapping,ox=R.x+R.r-10;lkPut(laS('so',ox-4,tpy-20,P5G.A-4,tpy+24,q=>{for(const X of[ox+70,ox+160,ox+250]){q.fillStyle='#8d99a6';q.fillRect(X,tpy+4,6,14)}laBox(q,ox,tpy-7,P5G.A-8-ox,17,5,{r:5});q.fillStyle='#7d5d4b';q.fillRect(ox+6,tpy-8,P5G.A-20-ox,7)}),0,0);if(hc){g.fillStyle=LEH;g.fillRect(ox+6,tpy-7.4,P5G.A-20-ox,6);g.fillStyle=LEHI;g.fillRect(ox+6,tpy-5.6,P5G.A-20-ox,2.4)}
 /* sand and batch silo, and a screw in a tube up to the melter's rim */
 const s=q.silo,ff=clamp(S.p5.fines/finesCap(),0,1),fb=Math.ceil(ff*8)/8,HS=66;
 lkTall(s.y+16,[s.x-38,s.y-64,s.x+38,s.y+18],()=>{lkPut(laS('ss'+fb,s.x-42,s.y-92,s.x+42,s.y+38,q=>{leCan(q,s.x,s.y,s.r,HS,'#eef2f5',{bands:[[5,6,'#f0a45a',.6],[94,6,'#f0a45a',.6]]});leMouth(q,s.x,leTop(s.y,s.r,HS),s.r-3,fb,null);leGauge(q,s.x,s.y-16,40)}),0,0);leLevel(s.x,s.y-16,40,ff,BATCH)});
 lkTall(R.y+B.y+R.r*B.k,[R.x-R.r,ty-44,R.x+R.r,yb+40],()=>{
 laHC('su'+nt,R.x-R.r-14,ty-R.r*B.k-6,R.x+R.r+14,yb+R.r*B.k+14,live,(c,h)=>leSubArt(c,nt,h));
 /* the melt: it boils */
 g.save();g.beginPath();g.ellipse(R.x,ty,ri,ri*B.k,0,0,TAU);g.clip();
 /* batch thrown in at the west side is swallowed */
 if(live>.1)for(let i=0;i<9;i++){const f=((RM||!on?.3:T*.5)+i/9)%1;g.globalAlpha=1-f;g.fillStyle=i%2?BATCH:BATCH2;g.beginPath();g.ellipse(R.x-ri+8+f*34,ty+(hsh(i*2.3)-.5)*30*(.4+f),7*(1-f*.6),4*(1-f*.6),0,0,TAU);g.fill()}g.globalAlpha=1;
 if(on||live>.3){const pw=on?.5+.5*hk:.25;/* white-hot light where each burner fires up from below */const gs=glowSpr('#fff2b8');for(let i=0;i<nt;i++){const[bx,by]=lePlsBurn(i,nt),fl=RM||!on?1:.85+.15*Math.sin(T*13+i*2),r=34*pw*fl+8;g.drawImage(gs,bx-r,by-r*.6,2*r,1.2*r)}
  if(on)for(let i=0;i<30;i++){const u=(RM?hsh(i*3.3):T*(.9+.8*hsh(i))+hsh(i*3.3)),f=u%1,c=floor(u),[bx,by]=lePlsBurn(i%nt,nt),a=hsh(i*1.9+c*2.7)*TAU,d=(6+26*hsh(i*4.1+c))*(.35+f),px=bx+Math.cos(a)*d,py=by+Math.sin(a)*d*B.k,r=(3+8*hsh(i*2.1+c))*pw*(f<.75?.3+f*.95:1.1+(f-.75)*2);
    if(f<.75){/* a dome of glass that swells */g.fillStyle='rgba(190,74,18,.4)';g.beginPath();g.ellipse(px+1,py+r*.35,r*1.15,r*.6,0,0,TAU);g.fill();g.fillStyle='rgba(255,190,88,.92)';circ(px,py-r*.25,r);g.fill();g.fillStyle='rgba(255,250,215,.9)';circ(px-r*.35,py-r*.6,r*.32);g.fill()}
    else{g.strokeStyle=`rgba(255,248,205,${(1-f)*3.6})`;g.lineWidth=2;g.beginPath();g.ellipse(px,py,r,r*.55,0,0,TAU);g.stroke();for(let k=0;k<3;k++){const q2=hsh(k+i+c)*TAU;g.fillStyle=`rgba(255,226,140,${(1-f)*3.6})`;circ(px+Math.cos(q2)*r*1.4,py+Math.sin(q2)*r*.7-7*Math.sin((f-.75)*4*PI),1.8);g.fill()}}}}
 g.restore();
 /* the feed screw */
 const X0=s.x+s.r-4,Y0=s.y-34,X1=R.x-ri+4,Y1=ty-14,L=hyp(X1-X0,Y1-Y0),an=Math.atan2(Y1-Y0,X1-X0);lkPut(laS('sf',X0-14,min(Y0,Y1)-22,X1+18,s.y+34,q=>{for(const u of[.3,.66]){const X=lerp(X0,X1,u),Y=lerp(Y0,Y1,u);q.fillStyle='#8d99a6';q.fillRect(X-3,Y,6,s.y+28-Y)}lkPipe(q,[[X0,Y0],[X1,Y1],[X1+8,Y1+12]],17,'#e6ebf0');q.save();q.translate(X0,Y0);q.rotate(an);q.fillStyle='#49545f';rr(14,-5.5,L-34,8.5,4,q);q.fill();q.fillStyle='#a9cbd8';rr(15,-4.6,L-36,6.6,3,q);q.fill();q.restore()}),0,0);
 g.save();g.translate(X0,Y0);g.rotate(an);rr(16,-4.4,L-38,6.2,3);g.clip();leItems(on?1:.3,'b',0,['sub',on])(g,L,9,T);g.restore();
 if(on&&!RM)laLit(R.x,ty,R.r+30,(R.r+30)*.6,'#ffb04a',.28)});
 /* steam to the condenser */
 const c=q.cond;SK.pipe(g,[[R.x+R.r-6,R.y-32],[c.x0+50,R.y-32],[c.x0+50,c.y1-4]],8,'#d5dde4',T,{flow:on?'rgba(255,255,255,.9)':null,speed:30});
 const st=q.stack;lkTall(c.y1,[c.x0,c.y0-100,c.x1,c.y1],()=>{lkPut(laS('sc',c.x0-6,c.y0-122,c.x1+8,c.y1+6,q=>{leCan(q,st.x,st.y+8,13,96,'#f1f5f7',{bands:[[60,8,'#8fc0ea',.6],[142,7,'#8fc0ea',.6]],open:'#39454f'});laBox(q,c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,38,{r:9,ac:'#8fc0ea',seam:4});for(const d of[30,78])laFanP(q,c.x0+d,c.y1-19,14)}),0,0);for(const d of[30,78])laFan(c.x0+d,c.y1-19,14,on?9:0);if(on&&!RM)mzSmoke(st.x,st.y-86,5,56,13,.3,.3+.4*hk,3)});
 if(mb)mbVeil(s.x-s.r-14,c.y0-24,c.x1+14,R.y+R.r+14,R.x,R.y+R.r+2)}
drawPLS=leSub;
/* the plants stand in halls of their own now: no frame is laid round them */
futPlantsTop=function(){};

/* ===== era 10: the sol-gel hall ===== */
const LEGB={d:58,H:20};/* a bath: depth and height of its clear front */
function leGel(){if(!B_('ew'))return;const w=P5G.ew;if(!inView(-1220,2160,460))return;
 const run=era()>=10,live=run?EW.heat:0,mk=EW.rate>.01,hvOn=run&&EW.harv>.01,n=nTankE(),cf=clamp(S.p5.cath/max(1,cathCap()),0,1),hv=P5.hv,W2=w.hx1-w.hx0,tw=(W2-50)/4,th=LEGB.d,H=LEGB.H,at=i=>[w.hx0+14+(i%4)*(tw+8),w.hy0+20+floor(i/4)*(th+18)];
 const l=w.leach,r=w.rect;
 SK.pipe(g,[[l.x+l.r,l.y],[w.hx0+10,l.y]],5,'#bfe6f2',T,{flow:mk&&live>.1?'#ffffff':null,speed:20});
 lkPut(laS('gh'+n,r.x0-6,w.hy0-30,w.hx1+6,w.hy1+8,q=>{
  /* warm-water unit: keeps the baths at an even warmth */
  lkPipe(q,[[r.x1-6,r.y0+44],[w.hx0+4,r.y0+44]],8,'#f3b08c');laBox(q,r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,38,{r:9,ac:'#f3b08c',rec:1});laGl(q,r.x0+12,r.y1-31,r.x1-r.x0-24,16,5,['#ffe7da','#f7b795','#cf7f58'],.7);
  leHallB(q,w.hx0,w.hy0,w.hx1,w.hy1,12,Object.assign({lit:1},LEW));
  for(let i=0;i<12;i++){const[x0,y0]=at(i);if(i>=n){q.fillStyle='rgba(255,255,255,.45)';rr(x0,y0,tw,th,7,q);q.fill();continue}
   q.fillStyle='rgba(40,70,90,.22)';rr(x0+5,y0+6,tw,th,8,q);q.fill();
   /* the water seen from above, then the clear front of the bath */const k=q.createLinearGradient(x0,y0-H,x0+tw,y0+th-H);k.addColorStop(0,'#e9fbff');k.addColorStop(.5,'#b5e4f0');k.addColorStop(1,'#7fc4da');q.fillStyle='#ffffff';rr(x0,y0-H+4,tw,th,8,q);q.fill();q.fillStyle=k;rr(x0+4,y0-H+8,tw-8,th-9,5,q);q.fill();const s=q.createLinearGradient(0,y0-H+8,0,y0-H+20);s.addColorStop(0,'rgba(30,90,120,.3)');s.addColorStop(1,'rgba(30,90,120,0)');q.fillStyle=s;q.fillRect(x0+5,y0-H+8,tw-10,12);
   q.fillStyle='#8d99a6';rr(x0,y0+th-H,tw,H+2,4,q);q.fill();laGl(q,x0+5,y0+th-H+2,tw-10,H-6,4,LEWA,1,'#dfe8ee');q.fillStyle='#f3a27a';q.fillRect(x0+8,y0+th-1.6,tw-16,2)}
  leHallF(q,w.hx0,w.hy1,w.hx1,8,{wall:'#eef2f4',ac:'#5cc8e8'})}),0,0);
 laLamps(r.x0+14,r.y1-37,6,12,2,FPAL.g,mk&&live>.1);
 /* the solution tank: a clear, slowly stirred bath */
 lkTall(l.y+18,[l.x-40,l.y-54,l.x+40,l.y+20],()=>{const HT=46,yt=leTop(l.y,l.r-2,HT);lkPut(laS('gl',l.x-44,yt-24,l.x+44,l.y+38,q=>{leCan(q,l.x,l.y,l.r-2,HT,'#eef3f6',{bands:[[5,6,'#5cc8e8',.6]]});laGl(q,l.x-22,l.y-10,44,26,8,LEWA,.9);q.fillStyle='#ffffff';q.beginPath();q.ellipse(l.x,yt,l.r-2,(l.r-2)*.44,0,0,TAU);q.fill();const k=q.createLinearGradient(l.x-30,0,l.x+30,0);k.addColorStop(0,'#f2fdff');k.addColorStop(1,'#8fd0e2');q.fillStyle=k;q.beginPath();q.ellipse(l.x,yt+1,l.r-6,(l.r-6)*.42,0,0,TAU);q.fill()}),0,0);
  const a=RM?.4:lePhase('gelst',mk&&live>.1)*1.2;g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=4;g.beginPath();g.moveTo(l.x-Math.cos(a)*26,yt-Math.sin(a)*10);g.lineTo(l.x+Math.cos(a)*26,yt+Math.sin(a)*10);g.stroke();lkPut(laS('gm',-10,-30,10,6,q=>{q.fillStyle='#8d99a6';q.fillRect(-2,-16,4,16);mzCyl(q,0,-10,8,12,MZW,.42);mzDome(q,0,-22,7,5,MZW,1)}),l.x,yt)});
 for(let i=0;i<n;i++){const[x0,y0]=at(i),row=floor(i/4),lifted=hvOn&&hv.row===row&&hv.t<.6;
  /* plates standing in the bath, a little bigger the longer they have grown; each leans a little, so its clear face shows */
  const gk=.45+.55*clamp(cf*.7+.3*((hsh(i)+(RM||!mk?0:T*.03))%1),0,1),y1=y0+th-H-6;for(let k=0;k<5;k++){if(lifted&&k%2===0)continue;const px=x0+14+k*(tw-32)/4,hh=36*gk,ww=13,sl=8;
   g.fillStyle='rgba(30,100,130,.28)';g.beginPath();g.ellipse(px+ww*.6+2,y1-2,11,3.4,-.4,0,TAU);g.fill();
   g.fillStyle='rgba(236,253,255,.6)';g.beginPath();g.moveTo(px,y1-hh);g.lineTo(px+ww,y1-hh-sl);g.lineTo(px+ww,y1-sl);g.lineTo(px,y1);g.closePath();g.fill();g.strokeStyle='rgba(63,151,176,.8)';g.lineWidth=1;g.stroke();g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.moveTo(px+.9,y1-hh+1);g.lineTo(px+.9,y1-1);g.moveTo(px+3,y1-hh*.25);g.lineTo(px+ww-3,y1-hh*.8-sl*.6);g.stroke()}
  /* slow ripples */
  if(mk&&live>.2&&!RM){const f=(T*.22+hsh(i*3))%1;g.strokeStyle=`rgba(255,255,255,${.65*(1-f)})`;g.lineWidth=1.1;g.beginPath();g.ellipse(x0+tw*(.25+.5*hsh(i*7)),y0+20,4+f*18,2+f*7,0,0,TAU);g.stroke()}}
 /* the lifting robot: a white bridge over the baths, a trolley with soft grippers, three clear plates under it */
 {const gy=w.hy0+20+hv.row*(th+18)+th/2-H,gx=hvOn?lerp(w.hx0+60,w.hx1-40,(hv.row+hv.t)%1):w.hx0+60,busy=hvOn&&hv.t<.6;
  if(busy)for(let k=0;k<3;k++){const px=gx-17+k*11,py=gy-2+k*2;g.fillStyle='rgba(206,242,250,.72)';g.beginPath();g.moveTo(px,py);g.lineTo(px+12,py-6);g.lineTo(px+12,py+30);g.lineTo(px,py+36);g.closePath();g.fill();g.strokeStyle='#4f9fb6';g.lineWidth=1;g.stroke();g.strokeStyle='#fff';g.lineWidth=1.4;g.beginPath();g.moveTo(px+2.4,py+26);g.lineTo(px+9.6,py+2);g.stroke()}
  lkPut(laS('gr',w.hx0+2,-40,w.hx1-2,34,q=>{for(const X of[w.hx0+8,w.hx1-15]){q.fillStyle='#8d99a6';q.fillRect(X,-18,7,42)}q.fillStyle='rgba(30,60,80,.16)';q.fillRect(w.hx0+14,10,W2-28,6);q.fillStyle='#8d99a6';rr(w.hx0+6,-20,W2-12,11,4,q);q.fill();q.fillStyle='#f8fafb';rr(w.hx0+6,-29,W2-12,13,4,q);q.fill();q.fillStyle='#5cc8e8';q.fillRect(w.hx0+12,-19,W2-24,2)}),0,gy);
  lkPut(laS('gt'+(busy?1:0),-22,-46,24,12,q=>{laBox(q,-17,-18,34,20,16,{r:6});mzEye(q,0,-7,4,busy?FPAL.c:'#90a0ae');for(const X of[-12,9]){q.fillStyle='#59656f';rr(X,1,4,8,1.6,q);q.fill()}}),gx,gy-8)}
 /* the plate rack and the belt out to the wagon */
 const sk=w.stack,ns=Math.round(clamp(S.rj.hearth/hearthCap(),0,1)*8);
 lkPut(laS('gk'+ns,sk.x-30,sk.y-60,sk.x+32,sk.y+36,q=>{laBox(q,sk.x-25,sk.y-26,50,56,12,{r:7,ac:'#5cc8e8'});q.fillStyle='#b9c6d1';rr(sk.x-20,sk.y-33,40,42,4,q);q.fill();for(let i=0;i<ns;i++){const X=sk.x-17+i*4.4;q.fillStyle='rgba(200,238,246,.6)';q.beginPath();q.moveTo(X,sk.y+6);q.lineTo(X+6,sk.y-4);q.lineTo(X+6,sk.y-48);q.lineTo(X,sk.y-38);q.closePath();q.fill();q.strokeStyle='#5fa9b8';q.lineWidth=.8;q.stroke();q.strokeStyle='#fff';q.lineWidth=1.2;q.beginPath();q.moveTo(X+.7,sk.y-37);q.lineTo(X+.7,sk.y+5);q.stroke()}for(const X of[sk.x-23,sk.x+20]){q.fillStyle='#8d99a6';rr(X,sk.y-40,3.4,48,1.6,q);q.fill()}}),0,0);
 leBelt([sk.x+25,w.fill],[P5G.A-20,w.fill],18,(q,L)=>{if(!RJ.tapping)return;for(let i=0;i<3;i++)lePlate(q,((RM?i/3:T*.6+i/3)%1)*(L-10)+5,0,16,13)},{f:1})}
drawEW=leGel;

/* ===== eras 8–14: supply, control room, plants laid down ===== */
/* the supply strip: booster transformer, oxygen plant, batch silos, on the solids of the old supply plants */
LK.futSupply=()=>{const a=lv('kull')?1:0,b=lv('o2')?1:0,c=lv('kalk')?1:0,run=F.arc>0||F.bath>.5,any=a+b+c;if(!inView(830,110,260))return true;
 laHC('fs'+a+b+c,604,-10,1060,200,run?1:0,(q,h)=>{
  /* a cable duct set in the floor */q.fillStyle='#a9b6c2';rr(622,178,400,11,5,q);q.fill();q.fillStyle='#e9eef2';rr(622,176,400,10,5,q);q.fill();q.fillStyle=h?FPAL.c:'#b9c6d1';q.fillRect(628,180,388,1.6);
  if(a){laBox(q,668,76,94,92,48,{r:7,ac:'#f2b84b'});q.fillStyle='#8d99a6';for(let i=0;i<13;i++){rr(675+i*6.4,126,4,28,1.6,q);q.fill()}q.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<13;i++)q.fillRect(675+i*6.4,126,1.2,28);for(let i=0;i<3;i++){const X=690+i*25;mzCyl(q,X,58,5,14,['#ffffff','#c9b8a6','#7a5a44'],.4);q.fillStyle='#c98a4a';circ(X,43,2.8,q);q.fill()}lkPipe(q,[[715,166],[715,180]],6,'#c98a4a')}
  if(b){/* the air is split in the cold tower; oxygen waits in the round tanks */laBox(q,790,96,44,58,72,{r:6,ac:'#4f9ee0'});q.strokeStyle='rgba(80,100,115,.25)';q.lineWidth=1.2;q.beginPath();for(let y=98;y<150;y+=16){q.moveTo(791,y);q.lineTo(833,y)}q.stroke();q.font=`800 14px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#2f6fa8';q.fillText('O₂',812,118);for(let i=0;i<2;i++)leCan(q,858+i*36,134,17,62,'#f3f6f8',{bands:[[8,6,'#4f9ee0',.6],[78,6,'#4f9ee0',.6]],dome:14});lkPipe(q,[[834,140],[905,150]],5,'#8fc0ea');lkPipe(q,[[812,154],[812,180]],6,'#8fc0ea')}
  if(c){for(let i=0;i<2;i++){const X=958+i*46;leCan(q,X,104,20,60,'#f3f3ec',{bands:[[6,6,'#2fb58c',.6]],dome:12});leGauge(q,X,62,36);q.fillStyle=i?LEG[2]:BATCH;rr(X-2.2,70,4.4,28,2,q);q.fill()}laBox(q,932,112,104,16,8,{r:4})}
  if(!any)for(let i=0;i<3;i++){/* nothing standing: low cable pits with lids */const X=680+i*110;laBox(q,X,96,80,54,6,{r:8});q.fillStyle='#b9c6d1';for(let k=0;k<5;k++){rr(X+10,98+k*8,60,4,2,q);q.fill()}}});
 if(run&&!RM){g.fillStyle='#fff';g.fillRect(626+(T*120)%370,179.6,24,2.4)}return true};
/* the control room: low glass walls, a dark mimic wall along the north side with the plant drawn in light */
LK.futCR=()=>{const b=CRB,w=b.x1-b.x0,h=b.y1-b.y0;if(!inView((b.x0+b.x1)/2,(b.y0+b.y1)/2,200))return true;
 lkPut(laS('fc',b.x0-6,b.y0-34,b.x1+6,b.y1+8,q=>{const k=q.createLinearGradient(b.x0,b.y0,b.x1,b.y1);k.addColorStop(0,'#eef4f7');k.addColorStop(1,'#cddae2');q.fillStyle=k;rr(b.x0,b.y0,w,h,10,q);q.fill();q.strokeStyle='rgba(120,150,170,.22)';q.lineWidth=1;q.beginPath();for(let x=b.x0+32;x<b.x1-4;x+=32){q.moveTo(x,b.y0+20);q.lineTo(x,b.y1-6)}for(let y=b.y0+42;y<b.y1-4;y+=32){q.moveTo(b.x0+4,y);q.lineTo(b.x1-4,y)}q.stroke();
  const s=q.createLinearGradient(b.x0,0,b.x0+24,0);s.addColorStop(0,'rgba(40,64,84,.22)');s.addColorStop(1,'rgba(40,64,84,0)');q.fillStyle=s;q.fillRect(b.x0+3,b.y0+16,24,h-24);
  /* side walls of glass, the front wall lower */for(const x of[b.x0,b.x1-5]){q.fillStyle='rgba(150,205,225,.5)';q.fillRect(x,b.y0-10,5,h+2);q.fillStyle='#ffffff';q.fillRect(x,b.y0-14,5,h-1)}
  const f=q.createLinearGradient(0,b.y1-13,0,b.y1);f.addColorStop(0,'rgba(225,246,252,.8)');f.addColorStop(1,'rgba(130,185,205,.65)');q.fillStyle=f;q.fillRect(b.x0,b.y1-13,w,13);q.fillStyle='#ffffff';q.fillRect(b.x0,b.y1-17,w,4.5);q.fillStyle='rgba(60,90,110,.35)';q.fillRect(b.x0,b.y1-2,w,2.4);for(let x=b.x0;x<=b.x1-4;x+=(w-4)/4){q.fillStyle='#dfe8ee';q.fillRect(x,b.y1-15,4,15)}
  /* the mimic wall */laBox(q,b.x0+4,b.y0-2,w-8,20,26,{r:5});q.fillStyle='#12242f';rr(b.x0+10,b.y0-7,w-20,22,4,q);q.fill();const m=q.createLinearGradient(0,b.y0-7,0,b.y0+15);m.addColorStop(0,'rgba(120,220,245,.22)');m.addColorStop(1,'rgba(120,220,245,.03)');q.fillStyle=m;rr(b.x0+10,b.y0-7,w-20,22,4,q);q.fill();
  /* tank, channel, lehr and stores as light drawings */q.strokeStyle='#5fd3ea';q.lineWidth=1.3;const X=b.x0+16,Y=b.y0+9,u=(w-32)/10;q.beginPath();q.rect(X,Y-10,u*1.8,10);q.moveTo(X+u*1.8,Y-3);q.lineTo(X+u*4,Y-3);q.rect(X+u*4,Y-8,u*3.4,7);q.moveTo(X+u*7.4,Y-4);q.lineTo(X+u*8.2,Y-4);q.rect(X+u*8.2,Y-11,u*1.6,11);q.stroke();q.fillStyle='#ffb245';q.fillRect(X+1.6,Y-6,u*1.8-3,4.6)}),0,0);
 const on=F.rate>0||F.state==='tapping',u=(w-32)/10;laLamps(b.x0+16+u*2.2,b.y0+6,3,u*.6,1.5,LEH,on);laLamps(b.x0+16+u*4.6,b.y0+4.6,5,u*.6,1.4,FPAL.g,CAST.on);
 const k=F.state==='tapping'?1:0;
 desk(CRDESK.furnace.x,CRDESK.furnace.y,t_('OVN'),F.rate>0||G.ctl==='furnace'||k>0,G.ctl==='furnace'?1:null,seatsAt('ovn'));
 desk(CRDESK.ladle.x,CRDESK.ladle.y,t_('ØSEKRAN'),CRm.ose.state!=='idle',G.crane==='ose'?1:null);
 if(B_('strang'))desk(CRDESK.caster.x,CRDESK.caster.y,t_('STRENG'),CAST.on,G.ctl==='caster'?1:null,seatsAt('strang'));
 for(const d of ctlDesks()){if((d.crane&&G.crane===d.crane)||G.ctl===d.id){const hw=max(24,(seatsAt(d.id==='furnace'?'ovn':'strang')*SEAT+20)/2);g.strokeStyle=rgba(C.good,.9);g.lineWidth=2.5;rr(d.x-hw,d.y-14,2*hw,42,8);g.stroke()}}return true};
/* a plant laid down keeps standing where it is, cold and with its lights out; a plate says so */
LK.futVeil=(x0,y0,x1,y1,cx,cy)=>{if(inView(cx,cy,90))lkTall(y1+1,null,()=>laOff(cx,cy));return true};
/* the old furnaces on the reserve plots: the cold body as it was, under a clear dust cover held by a light frame */
LK.futMB=()=>{for(const u of MBK){if(!mbOn(u)||u==='rj')continue;const G2=mbGeo(u);if(!G2)continue;const z=G2.z;if(!inView((z.x0+z.x1)/2,(z.y0+z.y1)/2,260))continue;if(MBC[u])try{g.drawImage(MBC[u],z.x0,z.y0,z.x1-z.x0,z.y1-z.y0)}catch(e){}LK.futVeil(0,0,0,0,G2.cx,G2.cy+(MBU[u].kind==='sm'?112:116))}return true};

/* a cleared plot of the future: a lawn with a low white kerb, rows of tilted solar panels on legs, round bushes. Same places as in 5h_layout */
{const C0=clrBake;clrBake=function(f,z,K){if(!(FUT()&&FUTOK))return C0(f,z,K);const w=z.x1-z.x0,h=z.y1-z.y0,r=seeded(31+ZONES.indexOf(z)*7),ix0=z.x0+14,iy0=z.y0+40,ix1=z.x1-14,iy1=z.y1-14;
 f.fillStyle='rgba(40,60,56,.3)';SK.rr(f,z.x0+3,z.y0+5,w,h,16);f.fill();f.fillStyle='#aebac0';SK.rr(f,z.x0,z.y0,w,h,16);f.fill();f.fillStyle='#f2f5f6';SK.rr(f,z.x0,z.y0-3,w,h-1,16);f.fill();
 const k=f.createLinearGradient(z.x0,z.y0,z.x1,z.y1);k.addColorStop(0,'#a9cf9c');k.addColorStop(1,'#86b27e');f.fillStyle=k;SK.rr(f,z.x0+7,z.y0+4,w-14,h-15,11);f.fill();f.save();SK.rr(f,z.x0+7,z.y0+4,w-14,h-15,11);f.clip();f.fillStyle='rgba(255,255,255,.09)';for(let y=z.y0+4,i=0;y<z.y1;y+=30,i++)if(i%2)f.fillRect(z.x0,y,w,30);const s=f.createLinearGradient(0,z.y0+4,0,z.y0+14);s.addColorStop(0,'rgba(30,60,40,.28)');s.addColorStop(1,'rgba(30,60,40,0)');f.fillStyle=s;f.fillRect(z.x0,z.y0,w,14);for(let i=0;i<w*h/700;i++){f.fillStyle=r()<.5?'rgba(50,100,56,.22)':'rgba(235,250,215,.28)';f.fillRect(z.x0+8+r()*(w-16),z.y0+6+r()*(h-22),1.6,3)}f.restore();
 const pw=40,ph=20,gx=5,gy=24,bw=4*pw+3*gx,lane=36,nb=max(1,floor((ix1-ix0-44+lane)/(bw+lane))),ox=ix0+(ix1-ix0-(nb*bw+(nb-1)*lane))/2,H=9;
 for(let y=iy0+26;y+ph<iy1-22;y+=ph+gy)for(let b=0;b<nb;b++)for(let c=0;c<4;c++){const x=ox+b*(bw+lane)+c*(pw+gx);if(koHit(K,x+pw/2,y+ph/2,pw/2+4))continue;
  /* shadow, legs, then the leaning panel: its far edge high, its near edge low */f.fillStyle='rgba(30,62,44,.34)';f.beginPath();f.moveTo(x+6,y+ph+1);f.lineTo(x+pw+3,y+ph+1);f.lineTo(x+pw+14,y+6);f.lineTo(x+17,y+6);f.fill();f.fillStyle='#8b98a4';for(const a of[5,pw-8]){f.fillRect(x+a,y-H+8,3,ph+2)}
  const P=(o,q)=>{f.beginPath();f.moveTo(x+3-o,y-H-o);f.lineTo(x+pw+3+o,y-H-o);f.lineTo(x+pw+o,y+ph-4+o);f.lineTo(x-o,y+ph-4+o);f.closePath();f.fillStyle=q;f.fill()};
  P(1.6,'#eef3f6');const g0=f.createLinearGradient(x,y-H,x+pw,y+ph);g0.addColorStop(0,'#5f9fcb');g0.addColorStop(.45,'#2f6a99');g0.addColorStop(1,'#1c4569');P(0,g0);f.strokeStyle='rgba(190,226,245,.5)';f.lineWidth=.8;f.beginPath();for(let i=1;i<4;i++){f.moveTo(x+3+i*pw/4,y-H);f.lineTo(x+i*pw/4,y+ph-4)}f.moveTo(x+1.5,y+3);f.lineTo(x+pw+1.5,y+3);f.stroke();
  f.fillStyle='rgba(255,255,255,.32)';f.beginPath();f.moveTo(x+10,y-H);f.lineTo(x+18,y-H);f.lineTo(x+9,y+ph-4);f.lineTo(x+3,y+ph-4);f.fill();f.fillStyle='#93a1ad';f.fillRect(x-1.6,y+ph-2.4,pw+3.2,2.4)}
 const bush=(x,y,s)=>{if(koHit(K,x,y,s+4))return;f.fillStyle='rgba(30,62,44,.34)';f.beginPath();f.ellipse(x+5,y+s*.55,s*1.1,s*.6,0,0,TAU);f.fill();for(const[a,b,u]of[[-.5,.1,.62],[.5,.12,.6],[0,-.35,.78]]){const X=x+a*s,Y=y+b*s,q=f.createRadialGradient(X-u*s*.4,Y-u*s*.5,1,X,Y,u*s);q.addColorStop(0,'#c4e6a8');q.addColorStop(.55,'#74ab68');q.addColorStop(1,'#437a49');f.fillStyle=q;SK.circ(f,X,Y,u*s);f.fill()}};
 const step=150;for(let x=ix0+20;x<=ix1-20;x+=step){bush(x,iy0+4,11+r()*4);bush(x+step/2,iy1-10,11+r()*4)}for(let y=iy0+60;y<=iy1-60;y+=step){bush(ix0+5,y,11+r()*4);bush(ix1-5,y+step/2,11+r()*4)}}}

/* ===== glow, sparks, debris ===== */
/* light only where there really is open hot glass */
glowP4=function(){if(era()!==7)return;if(ESF.rate>.01){const E=ESFG;glowC((E.x0+E.x1)/2,E.y1,170,C.molten,.07*ESF.heat)}};
glowP5=function(){const e=era();if(e===8&&MOE.rate>.01){const m=P5G.moe;for(let i=0;i<nCell();i++)glowC(m.hx0+12+m.pitch*i+17,m.cy1-6,18,C.molten,.2*MOE.heat);if(RJ.tapping)glowC(-830,m.tapY-6,34,C.molten,.15)}
 if(e===9&&PLS.rate>.01){const R=P5G.pls.R;glowC(R.x,R.y+LESB.y-LESB.H,R.r+34,'#ffab4a',.2*PLS.heat)}
 if(ET()==='hold'&&TORPS.some(t=>t.st==='pour'&&t.pouring))glowC(720,672,40,C.molten,.22);if(ET()==='hold'||ET()==='ind')glowC(F.x,F.y+20,74,C.molten,.1*clamp(F.bath/fcap(),0,1))};
/* glass does not throw sparks: none from era 6 on */
{const E0=emSparks;emSparks=function(){if(era()<6)E0()};const P0=spark;spark=function(x,y,n,sp,c,...a){if(era()>=6&&(!c||c===C.moltenhi||c===C.molten||c===C.arc))return;return P0(x,y,n,sp,c,...a)}}
/* what lies on the yard floor round the pile is broken glass */
{const D0=dbDraw;dbDraw=function(q,d){if(d.t==='pellet'||d.p==='pellet'){const i=(d.v|0)%3;leShard(q,d.x,d.y,d.s*1.3,d.a,LEG[Math.abs(i)],1);return}return D0(q,d)}}

/* ===== shadows of what stands still in this file (5o_depth leaves these stations alone) ===== */
DPG.push(A=>{const B=(x,y,w,d,h)=>A(dpBox(x,y,w,d,h)),C1=(x,y,r,h)=>A(dpProf(x,y+r*.1,[[0,r*.8],[h,r*.8]])),wall=(x0,y0,x1,y1,h)=>{B(x0,y0-3,x1-x0,6,h+5);B(x1-6,y0,6,y1-y0,h+4);B(x0,y1-6,x1-x0,6,9)};
 if(B_('h2')&&mbSt('dri')!=='gone'){const q=P4G,h=q.hall,s=q.shaft,el=era()>=10||era()===9&&!mbOn('dri');wall(h.x0,h.y0,h.x1,h.y1,12);for(const t of q.tank.slice(0,nTank()))el?A(dpProf(t.x,t.y+8,[[6,8],[22,24],[46,24],[64,8]])):C1(t.x,t.y,t.r,50);
  if(el){C1(s.x,s.y,56,84);B(q.stack.x-23,q.stack.y-20,46,44,48);B(q.bin.x-30,q.bin.y-20,60,44,48);for(let i=0;i<4;i++)B(q.yard.x0+20+i*72,q.yard.y0+94,60,50,46)}
  else{B(s.x-50,s.y+8,104,38,24);A(dpBar(s.x-38,s.y+16,46,s.x+46,s.y+16,46,20));B(s.x-62,s.y-16,34,32,66);C1(q.stack.x,q.stack.y,18,104);C1(q.bin.x,q.bin.y,q.bin.r+2,64);B(-1307,388,36,30,20);const f=Math.round(clamp(S.dri.pel/pelCap(),0,1)*12)/12,k=Math.sqrt(f);if(f)A(dpMound(q.pile.x-22,q.pile.y+12,34+78*k,20+34*k,8+30*f));for(const[x,y]of[[-1330,477],[-1302,481],[-1274,477]])A(dpMound(x,y,12,7,24))}
  if(lv('h2st')>=3){const c=q.cav;B(c.x,c.y,c.w,c.h-6,el?12:26)}}
 if(B_('esf')&&mbSt('esf')!=='gone'){const E=ESFG;B(E.x0,E.y0,E.x1-E.x0,E.y1-E.y0,72);B(E.trafo.x0-14,E.trafo.y+8,E.trafo.x1-E.trafo.x0+90,20,28);C1(E.slag.x,E.slag.y,24,50);for(const x of E.bins)C1(x,E.binY,22,74)}
 if(B_('moe')&&mbSt('moe')!=='gone'){const m=P5G.moe;wall(m.hx0,m.hy0,m.hx1,m.hy1,14);B(m.yx0,m.hy0+16,80,54,46);B(m.yx0,m.hy0+96,80,54,46);B(m.yx0,m.hy1-44,80,40,34);C1(m.o2.x,m.o2.y,m.o2.r+2,76);B(-940,1278,46,36,34);B(m.hx1,m.tapY-6,P5G.A-8-m.hx1,12,14)}
 if(B_('pls')&&mbSt('pls')!=='gone'){const q=P5G.pls,c=q.cond;C1(q.silo.x,q.silo.y,q.silo.r+4,100);A(dpProf(q.R.x,q.R.y+18,[[0,72],[76,72]]));B(c.x0,c.y0+4,c.x1-c.x0,c.y1-c.y0-4,50);C1(q.stack.x,q.stack.y,13,130)}
 if(B_('ew')){const w=P5G.ew,r=w.rect;C1(w.leach.x,w.leach.y,w.leach.r,66);B(r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,50);wall(w.hx0,w.hy0,w.hx1,w.hy1,14);B(w.stack.x-25,w.stack.y-20,50,46,36)}
 /* the furnace hall and its supply strip */
 if(FUT()){if(era()===14){A(dpProf(F.x,F.y+18,[[0,62],[34,62]]));A(dpProf(F.x,F.y+4,[[34,52],[100,46],[140,20]]))}else if(era()===9){B(F.x-70,F.y+6,140,50,34);A(dpBar(F.x-44,F.y+20,84,F.x+44,F.y+20,84,26))}else B(F.x-68,F.y-20,136,76,era()===8||era()===11?88:74);
  if(lv('kull'))B(668,80,94,86,58);if(lv('o2')){B(790,100,44,52,94);for(let i=0;i<2;i++)C1(858+i*36,134,18,92)}if(lv('kalk'))for(let i=0;i<2;i++)C1(958+i*46,106,21,88)}
 else if(LE7()){B(F.x-98,F.y-66,196,148,54);C1(F.x+14,F.y-104,14,116);if(lv('o2')){B(790,114,44,36,112);for(let i=0,n=1+min(2,floor(lv('o2')/6));i<n;i++)C1(858+i*32,122,15,80)}if(lv('kull'))B(672,88,88,42,50);if(lv('kalk'))for(let i=0,n=min(3,1+floor(lv('kalk')/6));i<n;i++)C1(948+i*36,110,17,84);B(POS.hmL.x-31,POS.hmL.y-20,62,44,28);B(POS.drop.x+36,POS.drop.y-22,58,46,28)}});
LEOK=1;if(B_('h2'))bakeFloor();

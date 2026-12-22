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

/* ===== drawing kit ===== */
const LEG=['#5fa777','#b0702c','#d3ebe8'],LEGD=['#3f7a55','#7c4a1a','#9cc4c2'];/* green, amber, clear glass and their shaded sides */
const LEH='#ff9a3d',LEHI='#ffe9b0';/* hot glass */
/* one shard: a sharp three- or four-cornered flake with a lit edge */
function leShard(q,x,y,s,a,c,d){const b=a+2+.5*Math.sin(a*7),e=a+4+.5*Math.cos(a*5);q.fillStyle=c;q.beginPath();q.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);q.lineTo(x+Math.cos(b)*s*.8,y+Math.sin(b)*s*.8);q.lineTo(x+Math.cos(e)*s*.9,y+Math.sin(e)*s*.9);q.closePath();q.fill();
 if(d){q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=.6;q.beginPath();q.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);q.lineTo(x+Math.cos(b)*s*.8,y+Math.sin(b)*s*.8);q.stroke()}}
/* belt loads (local frame of SK.belt): shards of one colour or mixed (c = -1), warm batch (c = 'b') */
/* one steady speed whatever the load, and still when the belt stands: ph = [key, running] keeps the place it stopped at */
const LEPH={};function lePhase(key,run){const o=LEPH[key]||(LEPH[key]={t:T,p:0});const d=T-o.t;o.t=T;if(run&&d>0&&d<1)o.p+=d;return o.p}
const leItems=(k,c,sz,ph)=>(q,L,w,t)=>{if(k<.02)return;if(ph)t=lePhase(ph[0],ph[1]);const n=max(4,floor(L/8));for(let i=0;i<n;i++){if(hsh(i*3.7)>k+.25)continue;const p=((RM?i/n:t*16/L+i/n)%1)*L,y=(hsh(i)-.5)*w*.6;
 if(c==='b'){q.fillStyle=i%3?BATCH:i%2?LEG[2]:BATCH2;SK.circ(q,p,y,2);q.fill()}else{const j=c<0?floor(hsh(i*1.9)*3):c;leShard(q,p,y,sz||2.8,i,i%3?LEG[j]:LEGD[j])}}};
function leBelts(path,w,k,c,o){for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i];SK.belt(g,a[0],a[1],b[0],b[1],w,T,Object.assign({speed:k>.02?12+40*k:0,items:leItems(k,c)},o||{}))}}
/* a sprite that is rebuilt when its level changes (one canvas per place, not one per level) */
function leSpr(key,v,x,y,w,h,f){const c=FPC[key];if(c&&c.lv!==v)c.v=-1;const s=fSpr(key,x,y,w,h,f);s.lv=v;return s}
/* a heap of shards and whole bottles in an ellipse */
function leHeap(q,x,y,rx,ry,n,cs,bottles){if(rx<4)return;SK.shadow(q,x+4,y+6,rx,ry,.28);q.fillStyle=cs.length>1?'#54735f':LEGD[cs[0]];SK.ell(q,x,y,rx*.96,ry*.94);q.fill();
 for(let i=0;i<n;i++){const a=hsh(i*1.3+x)*TAU,r=Math.sqrt(hsh(i*2.7+y))*.95,c=cs[floor(hsh(i*5.1)*cs.length*.999)],px=x+Math.cos(a)*r*rx,py=y+Math.sin(a)*r*ry;
  if(bottles&&i%4===0){q.save();q.translate(px,py);q.rotate(hsh(i*7)*TAU);q.fillStyle=LEGD[c];SK.rr(q,-5,-2.2,7.5,4.4,1.4);q.fill();q.fillRect(2,-1,4,2);q.fillStyle=LEG[c];SK.rr(q,-4.6,-1.8,6.6,2,1);q.fill();q.fillStyle='rgba(255,255,255,.6)';q.fillRect(-3.5,-1.4,4,.7);q.restore()}
  else leShard(q,px,py,2.2+hsh(i*3)*2.4,i,hsh(i)>.35?LEG[c]:LEGD[c],i%3===0)}}
/* a fill ring (how full a silo is) */
function leRing(x,y,r,k,c){g.strokeStyle='rgba(20,24,30,.35)';g.lineWidth=3;SK.circ(g,x,y,r);g.stroke();if(k>.005){g.strokeStyle=c;g.beginPath();g.arc(x,y,r,-PI/2,-PI/2+TAU*min(1,k));g.stroke()}}

/* ===== eras 6–8: the recycling plant ===== */
/* the floor of the yard: a concrete slab with a drive-in lane and low push walls round the bay (era 9 on: a clean pad for the transformers) */
var LEOK;/* the floor may be baked while the files are still loading (a save): the old floor then, and once more at the end of this file */
function leYardFloor(f){if(!LEOK||!B_('h2')||mbSt('dri')==='gone')return false;const Y=P4G.yard,el=era()>=9,w=Y.x1-Y.x0;
 if(el){f.fillStyle='rgba(255,255,255,.6)';SK.rr(f,Y.x0,Y.y0+10,w,Y.y1-Y.y0-20,12);f.fill();f.strokeStyle='rgba(32,178,166,.45)';f.lineWidth=1.5;f.stroke();return true}
 const r=seeded(6177);f.fillStyle='#8b8d88';f.fillRect(WX0+8,P4G.rail-30,-1392-WX0,62);f.fillStyle='#979993';SK.rr(f,Y.x0,Y.y0+44,w,Y.y1-Y.y0-46,4);f.fill();
 f.strokeStyle='rgba(60,62,58,.35)';f.lineWidth=1;for(let x=Y.x0+62;x<Y.x1;x+=62){f.beginPath();f.moveTo(x,Y.y0+46);f.lineTo(x,Y.y1-4);f.stroke()}for(let i=0;i<60;i++){f.fillStyle=`rgba(60,62,55,${.05+.07*r()})`;SK.circ(f,Y.x0+r()*w,Y.y0+50+r()*150,2+r()*9);f.fill()}
 /* tyre marks and the lane's edge */
 f.strokeStyle='rgba(40,42,40,.22)';f.lineWidth=5;for(const o of[-11,11]){f.beginPath();f.moveTo(WX0+10,P4G.rail+o);f.lineTo(-1440,P4G.rail+o);f.stroke()}
 f.fillStyle='rgba(245,245,235,.7)';for(let x=WX0+16;x<-1400;x+=30)f.fillRect(x,P4G.rail-29,16,2);
 /* push walls: concrete blocks on three sides */
 const blk=(x0,y0,x1,y1)=>{const h=y0===y1,L=h?x1-x0:y1-y0,n=Math.round(L/26);for(let i=0;i<n;i++){const x=h?x0+i*L/n:x0,y=h?y0:y0+i*L/n;SK.box(f,x,y,h?L/n-1:9,h?9:L/n-1,'#b4b6b0','#6d6f6a',1.5)}};
 blk(Y.x0,Y.y0+50,Y.x0,Y.y1-8);blk(Y.x0,Y.y1-9,Y.x1-60,Y.y1-9);
 for(let i=0;i<70;i++)leShard(f,Y.x0+20+r()*(w-30),Y.y0+54+r()*140,1.2+r()*1.6,r()*6,LEG[floor(r()*3)]);
 f.fillStyle='rgba(0,0,0,.16)';f.beginPath();f.arc(P4G.shaft.x,P4G.shaft.y,P4G.shaft.R+22,0,TAU);f.fill();return true}
/* a bottle-bank lorry seen from above, its tail to the east; tip 0–1 lifts the body */
function leLorry(x,y,tip,load){g.save();g.translate(x,y);SK.shadow(g,2,6,64,17,.3);g.fillStyle='#17191c';for(const wx of[-44,18,34])for(const wy of[-17,13])g.fillRect(wx-6,wy,12,4);
 g.fillStyle='#2b2e33';g.fillRect(-58,-9,112,18);/* chassis */
 SK.box(g,-62,-15,28,30,'#f2f0e8','#7b7d78',5);g.fillStyle='#8fc2d8';SK.rr(g,-59,-11,7,22,2);g.fill();g.fillStyle='#3f8f6a';g.fillRect(-42,-15,4,30);
 const u=tip*13,L=88-tip*20;/* the raised body looks shorter and sits higher */
 if(tip>.02){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-28,-14,L,30);g.fillStyle='#c9ced3';g.fillRect(-26,-3-u*.5,14,6)}
 g.translate(0,-u);SK.box(g,-30,-16,L,32,'#3f8f6a','#1e4a36',3);g.fillStyle='#26352d';g.fillRect(-26,-12,L-6,24);
 if(load>.03){const n=floor(46*load);for(let i=0;i<n;i++){const c=floor(hsh(i*2.3)*3),px=-22+hsh(i*3.1)*(L-14),py=-9+hsh(i*7.7)*18;if(i%3)leShard(g,px,py,3,i,LEG[c]);else{g.fillStyle=LEGD[c];SK.rr(g,px-4,py-1.8,8,3.6,1.3);g.fill();g.fillStyle=LEG[c];g.fillRect(px-3,py-1.3,5,1.3)}}}
 g.restore()}
/* a bottle bank: a round igloo with posting holes */
function leIgloo(q,x,y,c){SK.shadow(q,x+3,y+5,13,10,.3);const gr=q.createRadialGradient(x-5,y-7,2,x,y,14);gr.addColorStop(0,mix(c,'#ffffff',.45));gr.addColorStop(1,mix(c,'#000000',.25));q.fillStyle=gr;SK.circ(q,x,y,13);q.fill();q.fillStyle='rgba(15,20,20,.8)';for(const a of[.5,1.57,2.64])SK.circ(q,x+Math.cos(a)*8.5,y+Math.sin(a)*8.5,2.7),q.fill();q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=1.4;q.beginPath();q.arc(x,y,4,0,TAU);q.stroke()}
const LELY=[106,152,198];/* the three sorting lanes in the hall */
const leGate=i=>[P4G.hall.x0+62+floor(i/3)*28,LELY[i%3]];
function leHallArt(q,n){const h=P4G.hall,W2=h.x1-h.x0,H2=h.y1-h.y0;SK.shadow(q,(h.x0+h.x1)/2+6,(h.y0+h.y1)/2+8,W2*.52,H2*.55,.3);SK.box(q,h.x0,h.y0,W2,H2,'#d6d9d4','#6c716d',6);q.fillStyle='#4a5358';SK.rr(q,h.x0+7,h.y0+7,W2-14,H2-14,4);q.fill();
 q.fillStyle='rgba(255,255,255,.05)';for(let x=h.x0+7;x<h.x1-7;x+=24)q.fillRect(x,h.y0+7,1,H2-14);
 /* tube lamps over the lanes */
 for(const y of LELY){q.fillStyle='rgba(235,250,255,.16)';q.fillRect(h.x0+44,y-21,W2-58,40);q.fillStyle='#f4fbff';for(let x=h.x0+52;x<h.x1-40;x+=70)q.fillRect(x,y-22,44,2)}
 /* lane beds and the reject chute under each */
 for(let k=0;k<3;k++){const y=LELY[k];q.fillStyle='#2b3034';q.fillRect(h.x0+34,y-13,W2-42,26);q.fillStyle='#14171a';q.fillRect(h.x0+34,y+14,W2-42,6);q.fillStyle='#8f979c';q.fillRect(h.x0+34,y-14,W2-42,1.6);q.fillRect(h.x0+34,y+12.4,W2-42,1.6);q.fillStyle=LEG[k];SK.rr(q,h.x1-7,y-13,12,26,2);q.fill();q.strokeStyle='rgba(0,0,0,.4)';q.lineWidth=1;q.stroke()}
 /* feeder along the south wall and up the west end */
 q.fillStyle='#2b3034';q.fillRect(h.x0+12,h.y1-28,W2-34,16);q.fillRect(h.x0+12,LELY[0]-13,20,h.y1-28-LELY[0]+18);
 for(let i=n;i<27;i++){const[x,y]=leGate(i);q.strokeStyle='rgba(255,255,255,.22)';q.lineWidth=1;q.setLineDash([3,3]);q.strokeRect(x-5,y-17,10,34);q.setLineDash([])}
 for(let i=0;i<n;i++){const[x,y]=leGate(i);SK.box(q,x-6,y-19,12,8,'#eef1f2','#59636a',2);SK.box(q,x-5,y+11,10,7,'#c7ccd0','#59636a',1.5);q.fillStyle='#1b2024';SK.circ(q,x,y-15,2.4);q.fill()}}
function leHall(sort){const h=P4G.hall,n=min(27,4+lv('elyz')),W2=h.x1-h.x0,L0=h.x0+34,L1=W2-42,on=sort>.01,v=RM?.35:.35+.055*lePhase('hall',on);
 fBlit(leSpr('leHall',n,h.x0-8,h.y0-8,W2+30,h.y1-h.y0+30,q=>leHallArt(q,n)));
 /* mixed glass on the feeder */
 for(let i=0;i<30;i++){const p=(v*1.6+i/30)%1,s=p*(W2-34+150),a=W2-34,x=s<a?h.x1-22-s:h.x0+22,y=s<a?h.y1-20:h.y1-20-(s-a);if(y<LELY[0]-10)continue;leShard(g,x+(hsh(i)-.5)*6,y+(hsh(i*3)-.5)*9,3,i,LEG[floor(hsh(i*1.7)*3)])}
 /* the lanes: wrong colours are blown off at one of the gates, the right colour runs on to its chute */
 for(let k=0;k<3;k++){const y=LELY[k],gt=floor((n-1-k)/3)+1;for(let i=0;i<26;i++){const p=(v+i/26+k*.13)%1,x=L0+p*L1,c=floor(hsh(i*2.9+k*7)*3),py=y+(hsh(i*4.7+k)-.5)*17;let dy=0;
   if(c!==k&&gt>0){const j=floor(hsh(i*6.1+k)*gt),gx=leGate(j*3+k)[0],d=(x-gx)/15;if(d>1){continue}if(d>0){dy=(y+17-py)*d;if(on){g.strokeStyle=`rgba(255,255,255,${.75*(1-d)})`;g.lineWidth=2.4;g.beginPath();g.moveTo(gx,y-11);g.lineTo(gx+4,y+10);g.stroke()}}}
   leShard(g,x,py+dy,3.2,i+k,LEG[c],1)}}
 /* light beams across the lanes */
 if(on)for(let i=0;i<n;i++){const[x,y]=leGate(i),f=RM?.5:.35+.35*Math.abs(Math.sin(T*3+i));g.fillStyle=`rgba(225,250,255,${f})`;g.beginPath();g.moveTo(x-1,y-13);g.lineTo(x+1,y-13);g.lineTo(x+4.5,y+11);g.lineTo(x-4.5,y+11);g.closePath();g.fill();g.fillStyle='#6ee7a0';SK.circ(g,x+4,y-17,1.2);g.fill()}}
/* a round bunker with an open top, full of glass of one colour */
function leBunkerArt(q,t,k,c){const z=26,ty=t.y-z*OK;SK2.cyl(q,t.x,t.y,t.r,0,z,'#aeb6b8','#e3e8e8',0);q.fillStyle='#3a4246';SK.circ(q,t.x,ty,t.r-4);q.fill();q.save();SK.circ(q,t.x,ty,t.r-4);q.clip();const R=(t.r-4)*(k>.02?.45+.6*k:0);if(R>3)leHeap(q,t.x,ty,R,R*.95,floor(30+80*k),[c]);q.restore();q.strokeStyle='#cfd6d6';q.lineWidth=3;SK.circ(q,t.x,ty,t.r-2.5);q.stroke()}
function leRecycle(){if(!B_('h2')||mbSt('dri')==='gone')return;const P_=P4G,D=S.dri,e=era(),mb=mbOn('dri'),on=!mb&&DRI.rate>.01,sort=mb?0:clamp(+DRI.h2run||0,0,1),wk=on?clamp(DRI.rate/max(.01,shaftCap()),.15,1):0;
 /* yard: the pile, the lorry, the bottle banks and the feeder belt */
 if(inView(-1430,390,250)){const k=clamp(D.pel/pelCap(),0,1),kl=k<.01?0:Math.ceil(k*12)/12,p=P_.pile;
  fBlit(leSpr('lePile',kl,-1590,336,330,166,q=>{leIgloo(q,-1330,470,LEG[0]);leIgloo(q,-1302,474,LEG[1]);leIgloo(q,-1274,470,'#e8efee');if(kl)leHeap(q,p.x-22,p.y+4,34+78*Math.sqrt(kl),22+40*Math.sqrt(kl),floor(120+620*kl),[0,1,2],1)}));
  const full=D.pel>=pelCap()-1,c=mb||RM?0:DRI.trainT%10,X0=-1462,W0=WX0-90;let x=X0,tip=0,load=1;
  if(!mb){if(full||RM){load=1}else if(c<2.2){x=lerp(W0,X0,ease(c/2.2))}else if(c<7){tip=ease(clamp((c-2.2)/1.4,0,1))*(1-ease(clamp((c-6)/1,0,1)));load=1-clamp((c-3)/2.6,0,1)}else{load=0;x=lerp(X0,W0,ease(clamp((c-7.2)/2.4,0,1)))}
   g.save();g.beginPath();g.rect(WX0+6,P_.rail-60,420,100);g.clip();leLorry(x,P_.rail,tip,load);g.restore();
   if(tip>.6&&load>.03&&load<1)for(let i=0;i<16;i++){const f=(T*1.7+i/16)%1,c2=i%3,px=x+40+f*22+(hsh(i)-.5)*22,py=lerp(P_.rail-6,p.y-24,f*f);g.save();g.translate(px,py);g.rotate(i+T*5);g.fillStyle=LEGD[c2];SK.rr(g,-4.5,-2,7,4,1.4);g.fill();g.fillStyle=LEG[c2];g.fillRect(-4,-1.5,8,1.4);g.restore()}}
  SK.box(g,-1306,386,34,34,'#6f787c','#2c3236',4);g.fillStyle='#2b3034';g.fillRect(-1301,391,24,24);if(k>.02)for(let i=0;i<9;i++)leShard(g,-1297+(i%3)*8,396+floor(i/3)*7,3.6,i*2,LEG[i%3])}
 leHall(sort);
 SK.belt(g,-1289,388,-1289,250,13,T,{trestle:true,speed:sort>0?34:0,items:leItems(sort>0?.8:.2,-1,0,['bank',sort>0])});
 /* bunkers and covered bays for the sorted glass */
 const fk=clamp(D.h2/max(1e-6,h2Cap()),0,1),kb=Math.ceil(fk*10)/10,nt=nTank();
 if(inView(-1170,180,150)){leBelts([[-1250,116],[-1196,116]],11,sort>0?.7:0,0);if(nt>1)leBelts([[-1250,196],[-1196,196]],11,sort>0?.7:0,2);
  P_.tank.slice(0,nt).forEach((t,i)=>{fBlit(leSpr('leBk'+i,kb,t.x-40,t.y-58,84,100,q=>leBunkerArt(q,t,kb,i?2:0)));leRing(t.x,t.y-26*OK,t.r+3,fk,'#6fc795')});
  if(lv('h2st')>=3){const c=P_.cav;fBlit(leSpr('leBay',kb,c.x-6,c.y-16,c.w+16,c.h+28,q=>{SK.box(q,c.x,c.y,c.w,c.h,'#b9bdb6','#666a64',2);for(let i=0;i<3;i++){const x=c.x+4+i*35;q.fillStyle='#3c4348';q.fillRect(x,c.y+4,32,c.h-6);if(kb>.02){q.save();q.beginPath();q.rect(x,c.y+4,32,c.h-6);q.clip();leHeap(q,x+16,c.y+24,8+11*kb,6+13*kb,floor(20+44*kb),[i]);q.restore()}}q.fillStyle='#4f9a74';q.fillRect(c.x-3,c.y-9,c.w+6,12);q.fillStyle='rgba(255,255,255,.25)';for(let x=c.x;x<c.x+c.w;x+=8)q.fillRect(x,c.y-9,1,12)}))}}
 leBelts([[-1138,nt>1?190:116],[-974,nt>1?200:186]],12,wk,-1,{trestle:true});
 /* crusher and washer: two rollers at the inlet, a turning drum with arms, water and foam */
 const s=P_.shaft;if(inView(s.x,s.y,130)){const z=30,ty=s.y-z*OK;fBlit(fSpr('leWash',s.x-74,s.y-90,150,170,q=>{SK.shadow(q,s.x+7,s.y+10,s.R+8,s.R*.8,.32);SK2.cyl(q,s.x,s.y,s.R,0,z,'#8fa1a9','#dfe8ea',11);q.fillStyle='#c5cfd3';SK.circ(q,s.x,ty,s.R);q.fill();q.strokeStyle='#6c7a81';q.lineWidth=1.5;SK.circ(q,s.x,ty,s.R);q.stroke();const gr=q.createRadialGradient(s.x-12,ty-14,4,s.x,ty,s.R-8);gr.addColorStop(0,'#b9e2ea');gr.addColorStop(1,'#5f9fae');q.fillStyle=gr;SK.circ(q,s.x,ty,s.R-8);q.fill()}));
  g.save();SK.circ(g,s.x,ty,s.R-8);g.clip();const w0=RM?.4:T*.8*(on?1:0);for(let i=0;i<34;i++){const r=(s.R-12)*Math.sqrt(hsh(i*2.3)),a=hsh(i*1.1)*TAU+w0*(.6+.5*hsh(i));leShard(g,s.x+Math.cos(a)*r,ty+Math.sin(a)*r,3.2,i+w0,LEG[i%3],1)}
  for(let i=0;i<14;i++){const r=(s.R-14)*Math.sqrt(hsh(i*4.3)),a=hsh(i*3.1)*TAU+w0*.7;g.fillStyle='rgba(255,255,255,.6)';SK.circ(g,s.x+Math.cos(a)*r,ty+Math.sin(a)*r,2+2.6*hsh(i));g.fill()}g.restore();
  g.save();g.translate(s.x,ty);g.rotate(w0);g.fillStyle='#eef2f3';for(let i=0;i<3;i++){g.rotate(TAU/3);g.fillRect(0,-2.4,s.R-13,4.8);g.fillStyle='#7f8d94';g.fillRect(s.R-18,-6,4,12);g.fillStyle='#eef2f3'}g.fillStyle='#55626a';SK.circ(g,0,0,7);g.fill();g.restore();
  /* the crusher box */
  SK.box(g,s.x-58,ty-22,36,34,'#e0a93a','#6d4d10',4);g.fillStyle='#22272b';g.fillRect(s.x-53,ty-17,26,24);for(const d of[-1,1]){const cy=ty-5+d*6;g.fillStyle='#aab3b8';SK.rr(g,s.x-52,cy-5,24,10,3);g.fill();g.fillStyle='#525c62';for(let i=0;i<5;i++)g.fillRect(s.x-51+((i*5+(RM?0:T*18*d*(on?1:0)))%24+24)%24,cy-5,1.6,10)}
  SK.pipe(g,[[s.x+32,ty-22],[P_.stack.x-10,P_.stack.y+16]],5,'#5f9fc4',T,{flow:on?'#d9f2fb':null,speed:22})}
 /* water cleaner: a slim blue-and-white column */
 const st=P_.stack;if(inView(st.x,st.y-30,80))fBlit(fSpr('leWc',st.x-22,st.y-66,46,92,q=>{SK.shadow(q,st.x+3,st.y+6,17,12,.28);SK2.cyl(q,st.x,st.y,14,0,64,'#b8d3e0','#ffffff',0);q.strokeStyle='#3f86b0';q.lineWidth=4;for(const z of[14,34,54]){q.beginPath();q.ellipse(st.x,st.y-z*OK,14,5,0,0,PI);q.stroke()}SK2.cap(q,st.x,st.y-64*OK,14,'#e8f3f8');q.fillStyle='#5fa9c9';SK.circ(q,st.x,st.y-64*OK,8);q.fill()}));
 /* clean cullet silo and the belts to the furnace */
 const b=P_.bin,bk=clamp(D.bin/binCap(),0,1),bq=Math.ceil(bk*10)/10;if(inView(b.x,b.y,120)){leBelts([[s.x-34,s.y+34],[b.x+14,b.y-34]],11,wk,2);
  fBlit(leSpr('leBin',bq,b.x-40,b.y-64,84,104,q=>{const ty=b.y-40*OK;SK2.cyl(q,b.x,b.y,b.r,0,40,'#a9bcb0','#e6efe9',14);q.fillStyle='#39454a';SK.circ(q,b.x,ty,b.r-3);q.fill();q.save();SK.circ(q,b.x,ty,b.r-3);q.clip();if(bq>.02)leHeap(q,b.x,ty,(b.r-3)*(.45+.6*bq),(b.r-3)*(.42+.6*bq),floor(30+80*bq),[2,2,0]);q.restore();q.strokeStyle='#d5ddd8';q.lineWidth=2.5;SK.circ(q,b.x,ty,b.r-1.5);q.stroke()}));leRing(b.x,b.y-40*OK,b.r+4,bk,'#6fc795')}
 if(e===6)leBelts(P_.gal,12,clamp(DRI.beltOut/max(.01,driBelt()),0,1),2,{trestle:true});
 else if(B_('esf'))leBelts(P_.feed,12,e===7?clamp(ESF.rate/max(.01,esfRate()),0,1):0,2,{trestle:true});
 if(e===9)leWaterPipes();
 if(mb){const h=P_.hall;mbVeil(h.x0-10,h.y0-14,-790,P_.yard.y1+8,-1180,330)}}
/* hydrogen down to the melter and its water back */
function leWaterPipes(){if(!B_('pls')||mbSt('pls')==='gone')return;const h=P4G.hall,f=era()===9&&PLS.rate>.01;SK.pipe(g,[[-1222,262],[-1222,276],[-1600,276],[-1600,1604]],5,'#cfd8e3',T,{flow:f?'#4fd8ff':null,speed:26});SK.pipe(g,[[-1607,1580],[-1607,284],[-1596,284],[-1596,240],[h.x0,240]],4,'#8fc0ea',T,{flow:f?'#ffffff':null,speed:22})}

/* ===== era 9 on: the same plot rebuilt as an electrolyser ===== */
function leElectro(){const P_=P4G,D=S.dri,h=P_.hall,n=min(27,4+lv('elyz')),mb=mbOn('dri'),hr=mb?0:DRI.h2run,W2=h.x1-h.x0,on=hr>.05,s=P_.shaft,st=P_.stack,b=P_.bin,Y=P_.yard;
 if(inView((h.x0+h.x1)/2,(h.y0+h.y1)/2,260)){fBlit(leSpr('leEl',n,h.x0-6,h.y0-6,W2+16,h.y1-h.y0+18,q=>{fHall(q,h.x0,h.y0,h.x1,h.y1,'#4fd8ff');
   for(let r=0;r<3;r++){const y=h.y0+34+r*58;q.fillStyle=rgba(FPAL.t,.5);q.fillRect(h.x0+16,y+27,W2-32,2);for(let c=0;c<9;c++){const x=h.x0+22+c*34;if(r*9+c>=n){q.strokeStyle='rgba(110,125,140,.45)';q.setLineDash([3,3]);q.lineWidth=1;q.strokeRect(x,y,24,22);q.setLineDash([]);continue}
     FK.mod(q,x,y,24,22,4,{seam:0,sha:.12});q.fillStyle='rgba(79,170,216,.5)';for(let k=0;k<4;k++)q.fillRect(x+4,y+4+k*4.5,16,1.6)}}}));
  for(let i=0;i<n;i++){const x=h.x0+22+(i%9)*34,y=h.y0+34+floor(i/9)*58;g.fillStyle=on?FPAL.g:'#c3ccd5';SK.circ(g,x+20,y+18,2.2);g.fill();if(on&&!RM){const f=(T*.7+hsh(i))%1;g.fillStyle=`rgba(120,210,250,${.8*(1-f)})`;SK.circ(g,x+8+8*hsh(i*3),y+19-f*16,1.5);g.fill()}}}
 /* water in, hydrogen out: tanks, compressor, underground store */
 SK.pipe(g,[[s.x-s.R+4,s.y+20],[-1000,s.y+20],[-1000,278],[-1240,278],[-1240,238],[h.x1,238]],4,'#8fc0ea',T,{flow:on?'#ffffff':null,speed:20});
 SK.pipe(g,[[h.x1,140],[-1208,140],[-1208,262]],5,'#cfd8e3',T,{flow:on?'#4fd8ff':null,speed:24});
 if(inView(-1170,170,140)){const fk=clamp(D.h2/max(1e-6,h2Cap()),0,1);for(const t of P_.tank.slice(0,nTank())){SK.shadow(g,t.x+4,t.y+6,t.r+2,t.r*.8,.14);const gr=g.createRadialGradient(t.x-t.r*.35,t.y-t.r*.4,2,t.x,t.y,t.r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.7,'#e3eaef');gr.addColorStop(1,'#b9c5cf');g.fillStyle=gr;SK.circ(g,t.x,t.y,t.r);g.fill();leRing(t.x,t.y,t.r+4,fk,FPAL.c);txt('H₂',t.x,t.y,9,'#3b5064',800,'center')}
  if(lv('h2st')>=3){const c=P_.cav;g.save();g.setLineDash([6,5]);g.strokeStyle=rgba(FPAL.c,.65);g.lineWidth=2;SK.rr(g,c.x,c.y,c.w,c.h,14);g.stroke();g.restore();FK.dome(g,c.x+c.w-16,c.y+c.h/2,10,null);g.fillStyle=rgba(FPAL.c,.25+.5*fk);g.fillRect(c.x+10,c.y+c.h/2-3,(c.w-40)*fk,6)}}
 /* pure-water tank, cooler, compressor */
 if(inView(s.x,s.y,140)){fBlit(fSpr('leWt',s.x-66,s.y-84,136,150,q=>{SK.shadow(q,s.x+6,s.y+9,s.R+4,s.R*.8,.14);const ty=fWTank(q,s.x,s.y,s.R,34);q.fillStyle='#cfeaf6';SK.circ(q,s.x,ty,s.R-12);q.fill();const gr=q.createRadialGradient(s.x-14,ty-14,4,s.x,ty,s.R-13);gr.addColorStop(0,'#c8efff');gr.addColorStop(1,'#6fbfe0');q.fillStyle=gr;SK.circ(q,s.x,ty,s.R-14);q.fill()}));
  const ty=s.y-34*OK;if(!RM)for(let i=0;i<2;i++){const f=(T*.35+i*.5)%1;g.strokeStyle=`rgba(255,255,255,${.8*(1-f)})`;g.lineWidth=1.4;SK.circ(g,s.x+8,ty+4,4+f*28);g.stroke()}}
 FK.mod(g,st.x-26,st.y-26,52,48,8,{seam:0,sha:.16});futFan(g,st.x,st.y-2,17,T*(on?1:0),8);
 FK.mod(g,b.x-30,b.y-26,60,52,9,{seam:0,sha:.16});futFan(g,b.x-10,b.y,13,T*(on?1:0),10);FK.dome(g,b.x+16,b.y,7,on?FPAL.c:FPAL.t);
 SK.pipe(g,[[-1222,262],[-1222,300],[b.x,300],[b.x,b.y-26]],4,'#cfd8e3',T,{flow:on?'#4fd8ff':null,speed:22});
 /* power yard: transformers where the lorries used to tip */
 if(inView((Y.x0+Y.x1)/2,400,220)){fBlit(fSpr('leTr',WX0+8,Y.y0-10,Y.x1-WX0+4,Y.y1-Y.y0+20,q=>{FK.mod(q,WX0+12,P4G.rail-20,Y.x1-WX0-14,40,6,{seam:36,sha:.1});/* covered cable duct where the lane was */for(let i=0;i<4;i++){const x=Y.x0+22+i*72;FK.mod(q,x,Y.y0+70,56,74,8,{seam:0,sha:.18});q.fillStyle='rgba(120,138,156,.35)';for(let k=0;k<8;k++)q.fillRect(x+6+k*5.8,Y.y0+118,3,20);for(const d of[12,28,44]){FK.dome(q,x+d,Y.y0+86,5,null)}q.strokeStyle='#b9c4ce';q.lineWidth=2;q.beginPath();q.moveTo(x+28,Y.y0+70);q.lineTo(x+28,h.y1+4);q.stroke()}}));
  for(let i=0;i<4;i++)FK.ring(g,Y.x0+50+i*72,Y.y0+104,5,on?FPAL.c:FPAL.t,.6,on&&!RM?T*2+i:null,1.4)}
 leWaterPipes();if(mb)mbVeil(h.x0-10,h.y0-14,-790,Y.y1+8,-1180,330)}
{const D0=drawDRI;drawDRI=function(){if(!B_('h2')||mbSt('dri')==='gone')return D0();const e=era();if(e>=10||e===9&&!mbOn('dri'))leElectro();else leRecycle()}}

/* ===== era 7: the batch & cullet preheater ===== */
const leEx=i=>ESFG.x0+(i+.5)*(ESFG.x1-ESFG.x0)/6;
function lePreArt(q,np){const E=ESFG,W2=E.x1-E.x0,H2=E.y1-E.y0;SK.shadow(q,E.x0+W2/2+7,E.cy+12,W2*.52,H2*.6,.3);
 /* exhaust duct along the south side with its three fans */
 q.fillStyle='rgba(0,0,0,.2)';SK.rr(q,E.trafo.x0-14,E.trafo.y+7,E.trafo.x1-E.trafo.x0+96,24,11);q.fill();const gr0=q.createLinearGradient(0,E.trafo.y+2,0,E.trafo.y+28);gr0.addColorStop(0,'#f0f2f1');gr0.addColorStop(1,'#9ca4a5');q.fillStyle=gr0;SK.rr(q,E.trafo.x0-16,E.trafo.y+3,E.trafo.x1-E.trafo.x0+96,24,11);q.fill();q.fillStyle='rgba(60,70,72,.35)';for(let x=E.trafo.x0+10;x<E.trafo.x1+70;x+=34)q.fillRect(x,E.trafo.y+3,2.4,24);
 q.fillStyle='#2f3538';SK.rr(q,E.trafo.x1+58,E.trafo.y-2,34,34,6);q.fill();q.strokeStyle='#8f989a';q.lineWidth=2;q.stroke();q.fillStyle='#8a5a34';SK.circ(q,E.trafo.x1+75,E.trafo.y+15,9);q.fill();
 for(let i=0;i<3;i++){const x=E.trafo.x0+20+i*((E.trafo.x1-E.trafo.x0-40)/2);SK.box(q,x-11,E.y1-4,22,E.trafo.y-E.y1+12,'#c9cfcf','#79807f',3)}
 /* the clad housing: light insulated panels, a red-brown foot rail, six windows onto the plates */
 SK.box(q,E.x0,E.y0,W2,H2,'#cdd3d2','#6b7473',9);q.fillStyle='rgba(90,102,102,.22)';for(let x=E.x0+14;x<E.x1-6;x+=12)q.fillRect(x,E.y0+3,1.4,H2-6);q.fillStyle='#b5603c';q.fillRect(E.x0+6,E.y1-8,W2-12,4);
 for(let i=0;i<6;i++){const x=leEx(i);SK.box(q,x-29,E.y0+15,58,H2-32,'#8c9594','#3a4241',5);q.fillStyle='#2a2422';SK.rr(q,x-25,E.y0+19,50,H2-40,3);q.fill()}
 /* the outlet box at the east end */
 SK.box(q,E.x1-4,E.cy-42,30,46,'#a8b0af','#4c5554',4);q.fillStyle='#3a3431';q.fillRect(E.x1+2,E.cy-34,20,26);
 /* the dust sieve at the west end: duct, round sieve, sack */
 const s=E.slag;SK.box(q,s.x+18,E.cy-8,E.x0-s.x-14,16,'#c9cfcf','#79807f',4);SK2.cyl(q,s.x,s.y,23,0,18,'#b9c0bf','#eef1f0',0);SK2.cap(q,s.x,s.y-18*OK,23,'#dde2e1');q.strokeStyle='#8a9392';q.lineWidth=1;for(let i=-3;i<4;i++){const w=Math.sqrt(400-i*i*25);q.beginPath();q.moveTo(s.x+i*5,s.y-18*OK-w);q.lineTo(s.x+i*5,s.y-18*OK+w);q.stroke();q.beginPath();q.moveTo(s.x-w,s.y-18*OK+i*5);q.lineTo(s.x+w,s.y-18*OK+i*5);q.stroke()}
 SK.box(q,s.x-15,s.y+24,30,22,'#e9e2cf','#8a806a',6);q.fillStyle='#fbf8ee';SK.ell(q,s.x,s.y+33,11,6);q.fill()}
function lePreheat(){if(!B_('esf')||mbSt('esf')==='gone')return;const E=ESFG,e7=era()===7,mb=mbOn('esf'),run=e7?ESF.heat:0,on=e7&&ESF.rate>.01,cx=(E.x0+E.x1)/2;if(!inView(cx-60,E.cy,340))return;
 const np=4+min(5,floor(lv('esfmw')/3)),H2=E.y1-E.y0-40,y0=E.y0+19;fBlit(leSpr('lePre',np,E.slag.x-34,E.y0-14,E.x1-E.slag.x+90,E.trafo.y+E.trafo.h-E.y0+34,q=>lePreArt(q,np)));
 /* behind the windows: plates with warm gas between them and batch sinking past */
 for(let i=0;i<6;i++){const x0=leEx(i)-25,w=50/np;for(let k=0;k<np;k++){const x=x0+k*w,gas=k%2===1;if(gas){const gr=g.createLinearGradient(0,y0+H2,0,y0);gr.addColorStop(0,mix('#40332c','#e8742c',run*.85));gr.addColorStop(1,mix('#40332c','#8a4a2c',run*.7));g.fillStyle=gr;g.fillRect(x+.8,y0,w-1.6,H2);if(on&&!RM){const f=(T*.9+hsh(i*3+k))%1;g.fillStyle=`rgba(255,215,160,${.4*Math.sin(f*PI)})`;g.fillRect(x+1.4,y0+H2*(1-f)-5,w-2.8,8)}}
   else{g.fillStyle=mix(BATCH2,'#d8a87a',run*.4);g.fillRect(x+.8,y0,w-1.6,H2);for(let j=0;j<7;j++){const f=(j/7+hsh(i+k*2)+(RM||!on?0:T*.09))%1;leShard(g,x+w*(.3+.4*hsh(j+k)),y0+3+f*(H2-6),2.2,j,j%3?BATCH:LEG[2])}}
   g.fillStyle='#d9dedd';g.fillRect(x-.8,y0,1.6,H2)}}
 /* fans */
 for(let i=0;i<3;i++){const x=E.trafo.x0+20+i*((E.trafo.x1-E.trafo.x0-40)/2);SK.box(g,x-19,E.trafo.y-3,38,36,'#e0e4e3','#79807f',6);SK.fan(g,x,E.trafo.y+15,13,T*(on?1:0),9)}
 /* hoppers: batch in the middle, clean cullet on both sides */
 E.bins.forEach((x,j)=>{const k=clamp(S.dri.bin/binCap(),0,1),ty=E.binY-30*OK;SK.line(g,x,E.binY+14,x,E.y0+10,'#8f989a',9);SK.line(g,x,E.binY+14,x,E.y0+10,'#d5dad9',5);SK2.cyl(g,x,E.binY,20,0,30,'#a9b3b2','#eaeeed',12);g.fillStyle='#3a4246';SK.circ(g,x,ty,18);g.fill();
  if(j===1){g.fillStyle=BATCH2;SK.circ(g,x,ty,15);g.fill();g.fillStyle=BATCH;SK.circ(g,x-2,ty-3,9);g.fill()}else if(k>.02){const r=8+7*k;for(let i=0;i<18;i++){const a=i*2.4,q=r*Math.sqrt(i/18);leShard(g,x+Math.cos(a)*q,ty+Math.sin(a)*q,3.6,i,i%4?LEG[2]:LEG[0],1)}}})
 if(on){const s=E.slag;for(let i=0;i<3;i++){const f=RM?.5:(T*1.3+i/3)%1;g.fillStyle=`rgba(240,232,212,${.8*(1-f*.5)})`;SK.circ(g,s.x+(hsh(i)-.5)*10,s.y+4+f*24,1.8);g.fill()}
  g.fillStyle=mix(BATCH,'#e0a070',.5);SK.ell(g,E.x1+12,E.cy-22,8,9);g.fill()}
 if(mb)mbVeil(E.slag.x-30,E.binY-36,E.trafo.x1+98,E.trafo.y+E.trafo.h+8,cx,E.cy)}
drawESF=lePreheat;

/* ===== era 7: the oxy-fuel furnace, its wagons, charging and oxygen plant ===== */
const LE7=()=>era()===7&&ET()==='conv';
{const P0=SK2.convPt,T0=SK2.convTap,M=(x,y)=>era()===7&&x===F.x&&y===F.y;
 SK2.convPt=function(x,y,R,tl,s){return M(x,y)?(s>1?[x-84,y+18]:[x,y]):P0(x,y,R,tl,s)};SK2.convTap=function(x,y,R,tl){return M(x,y)?[x+122,y+8]:T0(x,y,R,tl)}}
/* the insulated batch wagon */
{const W0=SK2.torpedo;SK2.torpedo=function(q,x,y,L,k,t,o){if(era()!==7)return W0(q,x,y,L,k,t,o);const tl=o&&o.tilt||0;SK.shadow(q,x+3,y+6,L*.45,14,.3);q.fillStyle='#23272b';q.fillRect(x-52,y-6,104,14);for(const d of[-36,-20,20,36]){q.fillStyle='#14161a';SK.circ(q,x+d,y+9,4.6);q.fill();q.fillStyle='#8d969b';SK.circ(q,x+d,y+9,1.8);q.fill()}
  q.save();q.translate(x,y-8);if(tl){q.translate(8*tl,-7*tl);q.rotate(.22*tl)}SK.box(q,-52,-17,104,34,'#dfe3e1','#7c8583',6);q.fillStyle='rgba(90,102,102,.25)';for(let i=-44;i<50;i+=11)q.fillRect(i,-15,1.3,30);q.fillStyle='#b5603c';q.fillRect(-50,11,100,3.6);
  q.fillStyle='#4a5254';SK.rr(q,-40,-11,80,18,4);q.fill();if(k>.02){q.fillStyle=BATCH2;SK.rr(q,-38,-9,76*max(.3,min(1,k)),14,4);q.fill();for(let i=0;i<floor(26*min(1,k));i++)leShard(q,-35+hsh(i*3.3)*70*max(.3,min(1,k)),-6+hsh(i*5.7)*9,2.6,i,i%3?BATCH:LEG[2],i%3===0)}
  q.strokeStyle='#eef1f0';q.lineWidth=2;for(const d of[-14,13]){q.beginPath();q.moveTo(d,-11);q.lineTo(d,7);q.stroke()}q.restore()}}
{const TO=drawTorps;drawTorps=function(){if(era()!==7)return TO();G.torpPour=null;if(!inView(-200,700,900))return;
  for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),y=onA?POS.torpA:POS.torpB;if(!inView(t.x,y,90))continue;const pour=t.st==='pour'&&t.pouring;SK2.torpedo(g,t.x,y,130,t.load/max(1,torpCap()),T,{tilt:pour?.9:0});if(pour)G.torpPour=[t.x+56,y-8];
   if(t.load>.5){const s=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s).width+8;LBL.push({k:'tp'+t.i,x:t.x-w/2,y:y-48,w,h:15,pr:0,ax:t.x,f:(lx,ly)=>txt(s,lx+w/2,ly+7,10,C.ui,800,'center',3)})}}
  const tc=castTorp();if(tc&&RJ.tapping&&!RJ.overflow)batchFall(ESFG.x1+18,ESFG.cy-34,tc.x,POS.torpA-16,1)};
 /* the charging hopper stands still; a screw takes the batch up to the end of the furnace */
 const ST=drawHMStation;drawHMStation=function(){if(era()!==7)return ST();if(!usesHM()||!inView(POS.hmL.x,POS.hmL.y,200))return;const hp=POS.hmL,f=clamp(S.hm/hmCap(),0,1),c=F.ch,go=c&&c.hm>0&&c.t/c.dur>.3,ax=hp.x+10,ay=hp.y-16,bx=F.x-92,by=F.y+34,L=hyp(bx-ax,by-ay),an=Math.atan2(by-ay,bx-ax);
  g.save();g.translate(ax,ay);g.rotate(an);SK.box(g,0,-8,L,16,'#c9d0cf','#6b7473',7);g.fillStyle='#4a5254';SK.rr(g,8,-4.5,L-16,9,4);g.fill();g.save();SK.rr(g,8,-4.5,L-16,9,4);g.clip();if(go||f>.05){g.fillStyle=BATCH2;g.fillRect(8,-3,L-16,6)}g.strokeStyle='#eef1f0';g.lineWidth=2;const o=RM||!go?0:(T*46)%11;for(let i=-1;i<L/11+1;i++){g.beginPath();g.moveTo(i*11+o,-5);g.lineTo(i*11+o+6,5);g.stroke()}g.restore();g.restore();
  SK.shadow(g,hp.x+4,hp.y+7,34,24,.3);SK.box(g,hp.x-31,hp.y-25,62,50,'#dfe3e1','#6b7473',6);g.fillStyle='#b5603c';g.fillRect(hp.x-28,hp.y+17,56,4);g.fillStyle='#3a4244';SK.rr(g,hp.x-25,hp.y-19,50,34,4);g.fill();
  if(f>.01){const r=.4+.6*f;g.fillStyle=BATCH2;SK.ell(g,hp.x,hp.y-2,23*r,15*r);g.fill();g.fillStyle=BATCH;SK.ell(g,hp.x-3,hp.y-5,14*r,8*r);g.fill();for(let i=0;i<12;i++){const a=i*2.4,d=Math.sqrt(i/12)*r;leShard(g,hp.x+Math.cos(a)*19*d,hp.y-2+Math.sin(a)*12*d,2.6,i,LEG[2],1)}}
  const t=t_('RÅJERN')+' '+tf(S.hm)+'/'+Math.round(hmCap())+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(t).width+10;LBL.push({k:'hm',x:hp.x-w/2,y:hp.y+30,w,h:15,pr:1,ax:hp.x,f:(lx,ly)=>txt(t,lx+w/2,ly+7,10,F.waitHM>1.5?C.danger:C.ui,800,'center',3)})};
 const HP=drawHMPour;drawHMPour=function(){if(era()!==7)return HP();if(!usesHM())return;if(G.torpPour&&inView(POS.hmL.x,POS.hmL.y,220))batchFall(G.torpPour[0],G.torpPour[1],POS.hmL.x,POS.hmL.y-6,1.2);const c=F.ch;if(c&&c.hm>0&&c.t/c.dur>.3)batchFall(F.x-94,F.y+28,F.x-70,F.y+20,.7)};
 const CC=drawConvCharge;drawConvCharge=function(){if(era()!==7)return CC()};
 /* cullet: a box at the drop point and a belt straight into the furnace */
 const CH=drawCharge;drawCharge=function(){if(!LE7())return CH();const cx=POS.drop.x,cy=POS.drop.y;if(!inView(cx+150,cy,320))return;const k=clamp(S.chg/chgCap(),0,1),c=F.ch,go=c&&c.s>0&&c.t/c.dur<.6;
  SK.belt(g,cx+76,cy,F.x-88,cy,20,T,{trestle:true,speed:go?46:0,items:leItems(go?1:k*.5,-1,4,['charge',go])});
  SK.shadow(g,cx+66,cy+7,34,26,.3);SK.box(g,cx+36,cy-26,58,52,'#8f9a9d','#343b3e',5);g.fillStyle='#2b3134';SK.rr(g,cx+42,cy-20,46,40,3);g.fill();if(k>.01){const n=floor(12+50*k),r=.45+.55*k;for(let i=0;i<n;i++){const a=i*2.4,d=Math.sqrt(i/n)*r;leShard(g,cx+65+Math.cos(a)*20*d,cy+Math.sin(a)*17*d,4.4,i,i%5===4?LEGD[i%3]:LEG[i%3],1)}}}}
/* the furnace: a short tank with a cut-open crown; flames of gas and pure oxygen, short and hot */
function leOxyArt(q,nb){const x=F.x,y=F.y;SK.shadow(q,x+8,y+20,112,82,.34);
 /* exhaust: one small insulated pipe, much less gas than before */
 SK.pipe(q,[[x-30,y-60],[x-30,y-112],[x-2,y-112]],12,'#c3c9c8',0);SK2.cyl(q,x+10,y-104,13,0,40,'#a9b0b0','#eef1f0',12);SK2.cap(q,x+10,y-104-40*OK,13,'#3a4042');
 SK.box(q,x-100,y-72,200,156,'#6f7a7e','#2a3033',8);/* steel frame */q.fillStyle='#d8b890';SK.rr(q,x-91,y-63,182,138,5);q.fill();
 q.strokeStyle='rgba(120,80,50,.45)';q.lineWidth=.8;for(let i=0;i<9;i++){q.beginPath();q.moveTo(x-91,y-56+i*15);q.lineTo(x+91,y-56+i*15);q.stroke()}for(let i=0;i<9;i++)for(let j=0;j<12;j++){q.beginPath();q.moveTo(x-86+j*16+(i%2)*8,y-56+i*15);q.lineTo(x-86+j*16+(i%2)*8,y-41+i*15);q.stroke()}
 for(const d of[-70,-23,23,70]){SK.box(q,x+d-4,y-76,8,14,'#9aa5a8','#2a3033',1.5);SK.box(q,x+d-4,y+74,8,14,'#9aa5a8','#2a3033',1.5)}
 /* the opening in the crown */
 q.fillStyle='#8a5a3a';SK.rr(q,x-80,y-50,160,110,10);q.fill();q.fillStyle='#4a2a1a';SK.rr(q,x-75,y-45,150,100,8);q.fill();
 /* spout to the east, charging door to the west */
 SK.box(q,x+88,y-6,40,28,'#7d888b','#2a3033',4);q.fillStyle='#3a2a22';q.fillRect(x+84,y+2,44,12);SK.box(q,x-112,y-4,18,48,'#8f9a9d','#2a3033',3);
 /* burner blocks: north and south wall, staggered, with gas (yellow) and oxygen (blue) hoses */
 for(let i=0;i<8;i++){const up=i%2===0,bx=x-56+i*16,by=up?y-60:y+70;if(i>=nb){q.fillStyle='rgba(60,40,30,.5)';SK.circ(q,bx,by,3);q.fill();continue}SK.box(q,bx-6,by-8,12,16,'#eef1f2','#4c5659',2.5);q.strokeStyle='#4f9ee0';q.lineWidth=2.4;q.beginPath();q.moveTo(bx-2.5,by);q.lineTo(bx-2.5,up?y-82:y+94);q.stroke();q.strokeStyle='#e8c23a';q.lineWidth=1.8;q.beginPath();q.moveTo(bx+3,by);q.lineTo(bx+3,up?y-78:y+90);q.stroke()}
 q.strokeStyle='#4f9ee0';q.lineWidth=5;q.beginPath();q.moveTo(x-66,y-82);q.lineTo(x+92,y-82);q.lineTo(x+110,y-82);q.lineTo(x+110,y-30);q.moveTo(x-66,y+94);q.lineTo(x+110,y+94);q.lineTo(x+110,y+40);q.stroke();q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=1.4;q.stroke()}
function leOxy(){const x=F.x,y=F.y,nb=3+min(5,floor(lv('power')/3)),k=clamp((F.bath+F.solid)/fcap(),0,1),bk=clamp(F.bath/fcap(),0,1),blow=convBlow(),tap=F.state==='tapping'&&F.tapT>.6;
 fBlit(leSpr('leOxy',nb,x-124,y-150,262,264,q=>leOxyArt(q,nb)));
 g.save();SK.rr(g,x-75,y-45,150,100,8);g.clip();
 /* the glass: bright near the spout, hidden under batch at the west end */
 const hot=.55+.4*bk,gr=g.createLinearGradient(x-75,0,x+75,0);gr.addColorStop(0,mix('#6a3418','#e8742c',hot));gr.addColorStop(.5,mix('#8a4a1c','#ffa640',hot));gr.addColorStop(1,mix('#a85a20','#ffd980',hot));g.fillStyle=gr;g.fillRect(x-75,y-45,150,100);
 if(!RM)for(let i=0;i<5;i++){const f=(T*.05+i/5)%1;g.strokeStyle=`rgba(255,244,205,${.3*Math.sin(f*PI)})`;g.lineWidth=5;g.beginPath();g.ellipse(x-40+f*100,y+5,14,44,0,-1.2,1.2);g.stroke()}
 const sk=clamp(F.solid/fcap(),0,1);if(sk>.02){const n=floor(8+26*sk);for(let i=0;i<n;i++){const d=hsh(i*2.9),px=x-72+d*d*(40+70*sk),py=y-38+hsh(i*5.3)*88,r=5+5*hsh(i);g.fillStyle='rgba(120,60,25,.5)';SK.ell(g,px+1.5,py+2,r,r*.7);g.fill();g.fillStyle=i%2?BATCH:mix(BATCH2,'#ffb46a',.35);SK.ell(g,px,py,r,r*.65);g.fill()}}
 /* the flames */
 for(let i=0;i<nb;i++){const up=i%2===0,bx=x-56+i*16,by=up?y-45:y+55,s=up?1:-1,fl=RM?1:.85+.15*Math.sin(T*23+i*2.1),L=(blow?40:13)*fl,w=blow?7.5:3.5;const fg=g.createLinearGradient(0,by,0,by+s*L);fg.addColorStop(0,'rgba(215,238,255,.98)');fg.addColorStop(.35,'rgba(255,252,232,.95)');fg.addColorStop(.7,'rgba(255,226,140,.7)');fg.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=fg;g.beginPath();g.moveTo(bx-2,by);g.quadraticCurveTo(bx-w,by+s*L*.5,bx,by+s*L);g.quadraticCurveTo(bx+w,by+s*L*.5,bx+2,by);g.fill()}
 g.restore();g.strokeStyle='rgba(255,235,200,.35)';g.lineWidth=1.4;SK.rr(g,x-75,y-45,150,100,8);g.stroke();
 g.fillStyle=tap?'#ffb24a':bk>.05?mix('#5a3018','#e07a30',.6):'#3a2a22';g.fillRect(x+76,y+3,50,10);if(tap){g.fillStyle='rgba(255,240,190,.85)';g.fillRect(x+76,y+6,50,3)}}
{const F0=drawFurnace;drawFurnace=function(){if(!LE7())return F0();if(inView(F.x,F.y,260))leOxy()};
 /* supply strip of era 7: batch silos, oxygen plant (cold box tower and tanks), booster transformer */
 const S0=drawSupply;drawSupply=function(){if(!LE7())return S0();if(!inView(800,240,420))return;const u=s=>supCap(s)>0?clamp(rate('s:'+s)/(supCap(s)*60),0,1):0,lim=F.lim,no=lv('o2')?1+min(2,floor(lv('o2')/6)):0,nk=lv('kalk')?min(3,1+floor(lv('kalk')/6)):0;
  if(nk){const k=u('kalk');leBelts([[930,150],[930,206],[690,206],[690,560],[712,584]],10,k,'b',{trestle:true})}
  fBlit(leSpr('leSup',no*4+nk+(lv('kull')?100:0),660,20,400,160,q=>{for(let i=0;i<nk;i++){const sx=948+i*36;SK2.cyl(q,sx,104,16,0,52,'#c4c9c4','#f6f6f0',18);SK2.cap(q,sx,104-52*OK,16,'#ebe9dd');q.fillStyle=i===1?LEG[2]:BATCH;SK.circ(q,sx,104-52*OK,7);q.fill()}if(nk)SK.box(q,922,120,112,18,'#8f9a9d','#343b3e',4);
   if(no){/* the cold box: a tall insulated tower where the air is split */SK.shadow(q,812,152,30,14,.3);const gr=q.createLinearGradient(788,0,832,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(.6,'#dfe6ea');gr.addColorStop(1,'#a9b6bf');q.fillStyle=gr;q.fillRect(790,48,42,102);q.fillStyle='#f7fafb';q.fillRect(790,34,42,16);q.strokeStyle='#7f8d97';q.lineWidth=1.2;q.strokeRect(790,34,42,116);q.beginPath();q.moveTo(790,50);q.lineTo(832,50);for(let y=74;y<150;y+=24){q.moveTo(790,y);q.lineTo(832,y)}q.stroke();q.fillStyle='#4f9ee0';q.fillRect(790,60,42,7);txt2(q,'O₂',811,104,13,'#2f6fa8');
    for(let i=0;i<no;i++)SK.loxTank(q,858+i*32,i%2?112:88,17)}
   if(lv('kull')){SK.box(q,672,66,86,64,'#aab2ad','#4c5350',5);q.fillStyle='#7e8782';for(let i=0;i<9;i++)q.fillRect(676+i*9,112,5,16);for(let i=0;i<3;i++){SK.circ(q,690+i*25,84,6);q.fillStyle='#c98a4a';q.fill();q.fillStyle='#f0ede2';SK.circ(q,690+i*25,82,3.4);q.fill()}}}));
  if(no){const f=u('o2')>.01;SK.pipe(g,[[832,140],[862,140],[862,250],[F.x+110,300],[F.x+110,F.y-82]],6,'#6fb0e8',T,{flow:f?'#f4fbff':null,speed:16+50*u('o2')});SK.box(g,848,206,28,26,'#e8edf0','#59636a',4);SK.circ(g,862,219,7);g.fillStyle='#4f9ee0';g.fill();g.strokeStyle='#fff';g.lineWidth=1.6;const a=RM||!f?0:T*2;g.beginPath();g.moveTo(862,219);g.lineTo(862+Math.cos(a)*6,219+Math.sin(a)*6);g.stroke()}
  if(lv('kull')){const f=u('kull')>.01;SK.pipe(g,[[716,130],[716,470],[F.x-60,F.y-76]],4,'#c98a4a',T,{flow:f?'#ffe9b0':null,speed:30})}
  if(lim==='kalk')limTag(928,68,112,56);if(lim==='o2')limTag(786,56,150,104);if(lim==='kull')limTag(666,60,98,108)}}
function txt2(q,s,x,y,z,c){q.fillStyle=c;q.font=`800 ${z}px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillText(s,x,y)}

/* the arrows in the floor follow the glass: yard, sorter, bunkers, washer, silo */
{const F0=flowPaths;flowPaths=function(){const o=F0(),e=era();if(e!==6&&e!==7)return o;const P_=P4G,b=[P_.bin.x,P_.bin.y],i=o.findIndex(q=>q.p[0][0]===P_.pile.x);
  if(i>=0){const tail=e===6?P_.gal:[];o[i].p=[[P_.pile.x,P_.pile.y],[-1289,404],[-1289,268],[-1239,268],[-1239,196],[-1130,196],[P_.shaft.x,P_.shaft.y],b].concat(tail)}return o}}

/* ===== era 8: the all-electric melting hall ===== */
const LEM={x:null};
/* one electric melter from above: the cold crust hides the glass, electrodes come through both long walls */
function leMeltHallArt(q,n){const m=P5G.moe,W2=m.hx1-m.hx0,H2=m.hy1-m.hy0;
 for(const yy of[m.hy0+6,m.hy0+86]){FK.mod(q,m.yx0,yy,m.yx1-m.yx0,66,8,{seam:0});q.fillStyle='rgba(120,138,156,.4)';for(let k=0;k<9;k++)q.fillRect(m.yx0+7+k*7.6,yy+44,3.4,16);for(const d of[18,40,62])FK.dome(q,m.yx0+d,yy+20,6,null)}
 FK.mod(q,m.yx0,m.hy1-50,m.yx1-m.yx0,46,8,{seam:0});FK.glass(q,m.yx0+6,m.hy1-44,m.yx1-m.yx0-12,14,3);
 fHall(q,m.hx0,m.hy0,m.hx1,m.hy1,'#f2b84b');q.fillStyle='#d3dae0';q.fillRect(m.hx0+12,m.cy0-8,W2-24,m.cy1-m.cy0+16);
 /* cable trays along both walls */
 for(const y of[m.cy0-15,m.cy1+9]){q.fillStyle='#b9c4ce';q.fillRect(m.yx1-4,y-3,m.hx1-m.yx1-12,7);q.fillStyle=FPAL.t;q.fillRect(m.yx1-4,y-1.5,m.hx1-m.yx1-12,1.3);q.fillRect(m.yx1-4,y+1.2,m.hx1-m.yx1-12,1.3)}
 for(let i=0;i<12;i++){const x0=m.hx0+12+m.pitch*i,w=m.pitch-10,cx=x0+w/2,y0=m.cy0,h=m.cy1-m.cy0;
  if(i>=n){q.save();q.setLineDash([4,4]);q.strokeStyle='rgba(110,125,140,.5)';q.lineWidth=1.5;SK.rr(q,x0,y0,w,h,6);q.stroke();q.restore();SK.line(q,cx-6,y0+h/2,cx+6,y0+h/2,'rgba(110,125,140,.5)',2);SK.line(q,cx,y0+h/2-6,cx,y0+h/2+6,'rgba(110,125,140,.5)',2);continue}
  FK.mod(q,x0,y0,w,h,6,{seam:0,sha:.16});q.fillStyle='#c79f7c';SK.rr(q,x0+4,y0+5,w-8,h-10,4);q.fill();
  /* the crust: batch, darker and sintered with cracks */
  q.fillStyle='#7f7466';SK.rr(q,x0+7,y0+8,w-14,h-18,3);q.fill();q.save();SK.rr(q,x0+7,y0+8,w-14,h-18,3);q.clip();for(let k=0;k<46;k++){const a=hsh(k*3.1+i),b=hsh(k*5.3+i*2);q.fillStyle=k%3===0?'#a39885':k%3===1?'#6b6154':'#918572';SK.ell(q,x0+7+a*(w-14),y0+8+b*(h-18),2+3.4*hsh(k),1.6+2*hsh(k+4),a*3);q.fill()}q.restore();
  /* electrode holders through both walls, with cooled cables */
  for(const f of[.24,.5,.76])for(const s of[-1,1]){const ex=s<0?x0:x0+w,ey=y0+h*f;q.fillStyle='#47525d';q.fillRect(s<0?ex-4:ex-9,ey-2.6,13,5.2);q.fillStyle=FPAL.t;q.fillRect(s<0?ex-4:ex,ey-2.6,4,5.2)}
  q.fillStyle='#4a3a32';SK.rr(q,cx-7,y0+h-9,14,12,2);q.fill()}
 /* the heated channel: a white trough, open slot on top */
 FK.mod(q,m.hx0+10,m.tapY-9,W2-14,18,6,{seam:0,noSh:1});FK.mod(q,m.hx1-4,m.tapY-9,P5G.A-12-m.hx1+4,18,6,{seam:0,noSh:1});q.fillStyle='#8a6a58';q.fillRect(m.hx0+16,m.tapY-3.5,W2-24,7);q.fillRect(m.hx1,m.tapY-3.5,P5G.A-16-m.hx1,7);
 for(const px of[m.hx1+30,m.hx1+80]){q.fillStyle='#c3ccd5';q.fillRect(px-3,m.tapY+8,6,10)}}
function leMelters(){if(!B_('moe')||mbSt('moe')==='gone')return;const m=P5G.moe;if(!inView((m.yx0+m.hx1)/2,(m.hy0+m.hy1)/2,460))return;
 const run=era()===8,live=run?MOE.heat:0,mb=mbOn('moe'),n=nCell(),A=P5.an,flow=run&&MOE.rate>.01,W2=m.hx1-m.hx0,H2=m.hy1-m.hy0;
 fBlit(leSpr('leMoe',n,m.yx0-8,m.hy0-8,P5G.A-m.yx0+12,H2+30,q=>leMeltHallArt(q,n)));
 for(const yy of[m.hy0+6,m.hy0+86])FK.ring(g,m.yx1-12,yy+10,4,flow?FPAL.c:FPAL.t,.7,flow&&!RM?T*2:null,1.4);
 for(let q=0;q<6;q++){g.fillStyle=flow&&(RM||hsh(q+floor(T*3))>.2)?FPAL.g:'#c3ccd5';SK.circ(g,m.yx0+12+q*11,m.hy1-16,2.2);g.fill()}
 for(let i=0;i<n;i++){const x0=m.hx0+12+m.pitch*i,w=m.pitch-10,cx=x0+w/2,y0=m.cy0,h=m.cy1-m.cy0,chg=flow&&A.st==='change'&&A.i===i,on=live*(chg?.35:1);
  /* fresh pale batch lands on the crust and slowly darkens */
  for(let k=0;k<3;k++){const f=((RM||!flow?.4:T*.05)+k/3+hsh(i*3.1))%1,s=floor((RM?0:T*.05)+k/3+hsh(i*3.1));g.globalAlpha=(f<.08?f/.08:1-f)*.95;g.fillStyle=BATCH;SK.ell(g,cx+(hsh(k*3+i+s)-.5)*(w-24),y0+18+hsh(k*7+i*2+s)*(h-46),6.5,5);g.fill();g.fillStyle='#fffdf4';SK.ell(g,cx+(hsh(k*3+i+s)-.5)*(w-24)-1.5,y0+16+hsh(k*7+i*2+s)*(h-46),3,2);g.fill()}g.globalAlpha=1;
  if(on>.05){/* the only light: the glass at the outlet (a hair-thin warm line along the crust) */g.strokeStyle=`rgba(255,140,60,${.28*on})`;g.lineWidth=1.3;SK.rr(g,x0+6.4,y0+7.4,w-12.8,h-16.8,3);g.stroke();g.fillStyle=mix('#5a4034',LEH,on);SK.rr(g,cx-5,y0+h-7,10,8,2);g.fill();g.fillStyle=`rgba(255,240,195,${on})`;g.fillRect(cx-2.5,y0+h-5.5,5,5)}
  if(flow&&!chg){g.fillStyle=LEH;g.fillRect(cx-2,m.cy1+1,4,m.tapY-m.cy1-4);g.fillStyle=LEHI;g.fillRect(cx-.8,m.cy1+1,1.6,m.tapY-m.cy1-4)}
  /* current runs in the cables: a small pulse of light at the holders */
  if(flow&&!chg){const p=RM?.7:.45+.45*Math.sin(T*4+i);g.fillStyle=rgba(FPAL.c,p);for(const f of[.24,.5,.76]){g.fillRect(x0-3.4,y0+h*f-1,3,2);g.fillRect(x0+w+.4,y0+h*f-1,3,2)}}}
 const ch=(x0,x1,on)=>{g.fillStyle=on?LEH:'#8a6a58';g.fillRect(x0,m.tapY-3,x1-x0,6);if(on){g.fillStyle=LEHI;g.fillRect(x0,m.tapY-1.2,x1-x0,2.2);if(!RM){g.fillStyle='rgba(255,255,255,.5)';for(let x=x0+(T*34)%46;x<x1-12;x+=46)g.fillRect(x,m.tapY-2,12,1.2)}}};ch(m.hx0+16,m.hx1-8,flow||live>.4);ch(m.hx1,P5G.A-16,flow&&RJ.tapping);
 /* the service robot on its bridge: spreads batch over the crust, pushes electrodes in */
 if(!mb){if(flow||LEM.x==null)LEM.x=run?A.x:m.hx0+60;const ax=LEM.x,busy=flow&&A.st==='change',k=busy?clamp(A.t/(4/(1+.4*lv('anode'))),0,1):0,ty=lerp(m.cy0+26,m.cy1-34,busy?.5-.5*Math.cos(k*TAU):.5);
  g.fillStyle='rgba(120,138,156,.6)';g.fillRect(ax-8,m.hy0+6,16,H2-12);g.fillStyle=FPAL.w;g.fillRect(ax-7,m.hy0+6,14,H2-12);FK.strip(g,ax,m.hy0+10,ax,m.hy1-10,FPAL.c,busy?.9:.4,1.2);
  FK.mod(g,ax-15,ty-17,30,34,7,{seam:0,sha:.2});FK.dome(g,ax,ty,5,busy?FPAL.c:FPAL.t);if(busy&&!RM)for(let i=0;i<10;i++){const f=(T*1.8+i/10)%1;g.fillStyle=`rgba(245,238,220,${1-f})`;SK.circ(g,ax+(hsh(i)-.5)*30,ty+16+f*16,1.8);g.fill()}}
 /* heat recovery: warm cooling water, heat pump with fans, hot-water tank, pipe to the buyer */
 const o=m.o2;SK.pipe(g,[[m.hx1-10,m.hy0+16],[o.x,m.hy0+16],[o.x,o.y-o.r]],5,'#f0b9a4',T,{flow:flow?'#ff8a5a':null,speed:24});SK.pipe(g,[[o.x+o.r-4,o.y-6],[o.x+o.r+16,o.y-6],[o.x+o.r+16,ZN.moe.y0+12]],5,'#f0b9a4',T,{flow:flow?'#ff8a5a':null,speed:24});
 fBlit(fSpr('leHot',o.x-40,o.y-50,84,92,q=>{SK.shadow(q,o.x+4,o.y+7,o.r+3,o.r*.8,.14);const ty=fWTank(q,o.x,o.y,o.r,30);q.fillStyle='#ff8a5a';SK.circ(q,o.x,ty,7);q.fill();q.fillStyle='#fff';q.beginPath();q.moveTo(o.x,ty-5);q.quadraticCurveTo(o.x+5,ty+1,o.x,ty+4);q.quadraticCurveTo(o.x-5,ty+1,o.x,ty-5);q.fill()}));
 FK.mod(g,-940,1276,46,40,8,{seam:0,sha:.14});futFan(g,-917,1296,12,T*(flow?1:0),8);
 if(mb)mbVeil(m.yx0-10,m.hy0-10,m.hx1+60,m.hy1+12,(m.hx0+m.hx1)/2,(m.hy0+m.hy1)/2)}
drawMOE=leMelters;

/* ===== eras 8–10: the refining tank and the finishing melter in the furnace hall ===== */
const LEACC={8:'#f2b84b',9:'#a779e0',10:'#3fb8e0',11:'#2fb58c',12:'#4f7fe0',13:'#e0a21c',14:'#e0669f'};
/* floor: painted ring, ticks and the era's year (sprite, under the body) */
function leRefFloor(q,e,ac){q.strokeStyle=rgba(ac,.75);q.lineWidth=4;SK.circ(q,0,0,104);q.stroke();q.strokeStyle=rgba(ac,.55);q.lineWidth=2;q.beginPath();for(let i=0;i<36;i++){const a=i*TAU/36;q.moveTo(Math.cos(a)*95,Math.sin(a)*95);q.lineTo(Math.cos(a)*101,Math.sin(a)*101)}q.stroke();q.font='900 22px '+FONT;q.textAlign='center';q.textBaseline='middle';q.fillStyle=rgba(mix(ac,'#24323d',.45),.75);q.fillText(String(ERA[e].yr),0,128)}
/* the body, by era; the bath (|x|<44, |y|<38) shows only through what is left open */
function leRefBody(q,e,ac,R){const el=(xs)=>{for(const s of[-1,1])for(const d of xs){const yy=s<0?-R-20:R+6;q.fillStyle='#47525d';SK.rr(q,d-5,yy,10,16,2);q.fill();q.fillStyle=ac;SK.rr(q,d-5,s<0?yy:yy+10,10,6,2);q.fill()}};
 if(e===9){/* vacuum refiner: a round steel vessel */SK.shadow(q,5,8,R+18,R+14,.2);q.fillStyle='#8d9aa7';SK.circ(q,0,0,R+17);q.fill();const gr=q.createRadialGradient(-18,-22,4,0,0,R+13);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#c3ced8');q.fillStyle=gr;SK.circ(q,0,0,R+13);q.fill();q.fillStyle='#6d7a87';for(let i=0;i<16;i++){const a=(i+.5)*TAU/16;SK.circ(q,Math.cos(a)*(R+15),Math.sin(a)*(R+15),3);q.fill()}}
 else{FK.mod(q,-R-20,-R-18,2*R+40,2*R+36,e===12?6:18,{seam:0,sha:.2});q.strokeStyle=ac;q.lineWidth=3;SK.rr(q,-R-14,-R-12,2*R+28,2*R+24,13);q.stroke();if(e===8)el([-24,24]);else if(e<13)el([-36,-12,12,36])}
 q.fillStyle='#c79f7c';SK.rr(q,-R+4,-R+10,2*R-8,2*R-20,14);q.fill();q.fillStyle='#8a5a3a';SK.rr(q,-R+10,-R+16,2*R-20,2*R-32,10);q.fill();q.fillStyle='#eef2f5';SK.rr(q,R+8,-14,22,28,4);q.fill();q.strokeStyle='rgba(120,138,156,.7)';q.lineWidth=1;q.stroke()}
/* what lies over the bath */
function leRefTop(e,ac,R,on,hot){const a=on&&!RM?T:0;
 if(e===8){/* closed arched crown of insulating blocks with three spy holes */for(let i=0;i<6;i++){const x=-R+6+i*16.8;if(i===1||i===4)continue;g.fillStyle=i%2?'#f7f4ec':'#e4ddcd';SK.rr(g,x,-R+12,16,2*R-24,3);g.fill();g.strokeStyle='rgba(120,100,80,.35)';g.lineWidth=1;g.stroke()}}
 else if(e===9){/* lid with one round sight glass, two legs, pump pipe */g.fillStyle='#e3e9ee';g.beginPath();g.arc(0,0,R+4,0,TAU);g.arc(0,0,27,0,TAU,true);g.fill();g.strokeStyle=ac;g.lineWidth=5;SK.circ(g,0,0,30);g.stroke();g.strokeStyle='#aab6c1';g.lineWidth=10;g.beginPath();g.moveTo(-24,-34);g.lineTo(-50,-60);g.stroke();FK.dome(g,-50,-60,10,on?ac:null)}
 else if(e===10){/* silicon-carbide glow bars across */for(const x of[-30,-10,10,30]){g.fillStyle='#5b6670';g.fillRect(x-3,-R+8,6,2*R-16);g.fillStyle=F.arc>0?mix('#ff8a2a','#ffe0a0',.5):'#8a7a70';g.fillRect(x-1.5,-R+14,3,2*R-28)}}
 else if(e===11){/* two sliding clear covers */for(const s of[-1,1]){g.fillStyle='rgba(190,240,225,.5)';SK.rr(g,s<0?-R+8:14,-R+14,R-22,2*R-28,5);g.fill();g.strokeStyle=ac;g.lineWidth=2.5;g.stroke()}}
 else if(e===12){/* stirring robot on a bridge */g.fillStyle='#e9eef3';g.fillRect(-R-8,-7,2*R+4,14);g.fillStyle=ac;g.fillRect(-R-8,-1.5,2*R+4,3);FK.mod(g,-15,-15,30,30,7,{seam:0,sha:.2});FK.dome(g,0,0,6,on?ac:null);for(let k=0;k<3;k++){const b=(F.arc>0?a*2:0)+k*TAU/3;g.strokeStyle='#dfe6ea';g.lineWidth=4;g.beginPath();g.moveTo(Math.cos(b)*16,Math.sin(b)*16);g.lineTo(Math.cos(b)*28,Math.sin(b)*28);g.stroke()}}
 else if(e===13){/* sunlight led in through eight light guides */for(let i=0;i<8;i++){const b=(i+.5)*TAU/8,c=Math.cos(b),s=Math.sin(b);if(F.arc>0){g.strokeStyle='rgba(255,244,190,.4)';g.lineWidth=8;g.beginPath();g.moveTo(c*52,s*48);g.lineTo(c*10,s*10);g.stroke()}g.fillStyle='#f4f7f9';SK.circ(g,c*62,s*60,8);g.fill();g.fillStyle=F.arc>0?'#fff3b0':'#9c8a4a';SK.circ(g,c*62,s*60,5);g.fill();g.strokeStyle=ac;g.lineWidth=2;SK.circ(g,c*62,s*60,8);g.stroke()}}
 else{/* fluoride glass: a platinum pot under a clear dry-nitrogen dome */g.fillStyle='rgba(215,235,250,.3)';SK.circ(g,0,0,R+2);g.fill();g.strokeStyle='#d5dde4';g.lineWidth=7;SK.circ(g,0,0,R-4);g.stroke();g.strokeStyle=ac;g.lineWidth=3;SK.circ(g,0,0,R+3);g.stroke();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=5;g.beginPath();g.arc(0,0,R-14,PI*1.08,PI*1.42);g.stroke();for(const s of[-1,1])FK.dome(g,s*38,-R-10,7,on?ac:null)}}
drawIndF=function(){const x=F.x,y=F.y,ind=ET()==='ind',fk=clamp(F.bath/fcap(),0,1),R=56,on=F.arc>0||fk>.02,hot=clamp(.35+.65*fk,0,1),e=era(),ac=LEACC[e];if(!inView(x,y,200))return;
 /* the inlet from the car line: a covered hot channel, or a feeder with clear plates */
 {const ax=694,ay=688,bx=x-58,by=y+26,flow=ind?S.hm>1&&F.solid>0:TORPS.some(t=>t.st==='pour'&&t.pouring),a=Math.atan2(by-ay,bx-ax),L=hyp(bx-ax,by-ay);g.save();g.translate(ax,ay);g.rotate(a);FK.mod(g,-6,-13,L+12,26,8,{seam:0,sha:.12});
  if(ind){g.fillStyle='#b9dcea';SK.rr(g,0,-8,L,16,4);g.fill();const sh=RM||!flow?0:(T*26)%16;if(S.hm>=1)for(let i=0;i<L/16;i++){const px=(i*16+sh)%(L-8);lePlate(g,px+4,0,3,14)}}
  else{g.fillStyle='#8a6a58';SK.rr(g,0,-5,L,10,4);g.fill();if(flow){g.fillStyle=LEH;SK.rr(g,1,-4,L-2,8,3);g.fill();g.fillStyle=LEHI;g.fillRect(2,-1.5,L-4,3)}}g.restore()}
 fBlit(fSpr('leRefF'+e,x-112,y-112,224,260,q=>{q.save();q.translate(x,y);leRefFloor(q,e,ac);q.restore()}));
 g.save();g.translate(x,y);g.rotate(F.tilt*.1);
 fBlitAt('leRef'+e,-R-30,-R-30,2*R+70,2*R+64,q=>leRefBody(q,e,ac,R));
 g.save();SK.rr(g,-R+12,-R+18,2*R-24,2*R-36,9);g.clip();const gr=g.createLinearGradient(-R,0,R,0);gr.addColorStop(0,mix('#7a4a2c','#ff9a3d',hot));gr.addColorStop(1,mix('#8a5a34','#ffdc8a',hot));g.fillStyle=fk>.02?gr:'#6a4a3a';g.fillRect(-R,-R,2*R,2*R);
 if(fk>.02){if(ind){/* clear plates float in from the west and melt away */const n=F.solid>.5?min(9,2+floor(F.solid/fcap()*16)):0;for(let i=0;i<n;i++){const f=((RM?.3:T*.12)+i/n)%1,py=(hsh(i*3.1)-.5)*62;g.globalAlpha=.85*(1-f);g.save();g.translate(lerp(-R+16,R-30,f*.8),py);g.rotate(.4*(hsh(i)-.5));lePlate(g,0,0,26*(1-f*.4),13*(1-f*.4));g.restore();g.globalAlpha=1}}
  /* calm glass: the last bubbles rise, grow and are gone */
  for(let i=0;i<(ind?5:16);i++){const s=.35+.25*hsh(i),u=(RM?hsh(i*2):T*s+hsh(i*2.3)),f=u%1,c=floor(u);const px=-R+16+hsh(i*1.7+c*3.1)*(2*R-36),py=-R+22+hsh(i*4.1+c*2.3)*(2*R-46);g.strokeStyle=`rgba(255,250,225,${.8*Math.sin(f*PI)})`;g.lineWidth=1.1;SK.circ(g,px,py,.8+3.2*f);g.stroke()}
  g.fillStyle='rgba(255,255,235,.16)';g.beginPath();g.ellipse(-12,-20,24,7,-.3,0,TAU);g.fill()}
 g.restore();leRefTop(e,ac,R,on,hot);const tap=F.state==='tapping'&&F.tapT>.6;g.fillStyle=fk>.02?mix('#8a5a34',LEH,tap?1:.55):'#6a4a3a';g.fillRect(R-12,-5,40,10);if(tap){g.fillStyle=LEHI;g.fillRect(R-12,-2,40,4)}
 FK.strip(g,-R+4,R+14,R-4,R+14,ac,on?.9:.5,1.4);g.restore();FK.ring(g,x-R-8,y-R-6,5,on?FPAL.g:FPAL.a,.8,null,1.5)};
/* a sprite drawn in local coordinates (its place moves with the caller's transform) */
function fBlitAt(k,x,y,w,h,f){const c=fSpr(k,x,y,w,h,f);try{g.drawImage(c,c.bx,c.by,c.bw,c.bh)}catch(e){}}
/* one clear glass plate: pale blue-green, a lit edge, a glint */
function lePlate(q,x,y,w,h){q.fillStyle='rgba(190,232,240,.72)';q.fillRect(x-w/2,y-h/2,w,h);q.strokeStyle='#6fb8c6';q.lineWidth=.9;q.strokeRect(x-w/2,y-h/2,w,h);if(w>8){q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=1.1;q.beginPath();q.moveTo(x-w*.3,y+h*.3);q.lineTo(x-w*.02,y-h*.32);q.moveTo(x-w*.05,y+h*.3);q.lineTo(x+w*.12,y-h*.1);q.stroke()}}
/* the cars: a closed heated pot with a small window, or a rack of clear plates standing on edge */
drawP5Cars=function(){const pl=era()>=10;
 for(const t of TORPS){const onA=t.st==='go'||t.st==='pour'||(t.st==='fill'&&fillQ()[0]===t&&Math.abs(t.x-POS.torpX0)<3),[x,y,a]=tlPt(t.x,onA);if(!inView(x,y,90))continue;
  const k=t.load/max(1,torpCap()),pour=t.st==='pour'&&t.pouring,mv=t.st==='go'||t.st==='back';g.save();g.translate(x,y);g.rotate(a);
  FK.mod(g,-56,-17,112,34,12,{seam:0,sha:.2});g.fillStyle='#2b333d';for(const xx of[-40,-24,24,40])for(const yy of[-19,15])SK.rr(g,xx-5,yy,10,4,2),g.fill();FK.strip(g,53,-11,53,11,mv?FPAL.c:FPAL.t,mv?1:.55,2);FK.strip(g,-53,-11,-53,11,mv?FPAL.r:FPAL.t,mv?.9:.5,2);
  if(pl){g.fillStyle='#d5dde4';SK.rr(g,-44,-13,88,26,4);g.fill();const n=Math.round(k*14);for(let i=0;i<n;i++)lePlate(g,-39+i*6,0,2.6,23);g.fillStyle=FPAL.t;g.fillRect(-46,-14,3,28);g.fillRect(43,-14,3,28)}
  else{g.rotate(-a);const r=23,gr=g.createRadialGradient(-8,-10,2,0,-3,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#c6d0d8');g.fillStyle='rgba(40,55,70,.2)';SK.circ(g,3,2,r);g.fill();g.fillStyle=gr;SK.circ(g,0,-3,r);g.fill();g.strokeStyle='rgba(110,128,146,.8)';g.lineWidth=1.2;SK.circ(g,0,-3,r);g.stroke();g.strokeStyle=rgba(FPAL.a,.8);g.lineWidth=2;SK.circ(g,0,-3,r-5);g.stroke();
   g.fillStyle='#6a4a3a';SK.circ(g,0,-3,9);g.fill();if(k>.02){g.fillStyle=mix('#8a5a34','#ffb24a',clamp(.4+k*.6,0,1));SK.circ(g,0,-3,8);g.fill();g.fillStyle='rgba(255,245,205,.9)';SK.circ(g,-1.5,-5,3.2);g.fill()}g.fillStyle='#e6ecf0';SK.rr(g,r-5,-8,13,10,3);g.fill();g.rotate(a)}
  g.restore();if(pour&&!pl)stream(x+34,y-6,700,684,.5);
  if(t.load>.5){const s2=tf(t.load)+' t';ctx.font=`800 10px ${FONT}`;const w=ctx.measureText(s2).width+8,vert=Math.abs(Math.sin(a))>.5,lx=vert?x:min(x,TL.A[2][0]-72),ly=vert?y-76:y-48;LBL.push({k:'tp'+t.i,x:lx-w/2,y:ly,w,h:15,pr:0,ax:lx,f:(qx,qy)=>txt(s2,qx+w/2,qy+7,10,pl?C.ui:C.moltenhi,800,'center',3)})}}
 const tc=castTorp();if(tc&&RJ.tapping){const[cx,cy]=tlPt(tc.x,true);if(!pl)stream(cx-16,TL.yF-4,cx,cy-6,.5)}};

/* ===== era 9: the submerged combustion melter ===== */
ZN.pls.col=HIRE.pls.col=ROUTES.pls.col='#f0a45a';
function leSubArt(q,nt){const c=P5G.pls,R=c.R,z=30,ty=R.y-z*OK;SK.shadow(q,R.x+8,R.y+12,R.r+8,R.r*.8,.18);fWTank(q,R.x,R.y,R.r,z);q.fillStyle='#d3dbe2';SK.circ(q,R.x,ty,R.r);q.fill();q.strokeStyle='rgba(110,128,146,.7)';q.lineWidth=1.2;SK.circ(q,R.x,ty,R.r);q.stroke();
 /* water-cooled wall panels round the melt */
 for(let i=0;i<20;i++){const a=i/20*TAU;q.strokeStyle='rgba(110,128,146,.55)';q.lineWidth=1;q.beginPath();q.moveTo(R.x+Math.cos(a)*(R.r-14),ty+Math.sin(a)*(R.r-14));q.lineTo(R.x+Math.cos(a)*(R.r-2),ty+Math.sin(a)*(R.r-2));q.stroke()}q.fillStyle='#8a5a3a';SK.circ(q,R.x,ty,R.r-14);q.fill();q.strokeStyle=FPAL.t;q.lineWidth=2;SK.circ(q,R.x,ty,R.r-8);q.stroke();
 /* gas and oxygen ring main with a valve at every burner */
 for(let i=0;i<nt;i++){const a=PI*.12+i*PI*.76/max(1,nt-1),bx=R.x+Math.cos(a)*(R.r+5),by=R.y+Math.sin(a)*(R.r+5)*.98;q.fillStyle='#f5f8fa';SK.circ(q,bx,by,7);q.fill();q.strokeStyle='#5f97c0';q.lineWidth=1.6;SK.circ(q,bx,by,7);q.stroke();q.fillStyle=FPAL.c;SK.circ(q,bx,by,2.8);q.fill()}}
const lePlsBurn=(i,n)=>{const R=P5G.pls.R,a=i*TAU/n+.5;return[R.x+Math.cos(a)*(R.r-14)*.5,R.y-30*OK+Math.sin(a)*(R.r-14)*.5]};
function leSub(){if(!B_('pls')||mbSt('pls')==='gone')return;const q=P5G.pls;if(!inView(-1220,1760,460))return;
 const run=era()===9,live=run?PLS.heat:0,mb=mbOn('pls'),on=run&&PLS.rate>.01,hk=clamp(PLS.rate/max(.01,plsCap()),0,1),R=q.R,z=30,ty=R.y-z*OK,ri=R.r-15,nt=nTorch();
 SK.pipe(g,[[-1600,1604],[-1600,1640],[-1300,1640],[-1300,R.y+40],[R.x-R.r+6,R.y+40]],5,'#cfd8e3',T,{flow:on?'#4fd8ff':null,speed:26});SK.pipe(g,[[q.cond.x0+20,q.cond.y0],[q.cond.x0+20,1614],[-1607,1614],[-1607,1580]],4,'#8fc0ea',T,{flow:on?'#ffffff':null,speed:22});
 /* sand and batch silo, screw feeder */
 const s=q.silo,ff=clamp(S.p5.fines/finesCap(),0,1),sty=fWTank(g,s.x,s.y,s.r,46);g.fillStyle='#8d9aa7';SK.circ(g,s.x,sty,s.r-6);g.fill();if(ff>.01){const r=(s.r-7)*(.4+.6*ff);g.fillStyle=BATCH2;SK.circ(g,s.x,sty,r);g.fill();g.fillStyle=BATCH;SK.circ(g,s.x-r*.12,sty-r*.18,r*.66);g.fill();g.fillStyle='#fffdf2';SK.circ(g,s.x-r*.2,sty-r*.28,r*.28);g.fill()}leRing(s.x,sty,s.r+4,ff,FPAL.a);
 futBelt(g,s.x+s.r-6,s.y-14,R.x-R.r+16,ty+4,14,T,{speed:on?44:0,items:leItems(on?1:.3,'b',0,['sub',on])});
 fBlit(leSpr('leSub',nt,R.x-R.r-20,R.y-R.r-36,2*R.r+46,2*R.r+66,c=>leSubArt(c,nt)));
 /* the melt: it boils */
 g.save();SK.circ(g,R.x,ty,ri);g.clip();const gr=g.createRadialGradient(R.x,ty,4,R.x,ty,ri);gr.addColorStop(0,mix('#6a4a3a','#ffcf70',live));gr.addColorStop(.6,mix('#5f4436','#ff9430',live));gr.addColorStop(1,mix('#543c30','#c9541c',live));g.fillStyle=gr;g.fillRect(R.x-ri,ty-ri,2*ri,2*ri);
 /* batch thrown in at the west side is swallowed */
 if(live>.1)for(let i=0;i<9;i++){const f=((RM||!on?.3:T*.5)+i/9)%1;g.globalAlpha=1-f;g.fillStyle=i%2?BATCH:BATCH2;SK.ell(g,R.x-ri+6+f*34,ty+(hsh(i*2.3)-.5)*46*(.4+f),7*(1-f*.6),5*(1-f*.6));g.fill()}g.globalAlpha=1;
 if(on||live>.3){const pw=on?.5+.5*hk:.25;/* white-hot light where each burner fires up from below */for(let i=0;i<nt;i++){const[bx,by]=lePlsBurn(i,nt),fl=RM?1:.85+.15*Math.sin(T*13+i*2),r=24*pw*fl+6,b=g.createRadialGradient(bx,by,0,bx,by,r);b.addColorStop(0,'rgba(255,255,240,.95)');b.addColorStop(.5,'rgba(255,240,170,.6)');b.addColorStop(1,'rgba(255,210,110,0)');g.fillStyle=b;SK.circ(g,bx,by,r);g.fill()}
  if(on)for(let i=0;i<30;i++){const u=(RM?hsh(i*3.3):T*(.9+.8*hsh(i))+hsh(i*3.3)),f=u%1,c=floor(u),[bx,by]=lePlsBurn(i%nt,nt),a=hsh(i*1.9+c*2.7)*TAU,d=(6+26*hsh(i*4.1+c))*(.35+f),px=bx+Math.cos(a)*d,py=by+Math.sin(a)*d,r=(3+9*hsh(i*2.1+c))*pw*(f<.75?.3+f*.95:1.1+(f-.75)*2);
    if(f<.75){g.fillStyle='rgba(200,80,20,.35)';SK.circ(g,px+1.5,py+2,r);g.fill();g.fillStyle='rgba(255,196,96,.9)';SK.circ(g,px,py,r);g.fill();g.fillStyle='rgba(255,250,215,.85)';SK.circ(g,px-r*.3,py-r*.35,r*.35);g.fill()}
    else{g.strokeStyle=`rgba(255,248,205,${(1-f)*3.6})`;g.lineWidth=2;SK.circ(g,px,py,r);g.stroke();for(let k=0;k<3;k++){const q2=hsh(k+i+c)*TAU;g.fillStyle=`rgba(255,226,140,${(1-f)*3.6})`;SK.circ(g,px+Math.cos(q2)*r*1.4,py+Math.sin(q2)*r*1.4-4*Math.sin((f-.75)*4*PI),1.8);g.fill()}}}}
 g.restore();g.strokeStyle='rgba(255,235,200,.5)';g.lineWidth=1.4;SK.circ(g,R.x,ty,ri);g.stroke();
 /* outlet to the car line */
 const tpy=q.tapY;FK.mod(g,R.x+R.r-10,tpy-8,P5G.A-12-(R.x+R.r-10),16,6,{seam:0,noSh:1});const hc=on&&RJ.tapping;g.fillStyle=hc?LEH:'#8a6a58';g.fillRect(R.x+R.r-4,tpy-3,P5G.A-16-(R.x+R.r-4),6);if(hc){g.fillStyle=LEHI;g.fillRect(R.x+R.r-4,tpy-1.2,P5G.A-16-(R.x+R.r-4),2.4)}
 /* steam to the condenser */
 const c=q.cond;SK.pipe(g,[[R.x+R.r*.6,ty-R.r*.5],[c.x0+50,ty-R.r*.5],[c.x0+50,c.y1]],8,'#d5dde4',T,{flow:on?'rgba(255,255,255,.9)':null,speed:30});FK.mod(g,c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,10,{seam:0});futFan(g,c.x0+30,c.y0+40,16,T*(on?1:0),9);futFan(g,c.x0+76,c.y0+40,16,T*(on?1:0),9);
 const st=q.stack,top=fWTank(g,st.x,st.y,12,70,'#a9d3e6');{const sk=on?hk:.12;if(RM){g.fillStyle=`rgba(225,236,244,${.35*sk})`;SK.circ(g,st.x+10,top-22,14);g.fill()}else SK.parts(6,.5,91,T,(f,a2)=>{g.fillStyle=`rgba(225,236,244,${(1-f)*.4*sk})`;SK.circ(g,st.x+f*30+(a2-.5)*8,top-6-f*46,5+f*13);g.fill()})}
 if(mb)mbVeil(s.x-s.r-14,c.y0-24,c.x1+14,R.y+R.r+14,R.x,R.y+R.r+2)}
drawPLS=leSub;
futPlantsTop=function(){const e=era();if(B_('moe')&&mbSt('moe')!=='gone'&&!mbOn('moe')){const m=P5G.moe;futFrame(m.yx0-14,m.hy0-14,m.hx1+14,m.hy1+14,MOE.rate>.01,'#f2b84b')}
 if(B_('pls')&&mbSt('pls')!=='gone'&&!mbOn('pls')){const q=P5G.pls;futFrame(q.silo.x-q.silo.r-24,q.cond.y0-30,q.cond.x1+22,q.R.y+q.R.r+22,PLS.rate>.01,'#f0a45a')}
 if(B_('ew')){const w=P5G.ew;futFrame(w.leach.x-w.leach.r-16,w.hy0-14,w.hx1+14,w.hy1+14,EW.rate>.01,'#5cc8e8')}
 if(B_('h2')&&mbSt('dri')==='run'&&e>=8){const h=P4G.hall;futFrame(h.x0-10,h.y0-10,h.x1+10,h.y1+10,DRI.h2run>0||DRI.rate>.01,'#4fd8ff')}};

/* ===== era 10: the sol-gel hall ===== */
function leGel(){if(!B_('ew'))return;const w=P5G.ew;if(!inView(-1220,2160,460))return;
 const run=era()>=10,live=run?EW.heat:0,mk=EW.rate>.01,hvOn=run&&EW.harv>.01,n=nTankE(),cf=clamp(S.p5.cath/max(1,cathCap()),0,1),hv=P5.hv,W2=w.hx1-w.hx0,tw=(W2-50)/4,th=58,at=i=>[w.hx0+14+(i%4)*(tw+8),w.hy0+16+floor(i/4)*(th+18)];
 /* the solution tank: a clear, slowly stirred bath */
 const l=w.leach,lt=fWTank(g,l.x,l.y,l.r,24);{const gr=g.createRadialGradient(l.x-8,lt-8,2,l.x,lt,l.r-7);gr.addColorStop(0,'#f2fcff');gr.addColorStop(1,'#a5dcec');g.fillStyle=gr;SK.circ(g,l.x,lt,l.r-7);g.fill();g.save();g.translate(l.x,lt);g.rotate(RM?0:T*1.2*(mk?live:0));g.fillStyle='rgba(255,255,255,.95)';g.fillRect(-l.r+12,-2,2*l.r-24,4);g.restore();FK.dome(g,l.x,lt,5,null)}
 SK.pipe(g,[[l.x+l.r,l.y],[w.hx0+10,l.y]],5,'#bfe6f2',T,{flow:mk&&live>.1?'#ffffff':null,speed:20});
 const r=w.rect;fBlit(leSpr('leGel',n,r.x0-8,w.hy0-8,w.hx1-r.x0+24,w.hy1-w.hy0+24,q=>{
  /* warm-water unit: keeps the baths at an even warmth */
  FK.mod(q,r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,9,{seam:0});FK.glass(q,r.x0+8,r.y0+26,r.x1-r.x0-16,r.y1-r.y0-34,4);q.fillStyle='#f3c2a8';q.fillRect(r.x1-2,r.y0+30,w.hx0-r.x1+12,6);q.fillStyle='rgba(255,255,255,.7)';q.fillRect(r.x1-2,r.y0+31.4,w.hx0-r.x1+12,1.4);
  fHall(q,w.hx0,w.hy0,w.hx1,w.hy1,'#5cc8e8');for(let i=0;i<12;i++){const[x0,y0]=at(i);if(i>=n){q.save();q.setLineDash([4,4]);q.strokeStyle='rgba(110,125,140,.5)';q.lineWidth=1.5;SK.rr(q,x0,y0,tw,th,6);q.stroke();q.restore();continue}
   FK.mod(q,x0,y0,tw,th,7,{seam:0,sha:.12});const gr=q.createLinearGradient(x0,y0,x0+tw,y0+th);gr.addColorStop(0,'#d9f3fa');gr.addColorStop(1,'#93cfe2');q.fillStyle=gr;SK.rr(q,x0+5,y0+5,tw-10,th-10,4);q.fill();q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=1.2;q.stroke();q.fillStyle='#f3b08c';q.fillRect(x0+10,y0+th-4,tw-20,1.6)}}));
 for(let q=0;q<6;q++){g.fillStyle=mk&&live>.1?FPAL.g:'#c3ccd5';SK.circ(g,r.x0+14+q*13,r.y0+14,2.2);g.fill()}
 for(let i=0;i<n;i++){const[x0,y0]=at(i),row=floor(i/4),lifted=hvOn&&hv.row===row&&hv.t<.6;
  /* plates standing in the bath, a little bigger the longer they have grown */
  const gk=.45+.55*clamp(cf*.7+.3*((hsh(i)+(RM||!mk?0:T*.03))%1),0,1);for(let k=0;k<4;k++){if(lifted&&k%2===0)continue;const px=x0+13+k*(tw-26)/4,hh=(th-24)*gk,ww=13,y1=y0+th/2-hh/2+4,sl=7;/* each plate leans a little, so its clear face shows */
   g.fillStyle='rgba(40,105,130,.25)';g.beginPath();g.moveTo(px+3,y1+4);g.lineTo(px+ww+3,y1-sl+4);g.lineTo(px+ww+3,y1+hh-sl+4);g.lineTo(px+3,y1+hh+4);g.fill();
   g.fillStyle='rgba(244,254,255,.62)';g.beginPath();g.moveTo(px,y1);g.lineTo(px+ww,y1-sl);g.lineTo(px+ww,y1+hh-sl);g.lineTo(px,y1+hh);g.closePath();g.fill();g.strokeStyle='#3f97b0';g.lineWidth=1.1;g.stroke();g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.moveTo(px+3,y1+hh*.72);g.lineTo(px+ww-3,y1+hh*.2-sl);g.moveTo(px+.9,y1+1);g.lineTo(px+.9,y1+hh-1);g.stroke()}
  /* slow ripples, a glint now and then */
  if(mk&&live>.2&&!RM){const f=(T*.22+hsh(i*3))%1;g.strokeStyle=`rgba(255,255,255,${.6*(1-f)})`;g.lineWidth=1.1;g.beginPath();g.ellipse(x0+tw*(.25+.5*hsh(i*7)),y0+th/2,4+f*20,2+f*11,0,0,TAU);g.stroke();const s=(T*.35+hsh(i*5))%1;if(s<.18){const px=x0+26+floor(hsh(i*9+floor(T*.35+hsh(i*5)))*4)*(tw-26)/4,a=Math.sin(s/.18*PI)*5;g.strokeStyle='#fff';g.lineWidth=1.3;g.beginPath();g.moveTo(px-a,y0+16);g.lineTo(px+a,y0+16);g.moveTo(px,y0+16-a);g.lineTo(px,y0+16+a);g.stroke()}}}
 /* the lifting robot: a white bridge, a trolley with soft grippers, three clear plates under it */
 {const gy=w.hy0+16+hv.row*(th+18)+th/2,gx=hvOn?lerp(w.hx0+60,w.hx1-40,(hv.row+hv.t)%1):w.hx0+60,busy=hvOn&&hv.t<.6;g.fillStyle='rgba(120,138,156,.6)';g.fillRect(w.hx0+8,gy-6,W2-16,12);g.fillStyle=FPAL.w;g.fillRect(w.hx0+8,gy-5,W2-16,10);FK.strip(g,w.hx0+12,gy,w.hx1-12,gy,FPAL.c,busy?.85:.4,1.2);
  if(busy){g.fillStyle='rgba(40,60,80,.14)';g.fillRect(gx-18,gy-14,46,46);for(let k=0;k<3;k++){const px=gx-15+k*10,py=gy-14+k*3;g.fillStyle='rgba(200,238,247,.75)';g.fillRect(px,py-8,20,40);g.strokeStyle='#4f9fb6';g.lineWidth=1;g.strokeRect(px,py-8,20,40);g.strokeStyle='#fff';g.lineWidth=1.4;g.beginPath();g.moveTo(px+4,py+24);g.lineTo(px+13,py-3);g.stroke()}}
  FK.mod(g,gx-15,gy-12,30,24,7,{seam:0,sha:.2});FK.dome(g,gx,gy,5,busy?FPAL.c:FPAL.t)}
 /* the plate rack and the belt out to the wagon */
 const sk=w.stack,ns=Math.round(clamp(S.rj.hearth/hearthCap(),0,1)*8);FK.mod(g,sk.x-25,sk.y-30,50,60,8,{seam:0,sha:.16});g.fillStyle='#cfd8e0';SK.rr(g,sk.x-20,sk.y-25,40,50,4);g.fill();for(let i=0;i<ns;i++)lePlate(g,sk.x-16+i*4.6,sk.y-1+((i%2)-.5),3,42);
 futBelt(g,sk.x+25,w.fill,P5G.A-20,w.fill,18,T,{speed:RJ.tapping?40:0,items:(q,L)=>{if(!RJ.tapping)return;for(let i=0;i<3;i++)lePlate(q,((RM?i/3:T*.6+i/3)%1)*(L-10)+5,0,16,13)}})}
drawEW=leGel;

/* ===== glow, sparks, debris ===== */
/* light only where there really is open hot glass */
glowP4=function(){if(era()!==7)return;if(ESF.rate>.01){const E=ESFG;glowC((E.x0+E.x1)/2,E.cy,150,C.molten,.05*ESF.heat)}};
glowP5=function(){const e=era();if(e===8&&MOE.rate>.01){const m=P5G.moe;for(let i=0;i<nCell();i++)glowC(m.hx0+12+m.pitch*i+(m.pitch-10)/2,m.cy1,16,C.molten,.2*MOE.heat);if(RJ.tapping)glowC(-830,m.tapY,34,C.molten,.15)}
 if(e===9&&PLS.rate>.01){const R=P5G.pls.R;glowC(R.x,R.y-18,R.r+34,'#ffab4a',.2*PLS.heat)}
 if(ET()==='hold'&&TORPS.some(t=>t.st==='pour'&&t.pouring))glowC(720,672,40,C.molten,.22);if(ET()==='hold'||ET()==='ind')glowC(F.x,F.y,74,C.molten,.1*clamp(F.bath/fcap(),0,1))};
/* glass does not throw sparks: none from era 6 on */
{const E0=emSparks;emSparks=function(){if(era()<6)E0()};const P0=spark;spark=function(x,y,n,sp,c,...a){if(era()>=6&&(!c||c===C.moltenhi||c===C.molten||c===C.arc))return;return P0(x,y,n,sp,c,...a)}}
/* what lies on the yard floor round the pile is broken glass */
{const D0=dbDraw;dbDraw=function(q,d){if(d.t==='pellet'||d.p==='pellet'){const i=(d.v|0)%3;leShard(q,d.x,d.y,d.s*1.3,d.a,LEG[Math.abs(i)],1);return}return D0(q,d)}}
LEOK=1;if(B_('h2'))bakeFloor();

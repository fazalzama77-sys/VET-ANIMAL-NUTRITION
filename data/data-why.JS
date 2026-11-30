/* ============================================================
   data-why.JS  —  Comparative Species "WHY" Section Database
   Animal Nutrition Studio · B.V.Sc & A.H. Second Year (VCI MSVE 2016)
   ------------------------------------------------------------
   40 High-Yield Comparative Nutrition & Metabolic Mechanisms
   Across Theory Units 1 to 4 (10 entries per unit)
   ============================================================ */

window.whyData = [
  {
    "id": 1,
    "title": "Why do ruminants deposit predominantly saturated, firm body fat regardless of dietary unsaturated oils, while pigs develop soft, oily pork?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Bovine vs Swine",
    "why": "Rumen microflora (predominantly <i>Butyrivibrio fibrisolvens</i>) carry out extensive <b>ruminal biohydrogenation</b>, converting dietary polyunsaturated fatty acids (linoleic and linolenic acids) into saturated stearic acid (18:0) before intestinal absorption.<br><br>In contrast, monogastric pigs absorb unsaturated fatty acids directly across the small intestine without structural alteration. Unaltered dietary unsaturated lipids are incorporated directly into porcine adipocytes, resulting in soft, oily, low-melting-point carcass fat.",
    "clinical": "Feeding full-fat soybeans or sunflower cake to finishing pigs produces soft pork rejected by meat processors; in cattle, the same feeds produce normal firm suet.",
    "concept": "Ruminal Biohydrogenation"
  },
  {
    "id": 2,
    "title": "Why is cow milk and adipose fat distinctly golden-yellow, while water buffalo milk and fat are stark pure white?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Cattle (Bos) vs Water Buffalo (Bubalus)",
    "why": "Cattle absorb dietary carotenoids intact across the intestinal mucosa into mesenteric lymph and blood, depositing unaltered yellow <b>β-carotene</b> into milk fat globules and adipose tissue.<br><br>Water buffalo enterocytes possess exceptionally high activity of the mucosal enzyme <b>β-carotene-15,15'-dioxygenase</b>. This enzyme completely cleaves 100% of ingested β-carotene into colorless, active Vitamin A (retinol), leaving zero un-cleaved yellow carotenoids in buffalo milk or fat.",
    "clinical": "Buffalo milk and ghee are prized in India for their pure white color, but contain high concentrations of pre-formed Vitamin A despite zero visible yellow pigmentation.",
    "concept": "β-Carotene Cleavage (Cow vs Buffalo)"
  },
  {
    "id": 3,
    "title": "Why do guinea pigs develop fatal scurvy on vitamin C-deficient diets, whereas farm cattle, pigs, and dogs synthesize their own ascorbic acid?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Guinea Pig vs Domestic Livestock",
    "why": "Guinea pigs (and primates) harbor an evolutionary loss-of-function mutation in the gene encoding hepatic <b>L-gulonolactone oxidase (GULO)</b>.<br><br>This terminal enzyme catalyzes the conversion of L-gulono-1,4-lactone into L-ascorbic acid. Farm livestock (cattle, sheep, pigs, dogs) maintain active hepatic and renal GULO, synthesizing abundant endogenous Vitamin C from D-glucose via the glucuronic acid pathway without needing dietary vitamin C.",
    "clinical": "Laboratory guinea pigs fed unfortified rabbit or cattle pellets develop scurvy within 3 weeks, presenting with painful swollen joints, gingival hemorrhages, and loose teeth.",
    "concept": "L-Gulonolactone Oxidase Defect"
  },
  {
    "id": 4,
    "title": "Why does finely ground raw starch cause fatal lactic acidosis in cattle, whereas poultry and swine digest it safely?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Ruminant vs Monogastric",
    "why": "In cattle, fine starch dissolves in the neutral rumen liquor (pH 6.5–6.8), triggering an uncontrolled explosive proliferation of amylolytic <i>Streptococcus bovis</i> that ferments starch into <b>D- and L-lactic acid</b>, dropping rumen pH below 5.0.<br><br>In poultry and swine, ingested starch enters an acidic stomach (gizzard/proventriculus pH 2.0), where microbial fermentation is physically inhibited by gastric HCl. Starch flows into the duodenum for safe, regulated digestion by host pancreatic amylase.",
    "clinical": "Finely ground cereal grains must be strictly limited in dairy rations, whereas finely ground pelleted mash is standard for maximizing broiler and piglet FCR.",
    "concept": "Ruminal Lactic Acidosis"
  },
  {
    "id": 5,
    "title": "Why does normal cattle feed containing 35 ppm copper cause fatal hemolytic crisis in sheep?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Ovine (Sheep) vs Bovine (Cattle)",
    "why": "Sheep have an exceptionally low physiological capacity for <b>biliary copper excretion</b> compared to cattle, pigs, and horses.<br><br>Dietary copper progressively accumulates in ovine hepatic lysosomes over months without clinical signs. When hepatic storage exceeds 1000 ppm, sudden transport or nutritional stress triggers massive hepatocyte necrosis, flooding the bloodstream with ionic copper that causes massive erythrocyte lipid peroxidation and fatal intravascular hemolysis ('gunmetal kidney').",
    "clinical": "Never feed cattle mineral mixtures or dairy concentrate to sheep; cattle feed contains copper levels (35–55 ppm) that cause fatal toxicity in sheep (tolerating only 8–10 ppm).",
    "concept": "Hepatic Copper Storage"
  },
  {
    "id": 6,
    "title": "Why do birds excrete nitrogenous waste as a pasty white semi-solid (uric acid) rather than liquid urea like mammals?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Avian vs Mammalian",
    "why": "Avian species completely lack a functional urea cycle due to the absence of the mitochondrial enzyme <b>carbamoyl phosphate synthetase I (CPS-I)</b>.<br><br>Instead, birds evolved uricotelism: hepatic purine synthesis converts ammonia into <b>Uric Acid</b>. Uric acid is virtually insoluble in water and precipitates out of urine in the cloaca, allowing birds to reabsorb 98% of urinary water without osmotic loss, an essential adaptation for flight and development within shelled eggs.",
    "clinical": "Dehydration or excess dietary protein in broilers precipitates white insoluble sodium urate crystals onto visceral organ surfaces, causing fatal Visceral Gout.",
    "concept": "Uricotelism vs Ureotelism"
  },
  {
    "id": 7,
    "title": "Why can adult dairy cattle safely consume whole cottonseed containing free gossypol, while young piglets suffer fatal cardiac failure?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Adult Ruminants vs Swine",
    "why": "The adult rumen microflora chemically detoxifies free gossypol by binding its reactive dialdehyde groups to the free ε-amino groups of soluble dietary and microbial proteins (lysine), forming an inert, unabsorbable <b>bound gossypol</b> complex excreted in feces.<br><br>Monogastric piglets lack a pre-gastric fermentation vat. Free lipophilic gossypol is rapidly absorbed across the intestinal mucosa, inhibiting cellular ATPases and causing erythrocyte hemolysis and congestive heart failure.",
    "clinical": "Whole cottonseed is an outstanding high-energy, high-protein bypass feed for lactating dairy cows (up to 2–3 kg/day), but is strictly contraindicated in swine and poultry diets.",
    "concept": "Gossypol Tolerance"
  },
  {
    "id": 8,
    "title": "Why can adapted Australian and Hawaiian ruminants consume Leucaena (Subabul) foliage without ill effects, while unadapted Indian cattle develop severe alopecia?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Adapted vs Non-Adapted Ruminants",
    "why": "<i>Leucaena leucocephala</i> contains the toxic non-protein amino acid <b>Mimosine</b>, which rumen microbes convert to 3,4-dihydroxypyridine (3,4-DHP), a potent goitrogen that halts thyroid hormone synthesis and causes hair follicle atrophy.<br><br>Adapted ruminants naturally harbor the specialized obligate anaerobic bacterium <b><i>Synergistes jonesii</i></b> in their rumen, which enzymatically degrades toxic 3,4-DHP into harmless non-toxic compounds, conferring complete immunity to Subabul toxicity.",
    "clinical": "Rumen liquor transfer from adapted donor cattle or dosing with cultured <i>Synergistes jonesii</i> enables unadapted livestock to graze Subabul pastures safely.",
    "concept": "DHP Detoxification (Synergistes jonesii)"
  },
  {
    "id": 9,
    "title": "Why can camels endure weeks of complete water deprivation in desert heat while cattle die after losing 10–12% of body water?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Camelid vs Bovine",
    "why": "Camels minimize evaporative water loss by permitting adaptive poikilothermy (body temperature fluctuates from 34°C at dawn to 41°C at sunset without sweating).<br><br>When dehydrated, camels extract water exclusively from interstitial and intracellular fluid compartments, preserving plasma volume and blood viscosity. Furthermore, camel erythrocytes are oval-shaped and possess unique membrane spectrin networks that can swell 240% without hemolyzing during rapid rehydration.",
    "clinical": "A dehydrated camel can safely drink 100–130 litres of water in 10 minutes; the same water volume would cause fatal intravascular osmotic hemolysis and hemoglobinuria in cattle.",
    "concept": "Elliptical Erythrocytes & Water Deprivation"
  },
  {
    "id": 10,
    "title": "Why do small ruminants (sheep and goats) require more maintenance energy per kilogram body weight than large adult cattle?",
    "category": "species",
    "unit": "unit-1",
    "comparison": "Small Ruminants vs Large Cattle",
    "why": "According to Kleiber's Law, basal metabolic rate scales to body surface area rather than direct body weight (scaling to <b>W^0.75</b>).<br><br>Smaller animals possess a dramatically higher surface-area-to-volume ratio, resulting in accelerated thermal heat dissipation per unit of tissue mass. Consequently, a 50 kg sheep requires ~44 kcal ME/kg body weight for maintenance (at ~118 kcal ME/kg W^0.75), whereas a 500 kg cow requires only ~25 kcal ME/kg body weight (or on a basal fasting heat production basis, ~26 vs ~15 kcal NE/kg BW).",
    "clinical": "Feeding standards cannot scale linearly: small ruminants require diets with higher nutrient and caloric density (higher concentrate percentage) than mature cattle.",
    "concept": "Metabolic Body Weight (W^0.75) Scaling"
  },
  {
    "id": 11,
    "title": "Why do riverine water buffaloes digest coarse, lignified straws significantly better than crossbred dairy cattle?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Riverine Buffalo vs Crossbred Cattle",
    "why": "Water buffaloes (<i>Bubalus bubalis</i>) possess a 15–20% larger reticulo-ruminal volume and a longer digesta retention time, providing cellulolytic microflora longer contact with fibrous substrates.<br><br>Furthermore, buffalo rumen liquor harbors significantly higher baseline populations of cellulolytic bacteria (<i>Fibrobacter succinogenes</i>, <i>Ruminococcus</i>) and ciliate protozoa, supported by a higher salivary secretion rate that maintains ruminal pH and ammonia levels above critical thresholds.",
    "clinical": "Under harsh tropical conditions on untreated cereal straw diets, buffaloes maintain body weight and butterfat production where crossbred cattle lose condition rapidly.",
    "concept": "Rumen Retention & Straw Digestion"
  },
  {
    "id": 12,
    "title": "Why does adding grain to a straw diet depress crude fibre digestibility in ruminants, but enhance total digestion in pigs?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Ruminant vs Monogastric",
    "why": "In ruminants, rapid bacterial fermentation of grain starch produces volatile fatty acids that drop ruminal pH below 6.0. Rumen cellulolytic bacteria are acid-sensitive and their cellulase enzymes are completely inhibited below pH 6.0 (negative associative effect).<br><br>In monogastric pigs, grain starch is enzymatically digested in the small intestine by host amylases. Undigested residues pass to the cecum where hindgut cellulolytic microbes ferment fibre without gastric interference.",
    "clinical": "To maintain roughage fibre digestibility in high-producing dairy cows, concentrates should never exceed 55–60% of total ration dry matter.",
    "concept": "Associative Starch Depression"
  },
  {
    "id": 13,
    "title": "Why is Metabolic Fecal Nitrogen (MFN) three to four times higher in ruminants than in monogastric dogs or pigs?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Ruminant vs Monogastric",
    "why": "In monogastrics, MFN consists solely of sloughed intestinal mucosal enterocytes and unabsorbed endogenous digestive enzymes (~0.1–0.2 g N / 100 g DMI).<br><br>In ruminants, MFN is dominated by the massive biomass of <b>dead ruminal and hindgut bacterial cell walls</b> (peptidoglycans) that resist lower-tract digestion and are voided in feces, elevating ruminant MFN to <b>0.45–0.55 g N per 100 g dry matter intake</b>.",
    "clinical": "Apparent protein digestibility severely underestimates true protein digestibility in ruminants fed low-protein straws due to this massive microbial fecal nitrogen fraction.",
    "concept": "Metabolic Fecal Nitrogen (MFN)"
  },
  {
    "id": 14,
    "title": "Why do cattle frequently swallow metallic hardware (nails, wires) leading to TRP, while horses virtually never ingest foreign bodies?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Bovine vs Equine",
    "why": "Cattle practice <b>non-discriminatory prehension</b>: they use a stiff, insensitive muscular tongue with coarse caudally directed filiform papillae to sweep fodder into the mouth and swallow without tactile sorting.<br><br>Horses possess highly sensitive, mobile, prehensile lips densely innervated by sensory trigeminal nerve endings, allowing them to tactilely palpate, sort, and reject metallic objects and toxic weeds before ingestion.",
    "clinical": "In commercial dairy management, administering a prophylactic reticular magnet into the reticulum via balling gun permanently immobilizes ingested hardware.",
    "concept": "Prehensile Grazing & Reticulum TRP"
  },
  {
    "id": 15,
    "title": "Why do ruminants lose 6 to 10% of their gross feed energy as combustible methane gas, whereas monogastric dogs and humans lose zero?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Ruminant vs Monogastric",
    "why": "During anaerobic ruminal fermentation of fibre into acetate and butyrate, large quantities of reduced cofactors (NADH, FADH2) release free metabolic hydrogen (H2).<br><br>Methanogenic archaea (<i>Methanobrevibacter ruminantium</i>) scavenge this hydrogen to reduce CO2 into <b>Methane (CH4)</b> to maintain ruminal redox balance. Monogastrics digest carbohydrates enzymatically without extensive pre-gastric anaerobic fermentation, avoiding gaseous methane losses.",
    "clinical": "Feed additives such as monensin (ionophore) or halogenated compounds (bovaer / 3-NOP) inhibit methanogenesis, diverting saved hydrogen into propionate and improving feed efficiency by 6–8%.",
    "concept": "Methanogenesis Energy Tax"
  },
  {
    "id": 16,
    "title": "Why do ruminants secrete 100 to 180 litres of enzyme-free saliva daily, whereas carnivores secrete minute volumes containing mucus?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Bovine vs Carnivore",
    "why": "Ruminant saliva contains zero digestive enzymes (no ptyalin/amylase). Its sole physiological purpose is to act as an isotonic chemical buffer containing massive concentrations of <b>Sodium Bicarbonate (NaHCO3) and Disodium Phosphate (Na2HPO4)</b>.<br><br>This buffers the 60–100 moles of volatile fatty acids generated daily in the rumen, maintaining pH between 6.2 and 6.8. Carnivores swallow meat boluses whole and require saliva solely for lubrication.",
    "clinical": "Depriving dairy cows of long-stem roughage reduces rumination and chewing time, slashing saliva production and precipitating acute rumen acidosis.",
    "concept": "Phosphate-Bicarbonate Salivary Buffer"
  },
  {
    "id": 17,
    "title": "Why do Indian zebu cattle (Bos indicus) thrive on maintenance diets that would cause rapid weight loss in European cattle (Bos taurus)?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Zebu (Bos indicus) vs Taurine (Bos taurus)",
    "why": "Zebu cattle have evolved a <b>10% to 20% lower basal fasting heat production</b> (~60–65 kcal NE / kg W^0.75 vs ~75–80 kcal NE in European taurine cattle).<br><br>They possess a smaller proportional visceral organ mass (liver and gut tissue consume 40% of basal energy) and exhibit longer ruminal retention times, allowing superior microbial extraction of energy from highly lignified tropical crop residues under high ambient heat.",
    "clinical": "Applying temperate NRC standards directly to Indian indigenous cattle results in overfeeding energy, leading to excessive fattening and wastage of scarce concentrates.",
    "concept": "Basal Metabolic Rate & Urea Recycling"
  },
  {
    "id": 18,
    "title": "Why is voluntary feed intake in ruminants fed roughages regulated by physical gut fill, whereas in monogastrics it is regulated by blood glucose?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Ruminant vs Monogastric",
    "why": "Slow microbial cellulolysis and the anatomical requirement for feed particles to break down below 1.18 mm before passing the reticulo-omasal orifice cause fibrous roughages to occupy ruminal volume for prolonged periods.<br><br>Tension mechanoreceptors in the reticulum-rumen wall fire continuously, triggering satiety via the vagus nerve. In monogastrics, rapid intestinal glucose absorption raises blood sugar, activating hypothalamic glucoreceptors.",
    "clinical": "Chemical treatment (urea ammoniation) or physical chopping of straw reduces ruminal retention time, bypassing physical fill constraints and boosting voluntary intake by 25–35%.",
    "concept": "Physical Distension vs Chemostatic Satiety"
  },
  {
    "id": 19,
    "title": "Why does feed digesta take 50 to 70 hours to pass through a bullock, while passing through a domestic dog in just 12 to 24 hours?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Ruminant vs Carnivore",
    "why": "Plant cell walls are composed of crystalline cellulose encased in lignin, requiring prolonged, multi-day anaerobic bacterial enzymatic exposure inside the massive rumino-reticular vat.<br><br>The omasal laminae act as a physical sieve, selectively retaining coarse buoyant particles while allowing only dense, finely digested particles to pass. Carnivores consume easily digestible animal proteins requiring only rapid gastric acid proteolysis and intestinal absorption.",
    "clinical": "A minimum 14 to 21-day adaptation period is mandatory before starting collection in ruminant digestion trials to completely void residues of previous feeds from the gut.",
    "concept": "Alimentary Transit & Fermentation Time"
  },
  {
    "id": 20,
    "title": "Why must digestion trials in ruminants use separate solid-phase and liquid-phase markers, whereas a single marker suffices in pigs?",
    "category": "species",
    "unit": "unit-2",
    "comparison": "Ruminant vs Monogastric",
    "why": "The ruminant stomach exhibits biphasic digesta stratification: coarse, fibrous feed particles float dorsally to form an intertwined <b>solid rumen mat</b> with a slow turnover rate (transit time 40–60 hours).<br><br>In contrast, ruminal liquor forms a separate ventral fluid pool that flushes out through the reticulo-omasal orifice at twice that speed. In monogastrics, gastric chyme is a homogeneous liquid-solid slurry that moves through the gut as a single uniform wave.",
    "clinical": "Accurate kinetic modeling in ruminants requires dual-marker systems: Cr-mordanted fibre or Ytterbium for the particulate phase, and Cobalt-EDTA or PEG for the liquid phase.",
    "concept": "Dual-Phase Digesta Markers (Cr-EDTA / Yb)"
  },
  {
    "id": 21,
    "title": "Why do adult ruminants absorb virtually zero glucose from their digestive tract, relying on continuous hepatic gluconeogenesis?",
    "category": "mechanism",
    "unit": "unit-3",
    "comparison": "Ruminant vs Monogastric",
    "why": "Virtually 100% of dietary starch, sucrose, and soluble sugars are engulfed and fermented by ruminal microflora into volatile fatty acids (acetate, propionate, butyrate) before reaching the small intestine.<br><br>To fulfill the massive glucose demands of the brain, red blood cells, and mammary gland (lactose synthesis), ruminants rely on the liver to synthesize glucose continuously from absorbed <b>Propionic Acid</b> via the methylmalonyl-CoA pathway.",
    "clinical": "In high-yielding dairy cows, any shortfall in ruminal propionate synthesis immediately triggers maternal hypoglycemia and clinical Bovine Ketosis.",
    "concept": "Obligate Propionate Gluconeogenesis"
  },
  {
    "id": 22,
    "title": "Why is dietary urea a valuable protein substitute in adult cattle, but acts as a fatal poison in neonatal calves and horses?",
    "category": "species",
    "unit": "unit-3",
    "comparison": "Adult Ruminants vs Pre-Ruminants & Equines",
    "why": "Adult cattle harbor billions of ruminal bacteria synthesizing <b>urease</b>, which converts urea to ammonia to synthesize microbial amino acids in the presence of fermentable starch.<br><br>In unweaned calves and horses, the stomach is non-ruminant. Ingested urea is rapidly absorbed directly across the stomach and small intestinal wall into blood, causing fatal systemic hyperammonemia, cardiac arrhythmia, and tetany without synthesizing a single molecule of protein.",
    "clinical": "Urea is strictly prohibited in calf starters, milk replacers, and equine concentrate feeds; its use is restricted to functional ruminants older than 3 to 4 months.",
    "concept": "Non-Protein Nitrogen (NPN) Toxicity"
  },
  {
    "id": 23,
    "title": "Why does feeding high-grain, low-fibre diets drop milk fat in dairy cows, while dietary fat directly increases milk fat in lactating sows?",
    "category": "species",
    "unit": "unit-3",
    "comparison": "Dairy Cow vs Lactating Sow",
    "why": "Low ruminal pH (&lt;5.8) caused by high grain intake alters the microbial biohydrogenation pathway of linoleic acid, producing abnormal <b>trans-10, cis-12 conjugated linoleic acid (CLA)</b>.<br><br>This specific CLA isomer enters circulation and potently downregulates lipogenic enzymes (SREBP-1c) in the bovine mammary gland, suppressing de novo milk fat synthesis. In sows, absorbed dietary fatty acids bypass rumen alteration and are incorporated directly into porcine milk fat.",
    "clinical": "Dairy herds experiencing 'Milk Fat Depression' (<3.0% fat) require immediate restoration of physically effective NDF (peNDF > 21%) and addition of 1.0% sodium bicarbonate.",
    "concept": "trans-10, cis-12 CLA Milk Fat Depression"
  },
  {
    "id": 24,
    "title": "Why can domestic goats browse thorny, tannin-rich tree leaves without toxicity, while cattle develop digestive impaction and anorexia?",
    "category": "species",
    "unit": "unit-3",
    "comparison": "Caprine (Goat) vs Bovine (Cattle)",
    "why": "Goats possess hypertrophied parotid salivary glands that secrete large volumes of specialized <b>Proline-Rich Salivary Proteins (PRPs)</b>.<br><br>These salivary proteins possess high binding affinity for dietary tannins and polyphenols, forming stable, insoluble tannin-protein complexes in the mouth that pass harmlessly through the rumen without inactivating microbial enzymes or irritating mucosal membranes.",
    "clinical": "Goats are ideal biological tools for clearing thorny brushland, oak scrub, and acacia bushes that would cause severe gastrointestinal stasis in cattle.",
    "concept": "Proline-Rich Salivary Tannin Binding"
  },
  {
    "id": 25,
    "title": "Why do twin-bearing pregnant ewes develop fatal Pregnancy Toxaemia in late gestation, while cows rarely develop ketosis before calving?",
    "category": "species",
    "unit": "unit-3",
    "comparison": "Ovine (Sheep) vs Bovine (Cattle)",
    "why": "In twin- or triplet-bearing ewes, the gravid uterus expands exponentially during the final 4 weeks of gestation, physically compressing the rumen and cutting voluntary dry matter intake by 25–30%.<br><br>At the same time, multiple fetuses siphon off up to 40% of maternal glucose. The resulting energy deficit triggers massive adipose lipolysis, overwhelming liver oxidation pathways and precipitating fatal hyperketonemic encephalopathy. In cattle, the metabolic crisis hits postpartum at peak lactation.",
    "clinical": "Twin-bearing ewes require high-energy, nutrient-dense concentrate supplementation (400–500 g/day) during the last 4 weeks of pregnancy to prevent Twin Lamb Disease.",
    "concept": "Pregnancy Toxaemia (Twin Lamb Ketosis)"
  },
  {
    "id": 26,
    "title": "Why does Parturient Hypocalcemia present as flaccid paralysis in dairy cows, but presents as violent tetany in lactating bitches (eclampsia)?",
    "category": "species",
    "unit": "unit-3",
    "comparison": "Dairy Cow vs Bitch (Dog)",
    "why": "In dairy cattle, extracellular Ca2+ depletion halts <b>acetylcholine release from pre-synaptic motor nerve terminals</b>, preventing neuromuscular transmission and resulting in flaccid motor paralysis and recumbency.<br><br>In canines, acute hypocalcemia alters axonal resting membrane potential by increasing neuronal cell membrane permeability to sodium ions. Spontaneous depolarization of peripheral motor nerves causes sustained, repetitive muscle spasms, panting, and violent tetany.",
    "clinical": "A milk fever cow lies quietly in sternal recumbency with an 'S'-shaped neck curve; an eclamptic bitch shows trembling, stiff extension of limbs, and hyperthermia.",
    "concept": "Flaccid Paralysis vs Tetany (Milk Fever vs Eclampsia)"
  },
  {
    "id": 27,
    "title": "Why do fine-wool Merino sheep require high dietary sulfur and bypass methionine, whereas meat sheep and cattle thrive on lower sulfur levels?",
    "category": "species",
    "unit": "unit-3",
    "comparison": "Wool Sheep vs Meat Livestock",
    "why": "Wool is composed of pure <b>Keratin</b>, a structural protein extraordinarily rich in the sulfur-containing amino acid <b>Cystine (10–13%)</b>.<br><br>Wool follicles synthesize keratin continuously at the expense of other body tissues. If sulfur or sulfur amino acids are deficient, wool growth and tensile strength drop precipitously. Meat livestock synthesize skeletal muscle, which contains only 1–2% sulfur amino acids, requiring far less dietary sulfur.",
    "clinical": "Supplementing grazing Merino sheep with rumen-protected DL-methionine (2–3 g/day) or maintaining a strict dietary N:S ratio of 10:1 boosts clean fleece yield by 15–25%.",
    "concept": "Keratin Synthesis & Wool Cystine Demand"
  },
  {
    "id": 28,
    "title": "Why does bucket-feeding milk to calves often cause ruminal putrefaction ('rumen drinkers'), while nipple nursing supports healthy growth?",
    "category": "mechanism",
    "unit": "unit-3",
    "comparison": "Nipple Nursing vs Bucket Gulping",
    "why": "The neurohumoral reflex that contracts the lips of the <b>reticular (esophageal) groove</b> into an airtight conduit is triggered by suckling behavior, tactile pharyngeal stimulation, and the temperature of warm milk.<br><br>Rapid gulping of milk from an open bucket fails to fully stimulate the reticular groove reflex. Milk spills over the groove lips into the non-functional rumen, where it undergoes abnormal bacterial putrefaction, producing lactic acidosis, hair loss, and chronic pot-bellied unthriftiness.",
    "clinical": "Always feed milk to neonatal calves using elevated nipple pails or bottles held at head height to ensure complete groove closure and delivery directly into the abomasum.",
    "concept": "Esophageal Reticular Groove Closure"
  },
  {
    "id": 29,
    "title": "Why does feeding high concentrates immediately after calving cause severe lactic acidosis if the cow was not 'steamed up' with concentrates pre-partum?",
    "category": "mechanism",
    "unit": "unit-3",
    "comparison": "Steamed-Up vs Unadapted Dairy Cow",
    "why": "Ruminal mucosal papillae undergo profound atrophy on low-energy dry cow rations (shortening by 50%), slashing the absorptive surface area of the rumen wall.<br><br>It takes <b>4 to 6 weeks of concentrate exposure</b> to stimulate cellular mitosis and papillae re-elongation via butyrate and propionate. When an unadapted cow receives large concentrate meals at calving, the shortened papillae cannot absorb VFAs rapidly enough, causing catastrophic acid accumulation.",
    "clinical": "Initiate 'Steaming Up' with 2.0–3.0 kg concentrate daily during the last 3 weeks of pregnancy to ensure fully elongated ruminal papillae before the lactation demand hits.",
    "concept": "Rumen Papillae Steaming-Up Adaptation"
  },
  {
    "id": 30,
    "title": "Why does feeding high-potassium forages (berseem/lucerne) pre-partum trigger milk fever, while feeding anionic salts prevents it?",
    "category": "mechanism",
    "unit": "unit-3",
    "comparison": "Alkalotic vs Acidotic Pre-Partum Diet",
    "why": "High dietary potassium generates a positive DCAD (&gt;+250 mEq/kg), inducing systemic <b>metabolic alkalosis</b>. Alkaline blood alters the physical conformation of the Parathyroid Hormone (PTH) receptor on osteoclasts and renal tubule cells, preventing bone Ca resorption at calving.<br><br>Feeding anionic salts (chlorides/sulfates) creates a negative DCAD (-50 to -100 mEq/kg), inducing mild metabolic acidosis that restores PTH receptor binding affinity and activates calcium mobilization.",
    "clinical": "Monitor urine pH in close-up dry cows: a urine pH of 6.0–6.5 confirms optimal negative DCAD and near-zero incidence of post-parturient recumbency.",
    "concept": "Dietary Cation-Anion Difference (DCAD)"
  },
  {
    "id": 31,
    "title": "Why do domestic cats develop irreversible retinal blindness and dilated cardiomyopathy on dog food, while dogs thrive on it?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Feline (Cat) vs Canine (Dog)",
    "why": "Cats possess virtually zero activity of the enzymes <i>cysteinedioxygenase</i> and <i>cysteinesulfinic acid decarboxylase</i>, making them incapable of synthesizing the sulfonic amino acid <b>Taurine</b> from dietary cysteine.<br><br>Furthermore, cats conjugate bile acids exclusively with taurine (cannot substitute glycine). When fed dog food (which lacks supplemental taurine), retinal photoreceptor outer segments degenerate, causing irreversible central retinal blindness and dilated cardiomyopathy.",
    "clinical": "Commercial cat food must be fortified with minimum 1000–2000 mg/kg taurine; never allow client cats to be fed commercial dog kibble as a maintenance diet.",
    "concept": "Taurine Obligation & Retinal Integrity"
  },
  {
    "id": 32,
    "title": "Why can dogs, pigs, and cattle convert yellow plant carotenes into active Vitamin A, while cats develop Vitamin A deficiency if not fed animal tissue?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Feline vs Canine/Bovine",
    "why": "The feline intestinal mucosa completely lacks the enzyme <b>β-carotene-15,15'-dioxygenase</b>, rendering cats biologically incapable of cleaving plant carotenoids into retinol.<br><br>In dogs, pigs, and ruminants, mucosal dioxygenase efficiently hydrolyzes one molecule of β-carotene into two molecules of active retinaldehyde. Cats have an absolute evolutionary requirement for pre-formed Vitamin A (retinyl esters) found exclusively in animal fats and liver.",
    "clinical": "Cats fed strictly vegetarian or vegan diets develop severe Vitamin A deficiency manifesting in squamous metaplasia, corneal ulceration, and reproductive failure.",
    "concept": "Intestinal Carotene Dioxygenase Absence"
  },
  {
    "id": 33,
    "title": "Why can domestic rabbits maintain positive nitrogen balance on low-protein fibrous diets that cause severe wasting in horses?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Lagomorph (Rabbit) vs Equine (Horse)",
    "why": "Both species practice hindgut cecal fermentation, but the horse voids all synthesized microbial crude protein unabsorbed in manure because the equine colon cannot absorb macromolecules.<br><br>Rabbits practice <b>Cecotrophy</b>: they excrete specialized soft, mucus-coated cecotropes directly from the anus and ingest them whole, allowing the microbial protein and B-vitamins to be enzymatically digested and absorbed in the upper small intestine.",
    "clinical": "Rabbits re-ingest up to 80% of their hindgut microbial protein production, giving them an evolutionary survival advantage over larger hindgut fermenters on sparse vegetation.",
    "concept": "Cecotrophy & Microbial Coprophagy"
  },
  {
    "id": 34,
    "title": "Why does grain gorging trigger acute hoof laminitis (founder) in horses, whereas in cattle it produces ruminal acidosis and liver abscesses?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Equine vs Bovine",
    "why": "In horses, undigested starch bypasses the small intestine and floods the <b>Cecum</b>, where <i>Streptococcus bovis</i> ferments it into lactic acid, killing Gram-negative microbes and releasing massive quantities of <b>endotoxin (LPS)</b>.<br><br>The equine cecal mucosa breaks down, and endotoxins enter venous circulation, triggering intense digital laminar vasoconstriction, laminar ischemia, and pedal bone rotation. In cattle, the acid insult is retained in the rumen, damaging ruminal venules that drain directly into the portal vein, producing secondary hepatic abscesses.",
    "clinical": "Grain overload in a horse is a medical emergency requiring immediate administration of mineral oil, flunixin meglumine, and ice-water foot baths to prevent crippling laminitis.",
    "concept": "Hindgut Acidosis & Digital Laminitis"
  },
  {
    "id": 35,
    "title": "Why do suckling piglets develop severe nutritional anemia ('thumps') within 2 weeks of birth, while newborn calves and lambs rarely suffer anemia?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Porcine (Piglet) vs Bovine/Ovine",
    "why": "Piglets are born with minimal hepatic iron reserves (~50 mg) and grow at a blistering pace, doubling their birth weight in 7 days and requiring <b>7 to 10 mg of iron daily</b> to support soaring blood volume.<br><br>However, sow's milk contains only ~1 mg Fe/litre. Calves and lambs have 4-fold larger birth hepatic iron stores and grow at a much slower relative rate. Confined piglets on concrete floors cannot root in soil to obtain natural iron.",
    "clinical": "Every piglet farrowed on concrete must receive a mandatory intramuscular injection of 150–200 mg Iron Dextran at 3 to 4 days of life to prevent fatal thumps.",
    "concept": "Placental Iron Transfer & Piglet Anemia"
  },
  {
    "id": 36,
    "title": "Why does a single meal devoid of the amino acid Arginine cause fatal ammonia toxicity in cats, while dogs and pigs merely show reduced growth?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Feline vs Canine/Porcine",
    "why": "Cats have extraordinarily high, constitutive, non-adaptive activity of hepatic urea cycle enzymes and cannot synthesize ornithine or citrulline from intestinal glutamine.<br><br>Arginine is the sole source of ornithine required to prime the urea cycle. A single arginine-free meal halts the urea cycle completely within 30 minutes; dietary nitrogen from the meal cannot be converted to urea, causing massive blood ammonia accumulation (&gt;500 µg/dL or &gt;5 µg/mL), vocalization, convulsions, and death within hours.",
    "clinical": "Feline diets must never be formulated with incomplete synthetic proteins lacking arginine; fasting cats during hepatic lipidosis requires immediate arginine support.",
    "concept": "Ornithine Cycle & Arginine Obligation"
  },
  {
    "id": 37,
    "title": "Why does dietary crude fibre over 5% depress growth and cause wet litter in broiler chickens, while rabbits require minimum 14% fibre to survive?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Avian Broiler vs Lagomorph",
    "why": "Broilers possess a short digestive tract with rapid transit time (3–4 hours) and tiny paired ceca with negligible cellulolytic capacity; dietary fibre dilutes caloric density and soluble non-starch polysaccharides increase gut viscosity.<br><br>In rabbits, coarse indigestible fibre (&gt;0.3 mm) is physically mandatory to stimulate the neuromuscular contractions of the fusus coli; without fibre, cecal motility arrests, precipitating fatal mucoid enteropathy and hairballs.",
    "clinical": "Broiler diets are kept strictly below 3.5–4.5% Crude Fibre, whereas rabbit pet feeds must provide unlimited long-stem grass hay alongside balanced pellets.",
    "concept": "Cecal Colonic Separation vs NSP Viscosity"
  },
  {
    "id": 38,
    "title": "Why does baker's chocolate kill domestic dogs, while humans metabolize it with complete safety?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Canine (Dog) vs Human",
    "why": "Cocoa contains the methylxanthine alkaloid <b>Theobromine</b>. Humans possess active hepatic cytochrome P450 enzymes (CYP1A2) that rapidly demethylate theobromine with an elimination half-life of 6 hours.<br><br>Dogs metabolize theobromine at a sluggish, dysfunctional rate (elimination half-life is <b>17.5 to 20 hours</b>). Theobromine accumulates, potently antagonizing cellular adenosine receptors and inhibiting phosphodiesterase, triggering massive intracellular cAMP surges, cardiac tachyarrhythmias, muscle tremors, seizures, and death.",
    "clinical": "As little as 50 grams of dark baker's chocolate can kill a 10 kg dog; treatment requires immediate emesis induction with 3% hydrogen peroxide and repeated activated charcoal.",
    "concept": "Theobromine Hepatic Metabolism (CYP450)"
  },
  {
    "id": 39,
    "title": "Why do commercial laying hens require 4.0% dietary calcium, whereas rapidly growing broiler chickens develop rickets on anything over 1.2% calcium?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Layer Hen vs Broiler Chick",
    "why": "A laying hen secretes approximately <b>2.0 to 2.2 grams of pure elemental Calcium</b> into each eggshell in a single 16-hour nocturnal period, which represents &gt;10% of her entire body calcium pool.<br><br>In contrast, broilers require calcium solely for skeletal bone accretion (1.0% Ca is optimal). If broilers are fed 4% calcium, the massive excess forms insoluble calcium phosphate precipitates in the gut, completely blocking phosphorus absorption and inducing paradoxical <b>Rickets</b>.",
    "clinical": "Never feed layer mash to growing broiler chicks or pullets; the 4% calcium content causes acute nephrosis, visceral urate deposition, and crippling rickets.",
    "concept": "Medullary Bone Eggshell Calcification"
  },
  {
    "id": 40,
    "title": "Why do cats require pre-formed Arachidonic Acid from animal fat, while dogs and pigs synthesize all their arachidonic acid from plant corn oil?",
    "category": "species",
    "unit": "unit-4",
    "comparison": "Feline vs Canine/Porcine",
    "why": "In monogastric omnivores (dogs, pigs), dietary linoleic acid (18:2 n-6 from plant oils) is desaturated and elongated into <b>Arachidonic Acid (20:4 n-6)</b> via the sequential action of hepatic <b>Δ-6-desaturase</b> and elongase enzymes.<br><br>Cats possess virtually undetectable hepatic and intestinal Δ-6-desaturase activity. They cannot synthesize arachidonic acid from linoleic acid; arachidonic acid is an obligate dietary requirement found exclusively in animal fats (poultry fat, lard, fish oil).",
    "clinical": "Arachidonic acid deficiency in cats causes failure of platelet aggregation, poor blood clotting, fatty liver degeneration, and complete reproductive failure in queens.",
    "concept": "Hepatic Delta-6 Desaturase Deficiency"
  }
];

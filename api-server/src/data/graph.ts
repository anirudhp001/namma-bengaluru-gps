// TypeScript Bangalore Road Network Graph Database
// Auto-generated from graph.js

function cx(lon: number) { return Math.round(((lon - 77.44) / 0.42 * 0.90 + 0.05) * 1000) / 1000; }
function cy(lat: number) { return Math.round(((13.27 - lat) / 0.62 * 0.90 + 0.05) * 1000) / 1000; }

export const NODES = {
  // ── FAR NORTH ─────────────────────────────────────────────
  'Devanahalli':       { x: cx(77.7118), y: cy(13.2466) },   // Airport town
  'Hesaraghatta':      { x: cx(77.4900), y: cy(13.1500) },   // Lake suburb
  'Yelahanka':         { x: cx(77.5963), y: cy(13.1007) },   // Near airport
  'Jakkur':            { x: cx(77.6055), y: cy(13.0744) },   // Residential
  'Thanisandra':       { x: cx(77.6230), y: cy(13.0562) },   // Near Manyata

  // ── NORTH ─────────────────────────────────────────────────
  'Nagasandra':        { x: cx(77.5009), y: cy(13.0433) },   // Metro terminal
  'Dasarahalli':       { x: cx(77.5140), y: cy(13.0490) },   // Industrial
  'Jalahalli':         { x: cx(77.5490), y: cy(13.0449) },   // Air Force area
  'Peenya':            { x: cx(77.5273), y: cy(13.0329) },   // Industrial estate
  'Hebbal':            { x: cx(77.5988), y: cy(13.0354) },   // North gateway
  'RT Nagar':          { x: cx(77.5957), y: cy(13.0227) },   // Residential
  'Hennur':            { x: cx(77.6463), y: cy(13.0371) },   // ORR north-east
  'Kalyan Nagar':      { x: cx(77.6400), y: cy(13.0240) },   // Residential
  'HBR Layout':        { x: cx(77.6465), y: cy(13.0191) },   // Planned layout
  'Banaswadi':         { x: cx(77.6470), y: cy(13.0105) },   // ORR suburb
  'Kammanahalli':      { x: cx(77.6463), y: cy(13.0050) },   // Junction
  'Horamavu':          { x: cx(77.6608), y: cy(13.0266) },   // Near ORR
  'Ramamurthy Nagar':  { x: cx(77.6780), y: cy(13.0150) },   // East residential
  'KR Puram':          { x: cx(77.7265), y: cy(13.0070) },   // Old Madras Rd

  // ── INNER NORTH / NW ──────────────────────────────────────
  'Yeshwanthpur':      { x: cx(77.5462), y: cy(13.0285) },   // Industrial/Metro
  'Malleswaram':       { x: cx(77.5683), y: cy(13.0071) },   // Heritage area
  'Sadashivanagar':    { x: cx(77.5750), y: cy(13.0056) },   // Premium residential
  'Rajajinagar':       { x: cx(77.5536), y: cy(12.9926) },   // West residential
  'Vasanth Nagar':     { x: cx(77.5928), y: cy(12.9896) },   // Near Cubbon Park
  'Cunningham Road':   { x: cx(77.5950), y: cy(12.9870) },   // Commercial
  'Cantonment':        { x: cx(77.5980), y: cy(12.9937) },   // Defence area
  'Cox Town':          { x: cx(77.6239), y: cy(12.9955) },   // Residential
  'Frazer Town':       { x: cx(77.6138), y: cy(12.9947) },   // Muslim area
  'CV Raman Nagar':    { x: cx(77.6639), y: cy(12.9856) },   // East residential
  'Tin Factory':       { x: cx(77.6698), y: cy(12.9966) },   // ORR junction
  'HAL':               { x: cx(77.6677), y: cy(12.9500) },   // Aerospace hub

  // ── CENTRAL ───────────────────────────────────────────────
  'Majestic':          { x: cx(77.5709), y: cy(12.9772) },   // KSR Bus Station
  'KR Market':         { x: cx(77.5763), y: cy(12.9657) },   // Wholesale market
  'Gandhi Nagar':      { x: cx(77.5800), y: cy(12.9772) },   // Textile market
  'Shivajinagar':      { x: cx(77.6057), y: cy(12.9857) },   // Courts & govt
  'MG Road':           { x: cx(77.6119), y: cy(12.9738) },   // Commercial heart
  'Domlur':            { x: cx(77.6361), y: cy(12.9608) },   // Near Indiranagar
  'Indiranagar':       { x: cx(77.6412), y: cy(12.9719) },   // 100 Feet Road
  'Richmond Town':     { x: cx(77.6041), y: cy(12.9625) },   // Colonial area
  'Lalbagh':           { x: cx(77.5867), y: cy(12.9489) },   // Botanical garden

  // ── SOUTH CENTRAL ─────────────────────────────────────────
  'Basavanagudi':      { x: cx(77.5754), y: cy(12.9421) },   // Bull Temple area
  'Wilson Garden':     { x: cx(77.5968), y: cy(12.9489) },   // South residential
  'Shantinagar':       { x: cx(77.6041), y: cy(12.9550) },   // Residential
  'Koramangala':       { x: cx(77.6245), y: cy(12.9352) },   // Startup hub
  'Jayanagar':         { x: cx(77.5838), y: cy(12.9308) },   // Planned area
  'Bellandur':         { x: cx(77.6758), y: cy(12.9261) },   // ORR east
  'Marathahalli':      { x: cx(77.7019), y: cy(12.9562) },   // ORR junction
  'Whitefield':        { x: cx(77.7499), y: cy(12.9698) },   // IT hub

  // ── SOUTH ─────────────────────────────────────────────────
  'Nagarabhavi':       { x: cx(77.5119), y: cy(12.9689) },   // West residential
  'Kengeri':           { x: cx(77.4800), y: cy(12.9000) },   // Metro terminal
  'Uttarahalli':       { x: cx(77.5389), y: cy(12.9035) },   // South-west
  'Banashankari':      { x: cx(77.5468), y: cy(12.9259) },   // Temple area
  'JP Nagar':          { x: cx(77.5857), y: cy(12.9063) },   // Planned south
  'Puttenahalli':      { x: cx(77.5792), y: cy(12.8958) },   // Near JP Nagar
  'Sarakki':           { x: cx(77.5799), y: cy(12.9088) },   // Residential
  'Kanakapura Road':   { x: cx(77.5729), y: cy(12.8600) },   // South corridor
  'BTM Layout':        { x: cx(77.6046), y: cy(12.9123) },   // Student hub
  'HSR Layout':        { x: cx(77.6447), y: cy(12.9121) },   // Startup area
  'Silk Board':        { x: cx(77.6229), y: cy(12.9174) },   // Traffic junction
  'Bommanahalli':      { x: cx(77.6194), y: cy(12.8978) },   // South residential
  'Bannerghatta Rd':   { x: cx(77.6006), y: cy(12.9074) },   // Forest corridor
  'Hulimavu':          { x: cx(77.6026), y: cy(12.8746) },   // South suburb
  'Begur':             { x: cx(77.6279), y: cy(12.8706) },   // Near E-City
  'Arekere':           { x: cx(77.5961), y: cy(12.8872) },   // Residential
  'Gottigere':         { x: cx(77.5888), y: cy(12.8564) },   // South suburb
  'Sarjapur Road':     { x: cx(77.6850), y: cy(12.9105) },   // SE IT corridor
  'Varthur':           { x: cx(77.7466), y: cy(12.9407) },   // East suburb
  'Kadugodi':          { x: cx(77.7640), y: cy(12.9950) },   // Near Whitefield
  'Hosakote':          { x: cx(77.7922), y: cy(13.0722) },   // Old Madras Rd
  'Sarjapur':          { x: cx(77.7860), y: cy(12.8600) },   // Far SE

  // ── FAR SOUTH ─────────────────────────────────────────────
  'Electronic City':   { x: cx(77.6700), y: cy(12.8500) },   // IT mega campus
  'Jigani':            { x: cx(77.6419), y: cy(12.7844) },   // Industrial zone
  'Bommasandra':       { x: cx(77.6579), y: cy(12.8248) },   // South industrial
  'Chandapura':        { x: cx(77.7118), y: cy(12.8001) },   // Hosur Rd suburb
  'Anekal':            { x: cx(77.6911), y: cy(12.7105) },   // Far south town
  'Attibele':          { x: cx(77.7710), y: cy(12.7807) },   // State border

  // ── PHASE 2 EXPANSION ─────────────────────────────────────
  'Vidyaranyapura':      { x: cx(77.5500), y: cy(13.0800) },
  'Sahakar Nagar':       { x: cx(77.5850), y: cy(13.0620) },
  'Sanjaynagar':         { x: cx(77.5750), y: cy(13.0300) },
  'New BEL Road':        { x: cx(77.5700), y: cy(13.0350) },
  'Bagalur':             { x: cx(77.6600), y: cy(13.1300) },
  'Mathikere':           { x: cx(77.5600), y: cy(13.0330) },
  'Nandini Layout':      { x: cx(77.5400), y: cy(13.0150) },
  'Mahalakshmi Layout':  { x: cx(77.5500), y: cy(13.0150) },
  'Chikkabanavara':      { x: cx(77.5000), y: cy(13.0750) },
  'Abbigere':            { x: cx(77.5250), y: cy(13.0750) },
  'Benson Town':         { x: cx(77.6000), y: cy(13.0000) },
  'VV Puram':            { x: cx(77.5750), y: cy(12.9500) },
  'Chamrajpet':          { x: cx(77.5600), y: cy(12.9600) },
  'Mahadevapura':        { x: cx(77.6800), y: cy(12.9920) },
  'Hoodi':               { x: cx(77.7100), y: cy(12.9900) },
  'Brookfield':          { x: cx(77.7180), y: cy(12.9670) },
  'Kundalahalli':        { x: cx(77.7150), y: cy(12.9650) },
  'TC Palya':            { x: cx(77.6900), y: cy(13.0250) },
  'Bhattarahalli':       { x: cx(77.7100), y: cy(13.0150) },
  'Avalahalli':          { x: cx(77.7300), y: cy(13.0200) },
  'Lingarajapuram':      { x: cx(77.6300), y: cy(13.0100) },
  'Kasturi Nagar':       { x: cx(77.6650), y: cy(13.0070) },
  'HRBR Layout':         { x: cx(77.6450), y: cy(13.0200) },
  'OMBR Layout':         { x: cx(77.6550), y: cy(13.0100) },
  'Cooke Town':          { x: cx(77.6230), y: cy(13.0000) },
  'Budigere':            { x: cx(77.7400), y: cy(13.1100) },
  'Madivala':            { x: cx(77.6200), y: cy(12.9220) },
  'Tavarekere':          { x: cx(77.6100), y: cy(12.9300) },
  'Haralur':             { x: cx(77.6600), y: cy(12.9050) },
  'Kasavanahalli':       { x: cx(77.6750), y: cy(12.9000) },
  'Kaikondrahalli':      { x: cx(77.6750), y: cy(12.9100) },
  'Singasandra':         { x: cx(77.6500), y: cy(12.8900) },
  'Kudlu Gate':          { x: cx(77.6400), y: cy(12.9020) },
  'Panathur':            { x: cx(77.7000), y: cy(12.9350) },
  'Balagere':            { x: cx(77.7200), y: cy(12.9400) },
  'Gunjur':              { x: cx(77.7400), y: cy(12.9300) },
  'Carmelaram':          { x: cx(77.6900), y: cy(12.9100) },
  'Dommasandra':         { x: cx(77.7400), y: cy(12.8900) },
  'Vijayanagar':         { x: cx(77.5300), y: cy(12.9710) },
  'Basaveshwaranagar':   { x: cx(77.5350), y: cy(12.9870) },
  'Chandra Layout':      { x: cx(77.5250), y: cy(12.9550) },
  'Nayandahalli':        { x: cx(77.5250), y: cy(12.9450) },
  'Gnanabharathi':       { x: cx(77.5000), y: cy(12.9400) },
  'Kamakshipalya':       { x: cx(77.5250), y: cy(12.9800) },
  'Sunkadakatte':        { x: cx(77.5000), y: cy(12.9900) },
};

export const EDGES: [string, string, number][] = [
  // ═══ TUMKUR ROAD / NH48 ═══
  ['Majestic','Yeshwanthpur',4],
  ['Yeshwanthpur','Peenya',4],
  ['Peenya','Nagasandra',2],
  ['Nagasandra','Jalahalli',3],
  ['Jalahalli','Hesaraghatta',8],
  ['Peenya','Dasarahalli',3],
  ['Dasarahalli','Nagasandra',2],

  // ═══ BELLARY ROAD / NH44 NORTH ═══
  ['Majestic','Hebbal',8],
  ['Hebbal','Yelahanka',12],
  ['Yelahanka','Devanahalli',24],
  ['Hebbal','Jakkur',6],
  ['Jakkur','Yelahanka',5],
  ['Thanisandra','Yelahanka',8],
  ['Thanisandra','Hennur',4],
  ['Thanisandra','Devanahalli',18],
  ['Sadashivanagar','Hebbal',6],

  // ═══ CENTRAL / MG ROAD AREA ═══
  ['Majestic','Shivajinagar',4],
  ['Majestic','KR Market',2],
  ['Majestic','Gandhi Nagar',2],
  ['Majestic','Malleswaram',3],
  ['Majestic','Rajajinagar',5],
  ['Majestic','Lalbagh',4],
  ['Gandhi Nagar','KR Market',1],
  ['KR Market','Lalbagh',3],
  ['Shivajinagar','MG Road',3],
  ['Shivajinagar','Vasanth Nagar',2],
  ['Shivajinagar','Cunningham Road',2],
  ['Shivajinagar','Cox Town',3],
  ['Shivajinagar','Cantonment',2],
  ['MG Road','Richmond Town',3],
  ['MG Road','Domlur',4],
  ['MG Road','Indiranagar',5],
  ['MG Road','Cantonment',2],
  ['Vasanth Nagar','Sadashivanagar',3],
  ['Vasanth Nagar','Cunningham Road',1],
  ['Cunningham Road','Cantonment',2],
  ['Cox Town','Frazer Town',2],
  ['Cox Town','Cantonment',2],
  ['Frazer Town','Kammanahalli',3],
  ['Cantonment','CV Raman Nagar',5],
  ['Lalbagh','Richmond Town',3],
  ['Lalbagh','Basavanagudi',3],
  ['Richmond Town','Wilson Garden',2],
  ['Richmond Town','Shantinagar',2],
  ['Wilson Garden','Shantinagar',1],
  ['Shantinagar','Koramangala',4],
  ['Wilson Garden','Basavanagudi',2],

  // ═══ MALLESWARAM / RAJAJINAGAR ═══
  ['Malleswaram','Rajajinagar',3],
  ['Malleswaram','Sadashivanagar',2],
  ['Malleswaram','Yeshwanthpur',3],
  ['Rajajinagar','Dasarahalli',5],
  ['Rajajinagar','Nagasandra',5],
  ['Rajajinagar','Basavanagudi',7],
  ['Rajajinagar','Nagarabhavi',6],

  // ═══ INDIRANAGAR / HAL CORRIDOR ═══
  ['Indiranagar','Domlur',3],
  ['Indiranagar','Banaswadi',5],
  ['Indiranagar','HAL',4],
  ['Indiranagar','Koramangala',7],
  ['HAL','CV Raman Nagar',3],
  ['HAL','Marathahalli',8],
  ['HAL','Tin Factory',5],
  ['CV Raman Nagar','Tin Factory',2],
  ['CV Raman Nagar','Ramamurthy Nagar',3],
  ['Domlur','Koramangala',4],
  ['Domlur','Bellandur',6],

  // ═══ OUTER RING ROAD NORTH-EAST ═══
  ['Hebbal','RT Nagar',4],
  ['RT Nagar','Hennur',5],
  ['Hennur','Kalyan Nagar',3],
  ['Kalyan Nagar','HBR Layout',2],
  ['Kalyan Nagar','Horamavu',3],
  ['HBR Layout','Banaswadi',2],
  ['Banaswadi','Kammanahalli',2],
  ['Kammanahalli','Ramamurthy Nagar',3],
  ['Horamavu','Ramamurthy Nagar',2],
  ['Horamavu','KR Puram',5],
  ['Tin Factory','KR Puram',4],
  ['Tin Factory','Ramamurthy Nagar',3],

  // ═══ OLD MADRAS ROAD ═══
  ['KR Puram','Hosakote',22],
  ['KR Puram','Marathahalli',8],
  ['Kadugodi','Hosakote',14],
  ['Whitefield','Kadugodi',5],
  ['Kadugodi','KR Puram',10],

  // ═══ OUTER RING ROAD EAST ═══
  ['Marathahalli','Bellandur',5],
  ['Marathahalli','Whitefield',7],
  ['Whitefield','Varthur',5],
  ['Bellandur','HSR Layout',4],
  ['Bellandur','Sarjapur Road',5],
  ['Varthur','Sarjapur',12],
  ['Sarjapur Road','HSR Layout',3],
  ['Sarjapur Road','Sarjapur',12],
  ['Sarjapur Road','Koramangala',6],

  // ═══ HOSUR ROAD / SOUTH CORRIDOR ═══
  ['Koramangala','BTM Layout',4],
  ['Koramangala','HSR Layout',5],
  ['Koramangala','Richmond Town',4],
  ['BTM Layout','Silk Board',3],
  ['BTM Layout','Jayanagar',5],
  ['BTM Layout','Electronic City',12],
  ['HSR Layout','Silk Board',4],
  ['Silk Board','Electronic City',9],
  ['Silk Board','Bannerghatta Rd',4],
  ['Silk Board','Bommanahalli',3],
  ['Bommanahalli','Electronic City',8],
  ['Bommanahalli','Hulimavu',3],
  ['Bommanahalli','Begur',4],
  ['Electronic City','Bommasandra',5],
  ['Electronic City','Jigani',8],
  ['Electronic City','Begur',6],
  ['Bommasandra','Chandapura',5],
  ['Bommasandra','Jigani',7],
  ['Chandapura','Anekal',10],
  ['Anekal','Attibele',8],
  ['Sarjapur','Attibele',15],
  ['Sarjapur','Chandapura',14],

  // ═══ JAYANAGAR / JP NAGAR AREA ═══
  ['Jayanagar','JP Nagar',4],
  ['Jayanagar','Lalbagh',3],
  ['Jayanagar','Wilson Garden',3],
  ['Jayanagar','Basavanagudi',3],
  ['Jayanagar','BTM Layout',5],
  ['Jayanagar','Bannerghatta Rd',5],
  ['Jayanagar','Sarakki',3],
  ['JP Nagar','Banashankari',4],
  ['JP Nagar','Bannerghatta Rd',6],
  ['JP Nagar','Puttenahalli',3],
  ['JP Nagar','Kanakapura Road',5],
  ['Puttenahalli','Bannerghatta Rd',4],
  ['Sarakki','Banashankari',3],
  ['Sarakki','BTM Layout',3],

  // ═══ BANASHANKARI / KENGERI AREA ═══
  ['Banashankari','Rajajinagar',12],
  ['Banashankari','Uttarahalli',5],
  ['Banashankari','Kengeri',6],
  ['Banashankari','Nagarabhavi',5],
  ['Nagarabhavi','Rajajinagar',7],
  ['Nagarabhavi','Kengeri',5],
  ['Kengeri','Uttarahalli',5],
  ['Uttarahalli','Kanakapura Road',8],

  // ═══ BANNERGHATTA ROAD ═══
  ['Bannerghatta Rd','Hulimavu',4],
  ['Bannerghatta Rd','Gottigere',6],
  ['Bannerghatta Rd','Arekere',4],
  ['Gottigere','Arekere',2],
  ['Gottigere','Hulimavu',3],
  ['Gottigere','Kanakapura Road',6],
  ['Arekere','Begur',3],
  ['Hulimavu','Begur',3],
  ['Kanakapura Road','Jigani',10],
  ['Kanakapura Road','Gottigere',5],

  // ── PHASE 2 EXPANSION ─────────────────────────────────────
  ['Vidyaranyapura','Yelahanka',4],
  ['Vidyaranyapura','Jalahalli',3],
  ['Vidyaranyapura','Sahakar Nagar',4],
  ['Sahakar Nagar','Hebbal',3],
  ['Sahakar Nagar','Sanjaynagar',3],
  ['Sanjaynagar','RT Nagar',3],
  ['Sanjaynagar','New BEL Road',2],
  ['Sanjaynagar','Hebbal',3],
  ['New BEL Road','Mathikere',2],
  ['New BEL Road','Sadashivanagar',3],
  ['Mathikere','Yeshwanthpur',2],
  ['Mathikere','Jalahalli',3],
  ['Vijayanagar','Rajajinagar',3],
  ['Vijayanagar','Chandra Layout',2],
  ['Vijayanagar','Basaveshwaranagar',3],
  ['Vijayanagar','Majestic',5],
  ['Vijayanagar','Nayandahalli',3],
  ['Basaveshwaranagar','Rajajinagar',2],
  ['Basaveshwaranagar','Kamakshipalya',2],
  ['Basaveshwaranagar','Nagarabhavi',4],
  ['Chandra Layout','Nagarabhavi',2],
  ['Chandra Layout','Nayandahalli',2],
  ['Nayandahalli','Kengeri',5],
  ['Nayandahalli','Majestic',6],
  ['Nayandahalli','Nagarabhavi',3],
  ['Nayandahalli','Banashankari',4],
  ['Gnanabharathi','Kengeri',3],
  ['Gnanabharathi','Nagarabhavi',2],
  ['Kamakshipalya','Sunkadakatte',3],
  ['Kamakshipalya','Nagarabhavi',3],
  ['Sunkadakatte','Dasarahalli',5],
  ['Nandini Layout','Rajajinagar',3],
  ['Nandini Layout','Peenya',3],
  ['Nandini Layout','Mahalakshmi Layout',2],
  ['Mahalakshmi Layout','Malleswaram',2],
  ['Mahalakshmi Layout','Yeshwanthpur',1],
  ['Chikkabanavara','Hesaraghatta',6],
  ['Chikkabanavara','Nagasandra',4],
  ['Chikkabanavara','Abbigere',3],
  ['Abbigere','Jalahalli',4],
  ['Bagalur','Yelahanka',8],
  ['Bagalur','Devanahalli',12],
  ['Budigere','Devanahalli',14],
  ['Budigere','Hosakote',10],
  ['Budigere','KR Puram',12],
  ['Mahadevapura','Tin Factory',3],
  ['Mahadevapura','Marathahalli',5],
  ['Mahadevapura','Hoodi',3],
  ['Hoodi','Whitefield',3],
  ['Hoodi','Brookfield',3],
  ['Hoodi','KR Puram',4],
  ['Brookfield','Whitefield',2],
  ['Brookfield','Kundalahalli',1],
  ['Brookfield','Marathahalli',2],
  ['Kundalahalli','Marathahalli',2],
  ['Kundalahalli','Whitefield',3],
  ['Kundalahalli','Varthur',4],
  ['Panathur','Bellandur',3],
  ['Panathur','Varthur',4],
  ['Panathur','Balagere',3],
  ['Balagere','Varthur',2],
  ['Balagere','Gunjur',3],
  ['Gunjur','Varthur',3],
  ['Gunjur','Sarjapur Road',4],
  ['Carmelaram','Sarjapur Road',2],
  ['Carmelaram','Bellandur',4],
  ['Dommasandra','Sarjapur Road',4],
  ['Dommasandra','Sarjapur',4],
  ['Dommasandra','Varthur',8],
  ['TC Palya','Ramamurthy Nagar',2],
  ['TC Palya','Bhattarahalli',2],
  ['Bhattarahalli','KR Puram',2],
  ['Bhattarahalli','Avalahalli',2],
  ['Avalahalli','Hosakote',14],
  ['Lingarajapuram','Hennur',3],
  ['Lingarajapuram','Banaswadi',2],
  ['Lingarajapuram','Cantonment',3],
  ['Kasturi Nagar','Ramamurthy Nagar',2],
  ['Kasturi Nagar','Tin Factory',2],
  ['Kasturi Nagar','HRBR Layout',2],
  ['HRBR Layout','Kalyan Nagar',1],
  ['HRBR Layout','OMBR Layout',2],
  ['OMBR Layout','Banaswadi',1],
  ['OMBR Layout','Ramamurthy Nagar',2],
  ['Benson Town','Cantonment',1.5],
  ['Benson Town','Frazer Town',2],
  ['Benson Town','RT Nagar',2],
  ['Cooke Town','Frazer Town',1],
  ['Cooke Town','Cox Town',1],
  ['Cooke Town','Lingarajapuram',2],
  ['Madivala','Silk Board',1.5],
  ['Madivala','BTM Layout',2],
  ['Madivala','Koramangala',2],
  ['Madivala','Wilson Garden',3],
  ['Tavarekere','Madivala',1.5],
  ['Tavarekere','BTM Layout',2],
  ['Tavarekere','Koramangala',1.5],
  ['VV Puram','Lalbagh',1.5],
  ['VV Puram','Basavanagudi',1],
  ['VV Puram','Chamrajpet',2],
  ['Chamrajpet','KR Market',1.5],
  ['Chamrajpet','Majestic',3],
  ['Chamrajpet','Basavanagudi',2],
  ['Haralur','HSR Layout',2.5],
  ['Haralur','Kasavanahalli',2],
  ['Haralur','Kudlu Gate',3],
  ['Kasavanahalli','Kaikondrahalli',1.5],
  ['Kaikondrahalli','Sarjapur Road',1],
  ['Kaikondrahalli','Bellandur',2.5],
  ['Singasandra','Kudlu Gate',2],
  ['Singasandra','Electronic City',3],
  ['Singasandra','Begur',2],
  ['Kudlu Gate','Bommanahalli',1.5],
];

export interface GraphNode {
  to: string;
  distance: number;
  travelTime: number;
  roadName: string;
}

// Major Road Corridors for realistic Turn-by-Turn Road Naming
const CORRIDORS = {
  'Bellary Rd (NH44)': new Set(['Hebbal', 'Yelahanka', 'Devanahalli', 'Jakkur', 'Thanisandra', 'Sadashivanagar']),
  'Tumkur Rd': new Set(['Majestic', 'Yeshwanthpur', 'Peenya', 'Nagasandra', 'Dasarahalli', 'Jalahalli', 'Hesaraghatta', 'Chikkabanavara', 'Abbigere']),
  'Hosur Rd': new Set(['Silk Board', 'Electronic City', 'Bommasandra', 'Attibele', 'Singasandra', 'Kudlu Gate', 'Bommanahalli', 'Begur']),
  'Old Madras Rd': new Set(['KR Puram', 'Hosakote', 'Kadugodi', 'Budigere', 'Bhattarahalli', 'Avalahalli', 'Tin Factory']),
  'Outer Ring Rd (ORR)': new Set(['Hebbal', 'RT Nagar', 'Hennur', 'Kalyan Nagar', 'HBR Layout', 'Banaswadi', 'Horamavu', 'Ramamurthy Nagar', 'Tin Factory', 'Marathahalli', 'Bellandur', 'HSR Layout', 'Silk Board', 'Kasturi Nagar', 'HRBR Layout', 'OMBR Layout']),
  'Sarjapur Rd': new Set(['Koramangala', 'HSR Layout', 'Sarjapur Road', 'Kaikondrahalli', 'Kasavanahalli', 'Carmelaram', 'Dommasandra', 'Sarjapur', 'Haralur']),
  'Mysore Rd': new Set(['Majestic', 'Kengeri', 'Gnanabharathi', 'Nayandahalli', 'Chandra Layout']),
  'Bannerghatta Rd': new Set(['BTM Layout', 'Silk Board', 'Bannerghatta Rd', 'Hulimavu', 'Gottigere', 'Arekere', 'Jigani']),
  'Kanakapura Rd': new Set(['Jayanagar', 'JP Nagar', 'Sarakki', 'Kanakapura Road', 'Puttenahalli', 'Uttarahalli']),
  'Magadi Rd': new Set(['Rajajinagar', 'Kamakshipalya', 'Sunkadakatte', 'Nagarabhavi'])
};

function getRoadName(a: string, b: string): string {
  // Check if both nodes belong to a major corridor
  for (const [road, set] of Object.entries(CORRIDORS)) {
    if (set.has(a) && set.has(b)) {
      return road;
    }
  }
  
  // Specific local connections
  if ((a === 'Majestic' && b === 'MG Road') || (b === 'Majestic' && a === 'MG Road')) return 'Kempegowda Rd';
  if ((a === 'Shivajinagar' && b === 'MG Road') || (b === 'Shivajinagar' && a === 'MG Road')) return 'Cantonment Rd';
  if ((a === 'Indiranagar' && b === 'Domlur') || (b === 'Indiranagar' && a === 'Domlur')) return '100 Feet Rd';
  if ((a === 'Indiranagar' && b === 'HAL') || (b === 'Indiranagar' && a === 'HAL')) return 'Old Airport Rd';
  if ((a === 'Domlur' && b === 'HAL') || (b === 'Domlur' && a === 'HAL')) return 'Old Airport Rd';
  if ((a === 'HAL' && b === 'Marathahalli') || (b === 'HAL' && a === 'Marathahalli')) return 'Old Airport Rd';
  if ((a === 'Lalbagh' && b === 'Basavanagudi') || (b === 'Lalbagh' && a === 'Basavanagudi')) return 'Bull Temple Rd';
  if ((a === 'VV Puram' && b === 'Basavanagudi') || (b === 'VV Puram' && a === 'Basavanagudi')) return 'Sajjan Rao Circle Link';
  if ((a === 'Malleswaram' && b === 'Sadashivanagar') || (b === 'Malleswaram' && a === 'Sadashivanagar')) return 'Margosa Rd';
  if ((a === 'Malleswaram' && b === 'Yeshwanthpur') || (b === 'Malleswaram' && a === 'Yeshwanthpur')) return 'Sampige Rd';
  if ((a === 'Jayanagar' && b === 'JP Nagar') || (b === 'Jayanagar' && a === 'JP Nagar')) return '9th Block Main';
  if ((a === 'Richmond Town' && b === 'Koramangala') || (b === 'Richmond Town' && a === 'Koramangala')) return 'Hosur Road Link';
  
  // Default to local/interior connection
  return `${a}-${b} Link Rd`;
}

export function buildAdjacencyList(trafficMode: string = 'clear'): Map<string, GraphNode[]> {
  const adjacency = new Map<string, GraphNode[]>();
  
  for (const node of Object.keys(NODES)) {
    adjacency.set(node, []);
  }
  
  let speed = 35;
  if (trafficMode === 'moderate') speed = 20;
  else if (trafficMode === 'jammed') speed = 8;
  
  for (const [a, b, dist] of EDGES) {
    if (!adjacency.has(a) || !adjacency.has(b)) continue;
    
    const time = Math.max(1, Math.round((dist / speed) * 60));
    const roadName = getRoadName(a, b);
    
    adjacency.get(a)!.push({ to: b, distance: dist, travelTime: time, roadName });
    adjacency.get(b)!.push({ to: a, distance: dist, travelTime: time, roadName });
  }
  
  return adjacency;
}

import { useEffect, useRef, useCallback, useState } from 'react';

// ── Complete Bangalore locality coordinates (derived from real lat/lon)
function cx(lon: number) { return Math.round(((lon - 77.44) / 0.42 * 0.90 + 0.05) * 1000) / 1000; }
function cy(lat: number) { return Math.round(((13.27 - lat) / 0.62 * 0.90 + 0.05) * 1000) / 1000; }

const LOCS = {
  // Far North
  'Devanahalli':       { x: cx(77.7118), y: cy(13.2466) },
  'Hesaraghatta':      { x: cx(77.4900), y: cy(13.1500) },
  'Yelahanka':         { x: cx(77.5963), y: cy(13.1007) },
  'Jakkur':            { x: cx(77.6055), y: cy(13.0744) },
  'Thanisandra':       { x: cx(77.6230), y: cy(13.0562) },
  // North
  'Nagasandra':        { x: cx(77.5009), y: cy(13.0433) },
  'Dasarahalli':       { x: cx(77.5140), y: cy(13.0490) },
  'Jalahalli':         { x: cx(77.5490), y: cy(13.0449) },
  'Peenya':            { x: cx(77.5273), y: cy(13.0329) },
  'Hebbal':            { x: cx(77.5988), y: cy(13.0354) },
  'RT Nagar':          { x: cx(77.5957), y: cy(13.0227) },
  'Hennur':            { x: cx(77.6463), y: cy(13.0371) },
  'Kalyan Nagar':      { x: cx(77.6400), y: cy(13.0240) },
  'HBR Layout':        { x: cx(77.6465), y: cy(13.0191) },
  'Banaswadi':         { x: cx(77.6470), y: cy(13.0105) },
  'Kammanahalli':      { x: cx(77.6463), y: cy(13.0050) },
  'Horamavu':          { x: cx(77.6608), y: cy(13.0266) },
  'Ramamurthy Nagar':  { x: cx(77.6780), y: cy(13.0150) },
  'KR Puram':          { x: cx(77.7265), y: cy(13.0070) },
  // Inner North/NW
  'Yeshwanthpur':      { x: cx(77.5462), y: cy(13.0285) },
  'Malleswaram':       { x: cx(77.5683), y: cy(13.0071) },
  'Sadashivanagar':    { x: cx(77.5750), y: cy(13.0056) },
  'Rajajinagar':       { x: cx(77.5536), y: cy(12.9926) },
  'Vasanth Nagar':     { x: cx(77.5928), y: cy(12.9896) },
  'Cunningham Road':   { x: cx(77.5950), y: cy(12.9870) },
  'Cantonment':        { x: cx(77.5980), y: cy(12.9937) },
  'Cox Town':          { x: cx(77.6239), y: cy(12.9955) },
  'Frazer Town':       { x: cx(77.6138), y: cy(12.9947) },
  'CV Raman Nagar':    { x: cx(77.6639), y: cy(12.9856) },
  'Tin Factory':       { x: cx(77.6698), y: cy(12.9966) },
  'HAL':               { x: cx(77.6677), y: cy(12.9500) },
  // Central
  'Majestic':          { x: cx(77.5709), y: cy(12.9772) },
  'KR Market':         { x: cx(77.5763), y: cy(12.9657) },
  'Gandhi Nagar':      { x: cx(77.5800), y: cy(12.9772) },
  'Shivajinagar':      { x: cx(77.6057), y: cy(12.9857) },
  'MG Road':           { x: cx(77.6119), y: cy(12.9738) },
  'Domlur':            { x: cx(77.6361), y: cy(12.9608) },
  'Indiranagar':       { x: cx(77.6412), y: cy(12.9719) },
  'Richmond Town':     { x: cx(77.6041), y: cy(12.9625) },
  'Lalbagh':           { x: cx(77.5867), y: cy(12.9489) },
  // South Central
  'Basavanagudi':      { x: cx(77.5754), y: cy(12.9421) },
  'Wilson Garden':     { x: cx(77.5968), y: cy(12.9489) },
  'Shantinagar':       { x: cx(77.6041), y: cy(12.9550) },
  'Koramangala':       { x: cx(77.6245), y: cy(12.9352) },
  'Jayanagar':         { x: cx(77.5838), y: cy(12.9308) },
  'Bellandur':         { x: cx(77.6758), y: cy(12.9261) },
  'Marathahalli':      { x: cx(77.7019), y: cy(12.9562) },
  'Whitefield':        { x: cx(77.7499), y: cy(12.9698) },
  // South
  'Nagarabhavi':       { x: cx(77.5119), y: cy(12.9689) },
  'Kengeri':           { x: cx(77.4800), y: cy(12.9000) },
  'Uttarahalli':       { x: cx(77.5389), y: cy(12.9035) },
  'Banashankari':      { x: cx(77.5468), y: cy(12.9259) },
  'JP Nagar':          { x: cx(77.5857), y: cy(12.9063) },
  'Puttenahalli':      { x: cx(77.5792), y: cy(12.8958) },
  'Sarakki':           { x: cx(77.5799), y: cy(12.9088) },
  'Kanakapura Road':   { x: cx(77.5729), y: cy(12.8600) },
  'BTM Layout':        { x: cx(77.6046), y: cy(12.9123) },
  'HSR Layout':        { x: cx(77.6447), y: cy(12.9121) },
  'Silk Board':        { x: cx(77.6229), y: cy(12.9174) },
  'Bommanahalli':      { x: cx(77.6194), y: cy(12.8978) },
  'Bannerghatta Rd':   { x: cx(77.6006), y: cy(12.9074) },
  'Hulimavu':          { x: cx(77.6026), y: cy(12.8746) },
  'Begur':             { x: cx(77.6279), y: cy(12.8706) },
  'Arekere':           { x: cx(77.5961), y: cy(12.8872) },
  'Gottigere':         { x: cx(77.5888), y: cy(12.8564) },
  'Sarjapur Road':     { x: cx(77.6850), y: cy(12.9105) },
  'Varthur':           { x: cx(77.7466), y: cy(12.9407) },
  'Kadugodi':          { x: cx(77.7640), y: cy(12.9950) },
  'Hosakote':          { x: cx(77.7922), y: cy(13.0722) },
  'Sarjapur':          { x: cx(77.7860), y: cy(12.8600) },
  // Far South
  'Electronic City':   { x: cx(77.6700), y: cy(12.8500) },
  'Jigani':            { x: cx(77.6419), y: cy(12.7844) },
  'Bommasandra':       { x: cx(77.6579), y: cy(12.8248) },
  'Chandapura':        { x: cx(77.7118), y: cy(12.8001) },
  'Anekal':            { x: cx(77.6911), y: cy(12.7105) },
  'Attibele':          { x: cx(77.7710), y: cy(12.7807) },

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

const EDGES: [string, string, number][] = [
  ['Majestic','Yeshwanthpur',4],['Yeshwanthpur','Peenya',4],['Peenya','Nagasandra',2],
  ['Nagasandra','Jalahalli',3],['Jalahalli','Hesaraghatta',8],['Peenya','Dasarahalli',3],
  ['Majestic','Hebbal',8],['Hebbal','Yelahanka',12],['Yelahanka','Devanahalli',24],
  ['Hebbal','Jakkur',6],['Jakkur','Yelahanka',5],['Thanisandra','Yelahanka',8],
  ['Thanisandra','Hennur',4],['Thanisandra','Devanahalli',18],
  ['Majestic','Shivajinagar',4],['Majestic','KR Market',2],['Majestic','Gandhi Nagar',2],
  ['Majestic','Malleswaram',3],['Majestic','Rajajinagar',5],['Majestic','Lalbagh',4],
  ['Gandhi Nagar','KR Market',1],['KR Market','Lalbagh',3],
  ['Shivajinagar','MG Road',3],['Shivajinagar','Vasanth Nagar',2],['Shivajinagar','Cunningham Road',2],
  ['Shivajinagar','Cox Town',3],['MG Road','Richmond Town',3],['MG Road','Domlur',4],
  ['MG Road','Indiranagar',5],['MG Road','Cantonment',3],
  ['Vasanth Nagar','Sadashivanagar',3],['Vasanth Nagar','Cunningham Road',1],
  ['Cunningham Road','Cantonment',3],['Cox Town','Frazer Town',2],['Cox Town','Cantonment',2],
  ['Frazer Town','Kammanahalli',3],['Lalbagh','Richmond Town',3],['Lalbagh','Basavanagudi',3],
  ['Richmond Town','Wilson Garden',2],['Richmond Town','Shantinagar',1],
  ['Wilson Garden','Shantinagar',1],['Shantinagar','Koramangala',4],
  ['Malleswaram','Rajajinagar',3],['Malleswaram','Sadashivanagar',2],['Malleswaram','Yeshwanthpur',3],
  ['Rajajinagar','Dasarahalli',5],['Rajajinagar','Nagasandra',5],['Rajajinagar','Basavanagudi',7],
  ['Indiranagar','Domlur',3],['Indiranagar','Banaswadi',5],['Indiranagar','HAL',4],
  ['Indiranagar','Koramangala',7],['HAL','CV Raman Nagar',3],['HAL','Marathahalli',8],
  ['HAL','Tin Factory',5],['CV Raman Nagar','Tin Factory',2],['CV Raman Nagar','Ramamurthy Nagar',3],
  ['Domlur','Koramangala',4],
  ['Hebbal','RT Nagar',4],['RT Nagar','Hennur',5],['Hennur','Kalyan Nagar',3],
  ['Kalyan Nagar','HBR Layout',2],['Kalyan Nagar','Horamavu',3],['HBR Layout','Banaswadi',2],
  ['Banaswadi','Kammanahalli',2],['Kammanahalli','Ramamurthy Nagar',3],
  ['Horamavu','Ramamurthy Nagar',2],['Horamavu','KR Puram',5],
  ['Tin Factory','KR Puram',4],['Tin Factory','Ramamurthy Nagar',3],
  ['KR Puram','Hosakote',22],['KR Puram','Marathahalli',8],['Kadugodi','Hosakote',14],
  ['Whitefield','Kadugodi',5],
  ['Marathahalli','Bellandur',5],['Marathahalli','Whitefield',7],['Whitefield','Varthur',5],
  ['Bellandur','HSR Layout',4],['Bellandur','Sarjapur Road',5],['Varthur','Sarjapur',12],
  ['Sarjapur Road','HSR Layout',3],['Sarjapur Road','Sarjapur',12],['Sarjapur Road','Koramangala',6],
  ['Koramangala','BTM Layout',4],['Koramangala','HSR Layout',5],['Koramangala','Richmond Town',4],
  ['BTM Layout','Silk Board',3],['BTM Layout','Jayanagar',5],['BTM Layout','Electronic City',12],
  ['HSR Layout','Silk Board',4],['Silk Board','Electronic City',9],
  ['Silk Board','Bannerghatta Rd',6],['Silk Board','Bommanahalli',3],
  ['Bommanahalli','Electronic City',8],['Bommanahalli','Hulimavu',3],
  ['Electronic City','Bommasandra',5],['Electronic City','Jigani',8],
  ['Bommasandra','Chandapura',5],['Bommasandra','Jigani',7],
  ['Chandapura','Anekal',10],['Anekal','Attibele',8],
  ['Sarjapur','Attibele',15],['Sarjapur','Chandapura',14],
  ['Jayanagar','JP Nagar',4],['Jayanagar','Lalbagh',3],['Jayanagar','Wilson Garden',3],
  ['Jayanagar','Basavanagudi',3],['Jayanagar','BTM Layout',5],['Jayanagar','Bannerghatta Rd',6],
  ['Jayanagar','Sarakki',3],['JP Nagar','Banashankari',4],['JP Nagar','Bannerghatta Rd',7],
  ['JP Nagar','Puttenahalli',3],['Puttenahalli','Bannerghatta Rd',5],['Sarakki','Banashankari',3],
  ['Banashankari','Rajajinagar',12],['Banashankari','Uttarahalli',5],
  ['Banashankari','Kengeri',6],['Banashankari','Nagarabhavi',5],
  ['Nagarabhavi','Rajajinagar',7],['Nagarabhavi','Kengeri',5],
  ['Kengeri','Uttarahalli',5],['Uttarahalli','Kanakapura Road',10],
  ['Bannerghatta Rd','Hulimavu',4],['Bannerghatta Rd','Gottigere',6],
  ['Gottigere','Arekere',2],['Gottigere','Hulimavu',3],['Gottigere','Kanakapura Road',8],
  ['Arekere','Begur',2],['Hulimavu','Begur',3],['Begur','Electronic City',6],
  ['Begur','Bommasandra',8],['Kanakapura Road','Jigani',10],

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

const CORRIDORS = [
  { label: 'Tumkur Rd', points: ['Majestic','Yeshwanthpur','Peenya','Nagasandra'] },
  { label: 'ORR', points: ['Hebbal','Hennur','KR Puram','Marathahalli','Silk Board'] },
  { label: 'Hosur Rd', points: ['Silk Board','Electronic City','Bommasandra','Attibele'] },
  { label: 'Bellary Rd', points: ['Majestic','Hebbal','Yelahanka','Devanahalli'] },
  { label: 'Mysore Rd', points: ['Majestic','Kengeri'] },
];

const THEME_CONFIGS = {
  vintage: {
    bg:'#fdfaf4', grid:'rgba(139,115,85,0.12)',
    edgeColor:'#4a5568', edgeDash:[], edgeWidth:1.8,
    pathColor:'#1e8449', pathWidth:4.8, pathGlow:'#1e8449', pathGlowBlur:0,
    nodeDefault:'#ffffff', nodeStroke:'#1a1208',
    src:'#c0392b', dst:'#e67e22', visited:'#d2b4de', visitedStroke:'#7d3c98',
    fp:'#1e8449', fpStroke:'#1e8449',
    labelBg:'rgba(255,255,255,0.96)', labelColor:'#1a1208',
    weightColor:'#4a5568', weightColorPath:'#1e8449',
    corridorLabel:'#4a5568',
    font:'"Nunito",sans-serif', monoFont:'"IBM Plex Mono",monospace',
    vignette:'rgba(60,40,20,0.12)',
  },
  cyberpunk: {
    bg:'#060614', grid:'rgba(0,255,200,0.05)',
    edgeColor:'rgba(0,200,255,0.25)', edgeDash:[4,6], edgeWidth:1.2,
    pathColor:'#00ff88', pathWidth:4.0, pathGlow:'#00ff88', pathGlowBlur:24,
    nodeDefault:'#0c0c1e', nodeStroke:'rgba(0,255,200,0.7)',
    src:'#ff2060', dst:'#ff8c00', visited:'#1a0a33', visitedStroke:'#cc44ff',
    fp:'#00ff88', fpStroke:'#00ff88',
    labelBg:'rgba(3,3,12,0.95)', labelColor:'#00ffcc',
    weightColor:'rgba(0,200,255,0.8)', weightColorPath:'#00ff88',
    corridorLabel:'rgba(0,255,200,0.4)',
    font:'"Rajdhani",sans-serif', monoFont:'"IBM Plex Mono",monospace',
    vignette:'rgba(0,0,0,0.45)',
  },
  nebula: {
    bg:'#080820', grid:'rgba(167,139,250,0.05)',
    edgeColor:'rgba(167,139,250,0.3)', edgeDash:[3,7], edgeWidth:1.3,
    pathColor:'#a78bfa', pathWidth:4.2, pathGlow:'#a78bfa', pathGlowBlur:24,
    nodeDefault:'#130f2e', nodeStroke:'rgba(167,139,250,0.65)',
    src:'#f43f5e', dst:'#fb923c', visited:'#2d1b69', visitedStroke:'#c084fc',
    fp:'#a78bfa', fpStroke:'#a78bfa',
    labelBg:'rgba(6,4,24,0.95)', labelColor:'#c4b5fd',
    weightColor:'rgba(167,139,250,0.8)', weightColorPath:'#a78bfa',
    corridorLabel:'rgba(167,139,250,0.4)',
    font:'"Nunito",sans-serif', monoFont:'"IBM Plex Mono",monospace',
    vignette:'rgba(0,0,0,0.45)',
  },
};

const MAJOR_HUBS = new Set([
  'Majestic', 'Hebbal', 'Whitefield', 'Electronic City', 'Indiranagar',
  'Koramangala', 'Jayanagar', 'Yeshwanthpur', 'Yelahanka', 'Kengeri',
  'MG Road', 'Silk Board', 'KR Market', 'Peenya', 'Marathahalli',
  'Bannerghatta Rd', 'HSR Layout', 'Devanahalli', 'Rajajinagar', 'Basavanagudi'
]);

function worldToScreen(
  name: string,
  W: number,
  H: number,
  zoom: number,
  panX: number,
  panY: number
): { x: number; y: number } {
  const l = LOCS[name as keyof typeof LOCS];
  if (!l) return { x: 0, y: 0 };
  const wx = 0.04 * W + l.x * W * 0.92;
  const wy = 0.04 * H + l.y * H * 0.92;
  return { x: wx * zoom + panX, y: wy * zoom + panY };
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  size: number
) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const mx = (x1 * 0.55 + x2 * 0.45);
  const my = (y1 * 0.55 + y2 * 0.45);
  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-size, -size * 0.5);
  ctx.lineTo(-size, size * 0.5);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.shadowBlur = 0;
  ctx.fill();
  ctx.restore();
}

interface MapFeatureItem {
  name: string;
  points: [number, number][];
}

interface MapFeatures {
  highways: MapFeatureItem[];
  lakes: MapFeatureItem[];
  parks: MapFeatureItem[];
  boundary: [number, number][];
}

const MAP_FEATURES: MapFeatures = {
  highways: [
    // NH 44 (North-South)
    {
      name: 'NH 44',
      points: [
        [77.7118, 13.2466], // Devanahalli
        [77.5963, 13.1007], // Yelahanka
        [77.5988, 13.0354], // Hebbal
        [77.5957, 13.0227], // RT Nagar
        [77.6057, 12.9857], // Shivajinagar
        [77.6119, 12.9738], // MG Road
        [77.6041, 12.9625], // Richmond Town
        [77.5968, 12.9489], // Wilson Garden
        [77.6245, 12.9352], // Koramangala
        [77.6229, 12.9174], // Silk Board
        [77.6194, 12.8978], // Bommanahalli
        [77.6700, 12.8500], // Electronic City
        [77.6579, 12.8248], // Bommasandra
        [77.7118, 12.8001], // Chandapura
        [77.7710, 12.7807]  // Attibele
      ]
    },
    // NH 75 (West-East)
    {
      name: 'NH 75',
      points: [
        [77.4900, 13.1500], // Hesaraghatta area
        [77.5009, 13.0433], // Nagasandra
        [77.5273, 13.0329], // Peenya
        [77.5462, 13.0285], // Yeshwanthpur
        [77.5683, 13.0071], // Malleswaram
        [77.5709, 12.9772], // Majestic
        [77.6119, 12.9738], // MG Road
        [77.6412, 12.9719], // Indiranagar
        [77.6698, 12.9966], // Tin Factory
        [77.7265, 13.0070], // KR Puram
        [77.7922, 13.0722]  // Hosakote
      ]
    },
    // NICE Road
    {
      name: 'NICE Road',
      points: [
        [77.4800, 13.0300], // Tumkur road start
        [77.4700, 12.9600], // West outer
        [77.4800, 12.9000], // Kengeri
        [77.5100, 12.8600], // South-West
        [77.5729, 12.8600], // Kanakapura road link
        [77.6006, 12.8800], // Bannerghatta road link
        [77.6700, 12.8500]  // Electronic City link
      ]
    },
    // Outer Ring Road (ORR)
    {
      name: 'Outer Ring Road',
      points: [
        [77.5988, 13.0354], // Hebbal (North)
        [77.6465, 13.0191], // HBR Layout
        [77.6698, 12.9966], // Tin Factory (East)
        [77.7019, 12.9562], // Marathahalli
        [77.6758, 12.9261], // Bellandur
        [77.6229, 12.9174], // Silk Board (South)
        [77.6046, 12.9123], // BTM Layout
        [77.5857, 12.9063], // JP Nagar
        [77.5468, 12.9259], // Banashankari
        [77.5119, 12.9689], // Nagarabhavi
        [77.5273, 13.0329], // Peenya
        [77.5490, 13.0449], // Jalahalli
        [77.5988, 13.0354]  // Hebbal
      ]
    }
  ],
  lakes: [
    {
      name: 'Bellandur Lake',
      points: [
        [77.660, 12.935],
        [77.670, 12.940],
        [77.680, 12.938],
        [77.685, 12.930],
        [77.675, 12.925],
        [77.662, 12.928]
      ]
    },
    {
      name: 'Varthur Lake',
      points: [
        [77.735, 12.945],
        [77.745, 12.948],
        [77.755, 12.942],
        [77.750, 12.932],
        [77.740, 12.935]
      ]
    },
    {
      name: 'Ulsoor Lake',
      points: [
        [77.615, 12.983],
        [77.622, 12.985],
        [77.625, 12.978],
        [77.618, 12.976]
      ]
    },
    {
      name: 'Hebbal Lake',
      points: [
        [77.585, 13.045],
        [77.595, 13.048],
        [77.600, 13.040],
        [77.590, 13.036]
      ]
    },
    {
      name: 'Madiwala Lake',
      points: [
        [77.610, 12.920],
        [77.620, 12.922],
        [77.622, 12.915],
        [77.612, 12.912]
      ]
    }
  ],
  parks: [
    {
      name: 'Cubbon Park',
      points: [
        [77.590, 12.978],
        [77.598, 12.982],
        [77.602, 12.974],
        [77.593, 12.970]
      ]
    },
    {
      name: 'Lalbagh',
      points: [
        [77.580, 12.953],
        [77.592, 12.953],
        [77.590, 12.940],
        [77.582, 12.942]
      ]
    },
    {
      name: 'GKVK Campus',
      points: [
        [77.570, 13.080],
        [77.585, 13.085],
        [77.580, 13.055],
        [77.568, 13.060]
      ]
    }
  ],
  boundary: [
    [77.48, 13.12], [77.52, 13.14], [77.60, 13.15], [77.68, 13.13],
    [77.72, 13.08], [77.76, 13.02], [77.77, 12.95], [77.75, 12.90],
    [77.70, 12.86], [77.64, 12.83], [77.58, 12.82], [77.52, 12.85],
    [77.46, 12.88], [77.44, 12.95], [77.45, 13.02], [77.48, 13.12]
  ]
};

function drawMapFeatures(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  zoom: number,
  panX: number,
  panY: number,
  theme: 'vintage' | 'cyberpunk' | 'nebula'
) {
  const T = THEME_CONFIGS[theme] || THEME_CONFIGS.vintage;
  
  let lakeFill = 'rgba(130, 170, 210, 0.45)';
  let lakeStroke = 'rgba(90, 140, 180, 0.85)';
  let parkFill = 'rgba(120, 175, 110, 0.40)';
  let parkStroke = 'rgba(80, 140, 70, 0.80)';
  let highwayColor = 'rgba(139, 100, 55, 0.65)';
  let boundaryColor = 'rgba(192, 57, 43, 0.60)';
  
  if (theme === 'cyberpunk') {
    lakeFill = 'rgba(0, 200, 255, 0.08)';
    lakeStroke = 'rgba(0, 200, 255, 0.30)';
    parkFill = 'rgba(0, 255, 136, 0.07)';
    parkStroke = 'rgba(0, 255, 136, 0.25)';
    highwayColor = 'rgba(0, 200, 255, 0.18)';
    boundaryColor = 'rgba(255, 32, 96, 0.22)';
  } else if (theme === 'nebula') {
    lakeFill = 'rgba(167, 139, 250, 0.10)';
    lakeStroke = 'rgba(167, 139, 250, 0.32)';
    parkFill = 'rgba(196, 181, 253, 0.08)';
    parkStroke = 'rgba(196, 181, 253, 0.25)';
    highwayColor = 'rgba(167, 139, 250, 0.18)';
    boundaryColor = 'rgba(244, 63, 94, 0.22)';
  }
  
  const helperWorldToScreen = (lon: number, lat: number) => {
    const xVal = cx(lon);
    const yVal = cy(lat);
    const wx = 0.04 * W + xVal * W * 0.92;
    const wy = 0.04 * H + yVal * H * 0.92;
    return { x: wx * zoom + panX, y: wy * zoom + panY };
  };

  // 1. Draw Parks
  ctx.save();
  for (const park of MAP_FEATURES.parks) {
    ctx.beginPath();
    park.points.forEach((pt, idx) => {
      const p = helperWorldToScreen(pt[0], pt[1]);
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fillStyle = parkFill;
    ctx.fill();
    ctx.strokeStyle = parkStroke;
    ctx.lineWidth = 1;
    ctx.stroke();
    
    if (zoom > 1.2) {
      const pts = park.points.map(pt => helperWorldToScreen(pt[0], pt[1]));
      const mx = pts.reduce((sum, p) => sum + p.x, 0) / pts.length;
      const my = pts.reduce((sum, p) => sum + p.y, 0) / pts.length;
      ctx.font = `italic 600 ${Math.round(8 * zoom)}px ${T.font || 'sans-serif'}`;
      ctx.fillStyle = theme === 'vintage' ? 'rgba(50, 100, 50, 0.80)' : 'rgba(255,255,255,0.45)';
      ctx.textAlign = 'center';
      ctx.fillText(park.name, mx, my);
    }
  }

  // 2. Draw Lakes
  for (const lake of MAP_FEATURES.lakes) {
    ctx.beginPath();
    lake.points.forEach((pt, idx) => {
      const p = helperWorldToScreen(pt[0], pt[1]);
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fillStyle = lakeFill;
    ctx.fill();
    ctx.strokeStyle = lakeStroke;
    ctx.lineWidth = 1;
    ctx.stroke();
    
    if (zoom > 1.2) {
      const pts = lake.points.map(pt => helperWorldToScreen(pt[0], pt[1]));
      const mx = pts.reduce((sum, p) => sum + p.x, 0) / pts.length;
      const my = pts.reduce((sum, p) => sum + p.y, 0) / pts.length;
      ctx.font = `italic 600 ${Math.round(8 * zoom)}px ${T.font || 'sans-serif'}`;
      ctx.fillStyle = theme === 'vintage' ? 'rgba(40, 75, 110, 0.80)' : 'rgba(255,255,255,0.45)';
      ctx.textAlign = 'center';
      ctx.fillText(lake.name, mx, my);
    }
  }

  // 3. Draw Highways / Major Ring Roads
  ctx.setLineDash([]);
  for (const hw of MAP_FEATURES.highways) {
    ctx.beginPath();
    hw.points.forEach((pt, idx) => {
      const p = helperWorldToScreen(pt[0], pt[1]);
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = highwayColor;
    ctx.lineWidth = hw.name === 'Outer Ring Road' || hw.name === 'NICE Road' ? 2.5 * zoom : 1.8 * zoom;
    ctx.stroke();
    
    if (zoom > 1.1) {
      const pMid = helperWorldToScreen(hw.points[Math.floor(hw.points.length / 2)][0], hw.points[Math.floor(hw.points.length / 2)][1]);
      ctx.font = `700 ${Math.round(7.5 * zoom)}px ${T.monoFont || 'monospace'}`;
      ctx.fillStyle = theme === 'vintage' ? 'rgba(100, 65, 20, 0.75)' : 'rgba(255,255,255,0.55)';
      ctx.textAlign = 'center';
      ctx.fillText(hw.name, pMid.x, pMid.y - 4);
    }
  }

  // 4. Draw Municipal Boundary (Dotted Outline)
  ctx.beginPath();
  MAP_FEATURES.boundary.forEach((pt, idx) => {
    const p = helperWorldToScreen(pt[0], pt[1]);
    if (idx === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.strokeStyle = boundaryColor;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 5]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  state: { visited: Set<string>; finalPath: string[]; src: string | null; dst: string | null; hoveredNode: string | null },
  theme: 'vintage' | 'cyberpunk' | 'nebula',
  zoom: number,
  panX: number,
  panY: number,
  pathProgress: number
) {
  const T = THEME_CONFIGS[theme] || THEME_CONFIGS.vintage;
  const { visited = new Set(), finalPath = [], src = null, dst = null, hoveredNode = null } = state;

  ctx.clearRect(0, 0, W, H);
  // Always paint the canvas background — the body default is dark (z-0 bg from App.tsx)
  ctx.fillStyle = T.bg;
  ctx.fillRect(0, 0, W, H);

  // ── Grid (skip for vintage which uses CSS paper-grid overlay)
  if (theme !== 'vintage') {
    const gs = Math.max(20, 40 * zoom);
    ctx.strokeStyle = T.grid; ctx.lineWidth = 1; ctx.setLineDash([]);
    for (let x = ((panX % gs) + gs) % gs; x < W; x += gs) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
    for (let y = ((panY % gs) + gs) % gs; y < H; y += gs) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
  }

  // ── Vignette
  const vg = ctx.createRadialGradient(W/2, H/2, H*0.2, W/2, H/2, H*0.85);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, T.vignette);
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

  // Draw Background Bangalore Map Features (Lakes, Parks, Highways, Boundary)
  drawMapFeatures(ctx, W, H, zoom, panX, panY, theme);

  const pathSet = new Set();
  for (let i = 0; i < finalPath.length - 1; i++) {
    pathSet.add(finalPath[i]+'|'+finalPath[i+1]);
    pathSet.add(finalPath[i+1]+'|'+finalPath[i]);
  }

  // ── Corridor labels (at low zoom)
  if (zoom < 1.1) {
    ctx.font = `600 ${Math.round(9 * Math.min(zoom, 1))}px ${T.font}`;
    ctx.fillStyle = T.corridorLabel;
    ctx.textAlign = 'center';
    for (const c of CORRIDORS) {
      const pts = c.points.filter(p => LOCS[p as keyof typeof LOCS]).map(p => worldToScreen(p, W, H, zoom, panX, panY));
      if (pts.length < 2) continue;
      const mx = pts.reduce((a,p)=>a+p.x,0)/pts.length;
      const my = pts.reduce((a,p)=>a+p.y,0)/pts.length;
      ctx.fillText(c.label, mx, my);
    }
  }

  // ── Draw edges (Normal edges first)
  for (const [a, b, w] of EDGES) {
    if (!LOCS[a as keyof typeof LOCS] || !LOCS[b as keyof typeof LOCS]) continue;
    const onPath = pathSet.has(a+'|'+b);
    if (onPath) continue; // Draw normal edges first; path edges are drawn on top later

    const p1 = worldToScreen(a, W, H, zoom, panX, panY);
    const p2 = worldToScreen(b, W, H, zoom, panX, panY);

    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = T.edgeColor; ctx.lineWidth = T.edgeWidth;
    ctx.setLineDash(T.edgeDash); ctx.shadowBlur = 0;
    ctx.stroke(); ctx.setLineDash([]); 

    // Weight label (only at higher zoom)
    if (zoom > 1.0) {
      const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
      ctx.font = `${Math.round(9 * zoom)}px ${T.monoFont}`;
      ctx.fillStyle = T.weightColor;
      ctx.textAlign = 'center';
      ctx.fillText(w+'km', mx, my - 4);
    }
  }

  // ── Draw animated shortest path segments
  if (finalPath.length > 1) {
    const N = finalPath.length - 1;
    for (let i = 0; i < N; i++) {
      const a = finalPath[i];
      const b = finalPath[i + 1];
      const p1 = worldToScreen(a, W, H, zoom, panX, panY);
      const p2 = worldToScreen(b, W, H, zoom, panX, panY);

      const segmentProgress = (pathProgress * N) - i;
      if (segmentProgress > 0) {
        const drawProgress = Math.min(1, segmentProgress);
        const currentPEnd = {
          x: p1.x + (p2.x - p1.x) * drawProgress,
          y: p1.y + (p2.y - p1.y) * drawProgress
        };

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(currentPEnd.x, currentPEnd.y);
        ctx.strokeStyle = T.pathColor;
        ctx.lineWidth = T.pathWidth;
        if (theme !== 'vintage') {
          ctx.shadowColor = T.pathGlow;
          ctx.shadowBlur = T.pathGlowBlur;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Draw arrow
        if (drawProgress > 0.65) {
          drawArrow(ctx, p1.x, p1.y, currentPEnd.x, currentPEnd.y, T.pathColor, 6 * Math.min(zoom, 1.5));
        }

        // Draw distance tag
        if (zoom > 1.0) {
          const edgeInfo = EDGES.find(([u, v]) => (u === a && v === b) || (u === b && v === a));
          const w = edgeInfo ? edgeInfo[2] : 0;
          const mx = (p1.x + currentPEnd.x) / 2, my = (p1.y + currentPEnd.y) / 2;
          ctx.font = `${Math.round(9 * zoom)}px ${T.monoFont}`;
          ctx.fillStyle = T.weightColorPath;
          ctx.textAlign = 'center';
          ctx.fillText(w + 'km', mx, my - 4);
        }
      }
    }
  }

  // ── Draw flowing active particles
  if (finalPath.length > 1 && pathProgress > 0.8) {
    const N = finalPath.length - 1;
    const time = performance.now() / 1000;
    const speed = 0.55; // travel speed of light photon packets
    for (let i = 0; i < N; i++) {
      const a = finalPath[i];
      const b = finalPath[i + 1];
      const p1 = worldToScreen(a, W, H, zoom, panX, panY);
      const p2 = worldToScreen(b, W, H, zoom, panX, panY);

      // stagger particles along segments
      const progress = (time * speed + (i * 0.28)) % 1.0;
      const px = p1.x + (p2.x - p1.x) * progress;
      const py = p1.y + (p2.y - p1.y) * progress;

      ctx.beginPath();
      ctx.arc(px, py, 3.2 * Math.min(zoom, 1.5), 0, Math.PI * 2);
      ctx.fillStyle = theme === 'vintage' ? '#0f5132' : '#ffffff';
      if (theme !== 'vintage') {
        ctx.shadowColor = T.pathColor;
        ctx.shadowBlur = 8;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // ── Draw nodes
  const baseR = Math.max(6, Math.round(9 * Math.min(zoom, 1.4)));
  for (const name in LOCS) {
    const p = worldToScreen(name, W, H, zoom, panX, panY);
    if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) continue;

    const isSrc = name === src, isDst = name === dst;
    const isVisit = visited.has(name), onFP = finalPath.includes(name);
    const isHovered = name === hoveredNode;

    let fill = T.nodeDefault, stroke = T.nodeStroke;
    let r = baseR;
    if (onFP)     { fill = T.fp;      stroke = T.fpStroke;      r = baseR + 3.5; }
    else if (isSrc){ fill = T.src;   stroke = T.src;           r = baseR + 4.5; }
    else if (isDst){ fill = T.dst;   stroke = T.dst;           r = baseR + 4.5; }
    else if (isVisit){ fill = T.visited; stroke = T.visitedStroke; r = baseR + 1.5; }

    // Hover effect
    if (isHovered) r += 2;

    // Concentric radar ripples for visited nodes
    if (isVisit) {
      const time = performance.now() / 1000;
      // Two concentric ripple circles
      [0, 0.75].forEach(offset => {
        const elapsed = (time + offset) % 1.5;
        const radius = r + elapsed * 18;
        const opacity = 1 - (elapsed / 1.5);
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = (isSrc ? T.src : isDst ? T.dst : onFP ? T.fp : T.visitedStroke) + Math.floor(opacity * 100).toString(16).padStart(2, '0');
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }

    // Glow for special nodes
    if (isSrc || isDst || onFP || isHovered) {
      const gc = onFP ? T.fp : isSrc ? T.src : isDst ? T.dst : T.nodeStroke;
      ctx.beginPath(); ctx.arc(p.x, p.y, r + 7, 0, Math.PI*2);
      ctx.fillStyle = gc + '18'; ctx.fill();
      if (theme !== 'vintage') { ctx.shadowColor = gc; ctx.shadowBlur = isHovered ? 24 : 15; }
    }

    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI*2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = stroke; ctx.lineWidth = theme === 'vintage' ? 2 : 1.5;
    ctx.stroke(); ctx.shadowBlur = 0;

    // Labels
    const showLabel = zoom > 1.5 || 
                      MAJOR_HUBS.has(name) || 
                      isSrc || 
                      isDst || 
                      onFP || 
                      isHovered;

    if (showLabel && zoom > 0.45) {
      const fs = Math.max(8, Math.round(10 * Math.min(zoom, 1.3)));
      const bold = onFP || isSrc || isDst || isHovered;
      ctx.font = `${bold ? 700 : 500} ${fs}px ${T.font}`;
      ctx.textAlign = 'center';
      const tw = ctx.measureText(name).width;
      const lx = p.x - tw/2 - 4, ly = p.y + r + 3;
      const lh = fs + 4;

      ctx.fillStyle = T.labelBg;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(lx, ly, tw+8, lh, 3);
      else ctx.rect(lx, ly, tw+8, lh);
      ctx.fill();

      ctx.fillStyle = onFP ? T.fpStroke : isSrc ? T.src : isDst ? T.dst : T.labelColor;
      ctx.fillText(name, p.x, p.y + r + lh - 1);
    }
  }
}

function drawMinimap(
  mCtx: CanvasRenderingContext2D,
  mW: number,
  mH: number,
  state: { visited: Set<string>; finalPath: string[]; src: string | null; dst: string | null },
  theme: 'vintage' | 'cyberpunk' | 'nebula'
) {
  const T = THEME_CONFIGS[theme] || THEME_CONFIGS.vintage;
  const { finalPath = [], src, dst } = state;
  mCtx.clearRect(0, 0, mW, mH);
  mCtx.fillStyle = T.bg; mCtx.fillRect(0, 0, mW, mH);
  const pathSet = new Set();
  for (let i = 0; i < finalPath.length - 1; i++) {
    pathSet.add(finalPath[i]+'|'+finalPath[i+1]);
    pathSet.add(finalPath[i+1]+'|'+finalPath[i]);
  }
  for (const [a, b] of EDGES) {
    if (!LOCS[a as keyof typeof LOCS] || !LOCS[b as keyof typeof LOCS]) continue;
    const la = LOCS[a as keyof typeof LOCS], lb = LOCS[b as keyof typeof LOCS];
    const x1 = 3 + la.x*(mW-6), y1 = 3 + la.y*(mH-6);
    const x2 = 3 + lb.x*(mW-6), y2 = 3 + lb.y*(mH-6);
    mCtx.beginPath(); mCtx.moveTo(x1,y1); mCtx.lineTo(x2,y2);
    mCtx.strokeStyle = pathSet.has(a+'|'+b) ? T.pathColor : T.edgeColor;
    mCtx.lineWidth = pathSet.has(a+'|'+b) ? 1.5 : 0.4;
    mCtx.stroke();
  }
  for (const name in LOCS) {
    const l = LOCS[name as keyof typeof LOCS];
    const px = 3 + l.x*(mW-6), py = 3 + l.y*(mH-6);
    mCtx.beginPath(); mCtx.arc(px, py, name === src || name === dst ? 3 : 1.5, 0, Math.PI*2);
    mCtx.fillStyle = name === src ? T.src : name === dst ? T.dst : finalPath.includes(name) ? T.fp : T.nodeDefault;
    mCtx.fill();
  }
}

interface MapCanvasProps {
  animState: {
    visited: Set<string>;
    finalPath: string[];
    src: string | null;
    dst: string | null;
  };
  theme?: 'vintage' | 'cyberpunk' | 'nebula';
  onNodeClick?: (name: string, pos: { x: number; y: number }) => void;
}

export default function MapCanvas({ animState, theme = 'vintage', onNodeClick }: MapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const miniRef   = useRef<HTMLCanvasElement>(null);
  const sizeRef   = useRef({ W: 0, H: 0 });
  const zoomIndicatorRef = useRef<HTMLDivElement>(null);
  
  // Animation state refs (bypassing React re-renders for 60fps)
  const zoomRef = useRef(1);
  const panXRef = useRef(0);
  const panYRef = useRef(0);
  const targetZoomRef = useRef(1);
  const targetPanXRef = useRef(0);
  const targetPanYRef = useRef(0);
  
  const pathProgressRef = useRef(0);
  
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const dragStart = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  // Auto-center camera around active route
  useEffect(() => {
    let nodesToFrame: string[] = [];
    if (animState.finalPath && animState.finalPath.length > 0) {
      nodesToFrame = animState.finalPath;
    } else if (animState.src && animState.dst) {
      nodesToFrame = [animState.src, animState.dst];
    } else {
      // frame everything when idle
      nodesToFrame = Array.from(MAJOR_HUBS);
    }

    const { W, H } = sizeRef.current;
    if (W === 0 || H === 0 || nodesToFrame.length === 0) return;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    nodesToFrame.forEach(node => {
      const l = LOCS[node as keyof typeof LOCS];
      if (l) {
        if (l.x < minX) minX = l.x;
        if (l.x > maxX) maxX = l.x;
        if (l.y < minY) minY = l.y;
        if (l.y > maxY) maxY = l.y;
      }
    });

    if (minX !== Infinity) {
      const sMinX = 0.04 * W + minX * W * 0.92;
      const sMaxX = 0.04 * W + maxX * W * 0.92;
      const sMinY = 0.04 * H + minY * H * 0.92;
      const sMaxY = 0.04 * H + maxY * H * 0.92;

      const sW = Math.max(10, sMaxX - sMinX);
      const sH = Math.max(10, sMaxY - sMinY);

      // Desired zoom to fit, bounded
      let tz = Math.min((W * 0.65) / sW, (H * 0.65) / sH);
      tz = Math.max(0.65, Math.min(2.2, tz));

      const centerX = (sMinX + sMaxX) / 2;
      const centerY = (sMinY + sMaxY) / 2;

      targetZoomRef.current = tz;
      targetPanXRef.current = W / 2 - centerX * tz;
      targetPanYRef.current = H / 2 - centerY * tz;
    }
  }, [animState.src, animState.dst, animState.finalPath]);

  // Main rendering loop (runs at 60fps)
  useEffect(() => {
    let animFrameId: number;
    
    const tick = () => {
      // 1. Interpolate camera pan & zoom smoothly
      zoomRef.current += (targetZoomRef.current - zoomRef.current) * 0.09;
      panXRef.current += (targetPanXRef.current - panXRef.current) * 0.09;
      panYRef.current += (targetPanYRef.current - panYRef.current) * 0.09;

      // 2. Interpolate path growth progress
      const pathActive = animState.finalPath && animState.finalPath.length > 0;
      const targetProgress = pathActive ? 1 : 0;
      pathProgressRef.current += (targetProgress - pathProgressRef.current) * 0.055;

      // 3. Render map scene
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        const { W, H } = sizeRef.current;
        if (ctx && W > 0 && H > 0) {
          const dpr = window.devicePixelRatio || 1;
          ctx.save();
          ctx.scale(dpr, dpr);
          drawScene(
            ctx, W, H,
            {
              visited: animState.visited,
              finalPath: animState.finalPath,
              src: animState.src,
              dst: animState.dst,
              hoveredNode
            },
            theme,
            zoomRef.current,
            panXRef.current,
            panYRef.current,
            pathProgressRef.current
          );
          ctx.restore();
        }
      }

      // 4. Render minimap
      const mini = miniRef.current;
      if (mini) {
        const mCtx = mini.getContext('2d');
        if (mCtx) {
          drawMinimap(mCtx, mini.width, mini.height, {
            visited: animState.visited,
            finalPath: animState.finalPath,
            src: animState.src,
            dst: animState.dst
          }, theme);
        }
      }

      // 5. Update direct DOM zoom indicator text
      if (zoomIndicatorRef.current) {
        zoomIndicatorRef.current.textContent = `${Math.round(zoomRef.current * 100)}% · ${Object.keys(LOCS).length} localities`;
      }

      animFrameId = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(animFrameId);
  }, [animState, theme, hoveredNode]);

  // Handle ResizeObserver setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const obs = new ResizeObserver(() => {
      const wrap = canvas.parentElement;
      if (wrap) {
        const dpr = window.devicePixelRatio || 1;
        const W = wrap.clientWidth;
        const H = wrap.clientHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        canvas.style.width = W + 'px';
        canvas.style.height = H + 'px';
        sizeRef.current = { W, H };
      }
    });
    obs.observe(canvas.parentElement!);
    return () => obs.disconnect();
  }, []);

  const hitTestNode = useCallback((cxVal: number, cyVal: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const mx = cxVal - rect.left;
    const my = cyVal - rect.top;
    const { W, H } = sizeRef.current;
    const baseR = Math.max(4, Math.round(7 * Math.min(zoomRef.current, 1.4)));
    for (const name in LOCS) {
      const p = worldToScreen(name, W, H, zoomRef.current, panXRef.current, panYRef.current);
      if (Math.hypot(mx - p.x, my - p.y) < baseR + 8) {
        return { name, screenX: p.x + rect.left, screenY: p.y + rect.top };
      }
    }
    return null;
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.85;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const currentZ = targetZoomRef.current;
    const nextZ = Math.max(0.35, Math.min(5, currentZ * factor));
    const scale = nextZ / currentZ;

    targetZoomRef.current = nextZ;
    targetPanXRef.current = mx - (mx - targetPanXRef.current) * scale;
    targetPanYRef.current = my - (my - targetPanYRef.current) * scale;
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    dragStart.current = {
      x: e.clientX - targetPanXRef.current,
      y: e.clientY - targetPanYRef.current,
      moved: false
    };
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging && dragStart.current) {
      dragStart.current.moved = true;
      // immediate updates for panning response
      const px = e.clientX - dragStart.current.x;
      const py = e.clientY - dragStart.current.y;
      targetPanXRef.current = panXRef.current = px;
      targetPanYRef.current = panYRef.current = py;
    }
    const node = hitTestNode(e.clientX, e.clientY);
    setHoveredNode(node?.name || null);
    if (canvasRef.current) {
      canvasRef.current.style.cursor = node ? 'pointer' : isDragging ? 'grabbing' : 'grab';
    }
  }, [isDragging, hitTestNode]);

  const handleMouseUp = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const moved = dragStart.current?.moved;
    setIsDragging(false);
    dragStart.current = null;
    if (!moved) {
      const node = hitTestNode(e.clientX, e.clientY);
      if (node && onNodeClick) {
        onNodeClick(node.name, { x: node.screenX, y: node.screenY });
      }
    }
  }, [isDragging, hitTestNode, onNodeClick]);

  const resetView = useCallback(() => {
    const { W, H } = sizeRef.current;
    if (W === 0 || H === 0) return;
    targetZoomRef.current = 1;
    targetPanXRef.current = 0;
    targetPanYRef.current = 0;
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{ cursor: 'grab' }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { setIsDragging(false); setHoveredNode(null); }}
      />

      {/* Zoom Controls */}
      <div className="zoom-controls">
        <button className="zoom-btn" onClick={() => { targetZoomRef.current = Math.min(targetZoomRef.current * 1.25, 5); }} title="Zoom in">+</button>
        <button className="zoom-btn" onClick={resetView} title="Reset view">⊙</button>
        <button className="zoom-btn" onClick={() => { targetZoomRef.current = Math.max(targetZoomRef.current * 0.8, 0.35); }} title="Zoom out">−</button>
      </div>

      {/* Hover tooltip */}
      {hoveredNode && (
        <div className="node-hover-tooltip">
          📍 {hoveredNode}
          {animState.finalPath.includes(hoveredNode) && <span className="on-path-badge">On Path</span>}
        </div>
      )}

      {/* Minimap */}
      <canvas ref={miniRef} className="minimap-canvas" width={150} height={105} title="Bangalore overview" />
      <div ref={zoomIndicatorRef} className="zoom-indicator">100% · 144 localities</div>
    </>
  );
}

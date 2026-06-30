import { useEffect, useRef } from 'react';

// Auto-computed connections from EDGES list
const RAW_EDGES = [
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

// Build adjacency map dynamically
function buildEdgesMap() {
  const map = {};
  for (const [a, b, d] of RAW_EDGES) {
    if (!map[a]) map[a] = [];
    if (!map[b]) map[b] = [];
    map[a].push(`${b} (${d}km)`);
    map[b].push(`${a} (${d}km)`);
  }
  return map;
}
const EDGES_MAP = buildEdgesMap();

const AREA_INFO = {
  'Majestic':         'Major transit hub — Kempegowda Bus Station & KSR Railway Station',
  'MG Road':          'Commercial heart of Bangalore — shopping, pubs & Metro station',
  'Whitefield':       'Premium IT hub — ITPL, Prestige Tech Park, Phoenix Marketcity',
  'Electronic City':  "Largest IT park in India — Infosys, Wipro, HCL campuses",
  'Koramangala':      'Startup district — restaurants, co-working spaces & IT companies',
  'Indiranagar':      'Upscale residential & commercial — 100 Feet Road & Metro hub',
  'Marathahalli':     'ORR junction — connects airport road to Whitefield corridor',
  'Hebbal':           'North Bangalore gateway — Manyata Tech Park & flyover junction',
  'Yelahanka':        'Suburban residential — close to Kempegowda International Airport',
  'Devanahalli':      'Airport town — Kempegowda International Airport (KIAL) is here',
  'JP Nagar':         'Planned residential area — peaceful tree-lined neighbourhood',
  'Jayanagar':        'One of Asia\'s oldest planned residential areas, built in 1948',
  'Banashankari':     'Temple town — Banashankari Amma Temple & residential hub',
  'HSR Layout':       'Startup neighbourhood — SectorMart, co-working spaces & eateries',
  'BTM Layout':       'Dense residential area — student hub near IIMB & Silk Board',
  'Silk Board':       'Infamous traffic junction — ORR & Hosur Road crossing',
  'Bannerghatta Rd':  'Forest corridor — Bannerghatta National Park & Zoo nearby',
  'Shivajinagar':     'Historical central area — courts, government offices & BMTC hub',
  'Rajajinagar':      'West Bangalore residential — MC Road & ISKON Temple nearby',
  'Malleswaram':      'Heritage Brahmin neighbourhood — Kadumalleshwara Temple & markets',
  'Yeshwanthpur':     'Industrial & residential — ISRO HQ, market yards & Metro hub',
  'Peenya':           'Largest industrial area in Asia — manufacturing & auto zone',
  'Nagasandra':       'Metro terminal — close to Tumkur Road industrial corridor',
  'Jalahalli':        'Air Force Station — residential area along Tumkur Road',
  'Hesaraghatta':     'Scenic suburb — Hesaraghatta lake, dairy farms & eco-resorts',
  'Jakkur':           'Residential area — Jakkur Aerodrome & Sahakaranagara nearby',
  'Thanisandra':      'Growing residential area — close to Manyata Tech Park',
  'RT Nagar':         'Planned residential area — Rashtrotthana Nagar & vibrant market',
  'Hennur':           'Residential suburb — Hennur Road connecting ORR to Yelahanka',
  'Kalyan Nagar':     'Residential area — HBR Layout & HRBR Layout neighbourhood',
  'HBR Layout':       'Planned residential layout — Hoysala Brigade Road area',
  'Banaswadi':        'Residential hub — along ORR with good connectivity',
  'Kammanahalli':     'Commercial area — Hennur-Banaswadi corridor junction',
  'Horamavu':         'Growing residential area — along ORR near KR Puram',
  'Ramamurthy Nagar': 'Residential suburb — near Banaswadi & Horamavu on ORR',
  'KR Puram':         'Industrial area — Old Madras Road & ORR major junction',
  'Sadashivanagar':   'Premium residential — golf course, embassies & bungalows',
  'Vasanth Nagar':    'Upscale residential — near MG Road & Cubbon Park',
  'Cunningham Road':  'Commercial & residential — near Cubbon Park & MG Road',
  'Cox Town':         'Residential area — near Frazer Town & St. Joseph\'s institutions',
  'Frazer Town':      'Muslim residential area — mosques, bakeries & eateries',
  'Cantonment':       'British-era area — defence installations & colonial architecture',
  'CV Raman Nagar':   'Residential area — named after physicist C.V. Raman',
  'Tin Factory':      'ORR junction — named after old tin factory, near DRDO',
  'HAL':              'Aerospace hub — Hindustan Aeronautics Limited campus',
  'KR Market':        'Wholesale market — flower market & Krishna Rajendra Market',
  'Gandhi Nagar':     'Central area — wholesale textile market near Majestic',
  'Domlur':           'Residential & commercial — near Indiranagar & Embassy Golf Links',
  'Richmond Town':    'Colonial residential area — Richmond Circle & hospital zone',
  'Lalbagh':          'Botanical garden area — 240-acre Lal Bagh Botanical Gardens',
  'Basavanagudi':     'Heritage area — Bull Temple, Dodda Ganesha Temple & Pete market',
  'Wilson Garden':    'Residential area — near Richmond Town & commercial corridors',
  'Shantinagar':      'Residential area — between Richmond Town and Koramangala',
  'Bellandur':        'IT & residential area — Bellandur lake & Sarjapur Road corridor',
  'Nagarabhavi':      'West residential area — NIMHANS & Bangalore University nearby',
  'Kengeri':          'Western suburb — Mysore Road, Metro terminal & residential',
  'Uttarahalli':      'Southern residential suburb — Kanakapura Road junction',
  'Puttenahalli':     'Residential area — near JP Nagar with Puttenahalli Lake',
  'Sarakki':          'Residential — Sarakki Lake & BEML factory area',
  'Bommanahalli':     'South residential — between Koramangala & Electronic City',
  'Hulimavu':         'Residential area — Bannerghatta Road corridor',
  'Begur':            'Residential suburb — between Silk Board & Electronic City',
  'Arekere':          'Residential area — near Bannerghatta Road & Hulimavu',
  'Gottigere':        'South suburb — Bannerghatta Road & Kanakapura Road junction',
  'Sarjapur Road':    'IT corridor — rapid growth area connecting ORR to Sarjapur',
  'Varthur':          'Eastern suburb — Varthur lake & growing residential areas',
  'Kadugodi':         'Far East residential — near Whitefield IT corridor',
  'Hosakote':         'Industrial town — ceramics & manufacturing; Old Madras Road',
  'Kanakapura Road':  'South corridor — eco-sensitive zone with metro upcoming',
  'Jigani':           'Industrial zone — Jigani Industrial Area & KIADB estates',
  'Bommasandra':      'Southern industrial — Bommasandra Lake & IT-BT zone',
  'Chandapura':       'Southern suburb — Hosur Road corridor near Anekal',
  'Anekal':           'Southern town — Anekal taluk headquarters, far south Bangalore',
  'Attibele':         'Border town — Karnataka-Tamil Nadu border on NH44',
  'Sarjapur':         'Growing suburb — Wipro campus & new residential townships',

  // ── PHASE 2 EXPANSION ─────────────────────────────────────
  'Vidyaranyapura':      'Residential layout in North Bangalore, known for parks and temples',
  'Sahakar Nagar':       'Upscale residential layout near Hebbal, popular with retired professionals',
  'Sanjaynagar':         'Green, leafy residential neighborhood close to IISc and Hebbal',
  'New BEL Road':        'Vibrant commercial street with premium eateries, cafes, and student crowds',
  'Mathikere':           'Busy residential-commercial area near Yeshwanthpur and MS Ramaiah institutions',
  'Vijayanagar':         'Major residential and commercial hub in West Bangalore with a massive library',
  'Basaveshwaranagar':   'Planned residential layout in West Bangalore, home to many parks and eateries',
  'Chandra Layout':      'Residential area in West Bangalore, adjacent to Vijayanagar and Nayandahalli',
  'Nayandahalli':        'Transit junction on Mysore Road with metro station and industrial yards',
  'Gnanabharathi':       'Sprawling, green campus of Bangalore University in Southwest Bangalore',
  'Kamakshipalya':       'Industrial-cum-residential hub in West Bangalore along Magadi Road',
  'Sunkadakatte':        'Rapidly developing residential and commercial area on Magadi Road',
  'Nandini Layout':      'Hilly residential layout in West Bangalore, famous for Sri Laksmi Narasimha Temple',
  'Mahalakshmi Layout':  'Prominent residential area next to Rajajinagar, known for the ISKCON temple nearby',
  'Chikkabanavara':      'Suburban locality in Northwest Bangalore known for its historic lake',
  'Abbigere':            'Growing residential and industrial pocket in Northwest Bangalore',
  'Bagalur':             'Developing residential suburb in North Bangalore near the International Airport',
  'Budigere':            'Suburban hub in East Bangalore, rapidly developing due to airport access roads',
  'Mahadevapura':        'Prime commercial zone and IT hub on Outer Ring Road, hosting many tech parks',
  'Hoodi':               'Key industrial and IT suburb adjacent to Whitefield, with its own railway station',
  'Brookfield':          'Premium residential and commercial locality, home to early IT developments',
  'Kundalahalli':        'Busy commercial center near Whitefield, known for tech parks and malls',
  'Panathur':            'Rapidly growing IT residential corridor connecting Bellandur to Outer Ring Road',
  'Balagere':            'Expanding residential pocket linking Varthur and Outer Ring Road',
  'Gunjur':              'East Bangalore residential suburb near Varthur lake, connecting to Sarjapur',
  'Carmelaram':          'Green suburb in East Bangalore, featuring Carmelaram Railway Station',
  'Dommasandra':         'Suburban junction on Sarjapur Road, famous for its handloom industry',
  'TC Palya':            'Residential neighborhood in East Bangalore, near Ramamurthy Nagar',
  'Bhattarahalli':       'Residential suburb on Old Madras Road, close to KR Puram',
  'Avalahalli':          'Suburban village on Old Madras Road, connecting Bangalore to Hosakote',
  'Lingarajapuram':      'Dense residential area in Northeast Bangalore, close to Banaswadi',
  'Kasturi Nagar':       'Planned residential layout in East Bangalore near Outer Ring Road',
  'HRBR Layout':         'Upscale residential sub-layout of Kalyan Nagar, known for eateries and parks',
  'OMBR Layout':         'Quiet residential layout in Banaswadi, well-connected to Outer Ring Road',
  'Benson Town':         'Historic British-era residential suburb in Central Bangalore',
  'Cooke Town':          'Charming, cosmopolitan residential enclave near Cantonment',
  'Madivala':            'Major commercial and transit hub with Bangalore\'s oldest lake',
  'Tavarekere':          'Densely populated residential neighborhood adjacent to BTM Layout',
  'VV Puram':            'Historic central area, famous for its Food Street (Thindi Beedi)',
  'Chamrajpet':          'One of Bangalore\'s oldest planned residential layouts (built in 1892)',
  'Haralur':             'Growing IT residential corridor off Sarjapur Road near HSR Layout',
  'Kasavanahalli':       'IT corridor neighborhood off Sarjapur Road, experiencing rapid growth',
  'Kaikondrahalli':      'Residential suburb on Sarjapur Road, famous for its restored lake',
  'Singasandra':         'Residential hub on Hosur Road, close to Electronic City and Begur',
  'Kudlu Gate':          'Busy junction on Hosur Road, serving as a gateway to HSR Layout',
};

interface NodeInfoPopupProps {
  node: string | null;
  pos: { x: number; y: number } | null;
  onPath: boolean;
  onClose: () => void;
  theme: 'vintage' | 'cyberpunk' | 'nebula';
}

export default function NodeInfoPopup({ node, pos, onPath, onClose, theme }: NodeInfoPopupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDark = theme === 'cyberpunk' || theme === 'nebula';

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [onClose]);

  if (!node || !pos) return null;

  const connections = EDGES_MAP[node] || [];

  // Smart position: avoid going off-screen
  const leftPos  = Math.min(pos.x + 14, window.innerWidth - 290);
  const topPos   = Math.max(pos.y - 90, 70);

  return (
    <div ref={ref} className={`node-popup ${isDark ? 'node-popup-dark' : ''}`}
      style={{ left: leftPos, top: topPos }}>
      <button className="popup-close" onClick={onClose}>×</button>
      <div className="popup-header">
        <span className="popup-icon">📍</span>
        <div>
          <div className="popup-name">{node}</div>
          {onPath && <div className="popup-on-path">✓ On shortest path</div>}
        </div>
      </div>
      <div className="popup-info">{AREA_INFO[node] || 'Bangalore locality'}</div>
      <div className="popup-connections-label">Road Connections ({connections.length})</div>
      <div className="popup-connections">
        {connections.sort((a,b)=> {
          const da = parseInt(a.match(/\d+/)?.[0]||999);
          const db = parseInt(b.match(/\d+/)?.[0]||999);
          return da - db;
        }).map(c => (
          <div key={c} className="popup-conn-item">
            <span className="conn-dot" />
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}

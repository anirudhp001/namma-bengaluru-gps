import dotenv from 'dotenv';
dotenv.config();

const XAI_API_KEY = process.env.XAI_API_KEY || '';

interface RouteGuideRequest {
  source: string;
  destination: string;
  distanceKm: number;
  travelTimeMin: number;
  trafficMode: string;
  algorithm: string;
  path: string[];
}

/**
 * Generates a mock route guide response for Bangalore localities
 */
function getMockGuide(req: RouteGuideRequest): string {
  const { source, destination, distanceKm, travelTimeMin, trafficMode, path } = req;
  
  const snippets: Record<string, string> = {
    'Majestic': 'Majestic (KSR Bengaluru) is the central transit heartbeat of the city. Originally a massive lake (Dharmambudhi lake), it is now a bustling intersection of metro, city, and state bus routes.',
    'Malleswaram': 'Malleswaram is one of Bangalore\'s oldest planned suburbs, known for its heritage temples (like Kadu Malleshwara), traditional filter coffee, tree-lined avenues, and conservancy lanes.',
    'Rajajinagar': 'Rajajinagar is a major western industrial and residential hub, named after Rajagopalachari. It houses the prominent Orion Mall and the ISKCON Temple nearby.',
    'Yeshwanthpur': 'Yeshwanthpur is a busy northern market and transport junction hosting a key railway terminal and the APMC wholesale market.',
    'Hebbal': 'Hebbal, historically the northern limit of Bengaluru, is famous for its lake and the massive multi-tier flyover corridor connecting the city center to the International Airport.',
    'Yelahanka': 'Yelahanka is a satellite town in the north, dating back to Kempe Gowda. It features scenic lakes, the IAF base (host of Aero India), and rapid residential growth.',
    'Devanahalli': 'Devanahalli, located far north, is the birthplace of Tipu Sultan and home to the Kempegowda International Airport and the historic Devanahalli Fort.',
    'Shivajinagar': 'Shivajinagar is a vibrant historic commercial zone centered around Russell Market and St. Mary\'s Basilica, showcasing Bangalore\'s multi-cultural past.',
    'MG Road': 'MG Road (formerly South Parade) is the premium boulevard of Bengaluru, running alongside Cubbon Park, full of high-end shops, corporate offices, and heritage bookstores.',
    'Indiranagar': 'Indiranagar (100 Feet Road) has transitioned from a quiet defence colony into Bengaluru\'s premier lifestyle, microbrewery, and gastronomic district.',
    'Koramangala': 'Koramangala is the legendary startup nursery of India, where tech giants like Flipkart and Infosys took root, known for its youthful vibe, cafes, and block divisions.',
    'HSR Layout': 'HSR Layout (Hosur-Sarjapur Road Layout) is a meticulously planned sector-based suburb. It has recently emerged as a new startup hub and a preferred residential locality for IT professionals.',
    'Silk Board': 'Silk Board Junction is Bangalore\'s most infamous traffic bottleneck, where the Outer Ring Road intersects with the Hosur highway. It is a legendary local pop-culture meme.',
    'Electronic City': 'Electronic City is the massive IT industrial park spread over 800 acres, established by Keonics in the 1970s. It houses the headquarters of Infosys and Wipro, connected by a 9km elevated highway.',
    'Whitefield': 'Whitefield was originally a quiet Eurasian settlement established in 1882. With the setup of ITPL in the late 1990s, it boomed into a major global technology campus hub.',
    'Marathahalli': 'Marathahalli is a critical eastern junction named after the Marut aircraft. It serves as a major gateway connecting the outer ring road to the east suburbs.',
    'Jayanagar': 'Jayanagar is a classic south Bangalore planned residential neighborhood, often called the cultural hub of old Bangalore, with wide canopy streets and iconic markets.'
  };

  const getDetails = (node: string) => snippets[node] || `${node} is a key neighborhood and transport node in the Bengaluru network map.`;

  return `### 🗺️ Namma Bengaluru Route Commentary
An AI-guided route description from **${source}** to **${destination}** using the **${req.algorithm.toUpperCase()}** pathfinder.

---

#### 📍 Route Summary
* **Total Distance:** \`${distanceKm} km\`
* **Estimated Time:** \`${travelTimeMin} minutes\` under **${trafficMode.toUpperCase()}** traffic conditions.
* **Nodes Visited:** \`${path.length} hops\`
* **Travel Path:** ${path.map(n => `\`${n}\``).join(' ➔ ')}

---

#### 🧐 Journey Breakdown & Highlights
1. **Departure point - ${source}**: 
   ${getDetails(source)}

2. **Route Corridor Details**:
   - You are navigating through **${path.length > 2 ? path[Math.floor(path.length / 2)] : 'central connections'}**. 
   - During **${trafficMode}** conditions, travel speeds fluctuate. ${trafficMode === 'clear' ? 'Roads are wide open, letting you cruise at optimal speeds.' : trafficMode === 'moderate' ? 'Expect typical Bangalore crawl speeds at major bottlenecks.' : 'Gridlock alert! We recommend taking the metro or high-speed bypass roads if available.'}

3. **Arrival point - ${destination}**: 
   ${getDetails(destination)}

---

#### 💡 Bengaluru Local Travel Tips
* **Chai & Coffee:** If you pass through Malleswaram or Jayanagar, stop for an authentic *Filter Coffee* at CTR or Maiya's.
* **Metro Option:** If you are traversing from West to East (e.g., Majestic to Indiranagar/Whitefield), the Purple Line Metro is always 3x faster than road traffic during peak hours!
* **Tech Corridor:** The Outer Ring Road (ORR) and Whitefield segments are prone to heavy IT commute traffic. Plan your travel accordingly!
* *Note: This is a high-fidelity local fallback response because no xAI API key was configured on the server.*`;
}

/**
 * Contacts xAI Grok API to generate a route guide
 */
export async function getGrokRouteGuide(req: RouteGuideRequest): Promise<string> {
  if (!XAI_API_KEY) {
    console.log('[Grok API] No XAI_API_KEY configured. Returning local fallback.');
    return getMockGuide(req);
  }

  const systemPrompt = `You are a local Bangalore travel expert and a high-fidelity GPS navigator.
You will receive route details: source, destination, total distance, travel time, traffic mode, routing algorithm, and the path of localities.
Provide a concise, engaging, and premium route guide for this journey in Bangalore.
Your response MUST be formatted in Markdown.
Structure your guide with these sections:
- ### 🗺️ Journey Overview: Summarize the route path, distance, and travel time under the given traffic.
- ### 🧐 Landmark Highlights: Discuss 2-3 interesting facts or history about the localities on the path (especially the source, destination, and key transition nodes).
- ### 🚦 Traffic & Travel Tips: Provide local Bangalore travel tips tailored to this route and the selected traffic mode (clear/moderate/jammed).
Keep the tone helpful, authentic, local, and professional. Mention specific Bangalore landmarks if appropriate.`;

  const userPrompt = `Generate a route guide for:
Source: ${req.source}
Destination: ${req.destination}
Distance: ${req.distanceKm} km
Estimated Time: ${req.travelTimeMin} mins
Traffic Mode: ${req.trafficMode}
Path Hops: ${req.path.join(' ➔ ')}
Algorithm used: ${req.algorithm}`;

  try {
    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${XAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'grok-beta',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`xAI API responded with status ${response.status}: ${errorText}`);
    }

    const responseData = (await response.json()) as any;
    return responseData.choices[0]?.message?.content || 'No description generated by Grok.';
  } catch (err: any) {
    console.error('[Grok API] Call failed:', err.message);
    console.log('[Grok API] Falling back to local mock guide.');
    return getMockGuide(req);
  }
}

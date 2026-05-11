import type { GrowingGuide } from '../types';

export const growingGuides: GrowingGuide[] = [
  {
    id: 'g-001',
    cropName: 'Maize',
    icon: '🌽',
    sections: [
      {
        title: 'Land Preparation',
        content:
          'Plough and harrow to a fine tilth. Dig planting holes 5cm deep, spaced 75cm between rows and 25cm within rows. Apply 2 tons of well-decomposed manure per acre during land preparation. For minimum tillage, use rippers and maintain mulch cover to conserve moisture.',
      },
      {
        title: 'Planting',
        content:
          'Plant 2 seeds per hole at the onset of rains. For Yobra Hybrid varieties, maintain 75cm × 25cm spacing. Thin to one plant per hole 2 weeks after emergence. Target plant population: 20,000–22,000 plants per acre. For drought-tolerant varieties, wider spacing of 90cm × 30cm is recommended.',
      },
      {
        title: 'Fertilizer Application',
        content:
          'Apply DAP at 50kg/acre at planting. Top-dress with CAN at 100kg/acre when maize is knee-high (about 4–6 weeks after planting). Split the top-dressing into two applications for better nitrogen use efficiency. Conduct a soil test where possible for precise recommendations.',
      },
      {
        title: 'Weed Management',
        content:
          'Keep the field weed-free for the first 6–8 weeks — this is the critical weed-free period. Apply pre-emergence herbicide within 48 hours of planting. Follow with one hand-weeding at 5–6 weeks if needed. Shallow cultivation to avoid root damage.',
      },
      {
        title: 'Pest & Disease Control',
        content:
          'Scout weekly for Fall Armyworm (FAW) — look for leaf whorl damage and frass. Apply recommended insecticide if 20% of plants are infested. Push-pull technology with Desmodium and Napier grass is an effective organic alternative. Yobra Hybrid varieties have natural resistance to MSV and leaf blights.',
      },
      {
        title: 'Harvesting & Storage',
        content:
          'Harvest when stalks turn brown and grain moisture reaches 13–14% (a bitten grain should crack, not dent). Sun-dry cobs to 12% moisture before shelling. Store in hermetic bags or treated silos. Apply grain protectant to prevent weevil damage during storage.',
      },
    ],
  },
  {
    id: 'g-002',
    cropName: 'Tomatoes',
    icon: '🍅',
    sections: [
      {
        title: 'Seedling Hardening & Transplanting',
        content:
          'Harden seedlings for 5–7 days before transplanting by gradually reducing water and exposing them to full sun. Transplant at 4–5 leaf stage, preferably in the evening or on a cloudy day. Water immediately after transplanting. Apply a starter solution of liquid fertilizer to reduce transplant shock.',
      },
      {
        title: 'Spacing & Staking',
        content:
          'Spacing: 60cm between rows, 45cm between plants for determinate varieties; 90cm between rows, 45cm between plants for indeterminate varieties. Install stakes within 2 weeks of transplanting. Use the string-trellis method for indeterminate varieties — one strong pole every 3 meters with horizontal strings at 30cm intervals.',
      },
      {
        title: 'Water Management',
        content:
          'Consistent moisture is critical — fluctuations cause blossom-end rot and fruit cracking. Irrigate 2–3 times weekly during establishment, then deeply once a week. Avoid overhead irrigation to prevent foliar diseases. Drip irrigation is strongly recommended for water efficiency and disease prevention.',
      },
      {
        title: 'Fertilization',
        content:
          'Apply well-decomposed manure at 40kg per bed before transplanting. Top-dress with NPK 17:17:17 at 200kg/acre, split into 4 applications at 2, 4, 6, and 8 weeks after transplanting. Switch to a potassium-rich fertilizer during fruiting. Foliar feed with calcium nitrate every 2 weeks from flowering to prevent blossom-end rot.',
      },
      {
        title: 'Disease & Pest Management',
        content:
          'Spray preventively for early and late blight every 7–10 days during rainy periods using a contact and systemic fungicide rotation. Monitor for Tuta absoluta (tomato leaf miner) — use pheromone traps for early detection and apply biopesticides like Bt. Remove and destroy any diseased plant material immediately. Practice crop rotation: do not plant tomatoes after potatoes, peppers, or eggplants.',
      },
      {
        title: 'Harvesting & Post-Harvest',
        content:
          'Harvest at the "breaker stage" (just turning color) for distant markets — fruits will ripen during transport. For local markets, harvest when fully ripe for best flavor. Pick every 3–4 days during peak season. Handle gently to avoid bruising. Grade by size and ripeness. Store at 12–15°C if cold storage is available.',
      },
    ],
  },
  {
    id: 'g-003',
    cropName: 'Beans',
    icon: '🫘',
    sections: [
      {
        title: 'Land Preparation',
        content:
          'Beans require well-drained soil with pH 6.0–7.0. Avoid waterlogged areas — beans are very sensitive to waterlogging. Prepare a fine, firm seedbed. Incorporate 1 ton of well-decomposed compost per acre during the last ploughing. Beans respond well to minimum tillage with retained crop residue.',
      },
      {
        title: 'Planting',
        content:
          'Plant at the onset of rains for best establishment. Spacing: 45cm between rows, 10cm within rows for bush varieties like Rosecoco. Plant 2 seeds per hole at 3–4cm depth. Thin to one plant per hole. Seed rate: 25–30kg per acre. For climbing varieties, increase row spacing to 60cm and provide stakes.',
      },
      {
        title: 'Fertilization',
        content:
          'Beans fix their own nitrogen through Rhizobium bacteria — avoid heavy nitrogen fertilizers as they suppress nodulation. Apply DAP at 50kg/acre at planting for phosphorus. Inoculate seeds with Rhizobium inoculant before planting for better nitrogen fixation. Foliar feed with calcium and boron at flowering to improve pod set and seed quality.',
      },
      {
        title: 'Weed Management',
        content:
          'Keep weed-free for the first 5 weeks — this is the critical period for beans. Shallow hand-weeding to avoid root damage (bean roots are shallow). Cultivate gently between rows. Pre-emergence herbicides can be used at planting if weed pressure is high.',
      },
      {
        title: 'Pest & Disease Control',
        content:
          'Watch for aphids (transmit Bean Common Mosaic Virus) and bean fly in the first 3 weeks. Apply neem-based insecticide if infestation is high. Scout for rust (orange pustules on leaves) — spray with sulfur-based fungicide at first sign. For angular leaf spot, apply copper-based fungicide preventively during cool, wet weather.',
      },
      {
        title: 'Harvesting & Storage',
        content:
          'For dry beans: harvest when 80% of pods have turned yellow to brown. Pull whole plants and sun-dry on tarpaulins for 3–5 days before threshing. Ensure beans are at 13% moisture before storage — test by biting: should be hard and crack. Store in airtight containers. For green beans (fresh market): harvest when pods are firm and seeds are just beginning to develop — every 2–3 days.',
      },
    ],
  },
  {
    id: 'g-004',
    cropName: 'Kale (Sukuma Wiki)',
    icon: '🥬',
    sections: [
      {
        title: 'Transplanting',
        content:
          'Transplant seedlings at 4–6 leaf stage (about 4–5 weeks after sowing). Harden seedlings for 3–5 days before transplanting. Spacing: 60cm between rows, 45cm between plants. Water immediately after transplanting and provide temporary shade if transplanting during hot weather.',
      },
      {
        title: 'Water Management',
        content:
          'Kale requires consistent moisture for tender, flavorful leaves. Water 2–3 times per week during dry periods. Mulch with straw or grass clippings to conserve soil moisture and suppress weeds. Avoid water stress — it causes tough, bitter leaves.',
      },
      {
        title: 'Fertilization',
        content:
          'Kale is a heavy nitrogen feeder. Apply well-decomposed manure at 10kg per square meter before planting. Top-dress with CAN at 100kg/acre, split into applications every 3–4 weeks during the growing season. Liquid organic fertilizer (manure tea) applied every 2 weeks produces excellent results.',
      },
      {
        title: 'Pest Management',
        content:
          'Watch for aphids (clustered on young leaves) — spray with soap solution or neem oil. Diamond-back moth caterpillars cause holes in leaves — use Bt (Bacillus thuringiensis) spray. Remove heavily infested leaves. Companion planting with onions or garlic helps repel pests.',
      },
      {
        title: 'Disease Control',
        content:
          'Black rot (yellow V-shaped lesions on leaf edges) is common in wet conditions — avoid overhead irrigation and practice crop rotation. Downy mildew appears as yellow spots with white fuzz underneath — improve air circulation and apply copper fungicide if severe.',
      },
      {
        title: 'Harvesting',
        content:
          'Begin harvesting 6–8 weeks after transplanting when plants have 8–10 mature leaves. Pick outer, mature leaves first — leave the central bud (growing point) intact for continuous production. Harvest every 7–10 days. A well-managed kale plant can produce for 6–12 months. Harvest early in the morning for best quality and shelf life.',
      },
    ],
  },
  {
    id: 'g-005',
    cropName: 'Sweet Potatoes',
    icon: '🍠',
    sections: [
      {
        title: 'Land Preparation',
        content:
          'Sweet potatoes prefer well-drained, sandy-loam soil with pH 5.5–6.5. Make ridges or mounds 30–40cm high. Ridge spacing: 90–100cm between ridges. Incorporate 2 tons of compost per acre. Avoid heavy clay soils and waterlogged areas — they cause misshapen roots and rot.',
      },
      {
        title: 'Planting',
        content:
          'Use healthy vine cuttings (25–30cm long) from virus-indexed mother plants. Plant vines at a 45° angle with 2–3 nodes buried in the soil. Spacing on ridges: 30cm between vines, 90–100cm between ridges. Plant at the onset of rains or irrigate after planting. Target: 14,000–16,000 cuttings per acre.',
      },
      {
        title: 'Fertilization',
        content:
          'Sweet potatoes require moderate fertility — excessive nitrogen produces lush vines but poor root development. Apply NPK 10:10:20 at 100kg/acre at planting (higher potassium for root development). Avoid manure from animals fed on sweet potato waste to prevent disease carryover.',
      },
      {
        title: 'Weed Management',
        content:
          'Keep weeds in check for the first 4–6 weeks until vines cover the ground. Hand-weed carefully to avoid damaging developing roots. Once the canopy closes, weeds are naturally suppressed. Mulch between ridges to reduce weeding frequency.',
      },
      {
        title: 'Pest & Disease Management',
        content:
          'Sweet potato weevil is the most damaging pest — use clean planting material, practice crop rotation (3–4 years), and ridge/hill to prevent soil cracks (weevils enter through cracks). Remove volunteer plants and crop debris. Virus diseases cause stunting and yellowing — always use virus-indexed planting material from certified sources like Yobra.',
      },
      {
        title: 'Harvesting & Curing',
        content:
          'Harvest 4–5 months after planting when leaves start yellowing. Cut vines first, then carefully dig roots using a fork to avoid damage. Cure roots for 7–10 days at 29–32°C and 85–90% humidity to heal wounds and improve sweetness. Store cured roots at 13–15°C. Do not wash roots before curing — brush off soil gently.',
      },
    ],
  },
];
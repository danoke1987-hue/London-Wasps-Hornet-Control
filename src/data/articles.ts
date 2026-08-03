/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Article {
  id: string;
  title: string;
  category: 'blog' | 'prevention' | 'emergency';
  summary: string;
  readTime: string;
  author: string;
  date: string;
  imageKey?: string;
  content: string[];
  keyTakeaways: string[];
  relatedServices: string[];
  relatedLocations: string[];
}

export const articlesData: Article[] = [
  {
    id: 'spot-queen-wasp-spring',
    title: 'How to Spot a Queen Wasp & Neutralise Spring Nests Early',
    category: 'blog',
    summary: 'Discover how to identify fertile queen wasps emerging from hibernation in March and April before a massive nest forms in your loft or garden.',
    readTime: '4 min read',
    author: 'Senior Exterminator Specialist',
    date: '2026-04-12',
    keyTakeaways: [
      'Queen wasps emerge from winter hibernation around April seeking wood fibre and sugar.',
      'A golf-ball-sized spring nest contains only the single queen and 20–30 eggs.',
      'Neutralising the queen in spring prevents a 5,000+ wasp swarm in August.'
    ],
    content: [
      'Every spring (typically between late March and early May), fertile Queen wasps (Vespula vulgaris) awaken from winter hibernation behind tree bark, inside loft insulation, or beneath garden sheds. A single queen is responsible for founding an entire colony that can grow to over 5,000 aggressive workers by late summer.',
      'In early spring, the queen is solitary. She spends her days gathering weathered wood fibres from garden fences, chewing them into a pulp with saliva to construct a small, walnut- to golf-ball-sized golf nest. She lays her first batch of 20 to 30 eggs inside this delicate paper envelope and personally feeds the hatching larvae until the first generation of female worker wasps matures.',
      'If you spot a unusually large wasp (up to 20mm in length) flying deliberately around roof fascia boards, shed eaves, or air bricks in April, she is actively prospecting for a nest location. Early intervention during this 3-week window is the easiest way to prevent a major summer infestation on your property.',
      'Professional exterminators use targeted dust formulations injected directly into early nest structures. Because the queen is present, destroying the primary nest at this stage guarantees total prevention for the remainder of the season.'
    ],
    relatedServices: ['wasp-nest-removal', 'residential-control'],
    relatedLocations: ['sw11', 'cr0', 'br1', 'tw9']
  },
  {
    id: 'why-wasps-aggressive-autumn',
    title: 'Why Wasps Become Extra Aggressive in Late Summer & Autumn',
    category: 'blog',
    summary: 'Understand the biological sugar shift that turns docile worker wasps into relentless, aggressive food scavengers in August and September.',
    readTime: '5 min read',
    author: 'Field Operations Controller',
    date: '2026-08-01',
    keyTakeaways: [
      'In early summer, worker wasps feed on sweet larval secretions inside the nest.',
      'When the queen stops laying eggs in August, the internal sugar supply cuts off.',
      'Unemployed workers starve and seek external sugar: fallen fruit, ice creams, and cider.'
    ],
    content: [
      'Many homeowners notice that wasps seem quiet and harmless in May and June, but suddenly become persistent, aggressive pests at outdoor dining tables and pub gardens in August and September. This is driven by a fascinating biological shift within the colony.',
      'During spring and early summer, worker wasps are busy collecting protein (caterpillars, flies, spiders) to feed the growing larvae inside the nest. In return for this meat, the larvae secrete a sweet, carb-rich droplet of honeydew that feeds the adult workers. This symbiotic relationship keeps workers satisfied inside the nest.',
      'However, by late August, the Queen wasp reaches the end of her egg-laying cycle and shifts to producing new reproductive queens and males. Once these new queens leave the nest to mate, the original queen stops producing larvae.',
      'Suddenly, thousands of worker wasps find themselves "unemployed" and cut off from their primary larval sugar source. Starving and frantic for carbohydrates, they fly out in search of fermented fruit, sugary drinks, jam, and human food. This makes late-summer nests particularly dangerous, requiring immediate professional eradication.'
    ],
    relatedServices: ['wasp-nest-removal', 'emergency-removal', 'commercial-control'],
    relatedLocations: ['w1', 'sw1', 'se1', 'kt1']
  },
  {
    id: 'can-wasps-chew-through-drywall',
    title: 'Can Wasps Chew Through Attic Drywall & Plasterboard?',
    category: 'blog',
    summary: 'Learn why wasps nest in lofts and how their powerful mandibles can scrape through plasterboard, entering bedrooms through light fixtures.',
    readTime: '4 min read',
    author: 'Structural Pest Inspector',
    date: '2026-06-18',
    keyTakeaways: [
      'Wasps use wood pulp to build nests and will scrape indoor plasterboard if space runs out.',
      'Dampness or moisture behind walls weakens drywall, accelerating wasp breakthroughs.',
      'Never attempt to tape over a hole or spray water, as wasps will swarm into the room.'
    ],
    content: [
      'One of the most alarming calls our emergency dispatch team receives is from homeowners who hear a persistent buzzing or scraping sound inside a bedroom ceiling, followed by wasps suddenly appearing through downlights or cracked plaster.',
      'Wasp nests inside lofts or cavity walls often expand to the size of a beach ball. As space tightens, worker wasps continually scrape away surrounding materials to expand their comb structure. If a nest abuts plasterboard or ceiling drywall, their powerful mandibles can gradually wear down the board until only a wafer-thin layer of paint remains.',
      'If you notice a damp-looking brown spot on your ceiling or hear rustling overhead, DO NOT poke it, spray standard aerosol into it, or attempt to seal it with duct tape. Aggressive wasps will panic and chew through the weakened drywall within minutes, releasing hundreds of angry wasps into your living room.',
      'Our BPCA-certified technicians use long-reach micro-lance injection systems to deliver high-potency insecticidal dust through tiny external entry points without disrupting ceiling structures.'
    ],
    relatedServices: ['emergency-removal', 'wasp-nest-removal', 'residential-control'],
    relatedLocations: ['en5', 'ha0', 'ub1', 'da1']
  },
  {
    id: 'wasp-nest-prevention-loft-sealing',
    title: 'Wasp Nest Prevention & Attic Sealing Master Checklist',
    category: 'prevention',
    summary: 'A comprehensive, step-by-step guide to pest-proofing your roof eaves, soffits, air bricks, and garden sheds before spring nesting season.',
    readTime: '6 min read',
    author: 'Preventive Safety Director',
    date: '2026-03-05',
    keyTakeaways: [
      'Install fine stainless steel mesh (1mm) over all exterior air bricks and soffit vents.',
      'Seal gaps around roof tiles, fascia boards, and chimney flashing with outdoor silicone sealant.',
      'Keep compost bins tightly covered and clear fallen apples from garden lawns in autumn.'
    ],
    content: [
      'Preventing wasps from founding a nest on your property is far easier and safer than removing a fully established colony. By taking proactive exclusion steps in late winter or early spring, you can effectively shield your home from seasonal infestations.',
      'Step 1: Inspect External Air Bricks & Soffit Vents. Wasps require an entry hole of only 5mm to gain access to warm, dry attic insulation. Installing 1mm stainless steel wire mesh over external air bricks prevents queens from entering while preserving ventilation.',
      'Step 2: Check Roof Fascia Boards & Gutters. Look for rotted timber, loose mortar beneath ridge tiles, or gaps around lead flashing. Fill small crevices with exterior grade silicone caulk or expanding foam with copper mesh.',
      'Step 3: Secure Sheds & Garages. Outbuildings with unsealed wooden doors or gaps in felt roofing are prime targets for spring queens. Inspect interior corners monthly between April and June.',
      'Step 4: Outdoor Food & Waste Management. Store household rubbish in sealed wheelie bins with tight-fitting lids. In late summer, pick up fallen fruit under garden apple or pear trees daily.'
    ],
    relatedServices: ['residential-control', 'wasp-nest-removal'],
    relatedLocations: ['sw19', 'tw9', 'sm1', 'me14']
  },
  {
    id: 'honeybee-vs-wasp-identification',
    title: 'Honeybee vs Common Wasp vs Hornet Identification Guide',
    category: 'prevention',
    summary: 'Learn the exact visual, nesting, and behavioral differences to quickly identify insects and determine whether eco-relocation or eradication is required.',
    readTime: '5 min read',
    author: 'Entomology & Conservation Advisor',
    date: '2026-05-20',
    keyTakeaways: [
      'Common Wasps have bright yellow and black stripes, smooth shiny bodies, and thin waists.',
      'Honeybees have golden-brown furry bodies, rounded abdomens, and duller coloration.',
      'European Hornets are substantially larger (up to 35mm) with distinct reddish-orange abdomens.'
    ],
    content: [
      'Accurately identifying the flying insects on your property is crucial for environmental safety and law compliance. While wasps and hornets are aggressive pests that require prompt eradication when nesting near humans, Honeybees and Bumblebees are protected pollinators.',
      'Visual Appearance comparison:',
      '• Common Wasp (Vespula vulgaris): Bright lemon-yellow and black stripes, narrow waist ("wasp waist"), hairless shiny body, long clear wings.',
      '• Honeybee (Apis mellifera): Smaller, fuzzy golden-brown thorax, dark brown bands on abdomen, short legs with pollen baskets.',
      '• European Hornet (Vespa crabro): Large (25–35mm), deep orange/reddish head and upper body, brown and yellow striped lower abdomen.',
      'Nesting Comparison:',
      '• Wasps build grey/tan paper nests made from chewed wood pulp in lofts, walls, or underground holes.',
      '• Honeybees construct golden wax combs inside tree hollows or chimneys and may form tight swarms on tree branches.',
      '• Hornets build large papery nests in hollow trees, attics, or high barn rafters.'
    ],
    relatedServices: ['wasp-nest-removal', 'hornet-control'],
    relatedLocations: ['br1', 'cr0', 'kt1', 'wd17']
  },
  {
    id: 'emergency-sting-anaphylaxis-protocol',
    title: 'Emergency Wasp Sting Response & First-Aid Protocol',
    category: 'emergency',
    summary: 'Crucial emergency medical steps for handling multiple wasp stings, recognizing anaphylactic shock symptoms, and securing immediate assistance.',
    readTime: '4 min read',
    author: 'First-Aid Medical Safety Lead',
    date: '2026-07-10',
    keyTakeaways: [
      'Unlike bees, wasps can sting multiple times without losing their stinger or dying.',
      'Signs of anaphylaxis include swelling of throat/tongue, difficulty breathing, dizziness, and hives.',
      'If severe allergic reaction signs appear, call 999 or 112 immediately for emergency paramedics.'
    ],
    content: [
      'Wasp stings are deeply painful due to the complex proteins and peptide toxins contained in their venom. For most people, a single sting causes localized pain, redness, and minor swelling that subsides within 24 to 48 hours.',
      'However, for individuals with bee or wasp venom hypersensitivity, a sting can trigger a life-threatening systemic allergic reaction known as anaphylaxis within minutes.',
      'Immediate First-Aid Steps for Normal Stings:',
      '1. Wash the sting site thoroughly with clean water and mild soap.',
      '2. Apply a cold compress or ice pack wrapped in a cloth for 10-15 minutes to reduce localized swelling.',
      '3. Take an over-the-counter oral antihistamine (e.g. cetirizine or loratadine) to suppress swelling.',
      '4. Apply hydrocortisone cream or calamine lotion to soothe itching.',
      'RED FLAG SIGNS — Call 999 Immediately:',
      '• Swelling of the lips, tongue, throat, or mouth.',
      '• Difficulty swallowing or tightness in the throat.',
      '• Shortness of breath, wheezing, or coughing.',
      '• Dizziness, rapid heart rate, or feeling faint.',
      '• Widespread rash, hives, or pale, clammy skin.'
    ],
    relatedServices: ['emergency-removal', 'wasp-nest-removal'],
    relatedLocations: ['w1', 'sw11', 'e1', 'n1']
  }
];

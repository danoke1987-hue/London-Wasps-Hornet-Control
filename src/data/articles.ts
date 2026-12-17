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
  relatedLocationPaths: string[];
}

export const articlesData: Article[] = [
  {
    id: 'spot-queen-wasp-spring',
    title: 'How to Spot a Queen Wasp & Handle Early Spring Nests',
    category: 'blog',
    summary:
      'Recognising overwintered queen wasps emerging between March and May helps prevent walnut-sized paper nests turning into 5,000-worker summer colonies in your loft or shed.',
    readTime: '4 min read',
    author: 'Wasp Nest Exterminators Editorial Desk',
    date: '2026-04-12',
    keyTakeaways: [
      'Queens wake between late March and May seeking dry weathered wood fibres and sheltered roof or shed cavities.',
      'A walnut- or golf-ball-sized early spring nest holds only the queen and her first 20–30 brood cells.',
      'Professional dust treatment of early nests stops late-summer swarm build-up in a single visit.',
    ],
    content: [
      'Every spring between late March and early May, fertilised queen wasps (Vespula vulgaris and Vespula germanica) leave winter shelter behind loose bark, inside loft insulation, or under shed eaves. One surviving queen founds an entire colony that can reach 3,000–6,000 workers by August.',
      'During those first few weeks, the queen works alone. She scrapes fine wood fibres from unpainted fences or garden benches, chewing them with saliva into grey or beige paper to build a walnut-sized envelope. Inside, she raises her first brood of sterile female workers.',
      'Spotting a noticeably large queen (up to 20mm long) hovering slowly under porch soffits, air bricks, or shed rafters in April is an early sign she is scouting a nest spot. Once her first generation of workers hatches in June, she stays permanently inside laying eggs while daughters enlarge the comb.',
      'Early nest treatment applies HSE/BPR-authorised professional insecticidal dust directly into the active entrance using extension lances, halting colony growth before summer heat arrives.',
    ],
    relatedServices: ['wasp-nest-removal', 'residential-control'],
    relatedLocationPaths: ['/zone/sw', '/location/croydon', '/location/bromley', '/location/richmond'],
  },
  {
    id: 'why-wasps-aggressive-autumn',
    title: 'Why Wasps Swarm Outdoor Food in Late Summer & Autumn',
    category: 'blog',
    summary:
      'Understand the seasonal colony diet shift that turns protein-hunting summer wasps into persistent sugar scavengers around patios and orchards during August and September.',
    readTime: '5 min read',
    author: 'Wasp Nest Exterminators Editorial Desk',
    date: '2026-08-01',
    keyTakeaways: [
      'In May–July, worker wasps hunt caterpillars and aphids to feed developing larvae, receiving sweet secretions inside the nest in return.',
      'Once new reproductive queens and drones emerge in late summer, larval sugar production ends.',
      'Adult workers scatter outdoors seeking fallen fruit, sugary drinks, and bakery glazes until autumn frosts arrive.',
    ],
    content: [
      'Homeowners often wonder why wasps barely bother outdoor tables in June yet persistently circle drinks and barbecues in late August and September. The change follows a straightforward shift inside the nest’s lifecycle.',
      'Throughout spring and mid-summer, foraging workers act as valuable garden predators—catching caterpillars, greenfly, and flies to feed hungry larvae inside the paper comb. In exchange, larvae produce a sweet sugary droplet that keeps adult workers fuelled.',
      'By August, the queen stops laying worker eggs and raises a final generation of new virgin queens and male drones. Once those reproductive wasps leave to mate, no young larvae remain in the comb to supply sugar.',
      'Cut off from their nest-based carbohydrate supply, redundant workers spend their remaining weeks scavenging fermenting fruit, cider, jam, and outdoor bins until cold autumn nights end the colony naturally. Old nests stay empty over winter and are never reused the following year.',
    ],
    relatedServices: ['wasp-nest-removal', 'commercial-control', 'emergency-removal'],
    relatedLocationPaths: ['/zone/w', '/zone/sw', '/zone/se', '/location/kingston'],
  },
  {
    id: 'can-wasps-chew-through-drywall',
    title: 'Can Wasps Chew Through Attic Plasterboard & Ceiling Lights?',
    category: 'blog',
    summary:
      'Learn why expanding loft or wall-cavity colonies sometimes scrape through bedroom plasterboard and why you must never seal or spray the indoor hole.',
    readTime: '4 min read',
    author: 'Wasp Nest Exterminators Editorial Desk',
    date: '2026-06-18',
    keyTakeaways: [
      'Wasps collect wood fibre with powerful mandibles and readily chew softened ceiling plasterboard when a loft nest runs short of room.',
      'Blocking an external roof gap or poking damp plasterboard patches often forces angry workers straight into bedrooms.',
      'Professional dust treatment at the external entrance stops colony activity within 24–48 hours without cutting ceilings.',
    ],
    content: [
      'Hearing faint scratching or dry paper-rustling above a bedroom ceiling is one of the clearest warnings of an expanding loft wasp nest. As worker numbers grow past several thousand in July and August, colonies steadily enlarge their paper outer wall.',
      'If a nest sits tightly between joists against ceiling plasterboard, or someone blocks an outside fascia gap with expanding foam, wasps look for extra space or an alternative exit. Their mandibles scrape right through cardboard backing and damp gypsum until single workers begin dropping through downlights or hairline ceiling cracks.',
      'Never poke the soft spot, tape over a spotlight gap, or fire retail fly spray through the ceiling rose—trapped, agitated wasps chew an exit hole wider within minutes.',
      'Instead, keep the internal door shut with lights off, leave the outdoor entry open, and arrange targeted insecticidal dust application into the outside flight entrance. Returning foragers carry dust inside and activity normally stops within 24–48 hours.',
    ],
    relatedServices: ['emergency-removal', 'wasp-nest-removal', 'residential-control'],
    relatedLocationPaths: ['/nest-location/loft', '/nest-location/wall-cavity', '/location/barnet', '/location/harrow'],
  },
  {
    id: 'wasp-nest-prevention-loft-sealing',
    title: 'Winter & Early-Spring Wasp Proofing Checklist for Homes',
    category: 'prevention',
    summary:
      'Practical autumn and winter maintenance steps—from air-brick mesh to fascia sealing—to reduce new queens entering your loft or cavity walls next spring.',
    readTime: '5 min read',
    author: 'Wasp Nest Exterminators Editorial Desk',
    date: '2026-03-05',
    keyTakeaways: [
      'Only carry out sealing and proofing between November and March when old nests are abandoned and empty.',
      'Fit 1mm stainless steel mesh over terracotta air bricks so ventilation continues while queens are excluded.',
      'Check mortar pointing under ridge tiles, lead dormer flashings, and shed roof felt before late March.',
    ],
    content: [
      'Because existing wasp colonies die off after autumn frosts and fertilised queens spend winter hibernating elsewhere before prospecting fresh sites in April, winter is the single safe window to wasp-proof a house.',
      '1. Fit stainless mesh to air bricks: Keep sub-floor airflow clear while covering open louvre terracotta bricks with fine corrosion-resistant mesh.',
      '2. Inspect fascias and bargeboards: Repair split timber joints, slipped soffit boards, and missing plastic bird-comb fillers under lowest-course roof tiles.',
      '3. Maintain shed and garage doors: Replace rotten shed apex felt and brush strips along timber door frames before March.',
      '4. Never block an active summer hole: Sealing an entry while workers are still flying forces wasps deeper indoors into cavity walls or ceilings.',
    ],
    relatedServices: ['residential-control', 'wasp-nest-removal'],
    relatedLocationPaths: ['/nest-location/roof-soffit', '/nest-location/wall-cavity', '/location/wimbledon', '/location/richmond'],
  },
  {
    id: 'honeybee-vs-wasp-identification',
    title: 'How to Tell Wasps, European Hornets, Asian Hornets & Bees Apart',
    category: 'prevention',
    summary:
      'Side-by-side visual guide to separating Common Wasps, European Hornets, non-native Asian Hornets (reportable via NNSS), Honeybees, and Tree Bumblebees.',
    readTime: '5 min read',
    author: 'Wasp Nest Exterminators Editorial Desk',
    date: '2026-05-20',
    keyTakeaways: [
      'Common & German Wasps have bright yellow-and-black shiny bands, hairless waists, and papery wood-pulp nests.',
      'Honeybees and bumblebees are not legally protected in the UK, yet they are vital pollinators that we never kill.',
      'Dark velvety Asian Hornets with bright yellow legs must be reported via the Asian Hornet Watch app or NNSS.',
    ],
    content: [
      'Correctly identifying the flying insect around your property avoids harming harmless garden pollinators and spots reportable invasive species promptly.',
      '• Common & German Wasps (Vespula vulgaris / germanica): 12–17mm, bright lemon-yellow and black stripes, shiny largely hairless body, pinched waist. Active April–October.',
      '• European Hornet (Vespa crabro): 25–35mm, chestnut reddish-brown head and thorax, amber-yellow striped lower abdomen, brown legs.',
      '• Asian Hornet (Vespa velutina): Invasive non-native predator — dark velvety black thorax/abdomen, single bright orange-yellow band near the tail, and bright yellow lower legs. Report sightings immediately via the Asian Hornet Watch app or NNSS.',
      '• Honeybee (Apis mellifera) & Bumblebees (Bombus spp.): Furry rounded bodies, amber-brown or white/orange-tailed bands. Neither honeybees nor common bumblebees are legally protected in the UK, yet we never destroy bees—honeybee swarms are referred to local BBKA swarm collectors and short-lived bumblebees (including Tree Bumblebees in bird boxes) are best left undisturbed.',
    ],
    relatedServices: ['wasp-nest-removal', 'hornet-control'],
    relatedLocationPaths: ['/pest/asian-hornet', '/pest/tree-bumblebee', '/pest/honeybee', '/pest/hornet'],
  },
  {
    id: 'emergency-sting-anaphylaxis-protocol',
    title: 'Wasp & Hornet Sting First Aid & Anaphylaxis Response',
    category: 'emergency',
    summary:
      'Practical NHS-aligned guidance on caring for normal local sting swelling versus recognising red-flag anaphylaxis symptoms and calling 999.',
    readTime: '4 min read',
    author: 'Wasp Nest Exterminators Safety Note',
    date: '2026-07-10',
    keyTakeaways: [
      'Wasps and hornets have smooth stingers and can sting repeatedly without dying.',
      'Standard local redness/swelling is cooled with a clean cold compress and soothing creams or pharmacist-advised antihistamines.',
      'Call 999 immediately for breathing difficulty, throat/tongue swelling, dizziness, fainting, or spreading hives.',
    ],
    content: [
      'Most wasp and hornet stings cause a sharp initial sting followed by an itchy, swollen red patch that settles within a couple of days. However, rapid first aid and knowing severe allergy signs matter whenever children or multiple stings are involved.',
      'Routine mild reaction care: Move calmly indoors away from the flight line, wash the skin with soap and water, apply an ice pack wrapped in a cloth for 10–15 minutes, elevate a stung limb, and ask a pharmacist about oral antihistamines or hydrocortisone cream.',
      'Emergency red flags — call 999 straight away: swelling of the lips, face, tongue, or throat; noisy breathing, wheezing, or trouble swallowing; dizziness, collapse, pale clammy skin, or a rapidly spreading hive rash. Help the casualty use their prescribed adrenaline auto-injector (such as EpiPen or Jext) if one is carried while waiting for paramedics.',
      'Read our full dedicated Sting First Aid guide page for complete step-by-step instructions.',
    ],
    relatedServices: ['emergency-removal', 'wasp-nest-removal'],
    relatedLocationPaths: ['/sting-first-aid', '/service/emergency-removal', '/pest/wasp', '/pest/hornet'],
  },
];

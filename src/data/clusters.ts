/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LocationClusterItem {
  id: string;
  name: string;
  slug: string; // matches /nest-location/:slug
  iconName: string;
  tagline: string;
  description: string;
  treatmentMethod: string;
  safetyWarnings: string[];
  riskLevel: 'High' | 'Medium' | 'Critical';
  commonSigns: string[];
  recommendedService: string;
  priceFrom: number;
  faqs: { question: string; answer: string }[];
}

export interface TopicalClusterPillar {
  pillarId: string;
  pillarTitle: string;
  description: string;
  clusters: LocationClusterItem[];
}

export const waspLocationsCluster: TopicalClusterPillar = {
  pillarId: 'wasp-nest-removal',
  pillarTitle: 'Wasp Nest Removal by Property Location',
  description:
    'Treatment protocols matched to where the colony has built its nest — from loft rafters and roof soffits to brick air vents, chimneys, and garden burrows.',
  clusters: [
    {
      id: 'loft',
      name: 'Loft & Attic Wasps',
      slug: 'loft',
      iconName: 'Home',
      tagline: 'Roof insulation, timber rafters & loft hatch nests',
      description:
        'Lofts and attics provide dry, sheltered warmth where queen wasps construct paper spheres ranging from golf-ball size in May to beach-ball size by August inside fibreglass insulation or hanging directly off roof timbers.',
      treatmentMethod:
        'Our technician enters the loft wearing full PPE (or treats the external roof-tile entry point from outside with telescopic lances) and applies HSE/BPR-authorised professional insecticidal dust into the nest entrance. Foragers spread the dust through the comb and activity normally stops within 24–48 hours.',
      safetyWarnings: [
        'Do not climb into an unlit loft without checking for hanging nests near the hatch.',
        'Never push or crush a nest sitting on plasterboard — wasps frequently chew straight into bedrooms below when panicked.',
        'Wait 48 hours after treatment before entering the attic for storage.',
      ],
      riskLevel: 'Critical',
      commonSigns: [
        'Soft scratching or buzzing noise above top-floor bedroom ceilings',
        'Stray wasps emerging around downlights, loft hatches, or ceiling roses',
        'Damp or discoloured patch where wasps have chewed damp plasterboard',
      ],
      recommendedService: 'residential-control',
      priceFrom: 95,
      faqs: [
        {
          question: 'Can wasps chew through a bedroom ceiling from the loft?',
          answer:
            'Yes. When space runs tight inside an attic or someone sprays/blocks an external gap, wasps scrape away ceiling plasterboard with their mandibles and often emerge through recessed spotlights.',
        },
        {
          question: 'Do you physically take down an empty loft nest?',
          answer:
            'Old nests are never reused. We normally leave the dry paper husk in place once activity ends, though once dead for 48+ hours we can bag and remove accessible attic nests on request for an additional fee.',
        },
        {
          question: 'How much does loft wasp nest treatment cost?',
          answer:
            'Standard loft treatment starts from £95 where access is straightforward via a loft hatch or external fascia lance.',
        },
      ],
    },
    {
      id: 'roof-soffit',
      name: 'Roof Eaves & Soffit Wasps',
      slug: 'roof-soffit',
      iconName: 'Building',
      tagline: 'Fascia boards, roof tiles & high guttering nests',
      description:
        'Across London’s Victorian terraces and 1930s semis, wasps exploit tiny 5mm gaps behind UPVC soffit vents, timber bargeboards, or slipped clay tiles to build concealed nests in the eaves.',
      treatmentMethod:
        'Using extendable carbon-fibre lances reaching up to 10 metres directly from ground level, we inject targeted professional-use insecticidal dust straight into the active flight gap without scaffolding or disturbing roof tiles.',
      safetyWarnings: [
        'Do not use a DIY extension ladder to spray retail foam at roof height — recoil from defending wasps causes serious ladder falls.',
        'Never pump expanding builder’s foam into the fascia gap; trapped wasps simply chew sideways into upper bedrooms.',
        'Keep upstairs windows closed for 2–3 hours post-treatment while returning wasps settle.',
      ],
      riskLevel: 'High',
      commonSigns: [
        'Steady stream of 15–40 wasps funneling into one exact spot under guttering',
        'Tiny paper fragments or chewed wood dust beneath fascia corners',
        'Wasps gathering near bathroom extractor vents or bedroom window frames',
      ],
      recommendedService: 'wasp-nest-removal',
      priceFrom: 95,
      faqs: [
        {
          question: 'Can you reach second- or third-storey roof eaves without scaffolding?',
          answer:
            'Yes, in most houses our 10m telescopic lances treat first- and second-floor eaves from the pavement or garden; a £40 high-reach surcharge applies where specialist roof-height access is needed.',
        },
        {
          question: 'Why did my garden centre foam spray not stop a soffit nest?',
          answer:
            'Surface sprays seal or soak only the outer lip of the fascia, leaving the actual paper comb several feet back inside the roof void untouched.',
        },
        {
          question: 'When can I seal the fascia gap permanently?',
          answer:
            'Wait at least 48–72 hours until zero flight activity remains, then seal the gap during autumn or winter with exterior sealant or 1mm stainless steel mesh.',
        },
      ],
    },
    {
      id: 'wall-cavity',
      name: 'Wall Cavity & Air Brick Wasps',
      slug: 'wall-cavity',
      iconName: 'Layers',
      tagline: 'Brickwork mortar gaps, weep holes & air bricks',
      description:
        'Modern cavity walls and older terraced brickwork contain warm dry voids behind external air bricks and open mortar joints where nests grow unseen until flight traffic surges outside windows or patio doors.',
      treatmentMethod:
        'We inject HSE/BPR-authorised insecticidal dust directly into the active air brick or mortar weep hole using a fine nozzle. Returning worker wasps brush past the powder and carry it inside to the unseen queen.',
      safetyWarnings: [
        'NEVER tape over, cement, or block an active air brick — blocked wasps push indoors behind kitchen units or skirting boards.',
        'First inspect closely from a safe distance in case solitary masonry bees (harmless, mud-plugging holes) are present rather than social wasps.',
        'Keep trickle vents closed in adjacent rooms for 2 hours after dusting.',
      ],
      riskLevel: 'High',
      commonSigns: [
        'Wasps entering and exiting one brickwork weep hole or terracotta air brick',
        'Audible rustling behind living-room plaster or kitchen extractor walls',
        'Sudden wasp sightings inside downstairs rooms with closed windows',
      ],
      recommendedService: 'residential-control',
      priceFrom: 95,
      faqs: [
        {
          question: 'Do you need to remove bricks to treat a cavity-wall wasp nest?',
          answer:
            'No. Because worker wasps constantly travel through the same external hole, applying insecticidal dust into the air brick reaches the unseen nest internally with zero brickwork damage.',
        },
        {
          question: 'Could insects using my brickwork mortar actually be masonry bees?',
          answer:
            'Yes — solitary red masonry bees nest singly in soft sandy mortar between April and June and are harmless pollinators that do not sting or build colonies. Our technician checks species before treating.',
        },
        {
          question: 'How long before the cavity wall goes silent?',
          answer:
            'Usually 24–48 hours. Once all activity stops, fitting 1mm stainless insect mesh over terracotta air bricks prevents new queens next spring.',
        },
      ],
    },
    {
      id: 'shed',
      name: 'Shed & Garage Wasps',
      slug: 'shed',
      iconName: 'Warehouse',
      tagline: 'Timber rafters, door lintels & tool storage nests',
      description:
        'Quiet garden sheds, workshops, and detached garages make prime nesting sites in April–June. Vibrations from opening heavy doors or starting lawnmowers immediately agitate hanging paper nests inside.',
      treatmentMethod:
        'Direct application of professional insecticidal dust into the nest entrance, combined where necessary with a targeted knockdown application if wasps are swarming inside an enclosed doorway.',
      safetyWarnings: [
        'Keep the shed or garage locked or clearly signed until 24–48 hours after treatment.',
        'Do not swat a hanging grey golf-ball nest in a doorway — even a small July nest can release hundreds of defenders.',
        'Avoid entering barefoot or without footwear while dying wasps drop onto the floor.',
      ],
      riskLevel: 'Medium',
      commonSigns: [
        'Visible papery grey sphere suspended from apex timbers or behind bike hooks',
        'Fresh pale scrape lines along bare shed cladding where queens harvest wood pulp',
        'Sudden buzzing rush as soon as the padlock latch moves',
      ],
      recommendedService: 'wasp-nest-removal',
      priceFrom: 95,
      faqs: [
        {
          question: 'When is it safe to take bikes or tools out of a treated shed?',
          answer:
            'Keep pets and children out for the first 2–3 hours; once flight activity subsides completely (usually 24 hours), sweep up any dead wasps and use the shed normally.',
        },
        {
          question: 'Can you treat a shed nest if I am out at work?',
          answer:
            'Yes — as long as there is unlocked side-gate and shed access and pets are indoors, we can complete treatment and send your written report.',
        },
        {
          question: 'Why do wasps chew pale stripes on my wooden shed and fence?',
          answer:
            'Worker wasps scrape dry sun-bleached timber with water and saliva to build the papery outer shell of the nest.',
        },
      ],
    },
    {
      id: 'garden-ground',
      name: 'Garden & Ground Wasps',
      slug: 'garden-ground',
      iconName: 'Trees',
      tagline: 'Lawn burrows, flower borders, compost heaps & rockeries',
      description:
        'German Wasps and Common Wasps frequently adopt old mouse holes, tree root hollows, and compost heaps underground. Hidden entrances mean gardeners often discover them only while mowing or strimming.',
      treatmentMethod:
        'Insecticidal dust is pumped straight down the soil tunnel opening under pressure so every entering worker tracks dust into the subterranean chamber without digging up lawns or shrubs.',
      safetyWarnings: [
        'Mark the burrow hole with a tall bamboo cane or overturned bucket from a safe angle so family members and pets do not tread on it.',
        'Do not flood the burrow with a garden hose or boiling water — soil channels divert water while angry workers pour out secondary exits.',
        'Pause lawnmowing within 5 metres until 48 hours after treatment.',
      ],
      riskLevel: 'High',
      commonSigns: [
        'Wasps flying vertically up out of short lawn grass or border bark mulch',
        'Bare excavated soil pellets pushed out around a 2–3cm round turf hole',
        'Concentrated hovering over compost bins or hedge roots',
      ],
      recommendedService: 'wasp-nest-removal',
      priceFrom: 95,
      faqs: [
        {
          question: 'How deep underground is a garden wasp nest?',
          answer:
            'Usually 15–45cm below the turf inside an expanded rodent burrow, which is why surface garden sprays fail to reach the comb.',
        },
        {
          question: 'Is the soil treatment safe around garden dogs and cats?',
          answer:
            'Yes, once pets are kept indoors during application and away from the entrance tunnel until treatment settles and activity ceases (we can place a temporary guard stone if helpful).',
        },
        {
          question: 'Could bees also nest in a lawn hole?',
          answer:
            'Yes — mining bees (April–May) and bumblebees use ground holes too. Our technician checks species before applying any treatment.',
        },
      ],
    },
    {
      id: 'tree',
      name: 'Tree & Hedge Wasps',
      slug: 'tree',
      iconName: 'Trees',
      tagline: 'Privet hedges, orchard boughs & hollow trunk nests',
      description:
        'Conifer hedges, privet borders, and mature orchard trees conceal aerial wasp nests and hollow-trunk hornet colonies close to washing lines, play areas, and public footpaths.',
      treatmentMethod:
        'For enclosed tree hollows or dense shrub nests, we deliver professional insecticidal dust deep into the flight entrance with telescopic lances; exposed aerial wasp nests in hedges can be treated safely once perimeter clearance is set.',
      safetyWarnings: [
        'Stop all hedge-trimming immediately if wasps rush out — vibrating petrol/electric shears trigger intense defensive stinging.',
        'Check first whether a quiet high tree-canopy hornet nest is native European Hornet or dark yellow-legged Asian Hornet (report Asian Hornet via NNSS).',
        'Do not hit hedge nests with rakes or garden canes.',
      ],
      riskLevel: 'High',
      commonSigns: [
        'Papery grey ball woven around hawthorn, leylandii, or privet twigs',
        'Constant flight traffic into a knot-hole on an old oak, ash, or fruit tree',
        'Defensive buzzing when pruning shrubs or picking late-summer apples',
      ],
      recommendedService: 'wasp-nest-removal',
      priceFrom: 95,
      faqs: [
        {
          question: 'Should a hedge nest be trimmed out right after treatment?',
          answer:
            'Wait 48 hours until all activity ceases so no returning stragglers linger around the foliage, then prune cleanly around the inactive paper shell.',
        },
        {
          question: 'What if the nest in my tree turns out to be European Hornets?',
          answer:
            'If a European Hornet colony is high up away from paths and gardens, it may be safest left until autumn frosts; where near seating or doorways, we offer specialist hornet treatment from £160.',
        },
        {
          question: 'Are nests in conifer hedges ever left by the birds?',
          answer:
            'No — bird nests are twigs and moss, whereas wasp nests are smooth swirled grey paper with a single underside entry hole.',
        },
      ],
    },
    {
      id: 'chimney',
      name: 'Chimney & Flue Wasps',
      slug: 'chimney',
      iconName: 'Flame',
      tagline: 'Fireplace flues, uncapped chimney pots & lead flashing',
      description:
        'Uncapped chimneys and disused bedroom fireplaces in Victorian and Edwardian houses attract wasps, hornets, and swarming honeybees alike. Wasps nesting inside brick flues often drop straight into living-room grates.',
      treatmentMethod:
        'Depending on species confirmation (wasps vs honeybees — we never kill honeybees), chimney wasp nests are treated from the flue opening or via long-reach external access using non-flammable insecticidal dust.',
      safetyWarnings: [
        'NEVER light a fire to "smoke out" a chimney nest — smoke drives thousands of angry wasps down into the living room and can ignite dry nest paper.',
        'Do not tape fireplace vents shut until the species has been checked and treated.',
        'Check whether golden-brown fuzzy bees (honeybees) are entering rather than wasps — honeybee swarms require a chimney/beekeeper assessment, not spray.',
      ],
      riskLevel: 'Critical',
      commonSigns: [
        'Wasps dropping down open grates or around stove register plates indoors',
        'Deep acoustic humming inside sealed-off upstairs bedroom chimney breasts',
        'Steady flight traffic around rooftop terracotta chimney pots',
      ],
      recommendedService: 'emergency-removal',
      priceFrom: 95,
      faqs: [
        {
          question: 'Can I light a newspaper fire in the grate to clear chimney wasps?',
          answer:
            'Definitely not. Heat and smoke drive the colony straight down the flue into your living room and risk a chimney fire if old soot or paper comb ignites.',
        },
        {
          question: 'What if honeybees have moved into my chimney pot instead of wasps?',
          answer:
            'We do not treat honeybees. A specialist chimney bee removal contractor or local beekeeper can advise on non-destructive extraction and bird/bee cowl fitting.',
        },
        {
          question: 'How do I stop future nests inside an unused chimney?',
          answer:
            'Once confirmed empty in autumn, fit a breathable terracotta rain-and-bird cowl with fine wire mesh over the chimney pot.',
        },
      ],
    },
  ],
};

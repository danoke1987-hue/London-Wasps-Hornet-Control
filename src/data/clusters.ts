/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LocationClusterItem {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  tagline: string;
  description: string;
  treatmentMethod: string;
  riskLevel: 'High' | 'Medium' | 'Critical';
  commonSigns: string[];
  recommendedService: string;
  faqsCount: number;
}

export interface TopicalClusterPillar {
  pillarId: string;
  pillarTitle: string;
  description: string;
  clusters: LocationClusterItem[];
}

export const waspLocationsCluster: TopicalClusterPillar = {
  pillarId: 'wasp-nest-removal',
  pillarTitle: 'Wasp Nest Removal Topical Clusters',
  description: 'Surgical treatment protocols tailored specifically to where the nest is constructed on your property.',
  clusters: [
    {
      id: 'loft-wasps',
      name: 'Loft & Attic Nests',
      slug: 'loft-wasps',
      iconName: 'Home',
      tagline: 'Roof insulation & joist nests',
      description: 'Attics provide warm, dark, sheltered environments where queen wasps build massive paper structures hidden inside fiberglass rolls, timber rafters, or loft hatches.',
      treatmentMethod: 'High-pressure micro-lance insecticidal dust injection applied into insulation gaps or ceiling hatch perimeters without disturbing ceiling plasterboard.',
      riskLevel: 'Critical',
      commonSigns: [
        'Persistent scratching or buzzing sound above bedroom ceilings',
        'Wasps crawling around loft light fixtures or loft hatch seams',
        'Damp brown spots on top-floor plasterboard ceiling panels'
      ],
      recommendedService: 'residential-control',
      faqsCount: 12
    },
    {
      id: 'roof-soffit-wasps',
      name: 'Roof Eaves & Soffit Nests',
      slug: 'roof-soffit-wasps',
      iconName: 'Building',
      tagline: 'Fascia boards, tiles & gutter nests',
      description: 'Wasps exploit tiny 5mm gaps beneath roof tiles, fascia cladding, or soffit vents, using the roof void as a protected fortress.',
      treatmentMethod: '10-meter telescopic carbon-fibre lances reach high roof edges directly from ground level, injecting micro-encapsulated synthetic pyrethroids.',
      riskLevel: 'High',
      commonSigns: [
        'Steady stream of 20–50 wasps entering a single gap under roof tiles per minute',
        'Wasps clustering along rain gutters or timber bargeboards',
        'Paper nest fragments falling into driveway or flower beds below'
      ],
      recommendedService: 'wasp-nest-removal',
      faqsCount: 15
    },
    {
      id: 'wall-cavity-wasps',
      name: 'Cavity Wall Nests',
      slug: 'wall-cavity-wasps',
      iconName: 'Layers',
      tagline: 'Air bricks & mortar gap entry',
      description: 'Nests built deep inside double-brick cavity insulation walls are completely invisible from the outside, utilizing air bricks as flight highways.',
      treatmentMethod: 'Precision aerosol dust injection into active external air brick vents. Returning foraging workers carry active powder directly into the hidden queen.',
      riskLevel: 'High',
      commonSigns: [
        'Wasps entering and leaving an air brick or weep hole on exterior walls',
        'Scrape sounds inside interior living room or kitchen wall voids',
        'Occasional stray wasps appearing inside near window sills'
      ],
      recommendedService: 'residential-control',
      faqsCount: 10
    },
    {
      id: 'shed-outbuilding-wasps',
      name: 'Shed & Garage Nests',
      slug: 'shed-outbuilding-wasps',
      iconName: 'Warehouse',
      tagline: 'Timber rafters & tool storage nests',
      description: 'Outbuildings left undisturbed during spring become prime targets for queen wasps constructing paper spheres on exposed timber joists or lawnmowers.',
      treatmentMethod: 'Direct knock-down aerosol fogging combined with residual contact dust spraying, ensuring shed spaces are 100% safe to re-enter within 2 hours.',
      riskLevel: 'Medium',
      commonSigns: [
        'Visible grey paper ball hanging from shed roof apex or shelving',
        'Sudden defensive swarm behavior when opening garage or shed doors',
        'Chewed wooden surfaces on garden furniture or fence panels'
      ],
      recommendedService: 'wasp-nest-removal',
      faqsCount: 8
    },
    {
      id: 'chimney-flue-wasps',
      name: 'Chimney & Flue Nests',
      slug: 'chimney-flue-wasps',
      iconName: 'Flame',
      tagline: 'Fireplace flues & chimney pot nests',
      description: 'Chimneys offer draft-proof vertical shafts where wasps construct nests attached to brick flues, often falling down fireplaces if untreated.',
      treatmentMethod: 'Top-down telescopic lance application from chimney pot height or sealed fireplace flue injection using non-combustible insecticidal powder.',
      riskLevel: 'Critical',
      commonSigns: [
        'Wasps falling down open fireplaces or wood-burning stove pipes into living rooms',
        'Loud humming resonance echoing inside chimney breast walls',
        'Wasps hovering around top chimney pots or lead flashing'
      ],
      recommendedService: 'emergency-removal',
      faqsCount: 9
    },
    {
      id: 'tree-garden-wasps',
      name: 'Tree & Garden Nests',
      slug: 'tree-garden-wasps',
      iconName: 'Trees',
      tagline: 'Hedge bushes, tree hollows & lawn burrows',
      description: 'German wasps frequently nest underground in old rodent burrows or inside dense garden hedges, posing extreme risks to gardeners and pets.',
      treatmentMethod: 'Ground-burrow injection pump and safety capping, or direct high-reach foliage spray for aerial tree branch nests.',
      riskLevel: 'High',
      commonSigns: [
        'Wasps flying out of holes in lawn grass or flower beds when lawnmower passes',
        'Defensive wasp attacks when trimming garden conifer hedges',
        'Large hanging paper sphere concealed in orchard or oak tree branches'
      ],
      recommendedService: 'wasp-nest-removal',
      faqsCount: 11
    }
  ]
};

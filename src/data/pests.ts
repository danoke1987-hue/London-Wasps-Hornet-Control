/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PestInfo } from '../types';

export interface ExtendedPestInfo extends PestInfo {
  seasonality: string;
  nestDescription: string;
  diyWarning: string;
  legalNote?: string;
  reportingUrl?: string;
  reportingLabel?: string;
  keyDifferences: { feature: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const pestsData: ExtendedPestInfo[] = [
  {
    id: 'wasp',
    name: 'Common Wasp',
    scientificName: 'Vespula vulgaris',
    description:
      'The most frequent stinging insect nesting in UK lofts, roof soffits, air bricks, and garden sheds. Bright yellow and black markings with a pinched waist and smooth, mostly hairless abdomen.',
    dangerLevel: 'High',
    appearance:
      '12–17mm workers with bright yellow and black bands, black anchor-shaped mark on the yellow face shield, shiny largely hairless body, and straight trailing legs in flight.',
    behavior:
      'Active April to October. Colonies peak in July–September (often 3,000–6,000 workers). Foragers become persistent around sweet food and drink in late summer once the queen stops laying larvae.',
    actionRequired:
      'Keep children and pets clear of the flight path and never block the entrance. Professional treatment applies HSE/BPR-authorised insecticidal dust directly into the entry point.',
    treatmentType:
      'Targeted application of professional-use insecticidal dust (permethrin- or cypermethrin-based) into the nest entrance using extendable carbon-fibre lances. Activity usually stops within 24–48 hours.',
    colorClass: 'amber',
    seasonality: 'Active April to October; abandoned naturally after the first hard frosts.',
    nestDescription:
      'Beige/tan papery envelope spun from chewed weathered wood (fences, shed timber) mixed with saliva, built in dark sheltered voids.',
    diyWarning:
      'Hardware-store foam sprays rarely reach behind brickwork or deep roof eaves and often provoke stinging swarms or drive wasps inwards through plasterboard.',
    keyDifferences: [
      { feature: 'Face marking', detail: 'Vertical black anchor mark down the yellow clypeus' },
      { feature: 'Nest colour', detail: 'Light beige or tan from decayed wood fibres' },
      { feature: 'Typical sites', detail: 'Loft rafters, fascia gaps, cavity walls, garden sheds' },
      { feature: 'Reuse', detail: 'Never reused the following spring; new queens build fresh nests' },
    ],
    faqs: [
      {
        question: 'How long does it take for a Common Wasp nest treatment to work?',
        answer:
          'Most nest activity drops noticeably within 2–3 hours as returning foragers carry the insecticidal dust into the comb, and colony activity usually stops completely within 24–48 hours.',
      },
      {
        question: 'Should I block the gap where wasps are going in?',
        answer:
          'No. Blocking an active entrance traps wasps inside the wall cavity or roof void, often causing them to chew through bedroom plasterboard or spotlights looking for an exit.',
      },
      {
        question: 'Do wasps reuse an old nest next year?',
        answer:
          'No. Common Wasp colonies die out by late autumn, only fertilised queens hibernate away from the nest, and old paper nests are not reused the next spring.',
      },
    ],
  },
  {
    id: 'german-wasp',
    name: 'German Wasp',
    scientificName: 'Vespula germanica',
    description:
      'Closely related to the Common Wasp and just as common across London gardens, parks, and cavity walls, with a strong preference for underground burrows as well as roof voids.',
    dangerLevel: 'High',
    appearance:
      'Slightly broader than the Common Wasp with three tiny black dots across its yellow face instead of an anchor line, and bright lemon-yellow/black markings.',
    behavior:
      'Frequently nests in old rodent holes in lawns, flower beds, compost heaps, and rockeries, making lawnmowers and strimmers a common trigger for sudden stings.',
    actionRequired:
      'Mark underground flight holes safely from a distance so nobody steps or mows near the burrow, and arrange targeted powder injection down the tunnel.',
    treatmentType:
      'Direct injection of HSE/BPR-authorised insecticidal dust into the underground burrow or wall weep-hole using precision lance tips, without digging out the soil.',
    colorClass: 'amber',
    seasonality: 'April to late October; occasionally persists slightly longer in mild London autumns.',
    nestDescription:
      'Cool grey paper comb constructed from sound, undecayed wood fibres, hidden underground in banks/lawns or inside masonry cavities.',
    diyWarning:
      'Pouring boiling water or petrol into ground nests is dangerous, ineffective against angled tunnels, and risks immediate defensive stings.',
    keyDifferences: [
      { feature: 'Face marking', detail: 'Three distinct small black dots on the yellow face' },
      { feature: 'Nest colour', detail: 'Grey paper made from sound timber' },
      { feature: 'Typical sites', detail: 'Underground soil burrows, lawn banks, air bricks, lofts' },
      { feature: 'Colony peak', detail: 'Can reach 5,000+ workers by August–September' },
    ],
    faqs: [
      {
        question: 'Why are German Wasps flying out of a hole in my lawn?',
        answer:
          'German Wasps frequently adopt disused mouse or vole burrows underground, hollowing out the soil chamber as the colony grows throughout summer.',
      },
      {
        question: 'Does the technician dig up the garden to treat a ground nest?',
        answer:
          'No. Insecticidal dust is injected straight into the tunnel entrance so returning wasps carry it into the chamber underground without disturbing turf or flower beds.',
      },
      {
        question: 'Is a German Wasp sting different from a Common Wasp sting?',
        answer:
          'The venom and multiple-sting capability are practically identical; treatment pricing (from £95) and 24–48 hour clearance times are the same.',
      },
    ],
  },
  {
    id: 'hornet',
    name: 'European Hornet',
    scientificName: 'Vespa crabro',
    description:
      'The UK’s largest native social wasp, measuring up to 35mm. Recognisable by its deep rust-red thorax, yellow-striped lower abdomen, and loud low-pitched drone.',
    dangerLevel: 'Critical',
    appearance:
      '25–35mm long; chestnut/reddish-brown head and thorax, amber-yellow abdomen with dark brown teardrop bands — lighter and redder overall than the darker Asian Hornet.',
    behavior:
      'Generally less aggressive away from the nest than wasps, yet defends the colony fiercely within 2–3 metres and continues flying well after dusk around outdoor porch lights.',
    actionRequired:
      'Keep well clear of the flight path, switch off bright exterior lights near open windows, and book a specialist hornet visit (from £160) with full-thickness PPE.',
    treatmentType:
      'Protective heavy-grade hornet suit treatment applying HSE/BPR-authorised insecticidal dust/formulation directly into the hollow tree, attic rafter, or chimney entrance.',
    colorClass: 'red',
    seasonality: 'Queens emerge April–May; workers active into October/early November.',
    nestDescription:
      'Large coarse brown papery columns built in hollow trees, quiet barn rafters, chimney pots, and undisturbed lofts.',
    diyWarning:
      'Hornet stings inject larger venom volumes and pierce ordinary clothing; never tackle an overhead or enclosed hornet nest with retail sprays.',
    keyDifferences: [
      { feature: 'Body size', detail: 'Very large (workers 20–25mm, queens up to 35mm)' },
      { feature: 'Thorax colour', detail: 'Chestnut-reddish brown (not velvety black like Asian Hornet)' },
      { feature: 'Legs', detail: 'Dark reddish-brown legs rather than bright yellow feet' },
      { feature: 'Night flight', detail: 'Often flies at dusk and attracts to lit windows' },
    ],
    faqs: [
      {
        question: 'How can I tell a European Hornet from an Asian Hornet?',
        answer:
          'A native European Hornet has a reddish-brown thorax, mostly yellow abdomen, and brown legs. An Asian Hornet is slightly smaller, looks almost black overall with a single bright yellow/orange band near the tail, and has bright yellow legs.',
      },
      {
        question: 'Why does hornet nest treatment start at £160 instead of £95?',
        answer:
          'Hornet colonies require reinforced puncture-resistant PPE, specialist high-reach equipment, and extra containment time around larger active defenders.',
      },
      {
        question: 'Should a quiet European Hornet nest high up in a remote woodland tree be removed?',
        answer:
          'If a nest is well away from paths, gardens, and living areas, leaving native European Hornets alone until autumn frosts is often sensible; treatment is best focused where nests create a sting risk around homes, schools, or gardens.',
      },
    ],
  },
  {
    id: 'asian-hornet',
    name: 'Asian Hornet (Yellow-legged Hornet)',
    scientificName: 'Vespa velutina',
    description:
      'A non-native invasive predator of honeybees and native insects detected increasingly across Kent, Surrey borders, and southern England. Sightings in the UK must be reported to authorities.',
    dangerLevel: 'Critical',
    appearance:
      'Slightly smaller than a European Hornet (workers ~20–25mm). Very dark velvety black/brown thorax and abdomen, bright yellow legs ("yellow-legged hornet"), and a single wide yellow-orange band on the fourth abdominal segment.',
    behavior:
      'Often seen "hawking" (hovering) directly outside honeybee hives in late summer. Builds early primary nests low down in sheds, brambles, or porch eaves before moving to massive secondary nests high in tree canopies.',
    actionRequired:
      'STATUTORY UK REPORTING: Do NOT attempt to disturb, trap, or treat the nest yourself. Take a clear photo from a safe distance if safe to do so and report immediately via the Asian Hornet Watch app or the UK Non-Native Species Secretariat (NNSS) online form.',
    treatmentType:
      'Official DEFRA / National Bee Unit (APHA) response. Private pest controllers and homeowners should report suspected sightings immediately so authorised inspectors can verify and manage eradication.',
    colorClass: 'red',
    legalNote:
      'Invasive non-native species in Great Britain. Suspect nests and individuals must be reported promptly to NNSS / APHA.',
    reportingUrl: 'https://www.nonnativespecies.org/non-native-species/risk-analysis/asian-hornet',
    reportingLabel: 'Report via NNSS / Asian Hornet Watch',
    seasonality: 'Primary nests from April–June; high tree-top secondary nests peak July–October.',
    nestDescription:
      'Small rugby-ball primary nests in sheltered porches or bushes; huge pear-shaped secondary nests (up to 60cm+) high in leafy tree canopies with a side entrance.',
    diyWarning:
      'Never shake branches, spray retail cans, or block an Asian Hornet nest — secondary nests hold thousands of aggressive defenders that swarm rapidly.',
    keyDifferences: [
      { feature: 'Overall colour', detail: 'Dark velvety black/brown thorax and upper abdomen' },
      { feature: 'Abdomen band', detail: 'One distinct orange-yellow band on segment 4 + orange face' },
      { feature: 'Legs', detail: 'Distinctive bright yellow lower legs (hence Yellow-legged Hornet)' },
      { feature: 'Size vs Wasp', detail: 'Noticeably larger than a Common Wasp, slightly smaller than European Hornet' },
    ],
    faqs: [
      {
        question: 'Where do I report a suspected Asian Hornet sighting in London or Kent?',
        answer:
          'Report immediately using the free Asian Hornet Watch smartphone app (iOS/Android) or via the official UK Non-Native Species Secretariat (NNSS) alert page, attaching a clear photograph if safe.',
      },
      {
        question: 'Do Wasp Nest Exterminators spray Asian Hornet nests privately?',
        answer:
          'No — suspected Asian Hornet sightings should always be reported straight to DEFRA/APHA National Bee Unit inspectors first so official containment and genetic tracking protocols are followed.',
      },
      {
        question: 'Are most summer "giant hornet" reports actually European Hornets?',
        answer:
          'Yes, native European Hornets or Giant Woodwasps are frequently mistaken for Asian Hornets. Checking for bright yellow leg tips and a dark black thorax helps tell them apart before reporting.',
      },
    ],
  },
  {
    id: 'honeybee',
    name: 'Honeybee',
    scientificName: 'Apis mellifera',
    description:
      'Essential garden and agricultural pollinators. Golden-brown, slightly furry thorax, rounded waist, and vertical wax combs. We do not kill honeybees.',
    dangerLevel: 'Low',
    appearance:
      '12–15mm, golden-amber to dark brown bands, fuzzy golden thorax, duller colour than bright lemon wasps, and visible pollen baskets on rear legs.',
    behavior:
      'Docile unless pressed or a nest cavity is disturbed. Swarming clusters hanging on fence posts or tree branches in May–July usually stay 24–72 hours while scouts locate a dry tree hollow or chimney.',
    actionRequired:
      'NO CHEMICAL TREATMENT: Honeybees are not legally protected in the UK, though they are vital pollinators we refuse to destroy. Contact a local BBKA registered swarm collector to rehome accessible swarms.',
    treatmentType:
      'Zero insecticide used. Accessible outdoor swarms are referred free of charge to local British Beekeepers Association (BBKA) volunteer swarm collectors.',
    colorClass: 'yellow',
    legalNote:
      'Note on UK law: Honeybees are not a legally protected species in the UK, but professional pest controllers and the BBKA follow conservation best practice and avoid destroying colonies.',
    reportingUrl: 'https://www.bbka.org.uk/find-a-local-swarm-collector',
    reportingLabel: 'Find a Local BBKA Swarm Collector',
    seasonality: 'Swarming peaks May–July; perennial colonies stay active indoors year-round.',
    nestDescription:
      'Hanging golden wax combs built inside hollow trees, unused chimneys, or deep soffit/wall cavities.',
    diyWarning:
      'Never seal a chimney or wall cavity housing honeybees — trapped honey stores ferment, melt through plasterboard ceilings, and attract wax moths and wasps.',
    keyDifferences: [
      { feature: 'Body hair', detail: 'Furry golden-brown thorax vs shiny hairless wasp' },
      { feature: 'Sting', detail: 'Barbed stinger used only once; worker dies after stinging' },
      { feature: 'Diet', detail: 'Nectar and pollen from flowers; ignores picnic meat/beer' },
      { feature: 'Swarming', detail: 'Forms football-sized living clusters in spring/early summer' },
    ],
    faqs: [
      {
        question: 'Is it illegal to kill honeybees in the UK?',
        answer:
          'Contrary to a common myth, honeybees are not legally protected under UK wildlife legislation. However, because they are vital pollinators and honey stores damage masonry if sprayed inside walls, responsible pest controllers do not destroy them and refer swarms to BBKA swarm collectors instead.',
      },
      {
        question: 'What does a swarm collector charge for an accessible honeybee swarm?',
        answer:
          'Volunteer BBKA swarm collectors normally collect low, accessible swarms hanging on bushes or fences for free or a small mileage contribution. Deep chimney or wall-cavity extractions require specialist building access.',
      },
      {
        question: 'Will a honeybee swarm on my garden bush move on by itself?',
        answer:
          'Usually yes within 1–3 days once scout bees choose a permanent hollow, though calling a local BBKA collector prevents them moving into a neighbour’s chimney.',
      },
    ],
  },
  {
    id: 'bumblebee',
    name: 'Bumblebee',
    scientificName: 'Bombus spp.',
    description:
      'Round, furry, gentle native bees (including Buff-tailed, Red-tailed, and Garden Bumblebees) that form small single-season colonies underground, under sheds, or in compost bins.',
    dangerLevel: 'Low',
    appearance:
      'Plump, very hairy bodies (15–22mm) with thick black and yellow or orange bands and a clear white, buff, or red tail tip.',
    behavior:
      'Very gentle and rarely sting unless physically squeezed or stepped on. Colonies rarely exceed 100–250 bees and die out naturally by late summer.',
    actionRequired:
      'Best left completely undisturbed. Bumblebee nests cause no structural damage and disappear on their own within a few weeks.',
    treatmentType:
      'Advisory only — no chemical treatment used. Colonies finish their natural lifecycle by late summer.',
    colorClass: 'orange',
    legalNote:
      'Common UK bumblebee species are not legally protected under UK law, but they are declining key pollinators that pest controllers leave undisturbed wherever possible.',
    seasonality: 'March to August; colonies conclude naturally after producing new queens.',
    nestDescription:
      'Small messy cluster of thimble-sized wax cells tucked inside moss, dry grass under decking, or old mouse holes.',
    diyWarning:
      'Spraying bumblebee nests harms valuable pollinators needlessly and is unnecessary because nests do not grow to wasp proportions or chew plasterboard.',
    keyDifferences: [
      { feature: 'Shape', detail: 'Broad, round, heavily furred vs narrow-waisted wasp' },
      { feature: 'Colony size', detail: 'Small (typically 50–250 bees vs 5,000+ wasps)' },
      { feature: 'Damage risk', detail: 'Zero structural or timber chewing damage' },
      { feature: 'Duration', detail: 'Short-lived; usually finishes by August' },
    ],
    faqs: [
      {
        question: 'Are bumblebees legally protected in the UK?',
        answer:
          'No — common UK bumblebees are not legally protected under UK statute, though a couple of rare species enjoy conservation priority. Because bumblebees are docile pollinators with tiny single-season nests, we always advise leaving them alone.',
      },
      {
        question: 'Will bumblebees damage loft insulation or roof timber?',
        answer:
          'No. Bumblebees never chew wood or plasterboard and simply use existing dry cavities for a single short summer.',
      },
      {
        question: 'Why are bumblebees buzzing near a bird box or shed floor?',
        answer:
          'They often reuse abandoned mouse bedding or dry moss under timber decking; they disappear naturally within 8–12 weeks.',
      },
    ],
  },
  {
    id: 'tree-bumblebee',
    name: 'Tree Bumblebee',
    scientificName: 'Bombus hypnorum',
    description:
      'A natural coloniser across London and the South East with a distinctive ginger thorax, black abdomen, and bright white tail — frequently nesting in bird boxes, soffits, and loft eaves.',
    dangerLevel: 'Low',
    appearance:
      'Medium-sized, very fuzzy bee with three clear colour blocks: ginger-brown thorax, jet-black waist band, and a crisp white tail tip.',
    behavior:
      'Workers sometimes hover around the bird box or soffit entrance in "swarm-like" mating dances in May and June — these are harmless drone males waiting for new queens, not an aggressive attack.',
    actionRequired:
      'Leave undisturbed. Colonies are very short-lived (often finishing by late July) and abandoned once new queens leave.',
    treatmentType:
      'Advisory only — no treatment required. Clean out the empty bird box in autumn/winter ready for next spring’s birds.',
    colorClass: 'orange',
    legalNote:
      'Like other common UK bumblebees, Tree Bumblebees are not legally protected in the UK, yet need no treatment as they finish their colony cycle quickly.',
    seasonality: 'Peaks May to July; usually gone completely by August.',
    nestDescription:
      'Tucked inside wooden garden bird boxes, roof eaves, or fascia gaps lined with bird feathers and dry moss.',
    diyWarning:
      'The cloud of hovering bees outside a bird box in June looks alarming like wasps, yet consists mostly of stingless male drones — avoid knocking the box down.',
    keyDifferences: [
      { feature: 'Colour pattern', detail: 'Ginger thorax + black middle + bright white tail' },
      { feature: 'Favourite site', detail: 'Wooden garden bird boxes and high soffit gaps' },
      { feature: 'Hovering cloud', detail: 'Harmless drone males waiting outside in May–June' },
      { feature: 'Lifespan', detail: 'Shortest cycle — normally over by late July' },
    ],
    faqs: [
      {
        question: 'I have bees flying in and out of my garden bird box — are they wasps or Tree Bumblebees?',
        answer:
          'Look for a fuzzy ginger-brown back and a crisp white tail: Tree Bumblebees (Bombus hypnorum) love wooden bird boxes in London gardens. Their cycle lasts only 6–8 weeks and ends naturally by late summer.',
      },
      {
        question: 'Why are dozens of Tree Bumblebees hovering outside the soffit?',
        answer:
          'Those are male drones searching for emerging young queens. Males cannot sting at all and disperse once mating finishes.',
      },
      {
        question: 'Should I remove a Tree Bumblebee nest above a doorway?',
        answer:
          'Unless there is an exceptional medical risk right by an open bedroom window, leaving it alone for a few weeks until late July avoids pointless destruction and lets the empty box be cleared safely in winter.',
      },
    ],
  },
];

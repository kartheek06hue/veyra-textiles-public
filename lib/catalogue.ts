export const categories = [
  { id: 'cotton', name: 'Cotton', description: 'Airy staples and crisp, everyday weaves.', image: 'cotton-poplin' },
  { id: 'polyester', name: 'Polyester', description: 'Fluid sheers, sheen and surface texture.', image: 'polyester-satin' },
  { id: 'viscose-rayon', name: 'Viscose & Rayon', description: 'Soft-hand fabrics with a natural fall.', image: 'rayon-challis' },
  { id: 'blends', name: 'Blended Fabrics', description: 'Familiar fibers with added versatility.', image: 'cotton-linen-blend' },
] as const;

export type Category = (typeof categories)[number]['id'];

export type Fabric = {
  slug: string;
  name: string;
  category: Category;
  composition: string;
  gsm: number;
  width: number;
  moq: number;
  finish: string;
  colors: readonly string[];
  applications: readonly string[];
  description: string;
  alt: string;
};

export const fabrics: readonly Fabric[] = [
  {
    slug: 'cotton-poplin', name: 'Cotton Poplin', category: 'cotton',
    composition: '100% cotton', gsm: 120, width: 147, moq: 300, finish: 'Smooth, matte',
    colors: ['Forest', 'Chalk', 'Pale blue'], applications: ['Shirting', 'Uniforms', 'Structured dresses'],
    description: 'A closely woven cotton with a crisp hand and an even face. The fine crosswise rib gives tailored garments clean lines while keeping the fabric light.',
    alt: 'Folded forest-green cotton with a fine, even surface',
  },
  {
    slug: 'cotton-twill', name: 'Cotton Twill', category: 'cotton',
    composition: '100% cotton', gsm: 235, width: 150, moq: 400, finish: 'Soft-brushed',
    colors: ['Camel', 'Ink', 'Olive'], applications: ['Chinos', 'Work shirts', 'Light jackets'],
    description: 'A midweight cotton with a distinct diagonal rib. It holds a seam well and has enough body for structured separates.',
    alt: 'Camel cotton twill with diagonal ribs across the folds',
  },
  {
    slug: 'cotton-voile', name: 'Cotton Voile', category: 'cotton',
    composition: '100% cotton', gsm: 72, width: 140, moq: 300, finish: 'Soft, semi-sheer',
    colors: ['Ivory', 'Mist blue', 'Sand'], applications: ['Summer dresses', 'Light linings', 'Scarves'],
    description: 'An open, fine cotton weave with a lightly translucent finish and soft movement. Layer it for coverage or use it where an airy hand is desired.',
    alt: 'Fine ivory cotton voile in translucent folds',
  },
  {
    slug: 'polyester-georgette', name: 'Polyester Georgette', category: 'polyester',
    composition: '100% polyester', gsm: 78, width: 150, moq: 400, finish: 'Pebbled sheer',
    colors: ['Burgundy', 'Onyx', 'Petal'], applications: ['Dress overlays', 'Blouses', 'Scarves'],
    description: 'A lightweight, sheer georgette with a softly pebbled surface. It gathers into gentle folds for layered pieces and sleeves.',
    alt: 'Smoky burgundy georgette gathered in fine folds',
  },
  {
    slug: 'polyester-satin', name: 'Polyester Satin', category: 'polyester',
    composition: '100% polyester', gsm: 142, width: 150, moq: 400, finish: 'Lustrous face',
    colors: ['Champagne', 'Pearl', 'Midnight'], applications: ['Occasionwear', 'Linings', 'Accessories'],
    description: 'A supple satin with a smooth face that catches directional light. The fabric falls easily into bias-cut shapes and straight linings.',
    alt: 'Champagne satin reflecting light along its smooth folds',
  },
  {
    slug: 'polyester-crepe', name: 'Polyester Crepe', category: 'polyester',
    composition: '100% polyester', gsm: 165, width: 148, moq: 450, finish: 'Dry, granular',
    colors: ['Charcoal', 'Plum', 'Navy'], applications: ['Trousers', 'Blouses', 'Soft tailoring'],
    description: 'A midweight crepe with a dry hand and softly grained surface. Its drape works well for relaxed tailoring and garments that need easy movement.',
    alt: 'Charcoal crepe with a softly grained surface',
  },
  {
    slug: 'rayon-challis', name: 'Rayon Challis', category: 'viscose-rayon',
    composition: '100% rayon', gsm: 114, width: 145, moq: 300, finish: 'Soft, matte',
    colors: ['Rust', 'Juniper', 'Cream'], applications: ['Skirts', 'Relaxed shirts', 'Dresses'],
    description: 'A lightweight plain weave with a cool hand and soft fall. It gathers without much bulk, suiting softly shaped silhouettes.',
    alt: 'Rust rayon challis softly folded to show its drape',
  },
  {
    slug: 'viscose-twill', name: 'Viscose Twill', category: 'viscose-rayon',
    composition: '100% viscose', gsm: 176, width: 145, moq: 350, finish: 'Soft sateen touch',
    colors: ['Navy', 'Mushroom', 'Graphite'], applications: ['Wide-leg trousers', 'Dresses', 'Overshirts'],
    description: 'A diagonal viscose weave with a fluid fall and subtle luster. It has more body than a lightweight rayon plain weave.',
    alt: 'Navy viscose twill with fine diagonal texture',
  },
  {
    slug: 'slub-rayon', name: 'Slub Rayon', category: 'viscose-rayon',
    composition: '100% rayon', gsm: 130, width: 142, moq: 350, finish: 'Textured, washed hand',
    colors: ['Dusty rose', 'Putty', 'Slate'], applications: ['Resort separates', 'Tunics', 'Relaxed dresses'],
    description: 'Uneven yarn thickness gives this rayon a softly textured face. The irregularity adds depth to solid colors while retaining a relaxed drape.',
    alt: 'Dusty rose rayon with fine irregular yarns along the folds',
  },
  {
    slug: 'cotton-linen-blend', name: 'Cotton Linen Blend', category: 'blends',
    composition: '55% cotton, 45% linen', gsm: 180, width: 145, moq: 400, finish: 'Washed texture',
    colors: ['Oatmeal', 'Stone', 'Clay'], applications: ['Resort shirts', 'Day dresses', 'Relaxed trousers'],
    description: 'A lightly structured blend with linen texture and a comfortable cotton hand. Its visible weave adds character to simple silhouettes.',
    alt: 'Oatmeal cotton-linen blend with visible woven yarns',
  },
  {
    slug: 'polycotton-blend', name: 'Polycotton Blend', category: 'blends',
    composition: '65% polyester, 35% cotton', gsm: 135, width: 150, moq: 500, finish: 'Smooth, matte',
    colors: ['Sage', 'White', 'Steel'], applications: ['Uniforms', 'Workwear shirts', 'Aprons'],
    description: 'An even plain weave with a balanced hand and light structure. A practical starting point for repeatable, everyday garments.',
    alt: 'Sage polycotton fabric folded to show its even weave',
  },
  {
    slug: 'linen-viscose-blend', name: 'Linen Viscose Blend', category: 'blends',
    composition: '30% linen, 70% viscose', gsm: 155, width: 145, moq: 400, finish: 'Soft, slubbed',
    colors: ['Moss', 'Flax', 'Indigo'], applications: ['Draped trousers', 'Blouses', 'Midi dresses'],
    description: 'Linen gives the surface a dry texture while viscose lends movement. Consider it for garments that need a visible weave and a fluid silhouette.',
    alt: 'Moss linen-viscose fabric with soft, textured folds',
  },
];

export function categoryName(category: Category) {
  return categories.find((item) => item.id === category)!.name;
}

export function findFabric(slug: string | null) {
  return fabrics.find((fabric) => fabric.slug === slug);
}

export function validateCatalogue() {
  const slugs = new Set<string>();
  const count = new Map(categories.map(({ id }) => [id, 0]));
  for (const fabric of fabrics) {
    const text = [fabric.name, fabric.composition, fabric.finish, fabric.description, fabric.alt, ...fabric.colors, ...fabric.applications];
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fabric.slug) || slugs.has(fabric.slug) ||
        !count.has(fabric.category) || text.some((field) => !field.trim()) ||
        !fabric.colors.length || !fabric.applications.length ||
        [fabric.gsm, fabric.width, fabric.moq].some((value) => !Number.isSafeInteger(value) || value <= 0) ||
        fabric.gsm > 1200 || fabric.width > 350) {
      throw new Error(`Invalid catalogue entry: ${fabric.slug}`);
    }
    slugs.add(fabric.slug);
    count.set(fabric.category, count.get(fabric.category)! + 1);
  }
  if ([...count.values()].some((total) => total !== 3)) {
    throw new Error('The demo catalogue requires three fabrics in each category.');
  }
}

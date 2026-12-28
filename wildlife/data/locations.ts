export type FieldLocation = {
  slug: string;
  name: string;
  region: string;
  image: string;
  overview: string;
  elevation: string;
  climate: string;
  season: string;
  species: string[];
  fieldNote: string;
};

export const locations: FieldLocation[] = [
  { slug: 'western-ghats', name: 'Western Ghats Rainforests', region: 'Karnataka · Kerala · Tamil Nadu', image: '/images/forest-bird.jpg', overview: 'A chain of wet evergreen forest, shola grassland, and steep river valleys shaped by the monsoon.', elevation: 'Sea level to 2,695 m', climate: 'Heavy southwest monsoon; humid through much of the year.', season: 'November–April for clearer forest access; monsoon work requires local permits and careful trail planning.', species: ['Lion-tailed macaque', 'Malabar giant squirrel', 'Great hornbill', 'Nilgiri tahr'], fieldNote: 'Sound travels farther than sight here. Keep the trail quiet and wait for the canopy to open.' },
  { slug: 'kabini-bandipur', name: 'Kabini & Bandipur', region: 'Karnataka · Nilgiri Biosphere Reserve', image: '/images/elephants-river.jpg', overview: 'Dry deciduous woodland, teak forest, riverine edges, and the seasonal Kabini backwaters.', elevation: '700–1,450 m', climate: 'Warm, with a pronounced dry season and monsoon rains.', season: 'January–May for open forest and water-edge activity; access follows reserve schedules.', species: ['Asian elephant', 'Bengal tiger', 'Leopard', 'Dhole', 'Gaur'], fieldNote: 'The backwater edge changes each season. Stay on established tracks and give crossings room.' },
  { slug: 'kaziranga', name: 'Kaziranga Floodplains', region: 'Assam · Brahmaputra valley', image: '/images/elephant-dusk.jpg', overview: 'Alluvial grassland, wetlands, and riverine forest shaped by annual Brahmaputra flooding.', elevation: '40–80 m', climate: 'Humid subtropical with heavy monsoon rainfall and seasonal floods.', season: 'November–April; park sections may close during the flood period.', species: ['Greater one-horned rhinoceros', 'Asian elephant', 'Wild water buffalo', 'Bengal florican'], fieldNote: 'Floodplain light changes quickly. Keep to authorized routes and follow local ranger guidance.' },
  { slug: 'ranthambore', name: 'Ranthambore Dry Deciduous', region: 'Rajasthan · Aravalli–Vindhya junction', image: '/images/tiger-road.jpg', overview: 'Dry deciduous forest, rocky ridges, seasonal lakes, and old fort walls meet across a protected landscape.', elevation: '200–500 m', climate: 'Hot, dry summers; cooler winters; monsoon rains are seasonal.', season: 'October–June, subject to zone schedules and closures.', species: ['Bengal tiger', 'Leopard', 'Sloth bear', 'Sambar deer', 'Marsh crocodile'], fieldNote: 'A sighting is not a reason to crowd. Leave space for animals to continue along their route.' },
  { slug: 'high-himalaya', name: 'High-Altitude Himalayas', region: 'Ladakh · Himachal Pradesh · Uttarakhand', image: '/images/forest-bird.jpg', overview: 'Alpine meadows, high cold desert, and subalpine forest create sharply different habitats across elevation.', elevation: '1,500–5,500 m', climate: 'Cold, thin air with strong sun and abrupt weather changes.', season: 'May–September for many high passes; exact access varies by region.', species: ['Snow leopard', 'Himalayan monal', 'Blue sheep', 'Himalayan wolf'], fieldNote: 'Altitude and weather set the working pace. Local guides and low-impact travel are essential.' },
];

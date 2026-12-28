export type SpeciesGroup = 'Big Cats' | 'Avian' | 'Megafauna' | 'Reptiles & Amphibians' | 'Habitats';

export type GalleryPhoto = {
  id: string;
  title: string;
  species: string;
  group: SpeciesGroup;
  region: string;
  location: string;
  image: string;
  alt: string;
  orientation: 'portrait' | 'landscape' | 'panoramic';
  note: string;
  camera: string;
  lens: string;
  exposure: string;
  iso: number;
  gps: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  { id: 'tiger-road', title: 'The road at first light', species: 'Bengal tiger · Panthera tigris', group: 'Big Cats', region: 'Kabini & Bandipur', location: 'Nagarahole, Karnataka', image: '/images/tiger-road.jpg', alt: 'Bengal tiger walking down a shaded forest track', orientation: 'panoramic', note: 'A quiet crossing on a forest track. The vehicle remained still until the tiger left the road.', camera: 'Canon EOS R5', lens: 'RF 400mm F2.8 L IS USM', exposure: '1/800s · f/4', iso: 1600, gps: '12°08′N 76°21′E' },
  { id: 'river-herd', title: 'Waterline', species: 'Asian elephant · Elephas maximus', group: 'Megafauna', region: 'Kabini & Bandipur', location: 'Kabini backwaters, Karnataka', image: '/images/elephants-river.jpg', alt: 'Asian elephants moving beside a green riverbank', orientation: 'landscape', note: 'A family group entered the shallows as the afternoon heat eased.', camera: 'Canon EOS R5', lens: 'RF 100–500mm F4.5–7.1 L IS USM', exposure: '1/1000s · f/5.6', iso: 800, gps: '11°58′N 76°20′E' },
  { id: 'ghat-bird', title: 'Rain among the branches', species: 'Resplendent quetzal · Pharomachrus sp.', group: 'Avian', region: 'Western Ghats Rainforests', location: 'Western Ghats, Karnataka', image: '/images/forest-bird.jpg', alt: 'Bright green and red bird perched on a mossy rainforest branch', orientation: 'portrait', note: 'A brief break in the rain brought this bird into a small opening in the canopy.', camera: 'Canon EOS R5', lens: 'RF 600mm F4 L IS USM', exposure: '1/500s · f/4', iso: 2000, gps: '13°26′N 75°13′E' },
  { id: 'forest-elephants', title: 'Between the teak', species: 'Asian elephant · Elephas maximus', group: 'Megafauna', region: 'Kabini & Bandipur', location: 'Bandipur, Karnataka', image: '/images/elephant-forest.jpg', alt: 'Two elephants standing among forest trees', orientation: 'landscape', note: 'The group paused under a canopy of teak before moving deeper into cover.', camera: 'Canon EOS R5', lens: 'RF 100–500mm F4.5–7.1 L IS USM', exposure: '1/640s · f/5.6', iso: 1250, gps: '11°40′N 76°37′E' },
  { id: 'dusk-elephant', title: 'Last light in the sal', species: 'Asian elephant · Elephas maximus', group: 'Megafauna', region: 'Kaziranga Floodplains', location: 'Eastern India', image: '/images/elephant-dusk.jpg', alt: 'Elephant appearing through deep green forest shade', orientation: 'portrait', note: 'A distant silhouette held in deep shade at the forest edge.', camera: 'Canon EOS R5', lens: 'RF 400mm F2.8 L IS USM', exposure: '1/400s · f/2.8', iso: 3200, gps: '26°34′N 93°10′E' },
  { id: 'dry-forest', title: 'The woodland floor', species: 'Deciduous forest habitat', group: 'Habitats', region: 'Ranthambore Dry Deciduous', location: 'Rajasthan, India', image: '/images/tiger-road.jpg', alt: 'A forest track edged by dry grass and tree cover', orientation: 'panoramic', note: 'A habitat frame from the dry-season transect, made from the public track.', camera: 'Canon EOS R5', lens: 'RF 24–70mm F2.8 L IS USM', exposure: '1/250s · f/8', iso: 400, gps: '26°01′N 76°30′E' },
];

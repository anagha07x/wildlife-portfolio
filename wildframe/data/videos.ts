export type FilmCategory = 'Short Documentaries' | 'Field Notes & BTS' | 'Behavioral Clips';

export type FieldFilm = {
  id: string;
  title: string;
  category: FilmCategory;
  duration: string;
  location: string;
  poster: string;
  note: string;
  source?: string;
};

export const filmCategories: FilmCategory[] = ['Short Documentaries', 'Field Notes & BTS', 'Behavioral Clips'];

export const films: FieldFilm[] = [
  { id: 'crossing-before-noon', title: 'A crossing before noon', category: 'Short Documentaries', duration: '02:18', location: 'Kabini backwaters', poster: '/images/elephants-river.jpg', note: 'A family group approaches the water in its own time. Filmed from an established public track without blocking the route.' },
  { id: 'rain-listening', title: 'Listening for rain', category: 'Field Notes & BTS', duration: '01:42', location: 'Western Ghats', poster: '/images/forest-bird.jpg', note: 'A field note on working quietly beneath a wet canopy, and why a dry bag matters more than a fast lens.' },
  { id: 'tiger-track', title: 'The track belongs to the tiger', category: 'Behavioral Clips', duration: '00:48', location: 'Nagarahole', poster: '/images/tiger-road.jpg', note: 'The vehicle stayed in place while the tiger crossed. No engine restart until the animal had moved away.' },
  { id: 'forest-elephants', title: 'Between the teak', category: 'Behavioral Clips', duration: '01:06', location: 'Bandipur', poster: '/images/elephant-forest.jpg', note: 'A family group pauses and listens before continuing into the trees.' },
];

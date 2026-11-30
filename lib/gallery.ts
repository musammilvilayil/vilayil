export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  title: { en: string; ml: string };
  tag: { en: string; ml: string };
  alt: string;
};

const tags = {
  entrance: { en: 'Entrance', ml: 'കവാടം' },
  pathway: { en: 'Pathway', ml: 'നടപ്പാത' },
  lawn: { en: 'Lawn & landscape', ml: 'പുൽത്തകിടി' },
  terrace: { en: 'Terrace & balcony', ml: 'ടെറസ്, ബാൽക്കണി' },
  planting: { en: 'Planting', ml: 'ചെടികൾ' },
  home: { en: 'Home garden', ml: 'വീട്ടുമുറ്റം' },
};

/** Illustrative stock photography (Pexels / Unsplash). These are not Vilayil Gardens projects. */
export const galleryImages: GalleryImage[] = [
  { src: '/images/garden/kerala-home-garden-path.jpg', width: 1600, height: 1200, title: { en: 'Garden path to a Kerala home', ml: 'കേരള വീട്ടിലേക്കുള്ള നടപ്പാത' }, tag: tags.home, alt: 'Stone path through a green lawn leading to a traditional Kerala house with a tiled roof' },
  { src: '/images/garden/flowering-arch-entrance.jpg', width: 1067, height: 1600, title: { en: 'Flowering entrance arch', ml: 'പൂക്കളുള്ള പ്രവേശന കമാനം' }, tag: tags.entrance, alt: 'Garden entrance under an arch covered in red flowering creepers' },
  { src: '/images/garden/tropical-pathway-crotons.jpg', width: 1600, height: 1200, title: { en: 'Winding path with foliage plants', ml: 'ഇലച്ചെടികൾക്കിടയിലെ വളഞ്ഞ നടപ്പാത' }, tag: tags.pathway, alt: 'Curving stone path lined with red and green foliage plants under tropical trees' },
  { src: '/images/garden/rooftop-garden-seating.jpg', width: 1200, height: 1600, title: { en: 'Rooftop garden with seating', ml: 'ഇരിപ്പിടമുള്ള ടെറസ് ഗാർഡൻ' }, tag: tags.terrace, alt: 'Rooftop garden with small trees, green planters and a table with chairs' },
  { src: '/images/garden/arched-garden-entrance.jpg', width: 1600, height: 1078, title: { en: 'Arched garden entrance', ml: 'കമാനമുള്ള ഗാർഡൻ കവാടം' }, tag: tags.entrance, alt: 'Terracotta archway framing a paved path between neat green hedges' },
  { src: '/images/garden/stone-path-flowers.jpg', width: 1280, height: 1600, title: { en: 'Stone steps through flowering shrubs', ml: 'പൂച്ചെടികൾക്കിടയിലൂടെ കല്ലുപടികൾ' }, tag: tags.pathway, alt: 'Stone steps winding through flowering shrubs and potted plants' },
  { src: '/images/garden/kerala-house-lawn.jpg', width: 1200, height: 1600, title: { en: 'Lawn in front of a tiled-roof home', ml: 'ഓടിട്ട വീടിന് മുന്നിലെ പുൽത്തകിടി' }, tag: tags.home, alt: 'Green lawn in front of a white house with a red tiled roof and palm trees' },
  { src: '/images/garden/hanging-pots-balcony.jpg', width: 1600, height: 1061, title: { en: 'Hanging pots on a balcony rail', ml: 'ബാൽക്കണിയിലെ തൂക്കുചട്ടികൾ' }, tag: tags.terrace, alt: 'Hanging pots with herbs and flowering plants on a balcony railing' },
  { src: '/images/garden/tropical-garden-steps.jpg', width: 1600, height: 1066, title: { en: 'Landscaped lawn and steps', ml: 'ലാൻഡ്‌സ്‌കേപ്പ് ചെയ്ത പുൽത്തകിടിയും പടികളും' }, tag: tags.lawn, alt: 'Wide landscaped lawn with stone steps, planting beds and palm trees' },
  { src: '/images/garden/garden-path-steps.jpg', width: 1067, height: 1600, title: { en: 'Garden steps under the trees', ml: 'മരത്തണലിലെ ഗാർഡൻ പടികൾ' }, tag: tags.pathway, alt: 'Narrow garden steps climbing between dense tropical plants and trees' },
  { src: '/images/garden/wooden-gate-garden.jpg', width: 1600, height: 1066, title: { en: 'Wooden gate and hedge', ml: 'മരഗേറ്റും വേലിച്ചെടികളും' }, tag: tags.entrance, alt: 'Dark wooden garden gate set into a tall green hedge' },
  { src: '/images/garden/bougainvillea-roof.jpg', width: 1280, height: 1600, title: { en: 'Bougainvillea over a roofline', ml: 'മേൽക്കൂരയ്ക്ക് മുകളിലെ ബോഗൻവില്ല' }, tag: tags.planting, alt: 'Magenta bougainvillea spilling over a roof against a blue sky' },
  { src: '/images/garden/wooden-bridge-garden.jpg', width: 1600, height: 900, title: { en: 'Wooden bridge in a green garden', ml: 'പച്ചപ്പിലെ മരപ്പാലം' }, tag: tags.lawn, alt: 'Small wooden footbridge over water in a shaded green garden' },
  { src: '/images/garden/tropical-villa-lawn.jpg', width: 1600, height: 1067, title: { en: 'Palms and lawn around a home', ml: 'വീടിന് ചുറ്റും പാമുകളും പുൽത്തകിടിയും' }, tag: tags.home, alt: 'Coconut palms and green planting around a two-storey house' },
  { src: '/images/garden/lush-jungle.jpg', width: 1600, height: 1066, title: { en: 'Layered tropical foliage', ml: 'ഇടതൂർന്ന ട്രോപ്പിക്കൽ ഇലച്ചെടികൾ' }, tag: tags.planting, alt: 'Dense layers of large tropical leaves in soft light' },
];

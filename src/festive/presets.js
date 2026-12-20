/**
 * Festival presets. Each one is purely additive: nothing here applies unless
 * the admin enables the festival theme (Settings → festival) and today is
 * inside its date window. To add a festival: add an entry here, a matching
 * `[data-festival="<key>"]` block in styles/festive.css, art in festive/art.jsx,
 * the key in the backend's settingValidators `preset` enum, and the same entry
 * in the admin's FestivalTheme page.
 *
 *  particles  ambient layer: 'embers' rise, 'snow' and 'confetti' fall
 *  garland    decoration hung under the header: marigold | holly | stars | bunting
 *  fireworks  burst colours; an empty list means the preset has no fireworks
 *  supports   which admin effect switches make sense for this festival
 *  copy       default banner text, used while the admin hasn't written their own
 */
const ALL = { banner: true, garland: true, lights: true, fireworks: true, palette: true };

export const FESTIVAL_PRESETS = {
  diwali: {
    key: 'diwali',
    label: 'Diwali',
    particles: 'embers',
    garland: 'marigold',
    rope: '#2f7d32',
    lights: ['#ffb000', '#ff8c00', '#ffa62b', '#ffc93c'],
    fireworks: ['#ffd166', '#ff7b00', '#ff4d6d', '#f9c74f', '#ffffff', '#c77dff'],
    supports: ALL,
    copy: {
      greeting: 'Happy Diwali',
      headline: 'Light up the festival with something sweet',
      sub: 'Festive cakes, gifting boxes and mithai-inspired bakes — baked fresh and delivered across the city.',
      cta: 'Shop Diwali treats',
    },
  },
  christmas: {
    key: 'christmas',
    label: 'Christmas',
    particles: 'snow',
    garland: 'holly',
    rope: '#1b5e20',
    lights: ['#ffffff', '#d6e8ff', '#bcd7f5'],
    fireworks: [],
    supports: { ...ALL, fireworks: false },
    copy: {
      greeting: 'Merry Christmas',
      headline: 'Bake the season bright',
      sub: 'Plum cakes, red velvet and festive gift boxes — baked fresh and delivered before the big day.',
      cta: 'Shop Christmas cakes',
    },
  },
  newyear: {
    key: 'newyear',
    label: 'New Year',
    particles: 'confetti',
    garland: 'stars',
    rope: '#c9a227',
    lights: ['#f4b740', '#fde68a', '#fb7185', '#a78bfa', '#38bdf8'],
    fireworks: ['#ffd166', '#ffffff', '#a78bfa', '#fb7185', '#38bdf8', '#f9c74f'],
    supports: ALL,
    copy: {
      greeting: 'Happy New Year',
      headline: 'Start the year with something sweet',
      sub: 'Midnight-party cakes and celebration boxes — baked fresh and delivered across the city.',
      cta: 'Shop celebration cakes',
    },
  },
  republic: {
    key: 'republic',
    label: 'Republic Day (26 Jan)',
    particles: 'confetti',
    garland: 'bunting',
    rope: '#6b7280',
    lights: ['#ff9933', '#138808', '#1e3a8a', '#ffb066'],
    fireworks: ['#ff9933', '#ffffff', '#138808', '#1e3a8a', '#ffb066'],
    supports: ALL,
    copy: {
      greeting: 'Happy Republic Day',
      headline: 'Celebrate 26 January with a slice of tricolour',
      sub: 'Tricolour cakes and celebration boxes — baked fresh and delivered across the city.',
      cta: 'Shop tricolour treats',
    },
  },
};

// Particles per 1000px of viewport width, by admin-chosen intensity.
export const INTENSITY = {
  subtle: { lights: 10, burstEvery: [9000, 14000] },
  medium: { lights: 18, burstEvery: [5500, 9000] },
  festive: { lights: 28, burstEvery: [3000, 5500] },
};

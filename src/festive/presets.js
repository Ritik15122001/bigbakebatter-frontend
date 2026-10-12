/**
 * Festival presets. Each one is purely additive: nothing here applies unless
 * the admin enables the festival theme (Settings → festival) and today is
 * inside its date window. To add a festival, add an entry here, a matching
 * `[data-festival="<key>"]` block in styles/festive.css, and allow the key in
 * the backend's settingValidators `preset` enum.
 */
export const FESTIVAL_PRESETS = {
  diwali: {
    key: 'diwali',
    label: 'Diwali',
    // Particle colours for the floating diya lights and fireworks.
    lights: ['#ffb000', '#ff8c00', '#ffa62b', '#ffc93c'],
    fireworks: ['#ffd166', '#ff7b00', '#ff4d6d', '#f9c74f', '#ffffff', '#c77dff'],
  },
};

// Particles per 1000px of viewport width, by admin-chosen intensity.
export const INTENSITY = {
  subtle: { lights: 10, burstEvery: [9000, 14000] },
  medium: { lights: 18, burstEvery: [5500, 9000] },
  festive: { lights: 28, burstEvery: [3000, 5500] },
};

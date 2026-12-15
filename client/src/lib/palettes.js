/**
 * Fabric palettes for the illustrated product artwork.
 * Each product stores a palette id; change these values to re-tint the artwork.
 */
export const PALETTES = {
  emerald: {
    name: 'Emerald',
    from: '#245A4A',
    to: '#08211B',
    accent: '#D8B77A',
    ink: '#F4EDE1',
  },
  ivory: {
    name: 'Ivory',
    from: '#EFE3CC',
    to: '#C7B393',
    accent: '#7C5E33',
    ink: '#2C2418',
  },
  wine: {
    name: 'Wine',
    from: '#65222F',
    to: '#250A10',
    accent: '#DDB878',
    ink: '#F6E9DA',
  },
  rose: {
    name: 'Rose',
    from: '#C98B7A',
    to: '#8A554A',
    accent: '#F4DFC8',
    ink: '#2E1712',
  },
  midnight: {
    name: 'Midnight',
    from: '#243447',
    to: '#080F18',
    accent: '#C9AB6E',
    ink: '#EEF1F4',
  },
  sand: {
    name: 'Sand',
    from: '#CDB692',
    to: '#8D7250',
    accent: '#3D2D1A',
    ink: '#241B10',
  },
  plum: {
    name: 'Plum',
    from: '#45264A',
    to: '#170A1A',
    accent: '#D9BC83',
    ink: '#F5E9F2',
  },
  slate: {
    name: 'Slate',
    from: '#44494C',
    to: '#171A1C',
    accent: '#CFC5B2',
    ink: '#F1EEE7',
  },
};

export const PALETTE_LIST = Object.entries(PALETTES).map(([id, p]) => ({
  id,
  ...p,
}));

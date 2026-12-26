/**
 * Lightweight procedural Lottie JSON animations (champagne-gold concentric radiance)
 * used in the preloader and promotional accents via `lottie-react`.
 */
export const goldenPulseLottie = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 120,
  w: 160,
  h: 160,
  nm: 'HayaGoldenPulse',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'OuterRing',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [80] },
            { t: 45, s: [80], e: [0] },
            { t: 120, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [80, 80, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [55, 55, 100], e: [125, 125, 100] },
            { t: 100, s: [125, 125, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [110, 110] },
          nm: 'EllipsePath',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.776, 0.651, 0.42, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 1.5 },
          nm: 'Stroke',
        },
      ],
      ip: 0,
      op: 120,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'InnerRing',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 20, s: [0], e: [90] },
            { t: 75, s: [90], e: [0] },
            { t: 120, s: [0] },
          ],
        },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [180] },
            { t: 120, s: [180] },
          ],
        },
        p: { a: 0, k: [80, 80, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [88, 88, 100] },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [86, 86] },
          nm: 'InnerEllipse',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.875, 0.78, 0.604, 1] },
          o: { a: 0, k: 85 },
          w: { a: 0, k: 1.2 },
          d: [
            { n: 'd', nm: 'dash', v: { a: 0, k: 8 } },
            { n: 'g', nm: 'gap', v: { a: 0, k: 6 } },
          ],
          nm: 'DashedStroke',
        },
      ],
      ip: 0,
      op: 120,
      st: 0,
    },
  ],
};

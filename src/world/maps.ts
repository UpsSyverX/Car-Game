/** Everything that differs between tracks: layout, land, light and what grows there. */
export type MapId = 'canyon' | 'snow' | 'jungle' | 'silverstone';
type Knots = readonly (readonly [number, number])[];
type RGB = [number, number, number];

export interface Theme {
  sunElevation: number; sunAzimuth: number; sun: RGB; sunIntensity: number;
  zenith: RGB; mid: RGB; low: RGB; glow: RGB;
  /** Fog density at the ground, scale height in metres, and density that does not fall with height. */
  fog: RGB; fogLight: RGB; fogTint: RGB;
  /** What surrounds the car, for reflections and ambient light. */
  wall: RGB; wallShade: RGB; floor: RGB;
  dust: [RGB, RGB]; rut: RGB; cloud: number; exposure: number;
}

export interface MapDef {
  id: MapId; name: string; blurb: string;
  /** Number used by the shaders: 0 desert, 1 snow, 2 jungle, 3 circuit. */
  biome: 0 | 1 | 2 | 3;
  /** Colours for the menu card: sky, land, road. */
  card: [string, string, string];
  /** Centreline points (x, z). Index 0 is the start line, heading +z. +x is the driver's left. */
  control: readonly (readonly [number, number])[];
  relax: number;
  elevation: Knots; width: Knots;
  /** Cliff height left and right; below zero the land is open. Absent: no cliffs at all. */
  cliffL?: Knots; cliffR?: Knots;
  crests: readonly (readonly [number, number, number])[];
  /** Flat patches at y = 0: lap fraction, offset, half length, half width. Water, or ice on the snow map. */
  water: readonly (readonly [number, number, number, number])[];
  ice: boolean;
  arch?: number;
  /** Half width of the driven road and how far the racing line may move. */
  road: number; line: number;
  /** Sideways grip of the ground, 1 = desert. */
  grip: number;
  /** Height and roughness of the open land. */
  land: { base: number; amp: number; bumps: number; bank: number };
  rocks: number;
  theme: Theme;
}

const canyon: MapDef = {
  id: 'canyon', name: 'Rust Canyon', blurb: 'Red rock, cracked mud and a low sun.', biome: 0, card: ['#e9b98a', '#a8462a', '#d08a55'],
  control: [
    [0, -150], [0, -30], [2, 80], [30, 180], [112, 238], [206, 222], [262, 150], [300, 66],
    [372, 2], [452, 16], [520, 62], [596, 34], [606, -48], [548, -100], [466, -96], [404, -150],
    [420, -238], [372, -306], [286, -290], [256, -206], [196, -170], [140, -216], [150, -312], [120, -400], [34, -390], [2, -290],
  ],
  relax: 170,
  // Road height; water sits at y = 0.
  elevation: [
    [0.0, 1.4], [0.045, 0.45], [0.09, 0.4], [0.15, 2.2], [0.24, 6], [0.32, 9], [0.39, 3], [0.44, 0.45],
    [0.48, 0.45], [0.56, 7], [0.63, 11], [0.7, 6], [0.745, 0.5], [0.79, 0.5], [0.87, 5], [0.94, 2.6],
  ],
  width: [
    [0.0, 17], [0.06, 19], [0.12, 21], [0.22, 17], [0.3, 13.5], [0.37, 15], [0.45, 21], [0.55, 24],
    [0.64, 22], [0.72, 14.5], [0.8, 16], [0.9, 15],
  ],
  cliffL: [
    [0.0, 13], [0.05, 22], [0.1, 26], [0.16, 18], [0.24, 34], [0.31, 46], [0.38, 34], [0.44, 24],
    [0.5, -4], [0.54, -16], [0.61, -18], [0.65, 6], [0.72, 40], [0.8, 44], [0.88, 24], [0.95, 14],
  ],
  cliffR: [
    [0.0, 24], [0.045, 26], [0.075, 6], [0.095, -9], [0.17, -10], [0.205, 6], [0.27, 38], [0.34, 44], [0.41, 20],
    [0.47, 30], [0.525, 9], [0.56, -16], [0.625, -18], [0.68, 22], [0.75, 38], [0.82, 32], [0.9, 38], [0.96, 28],
  ],
  crests: [[0.545, 1.5, 11], [0.6, 1.9, 12], [0.885, 1.2, 10]],
  water: [[0.071, 4.5, 34, 8.5], [0.462, -4, 36, 11], [0.768, 1.5, 30, 8]],
  ice: false, arch: 0.325, road: 8, line: 6.5, grip: 1,
  land: { base: 3.2, amp: 3.4, bumps: 1, bank: 0.013 }, rocks: 1,
  theme: {
    sunElevation: 14, sunAzimuth: -10, sun: [1, 0.68, 0.38], sunIntensity: 8.5,
    zenith: [0.13, 0.235, 0.43], mid: [0.46, 0.45, 0.47], low: [0.98, 0.60, 0.34], glow: [1, 0.5, 0.2],
    fog: [0.0033, 30, 0.0002], fogLight: [0.20, 0.14, 0.12], fogTint: [1, 0.74, 0.50],
    wall: [0.78, 0.33, 0.16], wallShade: [0.27, 0.12, 0.08], floor: [0.46, 0.25, 0.14],
    dust: [[0.42, 0.235, 0.13], [0.72, 0.45, 0.27]], rut: [0.055, 0.025, 0.014], cloud: 0.62, exposure: 1.7,
  },
};

const snow: MapDef = {
  id: 'snow', name: 'Frost Pass', blurb: 'A snowed-in mountain road. The lakes are frozen and slippery.', biome: 1, card: ['#a9c4de', '#eef3f8', '#6d7785'],
  control: [
    [0, -120], [0, 0], [-10, 110], [-70, 200], [-170, 232], [-250, 180], [-274, 90], [-345, 30], [-440, 50], [-520, 120],
    [-615, 92], [-645, -10], [-595, -105], [-490, -118], [-425, -190], [-455, -290], [-400, -380], [-290, -390],
    [-228, -310], [-165, -245], [-115, -320], [-60, -400], [8, -350], [8, -235],
  ],
  relax: 150,
  elevation: [
    [0.0, 0.5], [0.05, 0.4], [0.12, 6], [0.2, 15], [0.27, 21], [0.33, 14], [0.39, 4], [0.43, 0.45], [0.47, 0.45],
    [0.54, 8], [0.61, 18], [0.68, 25], [0.75, 14], [0.8, 4], [0.835, 0.45], [0.88, 0.45], [0.94, 3],
  ],
  width: [[0.0, 14], [0.1, 12], [0.2, 11], [0.3, 13], [0.42, 18], [0.5, 13], [0.64, 11], [0.74, 13], [0.85, 17], [0.94, 13]],
  cliffL: [
    [0.0, -12], [0.08, -10], [0.13, 26], [0.2, 48], [0.28, 40], [0.34, 16], [0.38, -10], [0.5, -12],
    [0.56, 30], [0.64, 52], [0.71, 44], [0.77, 12], [0.8, -10], [0.93, -12],
  ],
  cliffR: [
    [0.0, 18], [0.06, 26], [0.1, 10], [0.14, -20], [0.32, -20], [0.37, 14], [0.43, 34], [0.5, 22],
    [0.54, -20], [0.75, -20], [0.8, 16], [0.87, 36], [0.95, 26],
  ],
  crests: [[0.3, 1.3, 11], [0.735, 1.5, 12]],
  water: [[0.05, 1, 30, 9], [0.45, -2, 44, 13], [0.857, 2, 40, 12]],
  ice: true, road: 6.5, line: 4.6, grip: 0.8,
  land: { base: 5, amp: 9, bumps: 0.8, bank: 0.016 }, rocks: 0.7,
  theme: {
    sunElevation: 21, sunAzimuth: -24, sun: [1, 0.86, 0.70], sunIntensity: 6.6,
    zenith: [0.10, 0.23, 0.50], mid: [0.36, 0.50, 0.70], low: [0.80, 0.80, 0.84], glow: [1, 0.72, 0.44],
    fog: [0.0019, 45, 0.00022], fogLight: [0.26, 0.32, 0.42], fogTint: [1, 0.90, 0.80],
    wall: [0.66, 0.70, 0.78], wallShade: [0.22, 0.27, 0.37], floor: [0.62, 0.68, 0.78],
    dust: [[0.62, 0.68, 0.78], [0.92, 0.95, 1]], rut: [0.16, 0.19, 0.25], cloud: 0.5, exposure: 1.25,
  },
};

const jungle: MapDef = {
  id: 'jungle', name: 'Mudvine', blurb: 'A dirt track through thick jungle, with fords and roots.', biome: 2, card: ['#cfe0b0', '#2f6b2e', '#7a4c2a'],
  control: [
    [0, -110], [0, 20], [40, 122], [140, 172], [232, 130], [254, 32], [196, -50], [224, -142], [322, -172], [402, -110],
    [432, 0], [522, 52], [612, 0], [624, -110], [564, -204], [584, -302], [504, -384], [392, -354], [302, -292],
    [218, -332], [158, -424], [60, -424], [26, -330], [-14, -224],
  ],
  relax: 130,
  elevation: [
    [0.0, 1.2], [0.05, 0.5], [0.09, 0.45], [0.15, 3], [0.22, 7], [0.29, 4], [0.34, 0.45], [0.38, 0.45], [0.45, 5],
    [0.53, 10], [0.6, 6], [0.66, 0.5], [0.7, 0.45], [0.78, 6], [0.86, 9], [0.94, 3],
  ],
  width: [[0.0, 13], [0.08, 15], [0.18, 11], [0.3, 13], [0.4, 14], [0.52, 11], [0.68, 15], [0.8, 11], [0.92, 12]],
  cliffL: [[0.0, -14], [0.12, -14], [0.18, 14], [0.25, 20], [0.31, -12], [0.47, -12], [0.52, 16], [0.58, 12], [0.63, -14], [0.95, -14]],
  cliffR: [[0.0, -14], [0.4, -14], [0.46, 10], [0.5, -12], [0.74, -12], [0.79, 18], [0.87, 22], [0.92, -12]],
  crests: [[0.23, 1.4, 10], [0.545, 1.8, 11], [0.87, 1.5, 10]],
  water: [[0.075, 0, 24, 9], [0.36, 1, 30, 11], [0.68, -1, 32, 11]],
  ice: false, arch: 0.225, road: 6.5, line: 4.6, grip: 0.93,
  land: { base: 3.2, amp: 4.5, bumps: 1.25, bank: 0.012 }, rocks: 0.6,
  theme: {
    sunElevation: 33, sunAzimuth: -28, sun: [1, 0.88, 0.62], sunIntensity: 7.2,
    zenith: [0.13, 0.30, 0.46], mid: [0.47, 0.54, 0.53], low: [0.88, 0.80, 0.60], glow: [1, 0.80, 0.42],
    fog: [0.0046, 24, 0.00025], fogLight: [0.155, 0.16, 0.11], fogTint: [0.98, 0.95, 0.68],
    wall: [0.30, 0.27, 0.15], wallShade: [0.11, 0.105, 0.065], floor: [0.22, 0.15, 0.08],
    dust: [[0.20, 0.13, 0.075], [0.42, 0.30, 0.18]], rut: [0.045, 0.026, 0.014], cloud: 0.7, exposure: 1.75,
  },
};

const silverstone: MapDef = {
  id: 'silverstone', name: 'Silverstone', blurb: 'The British circuit: wide asphalt, long straights, fast bends.', biome: 3, card: ['#b9d3ea', '#4f8a3a', '#4a4d52'],
  // Drawn from corner angles, radii and straights at 0.7 of real size. Close to the real circuit, not a survey of it.
  control: [
    [0, 0], [0, 31], [0, 62], [0, 92], [0, 123], [0, 154], [0, 185], [-6, 215], [-22, 241],
    [-40, 266], [-56, 292], [-64, 322], [-63, 352], [-58, 383], [-53, 413], [-47, 443], [-56, 471], [-85, 477],
    [-114, 467], [-142, 472], [-140, 500], [-115, 518], [-89, 534], [-58, 540], [-28, 543], [3, 547], [33, 551],
    [64, 555], [94, 558], [125, 562], [155, 566], [186, 570], [217, 574], [247, 577], [278, 581], [308, 585],
    [339, 589], [369, 592], [400, 595], [429, 585], [447, 561], [455, 531], [470, 505], [499, 496], [526, 510],
    [536, 538], [524, 566], [507, 591], [489, 617], [471, 642], [449, 663], [423, 679], [394, 688], [363, 693],
    [333, 699], [303, 704], [272, 709], [242, 715], [212, 720], [181, 725], [151, 731], [121, 736], [90, 741],
    [60, 747], [30, 752], [-1, 757], [-31, 763], [-61, 768], [-92, 765], [-119, 752], [-140, 729], [-150, 700],
    [-158, 670], [-165, 640], [-173, 610], [-180, 580], [-188, 551], [-195, 521], [-205, 492], [-222, 466], [-244, 445],
    [-263, 420], [-273, 392], [-276, 361], [-285, 332], [-307, 311], [-336, 301], [-364, 288], [-379, 262], [-378, 232],
    [-369, 202], [-366, 172], [-370, 141], [-377, 111], [-383, 81], [-390, 51], [-397, 21], [-404, -9], [-411, -39],
    [-418, -69], [-425, -99], [-432, -129], [-439, -159], [-446, -189], [-452, -219], [-447, -249], [-430, -274], [-403, -288],
    [-372, -289], [-342, -284], [-311, -280], [-281, -275], [-251, -270], [-220, -265], [-190, -260], [-159, -256], [-132, -265],
    [-122, -294], [-98, -312], [-68, -312], [-39, -301], [-17, -280], [-3, -253], [0, -222], [0, -191], [0, -160],
    [0, -130], [0, -99], [0, -68], [0, -37], [0, -6],
  ],
  relax: 24,
  elevation: [[0.0, 2.2], [0.12, 3.4], [0.22, 2.4], [0.34, 3.6], [0.45, 5], [0.55, 4], [0.7, 2.6], [0.84, 1.4], [0.93, 1.6]],
  width: [[0.0, 10], [0.5, 10]],
  crests: [], water: [], ice: false, road: 7.5, line: 6, grip: 1.15,
  land: { base: 2.6, amp: 0.7, bumps: 0.12, bank: 0 }, rocks: 0,
  theme: {
    sunElevation: 32, sunAzimuth: -38, sun: [1, 0.90, 0.74], sunIntensity: 7,
    zenith: [0.10, 0.25, 0.52], mid: [0.34, 0.52, 0.74], low: [0.78, 0.83, 0.86], glow: [1, 0.86, 0.60],
    fog: [0.0009, 40, 0.00016], fogLight: [0.24, 0.31, 0.38], fogTint: [1, 0.94, 0.82],
    wall: [0.20, 0.30, 0.13], wallShade: [0.09, 0.14, 0.07], floor: [0.17, 0.20, 0.12],
    dust: [[0.40, 0.36, 0.28], [0.66, 0.62, 0.52]], rut: [0.012, 0.012, 0.013], cloud: 1, exposure: 1.4,
  },
};

export const MAPS: readonly MapDef[] = [canyon, snow, jungle, silverstone];
export const mapById = (id: string): MapDef => MAPS.find((m) => m.id === id) ?? canyon;

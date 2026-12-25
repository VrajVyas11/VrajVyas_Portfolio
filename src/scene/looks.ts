export type ShapeName = 'code' | 'book' | 'king' | 'stack' | 'window' | 'phone' | 'plane' | 'cap' | 'star' | 'scan' | 'dish' | 'portrait';
type Colour = [number, number, number];

/** How each object is held (pitch and yaw), how large it is, and the colour its sand takes in shadow and in light. */
export const LOOKS: Record<ShapeName, { tilt: [number, number]; flat: number; height: number; /** How far it turns by itself, when the default is too much. */ sway?: number; /** Grains at the front hide those behind them. */ solid?: boolean; /** The brightness of the grains comes from a photo and turns around on light paper. It always faces the visitor and cannot be turned. */ photo?: boolean; bright: Colour; dim: Colour; /** Dark and pale ink for the light theme. */ ink?: [Colour, Colour] }> = {
  code: { tilt: [0.3, -0.42], flat: 0.45, sway: 0.2, height: 5.7, bright: [0.97, 0.98, 1], dim: [0.22, 0.27, 0.38], ink: [[0.05, 0.07, 0.12], [0.55, 0.6, 0.7]] },
  king: { tilt: [0.16, 0], flat: 0, sway: 0.22, solid: true, height: 5.9, bright: [1, 0.97, 0.91], dim: [0.17, 0.3, 0.29], ink: [[0.07, 0.11, 0.1], [0.5, 0.6, 0.57]] },
  book: { tilt: [-0.62, 0.3], flat: 1, height: 4.7, bright: [0.97, 0.94, 1], dim: [0.36, 0.26, 0.6], ink: [[0.17, 0.09, 0.36], [0.62, 0.55, 0.84]] },
  scan: { tilt: [-0.07, 0.42], flat: 1, height: 4.6, bright: [1, 0.95, 0.92], dim: [0.62, 0.24, 0.17], ink: [[0.38, 0.07, 0.04], [0.88, 0.56, 0.48]] },
  stack: { tilt: [-0.08, -0.46], flat: 1, height: 4.5, bright: [0.94, 0.97, 1], dim: [0.17, 0.32, 0.62], ink: [[0.05, 0.12, 0.34], [0.5, 0.62, 0.86]] },
  window: { tilt: [-0.07, 0.4], flat: 1, height: 4.6, bright: [0.92, 0.97, 1], dim: [0.08, 0.36, 0.72], ink: [[0.02, 0.16, 0.4], [0.42, 0.65, 0.9]] },
  phone: { tilt: [-0.07, -0.4], flat: 1, height: 4.7, bright: [0.95, 1, 0.95], dim: [0.17, 0.42, 0.27], ink: [[0.03, 0.22, 0.12], [0.47, 0.72, 0.56]] },
  plane: { tilt: [0.5, 0.5], flat: 0.85, height: 4.4, bright: [0.97, 0.98, 1], dim: [0.17, 0.3, 0.52], ink: [[0.05, 0.14, 0.34], [0.52, 0.64, 0.84]] },
  star: { tilt: [0.06, -0.3], flat: 0.2, height: 4.7, bright: [1, 0.93, 0.72], dim: [0.55, 0.36, 0.08], ink: [[0.5, 0.29, 0], [0.92, 0.7, 0.26]] },
  dish: { tilt: [0.1, 0.12], flat: 0, sway: 0.34, solid: true, height: 5.2, bright: [0.95, 0.97, 1], dim: [0.18, 0.27, 0.42], ink: [[0.05, 0.09, 0.18], [0.52, 0.6, 0.72]] },
  portrait: { tilt: [0, 0], flat: 0, photo: true, height: 3.95, bright: [1, 0.97, 0.93], dim: [0.13, 0.13, 0.16], ink: [[0.05, 0.05, 0.07], [0.62, 0.57, 0.52]] },
  cap: { tilt: [0.42, 0.22], flat: 0.7, height: 4.3, bright: [1, 0.98, 0.94], dim: [0.27, 0.27, 0.33] },
};

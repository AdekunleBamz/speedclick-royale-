export interface Player {
  id: string;
  score: number;
}

export interface Target {
  id: string;
  x: number;
  y: number;
}

export interface GameState {
  players: Player[];
  targets: Target[];
  timer: number;
  score: number;
}

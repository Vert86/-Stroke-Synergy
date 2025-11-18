// Core game types
export type Hanzi = string;

export interface CharacterInfo {
  character: Hanzi;
  strokes: number;
  radicals: string[];
}

export type OperationType =
  | { type: 'remove_radical'; radical: string }
  | { type: 'reduce_strokes'; count: number }
  | { type: 'replace_radical'; from: string; to: string };

export interface Operation {
  id: string;
  description: string;
  operation: OperationType;
  constraint: (char: CharacterInfo) => boolean;
}

export interface Level {
  id: number;
  name: string;
  gridSize: number;
  target: Hanzi;
  initialGrid: Hanzi[];
  operationSequence: Operation[];
  powerUpReward?: PowerUpType;
}

export type PowerUpType = 'stroke_peek' | 'rewind' | 'radical_map';

export interface PowerUp {
  type: PowerUpType;
  name: string;
  description: string;
  icon: string;
  active: boolean;
}

export interface GameState {
  currentLevel: number;
  grid: Hanzi[];
  currentStepIndex: number;
  moveHistory: Hanzi[][];
  powerUps: PowerUp[];
  levelProgress: number[];
  showStrokeCounts: boolean;
  selectedCharacter: Hanzi | null;
}

export interface TransformResult {
  success: boolean;
  newGrid: Hanzi[];
  transformedCount: number;
  message?: string;
}

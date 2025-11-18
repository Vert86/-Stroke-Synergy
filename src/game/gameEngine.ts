import { GameState, Hanzi, Level, Operation, TransformResult } from '../types';
import {
  getCharacterInfo,
  transformCharacter,
  reduceStrokes,
} from '../data/characterData';

export class GameEngine {
  private state: GameState;
  private currentLevel: Level;

  constructor(level: Level, initialPowerUps: GameState['powerUps'] = []) {
    this.currentLevel = level;
    this.state = {
      currentLevel: level.id,
      grid: [...level.initialGrid],
      currentStepIndex: 0,
      moveHistory: [],
      powerUps: initialPowerUps,
      levelProgress: [],
      showStrokeCounts: false,
      selectedCharacter: null,
    };
  }

  getState(): GameState {
    return { ...this.state };
  }

  getCurrentOperation(): Operation | null {
    if (this.state.currentStepIndex >= this.currentLevel.operationSequence.length) {
      return null;
    }
    return this.currentLevel.operationSequence[this.state.currentStepIndex];
  }

  getOperationSequence(): Operation[] {
    return this.currentLevel.operationSequence;
  }

  getTarget(): Hanzi {
    return this.currentLevel.target;
  }

  handleMove(selectedOperation: Operation): TransformResult {
    // Check 1: Sequence Match
    const requiredOperation = this.getCurrentOperation();
    if (!requiredOperation) {
      return {
        success: false,
        newGrid: this.state.grid,
        transformedCount: 0,
        message: 'All operations completed!',
      };
    }

    if (selectedOperation.id !== requiredOperation.id) {
      return {
        success: false,
        newGrid: this.state.grid,
        transformedCount: 0,
        message: `Wrong operation! Expected: ${requiredOperation.description}`,
      };
    }

    // Save current state for history (for rewind)
    this.state.moveHistory.push([...this.state.grid]);

    // Check 2: Apply operation to each character
    const newGrid: Hanzi[] = [];
    let transformedCount = 0;

    for (const char of this.state.grid) {
      const charInfo = getCharacterInfo(char);

      // Check if character passes constraint
      if (!requiredOperation.constraint(charInfo)) {
        // Character doesn't meet constraint, keep it unchanged
        newGrid.push(char);
        continue;
      }

      // Apply the operation
      let transformedChar: Hanzi | null = null;

      switch (requiredOperation.operation.type) {
        case 'remove_radical':
          transformedChar = transformCharacter(
            char,
            requiredOperation.operation.radical
          );
          break;

        case 'reduce_strokes':
          transformedChar = reduceStrokes(
            char,
            requiredOperation.operation.count
          );
          break;

        case 'replace_radical':
          // First remove the old radical, then add the new one
          // This is a simplified implementation
          transformedChar = transformCharacter(
            char,
            requiredOperation.operation.from
          );
          break;
      }

      if (transformedChar) {
        newGrid.push(transformedChar);
        transformedCount++;
      } else {
        // Transformation failed, keep original
        newGrid.push(char);
      }
    }

    // Update state
    this.state.grid = newGrid;
    this.state.currentStepIndex++;

    // Check 3: Win/Loss
    const allTarget = newGrid.every((char) => char === this.currentLevel.target);

    if (allTarget) {
      return {
        success: true,
        newGrid,
        transformedCount,
        message: 'Level completed! All characters transformed to target!',
      };
    }

    // Check if sequence exhausted but not all target
    if (
      this.state.currentStepIndex >= this.currentLevel.operationSequence.length &&
      !allTarget
    ) {
      return {
        success: false,
        newGrid,
        transformedCount,
        message: 'Sequence exhausted! Not all characters reached the target.',
      };
    }

    // Continue playing
    return {
      success: true,
      newGrid,
      transformedCount,
      message: `Transformed ${transformedCount} character(s). Continue to next operation.`,
    };
  }

  isLevelComplete(): boolean {
    return this.state.grid.every(
      (char) => char === this.currentLevel.target
    );
  }

  isSequenceExhausted(): boolean {
    return (
      this.state.currentStepIndex >=
      this.currentLevel.operationSequence.length
    );
  }

  // Power-up methods
  activateStrokePeek(): void {
    this.state.showStrokeCounts = true;
    setTimeout(() => {
      this.state.showStrokeCounts = false;
    }, 10000); // 10 seconds
  }

  activateRewind(): boolean {
    if (this.state.moveHistory.length === 0) {
      return false;
    }

    const previousGrid = this.state.moveHistory.pop();
    if (previousGrid) {
      this.state.grid = previousGrid;
      this.state.currentStepIndex = Math.max(0, this.state.currentStepIndex - 1);
      return true;
    }

    return false;
  }

  setSelectedCharacter(char: Hanzi | null): void {
    this.state.selectedCharacter = char;
  }

  resetLevel(): void {
    this.state.grid = [...this.currentLevel.initialGrid];
    this.state.currentStepIndex = 0;
    this.state.moveHistory = [];
    this.state.selectedCharacter = null;
  }
}

export function createGameEngine(
  level: Level,
  powerUps: GameState['powerUps'] = []
): GameEngine {
  return new GameEngine(level, powerUps);
}

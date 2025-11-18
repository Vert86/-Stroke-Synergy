import { useState } from 'react';
import { GameEngine } from '../game/gameEngine';
import { Level, Hanzi } from '../types';
import { CharacterTile } from './CharacterTile';
import { OperationPanel } from './OperationPanel';
import { PowerUpPanel } from './PowerUpPanel';
import { getCharacterInfo } from '../data/characterData';

interface GameBoardProps {
  level: Level;
  onLevelComplete: () => void;
  onLevelFail: () => void;
  onBack: () => void;
}

export const GameBoard = ({
  level,
  onLevelComplete,
  onLevelFail,
  onBack,
}: GameBoardProps) => {
  const [gameEngine] = useState(() => new GameEngine(level));
  const [gameState, setGameState] = useState(gameEngine.getState());
  const [message, setMessage] = useState('');
  const [showStrokePeek, setShowStrokePeek] = useState(false);
  const [selectedChar, setSelectedChar] = useState<Hanzi | null>(null);
  const [showCharInfo, setShowCharInfo] = useState(false);

  const currentOperation = gameEngine.getCurrentOperation();
  const target = gameEngine.getTarget();

  const handleOperationClick = () => {
    if (!currentOperation) {
      setMessage('All operations completed!');
      return;
    }

    const result = gameEngine.handleMove(currentOperation);
    setGameState(gameEngine.getState());

    if (result.message) {
      setMessage(result.message);
    }

    // Check win/loss conditions
    if (gameEngine.isLevelComplete()) {
      setTimeout(() => onLevelComplete(), 1500);
    } else if (gameEngine.isSequenceExhausted()) {
      setTimeout(() => onLevelFail(), 1500);
    }
  };

  const handleStrokePeek = () => {
    setShowStrokePeek(true);
    setTimeout(() => setShowStrokePeek(false), 10000);
  };

  const handleRewind = () => {
    const success = gameEngine.activateRewind();
    if (success) {
      setGameState(gameEngine.getState());
      setMessage('Move undone!');
    } else {
      setMessage('No moves to undo!');
    }
  };

  const handleRadicalMap = () => {
    setShowCharInfo(!showCharInfo);
  };

  const handleReset = () => {
    gameEngine.resetLevel();
    setGameState(gameEngine.getState());
    setMessage('Level reset!');
    setSelectedChar(null);
  };

  const handleTileClick = (char: Hanzi) => {
    setSelectedChar(char === selectedChar ? null : char);
  };

  const gridSize = level.gridSize;
  const progress = (gameState.currentStepIndex / level.operationSequence.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-highlight p-4 flex flex-col">
      {/* Header */}
      <div className="max-w-6xl mx-auto w-full mb-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all"
          >
            ← Back
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-white text-center flex-1">
            Level {level.id}: {level.name}
          </h1>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-all"
          >
            Reset
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
          <div
            className="bg-green-500 h-full transition-all duration-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col lg:flex-row gap-6">
        {/* Game Grid */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="mb-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white text-center">
            <p className="text-sm mb-2">Target Character:</p>
            <span className="text-6xl font-chinese font-bold">{target}</span>
          </div>

          <div
            className="grid gap-2 md:gap-3 lg:gap-4 w-full max-w-2xl"
            style={{
              gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
            }}
          >
            {gameState.grid.map((char, index) => (
              <CharacterTile
                key={index}
                character={char}
                isTarget={char === target}
                showStrokeCount={showStrokePeek}
                isSelected={char === selectedChar}
                onClick={() => handleTileClick(char)}
              />
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div className="lg:w-96 flex flex-col gap-4">
          {/* Operations Panel */}
          <OperationPanel
            operations={gameEngine.getOperationSequence()}
            currentIndex={gameState.currentStepIndex}
            onOperationClick={handleOperationClick}
          />

          {/* Power-ups Panel */}
          <PowerUpPanel
            onStrokePeek={handleStrokePeek}
            onRewind={handleRewind}
            onRadicalMap={handleRadicalMap}
            rewindAvailable={gameState.moveHistory.length > 0}
          />

          {/* Character Info (Radical Map) */}
          {showCharInfo && selectedChar && (
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-xl">
              <h3 className="text-lg font-bold mb-2">Character Analysis</h3>
              <div className="space-y-2">
                <div className="text-center">
                  <span className="text-6xl font-chinese">{selectedChar}</span>
                </div>
                <div className="text-sm">
                  <p>
                    <strong>Stroke Count:</strong>{' '}
                    {getCharacterInfo(selectedChar).strokes}
                  </p>
                  <p>
                    <strong>Radicals:</strong>{' '}
                    {getCharacterInfo(selectedChar).radicals.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Message Display */}
          {message && (
            <div
              className={`p-4 rounded-lg shadow-lg text-center font-bold ${
                message.includes('completed') || message.includes('Transformed')
                  ? 'bg-green-500 text-white'
                  : message.includes('Wrong') || message.includes('exhausted')
                  ? 'bg-red-500 text-white'
                  : 'bg-blue-500 text-white'
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

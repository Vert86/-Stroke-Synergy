import { useState } from 'react';
import { LevelSelector } from './components/LevelSelector';
import { GameBoard } from './components/GameBoard';
import { getLevel } from './data/levels';

type GameScreen = 'menu' | 'game' | 'victory' | 'failure';

function App() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [currentLevelId, setCurrentLevelId] = useState(1);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  const handleLevelSelect = (levelId: number) => {
    setCurrentLevelId(levelId);
    setScreen('game');
  };

  const handleLevelComplete = () => {
    // Add to completed levels if not already there
    if (!completedLevels.includes(currentLevelId)) {
      setCompletedLevels([...completedLevels, currentLevelId]);
    }
    setScreen('victory');
  };

  const handleLevelFail = () => {
    setScreen('failure');
  };

  const handleBackToMenu = () => {
    setScreen('menu');
  };

  const handleRetry = () => {
    setScreen('game');
  };

  const handleNextLevel = () => {
    const nextLevelId = currentLevelId + 1;
    const nextLevel = getLevel(nextLevelId);

    if (nextLevel) {
      setCurrentLevelId(nextLevelId);
      setScreen('game');
    } else {
      setScreen('menu');
    }
  };

  const currentLevel = getLevel(currentLevelId);

  return (
    <div className="font-sans">
      {screen === 'menu' && (
        <LevelSelector
          onLevelSelect={handleLevelSelect}
          completedLevels={completedLevels}
        />
      )}

      {screen === 'game' && currentLevel && (
        <GameBoard
          level={currentLevel}
          onLevelComplete={handleLevelComplete}
          onLevelFail={handleLevelFail}
          onBack={handleBackToMenu}
        />
      )}

      {screen === 'victory' && (
        <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-500 to-green-400 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-4xl font-bold text-green-600 mb-4">
              Victory!
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              You completed Level {currentLevelId}!
            </p>

            {currentLevel?.powerUpReward && (
              <div className="mb-6 p-4 bg-purple-100 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Power-Up Unlocked!</p>
                <div className="text-4xl">
                  {currentLevel.powerUpReward === 'stroke_peek' && '🔮'}
                  {currentLevel.powerUpReward === 'rewind' && '⏪'}
                  {currentLevel.powerUpReward === 'radical_map' && '🧮'}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3">
              {getLevel(currentLevelId + 1) && (
                <button
                  onClick={handleNextLevel}
                  className="w-full py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-all"
                >
                  Next Level →
                </button>
              )}
              <button
                onClick={handleRetry}
                className="w-full py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-all"
              >
                Play Again
              </button>
              <button
                onClick={handleBackToMenu}
                className="w-full py-3 bg-white border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-all"
              >
                Level Select
              </button>
            </div>
          </div>
        </div>
      )}

      {screen === 'failure' && (
        <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-500 to-red-400 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
            <div className="text-6xl mb-4">😔</div>
            <h1 className="text-4xl font-bold text-red-600 mb-4">
              Not Quite!
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              The operation sequence was exhausted before all characters reached the target.
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleRetry}
                className="w-full py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-all"
              >
                Try Again
              </button>
              <button
                onClick={handleBackToMenu}
                className="w-full py-3 bg-white border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-all"
              >
                Level Select
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

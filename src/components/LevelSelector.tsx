import { levels } from '../data/levels';

interface LevelSelectorProps {
  onLevelSelect: (levelId: number) => void;
  completedLevels: number[];
}

export const LevelSelector = ({
  onLevelSelect,
  completedLevels,
}: LevelSelectorProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-highlight p-4 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 font-chinese">
            ☯️ Stroke Synergy
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-chinese">
            筆畫合流
          </p>
          <p className="text-sm md:text-base text-white/60 mt-2">
            Transform Chinese characters through radical operations
          </p>
        </div>

        {/* Level Grid */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-4">Select Level</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {levels.map((level) => {
              const isCompleted = completedLevels.includes(level.id);
              const isLocked = level.id > 1 && !completedLevels.includes(level.id - 1);

              return (
                <button
                  key={level.id}
                  onClick={() => !isLocked && onLevelSelect(level.id)}
                  disabled={isLocked}
                  className={`
                    relative p-6 rounded-xl font-bold transition-all transform
                    ${
                      isLocked
                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed opacity-50'
                        : isCompleted
                        ? 'bg-green-500 text-white hover:bg-green-600 hover:scale-105 shadow-lg'
                        : 'bg-white text-primary hover:scale-105 hover:shadow-xl'
                    }
                  `}
                >
                  <div className="text-3xl mb-2">{level.id}</div>
                  <div className="text-sm">{level.name}</div>

                  {isCompleted && (
                    <div className="absolute -top-2 -right-2 bg-yellow-400 text-white text-xs px-2 py-1 rounded-full">
                      ✓
                    </div>
                  )}

                  {isLocked && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl">
                      🔒
                    </div>
                  )}

                  {!isLocked && !isCompleted && level.powerUpReward && (
                    <div className="absolute -bottom-1 right-2 text-xl">
                      {level.powerUpReward === 'stroke_peek' && '🔮'}
                      {level.powerUpReward === 'rewind' && '⏪'}
                      {level.powerUpReward === 'radical_map' && '🧮'}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-white/20 rounded-lg text-white text-sm">
            <h3 className="font-bold mb-2">How to Play:</h3>
            <ul className="space-y-1 list-disc list-inside">
              <li>Apply operations in the correct sequence</li>
              <li>Each operation only affects characters that meet its constraints</li>
              <li>Transform all characters to the target character to win</li>
              <li>Use power-ups to help solve difficult puzzles</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

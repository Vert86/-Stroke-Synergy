import { Operation } from '../types';

interface OperationPanelProps {
  operations: Operation[];
  currentIndex: number;
  onOperationClick: () => void;
}

export const OperationPanel = ({
  operations,
  currentIndex,
  onOperationClick,
}: OperationPanelProps) => {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-xl">
      <h2 className="text-xl font-bold mb-4 text-primary">Operation Sequence</h2>

      <div className="space-y-2 mb-4">
        {operations.map((op, index) => (
          <div
            key={op.id}
            className={`p-3 rounded-lg border-2 transition-all ${
              index === currentIndex
                ? 'bg-accent text-white border-accent shadow-lg scale-105'
                : index < currentIndex
                ? 'bg-green-100 border-green-300 line-through opacity-60'
                : 'bg-gray-100 border-gray-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">
                {index + 1}.
              </span>
              <span className="flex-1 text-sm font-medium">
                {op.description}
              </span>
              {index === currentIndex && (
                <span className="text-xs bg-white/30 px-2 py-1 rounded">
                  CURRENT
                </span>
              )}
              {index < currentIndex && (
                <span className="text-xs">✓</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {currentIndex < operations.length && (
        <button
          onClick={onOperationClick}
          className="w-full py-4 bg-gradient-to-r from-accent to-highlight text-white font-bold rounded-lg hover:shadow-xl transform hover:scale-105 transition-all"
        >
          Apply: {operations[currentIndex].description}
        </button>
      )}

      {currentIndex >= operations.length && (
        <div className="w-full py-4 bg-green-500 text-white font-bold rounded-lg text-center">
          All Operations Complete!
        </div>
      )}
    </div>
  );
};

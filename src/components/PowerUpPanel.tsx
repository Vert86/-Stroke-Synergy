interface PowerUpPanelProps {
  onStrokePeek: () => void;
  onRewind: () => void;
  onRadicalMap: () => void;
  rewindAvailable: boolean;
}

export const PowerUpPanel = ({
  onStrokePeek,
  onRewind,
  onRadicalMap,
  rewindAvailable,
}: PowerUpPanelProps) => {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-xl">
      <h2 className="text-xl font-bold mb-4 text-primary">Power-Ups</h2>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={onStrokePeek}
          className="flex flex-col items-center justify-center p-3 bg-gradient-to-br from-purple-400 to-purple-600 text-white rounded-lg hover:scale-105 transition-all shadow-md"
        >
          <span className="text-2xl mb-1">🔮</span>
          <span className="text-xs font-semibold">Stroke Peek</span>
        </button>

        <button
          onClick={onRewind}
          disabled={!rewindAvailable}
          className={`flex flex-col items-center justify-center p-3 rounded-lg transition-all shadow-md ${
            rewindAvailable
              ? 'bg-gradient-to-br from-blue-400 to-blue-600 text-white hover:scale-105'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <span className="text-2xl mb-1">⏪</span>
          <span className="text-xs font-semibold">Rewind</span>
        </button>

        <button
          onClick={onRadicalMap}
          className="flex flex-col items-center justify-center p-3 bg-gradient-to-br from-green-400 to-green-600 text-white rounded-lg hover:scale-105 transition-all shadow-md"
        >
          <span className="text-2xl mb-1">🧮</span>
          <span className="text-xs font-semibold">Radical Map</span>
        </button>
      </div>

      <div className="mt-4 text-xs text-gray-600 space-y-1">
        <p><strong>🔮 Stroke Peek:</strong> Show stroke counts for 10s</p>
        <p><strong>⏪ Rewind:</strong> Undo last move</p>
        <p><strong>🧮 Radical Map:</strong> Analyze selected character</p>
      </div>
    </div>
  );
};

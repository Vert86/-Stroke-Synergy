import { Hanzi } from '../types';
import { getCharacterInfo } from '../data/characterData';

interface CharacterTileProps {
  character: Hanzi;
  isTarget: boolean;
  showStrokeCount: boolean;
  isSelected: boolean;
  onClick: () => void;
  animated?: boolean;
}

export const CharacterTile = ({
  character,
  isTarget,
  showStrokeCount,
  isSelected,
  onClick,
  animated = false,
}: CharacterTileProps) => {
  const charInfo = getCharacterInfo(character);

  return (
    <div
      className={`
        relative aspect-square flex items-center justify-center
        rounded-lg cursor-pointer transition-all duration-300
        ${isTarget ? 'bg-green-500 text-white shadow-lg scale-105' : 'bg-white'}
        ${isSelected ? 'ring-4 ring-accent shadow-2xl scale-105' : 'hover:scale-105 hover:shadow-lg'}
        ${animated ? 'animate-pulse' : ''}
        border-2 border-gray-200
      `}
      onClick={onClick}
    >
      <span className="text-4xl md:text-5xl lg:text-6xl font-chinese font-bold select-none">
        {character}
      </span>

      {showStrokeCount && (
        <div className="absolute top-1 right-1 bg-accent text-white text-xs px-2 py-1 rounded-full font-bold">
          {charInfo.strokes}
        </div>
      )}

      {isTarget && (
        <div className="absolute -top-2 -right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full font-bold animate-bounce">
          ✓
        </div>
      )}
    </div>
  );
};

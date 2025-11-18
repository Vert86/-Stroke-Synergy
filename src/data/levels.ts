import { Level, Operation } from '../types';

// Helper function to create operations
function createRemoveRadicalOp(radical: string): Operation {
  return {
    id: `remove_${radical}`,
    description: `Remove Radical '${radical}'`,
    operation: { type: 'remove_radical', radical },
    constraint: (char) => char.radicals.includes(radical),
  };
}

function createReduceStrokesOp(count: number): Operation {
  return {
    id: `reduce_${count}`,
    description: `Reduce ${count} Stroke${count > 1 ? 's' : ''}`,
    operation: { type: 'reduce_strokes', count },
    constraint: (char) => char.strokes > count + 1,
  };
}

// Level definitions
export const levels: Level[] = [
  // Level 1: Wood Radical - Tutorial Level
  {
    id: 1,
    name: 'Wood Radical',
    gridSize: 3,
    target: '一',
    initialGrid: [
      '休', '材', '本',
      '末', '杏', '李',
      '村', '林', '森',
    ],
    operationSequence: [
      createRemoveRadicalOp('木'),
      createReduceStrokesOp(1),
      createRemoveRadicalOp('人'),
    ],
    powerUpReward: 'stroke_peek',
  },

  // Level 2: Water Flow
  {
    id: 2,
    name: 'Water Flow',
    gridSize: 3,
    target: '一',
    initialGrid: [
      '江', '河', '波',
      '流', '洋', '泳',
      '水', '海', '湖',
    ],
    operationSequence: [
      createRemoveRadicalOp('氵'),
      createReduceStrokesOp(2),
      createReduceStrokesOp(1),
    ],
    powerUpReward: 'rewind',
  },

  // Level 3: Speaking Mouths
  {
    id: 3,
    name: 'Speaking Mouths',
    gridSize: 3,
    target: '口',
    initialGrid: [
      '喝', '叫', '唱',
      '吃', '呢', '吧',
      '吗', '听', '呼',
    ],
    operationSequence: [
      createRemoveRadicalOp('氵'),
      createReduceStrokesOp(2),
    ],
    powerUpReward: 'radical_map',
  },

  // Level 4: Mixed Radicals
  {
    id: 4,
    name: 'Mixed Elements',
    gridSize: 4,
    target: '一',
    initialGrid: [
      '休', '江', '喝', '材',
      '河', '林', '唱', '村',
      '波', '森', '吃', '李',
      '本', '末', '杏', '水',
    ],
    operationSequence: [
      createRemoveRadicalOp('木'),
      createRemoveRadicalOp('氵'),
      createReduceStrokesOp(1),
    ],
    powerUpReward: 'stroke_peek',
  },

  // Level 5: Water & Mouth
  {
    id: 5,
    name: 'Water & Mouth',
    gridSize: 4,
    target: '口',
    initialGrid: [
      '江', '喝', '河', '叫',
      '湖', '唱', '海', '哭',
      '流', '吃', '波', '呢',
      '洋', '吧', '泳', '吗',
    ],
    operationSequence: [
      createRemoveRadicalOp('氵'),
      createReduceStrokesOp(2),
    ],
    powerUpReward: 'rewind',
  },

  // Level 6: Grass & Flowers
  {
    id: 6,
    name: 'Grass Garden',
    gridSize: 3,
    target: '木',
    initialGrid: [
      '花', '茶', '草',
      '英', '菜', '药',
      '蓝', '莲', '茶',
    ],
    operationSequence: [
      createRemoveRadicalOp('艹'),
      createReduceStrokesOp(1),
    ],
    powerUpReward: 'radical_map',
  },

  // Level 7: Heart & Mind
  {
    id: 7,
    name: 'Emotions',
    gridSize: 4,
    target: '心',
    initialGrid: [
      '想', '情', '怕', '快',
      '情', '怕', '想', '快',
      '快', '想', '情', '怕',
      '怕', '快', '想', '情',
    ],
    operationSequence: [
      createRemoveRadicalOp('忄'),
      createReduceStrokesOp(3),
    ],
    powerUpReward: 'stroke_peek',
  },

  // Level 8: Hand Actions
  {
    id: 8,
    name: 'Hand Actions',
    gridSize: 3,
    target: '手',
    initialGrid: [
      '打', '拉', '推',
      '接', '打', '拉',
      '推', '接', '打',
    ],
    operationSequence: [
      createRemoveRadicalOp('扌'),
      createReduceStrokesOp(1),
    ],
    powerUpReward: 'rewind',
  },

  // Level 9: Fire & Heat
  {
    id: 9,
    name: 'Fire Elements',
    gridSize: 4,
    target: '火',
    initialGrid: [
      '烈', '热', '煮', '照',
      '热', '烈', '照', '煮',
      '煮', '照', '烈', '热',
      '照', '煮', '热', '烈',
    ],
    operationSequence: [
      createReduceStrokesOp(3),
      createReduceStrokesOp(2),
    ],
    powerUpReward: 'radical_map',
  },

  // Level 10: Complex Reduction (Final Challenge)
  {
    id: 10,
    name: 'Complex Reduction',
    gridSize: 5,
    target: '人',
    initialGrid: [
      '朝', '期', '戰', '術', '休',
      '期', '朝', '休', '戰', '術',
      '戰', '術', '朝', '期', '休',
      '術', '休', '期', '戰', '朝',
      '休', '戰', '術', '朝', '期',
    ],
    operationSequence: [
      createRemoveRadicalOp('日'),
      createRemoveRadicalOp('月'),
      createRemoveRadicalOp('戈'),
    ],
    powerUpReward: 'stroke_peek',
  },

  // Bonus Level 11: Wood Master
  {
    id: 11,
    name: 'Wood Master',
    gridSize: 4,
    target: '一',
    initialGrid: [
      '柳', '桃', '梅', '樹',
      '林', '森', '村', '材',
      '本', '末', '杏', '李',
      '休', '木', '林', '森',
    ],
    operationSequence: [
      createRemoveRadicalOp('木'),
      createReduceStrokesOp(2),
      createReduceStrokesOp(1),
    ],
    powerUpReward: 'rewind',
  },

  // Bonus Level 12: Mixed Challenge
  {
    id: 12,
    name: 'Ultimate Challenge',
    gridSize: 5,
    target: '一',
    initialGrid: [
      '休', '江', '喝', '花', '想',
      '河', '林', '唱', '茶', '情',
      '波', '森', '吃', '草', '怕',
      '本', '海', '吧', '英', '快',
      '材', '湖', '呢', '菜', '心',
    ],
    operationSequence: [
      createRemoveRadicalOp('木'),
      createRemoveRadicalOp('氵'),
      createRemoveRadicalOp('艹'),
      createReduceStrokesOp(2),
      createReduceStrokesOp(1),
    ],
    powerUpReward: 'radical_map',
  },
];

export function getLevel(levelId: number): Level | undefined {
  return levels.find((level) => level.id === levelId);
}

export function getTotalLevels(): number {
  return levels.length;
}

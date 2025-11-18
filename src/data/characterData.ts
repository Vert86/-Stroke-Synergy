import { CharacterInfo, Hanzi } from '../types';

// Comprehensive character database with stroke counts and radicals
export const characterDatabase: Record<Hanzi, CharacterInfo> = {
  // Basic characters
  '一': { character: '一', strokes: 1, radicals: ['一'] },
  '人': { character: '人', strokes: 2, radicals: ['人'] },
  '口': { character: '口', strokes: 3, radicals: ['口'] },
  '日': { character: '日', strokes: 4, radicals: ['日'] },
  '月': { character: '月', strokes: 4, radicals: ['月'] },

  // Wood radical (木) family
  '木': { character: '木', strokes: 4, radicals: ['木'] },
  '本': { character: '本', strokes: 5, radicals: ['木', '一'] },
  '末': { character: '末', strokes: 5, radicals: ['木', '一'] },
  '休': { character: '休', strokes: 6, radicals: ['人', '木'] },
  '材': { character: '材', strokes: 7, radicals: ['木', '才'] },
  '村': { character: '村', strokes: 7, radicals: ['木', '寸'] },
  '杏': { character: '杏', strokes: 7, radicals: ['木', '口'] },
  '李': { character: '李', strokes: 7, radicals: ['木', '子'] },
  '林': { character: '林', strokes: 8, radicals: ['木'] },
  '森': { character: '森', strokes: 12, radicals: ['木'] },
  '柳': { character: '柳', strokes: 9, radicals: ['木', '卯'] },
  '桃': { character: '桃', strokes: 10, radicals: ['木', '兆'] },
  '梅': { character: '梅', strokes: 11, radicals: ['木', '每'] },
  '樹': { character: '樹', strokes: 16, radicals: ['木', '寸'] },

  // Water radical (氵) family
  '水': { character: '水', strokes: 4, radicals: ['水'] },
  '江': { character: '江', strokes: 6, radicals: ['氵', '工'] },
  '河': { character: '河', strokes: 8, radicals: ['氵', '可'] },
  '湖': { character: '湖', strokes: 12, radicals: ['氵', '胡'] },
  '海': { character: '海', strokes: 10, radicals: ['氵', '每'] },
  '流': { character: '流', strokes: 10, radicals: ['氵', '㐬'] },
  '波': { character: '波', strokes: 8, radicals: ['氵', '皮'] },
  '洋': { character: '洋', strokes: 9, radicals: ['氵', '羊'] },
  '泳': { character: '泳', strokes: 8, radicals: ['氵', '永'] },

  // Mouth radical (口) family
  '喝': { character: '喝', strokes: 12, radicals: ['口', '曷'] },
  '叫': { character: '叫', strokes: 5, radicals: ['口', '丩'] },
  '唱': { character: '唱', strokes: 11, radicals: ['口', '昌'] },
  '哭': { character: '哭', strokes: 10, radicals: ['口', '犬'] },
  '吃': { character: '吃', strokes: 6, radicals: ['口', '乞'] },
  '呢': { character: '呢', strokes: 8, radicals: ['口', '尼'] },
  '吧': { character: '吧', strokes: 7, radicals: ['口', '巴'] },
  '吗': { character: '吗', strokes: 6, radicals: ['口', '马'] },
  '听': { character: '听', strokes: 7, radicals: ['口', '斤'] },
  '呼': { character: '呼', strokes: 8, radicals: ['口', '乎'] },

  // Grass radical (艹/草) family
  '草': { character: '草', strokes: 9, radicals: ['艹'] },
  '花': { character: '花', strokes: 7, radicals: ['艹', '化'] },
  '茶': { character: '茶', strokes: 9, radicals: ['艹', '木'] },
  '药': { character: '药', strokes: 9, radicals: ['艹', '约'] },
  '英': { character: '英', strokes: 8, radicals: ['艹', '央'] },
  '菜': { character: '菜', strokes: 11, radicals: ['艹', '采'] },
  '蓝': { character: '蓝', strokes: 13, radicals: ['艹', '监'] },
  '莲': { character: '莲', strokes: 10, radicals: ['艹', '连'] },

  // Complex characters for advanced levels
  '戈': { character: '戈', strokes: 4, radicals: ['戈'] },
  '戰': { character: '戰', strokes: 16, radicals: ['戈', '單'] },
  '術': { character: '術', strokes: 11, radicals: ['行', '术'] },
  '朝': { character: '朝', strokes: 12, radicals: ['月', '十', '日'] },
  '期': { character: '期', strokes: 12, radicals: ['月', '其'] },

  // Fire radical (火/灬) family
  '火': { character: '火', strokes: 4, radicals: ['火'] },
  '烈': { character: '烈', strokes: 10, radicals: ['火', '列'] },
  '热': { character: '热', strokes: 10, radicals: ['火'] },
  '煮': { character: '煮', strokes: 12, radicals: ['火', '者'] },
  '照': { character: '照', strokes: 13, radicals: ['火', '昭'] },

  // Hand radical (手/扌) family
  '手': { character: '手', strokes: 4, radicals: ['手'] },
  '打': { character: '打', strokes: 5, radicals: ['扌', '丁'] },
  '拉': { character: '拉', strokes: 8, radicals: ['扌', '立'] },
  '推': { character: '推', strokes: 11, radicals: ['扌', '隹'] },
  '接': { character: '接', strokes: 11, radicals: ['扌', '妾'] },

  // Heart radical (心/忄) family
  '心': { character: '心', strokes: 4, radicals: ['心'] },
  '想': { character: '想', strokes: 13, radicals: ['心', '相'] },
  '情': { character: '情', strokes: 11, radicals: ['忄', '青'] },
  '怕': { character: '怕', strokes: 8, radicals: ['忄', '白'] },
  '快': { character: '快', strokes: 7, radicals: ['忄', '夬'] },

  // Intermediate forms (for transformations)
  '亻': { character: '亻', strokes: 2, radicals: ['人'] },
  '才': { character: '才', strokes: 3, radicals: ['才'] },
  '寸': { character: '寸', strokes: 3, radicals: ['寸'] },
  '子': { character: '子', strokes: 3, radicals: ['子'] },
  '工': { character: '工', strokes: 3, radicals: ['工'] },
  '可': { character: '可', strokes: 5, radicals: ['口', '丁'] },
  '每': { character: '每', strokes: 7, radicals: ['母'] },
  '羊': { character: '羊', strokes: 6, radicals: ['羊'] },
  '永': { character: '永', strokes: 5, radicals: ['水'] },
};

// Transformation rules for radical removal
export const radicalTransformations: Record<string, Record<string, string>> = {
  // Remove 木 (wood radical)
  '木': {
    '休': '人',
    '材': '才',
    '村': '寸',
    '杏': '口',
    '李': '子',
    '林': '木',
    '森': '林',
    '本': '一',
    '末': '一',
  },

  // Remove 氵(water radical)
  '氵': {
    '江': '工',
    '河': '可',
    '湖': '胡',
    '海': '每',
    '波': '皮',
    '洋': '羊',
    '泳': '永',
  },

  // Remove 口 (mouth radical)
  '口': {
    '喝': '曷',
    '叫': '丩',
    '唱': '昌',
    '吃': '乞',
    '吧': '巴',
    '吗': '马',
    '听': '斤',
    '呼': '乎',
    '杏': '木',
    '可': '丁',
  },

  // Remove 艹 (grass radical)
  '艹': {
    '草': '早',
    '花': '化',
    '茶': '木',
    '英': '央',
    '菜': '采',
  },

  // Remove 人 (person radical)
  '人': {
    '休': '木',
  },

  // Remove 日 (sun radical)
  '日': {
    '朝': '月',
  },

  // Remove 月 (moon radical)
  '月': {
    '朝': '日',
    '期': '其',
  },

  // Remove 戈 (halberd radical)
  '戈': {
    '戰': '單',
  },
};

// Stroke reduction transformations (simplified)
export const strokeReductions: Record<number, Record<Hanzi, Hanzi>> = {
  1: {
    '本': '木',
    '末': '木',
    '才': '一',
    '寸': '一',
    '子': '一',
  },
  2: {
    '材': '木',
    '村': '木',
    '杏': '木',
    '李': '木',
    '工': '一',
    '口': '一',
    '可': '口',
  },
  3: {
    '木': '一',
    '口': '一', // Fallback option
  },
};

export function getCharacterInfo(char: Hanzi): CharacterInfo {
  return characterDatabase[char] || { character: char, strokes: 0, radicals: [] };
}

export function transformCharacter(
  char: Hanzi,
  radical: string
): Hanzi | null {
  const transforms = radicalTransformations[radical];
  return transforms?.[char] || null;
}

export function reduceStrokes(char: Hanzi, count: number): Hanzi | null {
  const reductions = strokeReductions[count];
  return reductions?.[char] || null;
}

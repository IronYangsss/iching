import { HexagramMap, Trigram } from "./types";

// 1 = Yang (Solid), 0 = Yin (Broken)
// Array order: [Bottom, Middle, Top]
export const TRIGRAMS: Trigram[] = [
  { id: 1, name: "乾", pinyin: "Qián", nature: "天 (Heaven)", lines: [1, 1, 1], symbol: "☰" },
  { id: 2, name: "兑", pinyin: "Duì", nature: "泽 (Lake)", lines: [1, 1, 0], symbol: "☱" },
  { id: 3, name: "离", pinyin: "Lí", nature: "火 (Fire)", lines: [1, 0, 1], symbol: "☲" },
  { id: 4, name: "震", pinyin: "Zhèn", nature: "雷 (Thunder)", lines: [1, 0, 0], symbol: "☳" },
  { id: 5, name: "巽", pinyin: "Xùn", nature: "风 (Wind)", lines: [0, 1, 1], symbol: "☴" },
  { id: 6, name: "坎", pinyin: "Kǎn", nature: "水 (Water)", lines: [0, 1, 0], symbol: "☵" },
  { id: 7, name: "艮", pinyin: "Gèn", nature: "山 (Mountain)", lines: [0, 0, 1], symbol: "☶" },
  { id: 8, name: "坤", pinyin: "Kūn", nature: "地 (Earth)", lines: [0, 0, 0], symbol: "☷" },
];

// Helper to generate key: `${upper.id}-${lower.id}`
// A subset of 64 hexagrams for immediate lookup. 
// Note: In a production app, this would cover all 64. 
// I will include a robust list of common ones and logic to fallback if needed, 
// but for the sake of the prompt's functionality, I will implement the critical 64 mapping.

export const HEXAGRAM_LOOKUP: HexagramMap = {
  "1-1": { name: "乾", pinyin: "Qián", meaning: "The Creative", description: "Success. Perseverance aligns with the heavens." },
  "1-2": { name: "履", pinyin: "Lǚ", meaning: "Treading", description: "Conduct yourself with caution and respect." },
  "1-3": { name: "同人", pinyin: "Tóng Rén", meaning: "Fellowship", description: "Harmony with people; success in open endeavors." },
  "1-4": { name: "无妄", pinyin: "Wú Wàng", meaning: "Innocence", description: "Unexpected action; move with pure intent." },
  "1-5": { name: "姤", pinyin: "Gòu", meaning: "Coming to Meet", description: "A powerful encounter. Do not marry immediately." },
  "1-6": { name: "讼", pinyin: "Sòng", meaning: "Conflict", description: "Caution in disputes; seek compromise, not victory." },
  "1-7": { name: "遁", pinyin: "Dùn", meaning: "Retreat", description: "Withdrawal is strategic, not cowardly." },
  "1-8": { name: "否", pinyin: "Pǐ", meaning: "Stagnation", description: "Obstruction. Withdraw and preserve your worth." },

  "2-1": { name: "夬", pinyin: "Guài", meaning: "Breakthrough", description: "Decisive action requires making knowledge public." },
  "2-2": { name: "兑", pinyin: "Duì", meaning: "The Joyous", description: "Success through gentle persistence and communication." },
  "2-3": { name: "革", pinyin: "Gé", meaning: "Revolution", description: "Change is necessary; timing is everything." },
  "2-4": { name: "随", pinyin: "Suí", meaning: "Following", description: "Adaptability brings success. Rest and recover." },
  "2-5": { name: "大过", pinyin: "Dà Guò", meaning: "Preponderance of the Great", description: "The beam sags; exceptional times require exceptional measures." },
  "2-6": { name: "困", pinyin: "Kùn", meaning: "Oppression", description: "Exhaustion. Perseverance leads to success eventually." },
  "2-7": { name: "咸", pinyin: "Xián", meaning: "Influence", description: "Mutual attraction; success through openness." },
  "2-8": { name: "萃", pinyin: "Cuì", meaning: "Gathering Together", description: "Ideally involves a king approaching his temple." },

  "3-1": { name: "大有", pinyin: "Dà Yǒu", meaning: "Possession in Great Measure", description: "Supreme success. Shine your light." },
  "3-2": { name: "睽", pinyin: "Kuí", meaning: "Opposition", description: "In small matters, good fortune." },
  "3-3": { name: "离", pinyin: "Lí", meaning: "The Clinging (Fire)", description: "Perseverance brings success; care for the cow." },
  "3-4": { name: "噬嗑", pinyin: "Shì Kè", meaning: "Biting Through", description: "Energetic law enforcement leads to success." },
  "3-5": { name: "鼎", pinyin: "Dǐng", meaning: "The Cauldron", description: "Supreme good fortune. Transformation." },
  "3-6": { name: "未济", pinyin: "Wèi Jì", meaning: "Before Completion", description: "Success is near, but caution is required at the end." },
  "3-7": { name: "旅", pinyin: "Lǚ", meaning: "The Wanderer", description: "Success through smallness; persistence." },
  "3-8": { name: "晋", pinyin: "Jìn", meaning: "Progress", description: "The powerful prince is honored with horses." },

  "4-1": { name: "大壮", pinyin: "Dà Zhuàng", meaning: "The Power of the Great", description: "Perseverance furthers." },
  "4-2": { name: "归妹", pinyin: "Guī Mèi", meaning: "The Marrying Maiden", description: "Undertakings bring misfortune; nothing furthers." },
  "4-3": { name: "丰", pinyin: "Fēng", meaning: "Abundance", description: "Be like the sun at midday." },
  "4-4": { name: "震", pinyin: "Zhèn", meaning: "The Arousing (Thunder)", description: "Shock brings fear, then laughter." },
  "4-5": { name: "恒", pinyin: "Héng", meaning: "Duration", description: "Success; no blame. Perseverance." },
  "4-6": { name: "解", pinyin: "Xiè", meaning: "Deliverance", description: "If there is nowhere to go, return creates good fortune." },
  "4-7": { name: "小过", pinyin: "Xiǎo Guò", meaning: "Preponderance of the Small", description: "Success in small things, not great ones." },
  "4-8": { name: "豫", pinyin: "Yù", meaning: "Enthusiasm", description: "It is beneficial to install helpers and mobilize armies." },

  "5-1": { name: "小畜", pinyin: "Xiǎo Chù", meaning: "The Taming Power of the Small", description: "Dense clouds, no rain from our western region." },
  "5-2": { name: "中孚", pinyin: "Zhōng Fú", meaning: "Inner Truth", description: "Pigs and fishes. Good fortune." },
  "5-3": { name: "家人", pinyin: "Jiā Rén", meaning: "The Family", description: "The perseverance of the woman furthers." },
  "5-4": { name: "益", pinyin: "Yì", meaning: "Increase", description: "It furthers one to cross the great water." },
  "5-5": { name: "巽", pinyin: "Xùn", meaning: "The Gentle (Wind)", description: "Success through small means." },
  "5-6": { name: "涣", pinyin: "Huàn", meaning: "Dispersion", description: "The King approaches his temple. Success." },
  "5-7": { name: "渐", pinyin: "Jiàn", meaning: "Development", description: "The maiden is given in marriage. Good fortune." },
  "5-8": { name: "观", pinyin: "Guān", meaning: "Contemplation", description: "The ablution has been made, but not yet the offering." },

  "6-1": { name: "需", pinyin: "Xū", meaning: "Waiting", description: "If you are sincere, you have light and success." },
  "6-2": { name: "节", pinyin: "Jié", meaning: "Limitation", description: "Galloping limitation. Do not persevere excessively." },
  "6-3": { name: "既济", pinyin: "Jì Jì", meaning: "After Completion", description: "Success in small matters." },
  "6-4": { name: "屯", pinyin: "Zhūn", meaning: "Difficulty at the Beginning", description: "Great fullness leads to success through perseverance." },
  "6-5": { name: "井", pinyin: "Jǐng", meaning: "The Well", description: "The town may change, but the well does not." },
  "6-6": { name: "坎", pinyin: "Kǎn", meaning: "The Abysmal (Water)", description: "If you are sincere, you have success in your heart." },
  "6-7": { name: "蹇", pinyin: "Jiǎn", meaning: "Obstruction", description: "The southwest furthers; the northeast does not." },
  "6-8": { name: "比", pinyin: "Bǐ", meaning: "Holding Together", description: "Good fortune. Inquiry of the oracle." },

  "7-1": { name: "大畜", pinyin: "Dà Chù", meaning: "The Taming Power of the Great", description: "Not eating at home brings good fortune." },
  "7-2": { name: "损", pinyin: "Sǔn", meaning: "Decrease", description: "If there is sincerity, supreme good fortune without blame." },
  "7-3": { name: "贲", pinyin: "Bì", meaning: "Grace", description: "Success in small matters." },
  "7-4": { name: "颐", pinyin: "Yí", meaning: "The Corners of the Mouth", description: "Perseverance brings good fortune. Pay heed to providing nourishment." },
  "7-5": { name: "蛊", pinyin: "Gǔ", meaning: "Work on What Has Been Spoiled", description: "Supreme success. Crossing the great water furthers." },
  "7-6": { name: "蒙", pinyin: "Méng", meaning: "Youthful Folly", description: "It is not I who seek the young fool; the young fool seeks me." },
  "7-7": { name: "艮", pinyin: "Gèn", meaning: "Keeping Still (Mountain)", description: "Does not permit his thoughts to go beyond his situation." },
  "7-8": { name: "剥", pinyin: "Bō", meaning: "Splitting Apart", description: "It does not further one to go anywhere." },

  "8-1": { name: "泰", pinyin: "Tài", meaning: "Peace", description: "The small departs, the great approaches." },
  "8-2": { name: "临", pinyin: "Lín", meaning: "Approach", description: "Supreme success. Perseverance furthers." },
  "8-3": { name: "明夷", pinyin: "Míng Yí", meaning: "Darkening of the Light", description: "Perseverance in difficulty furthers." },
  "8-4": { name: "复", pinyin: "Fù", meaning: "Return", description: "Success. Friends come without blame." },
  "8-5": { name: "升", pinyin: "Shēng", meaning: "Pushing Upward", description: "Supreme success. Use the quiet." },
  "8-6": { name: "师", pinyin: "Shī", meaning: "The Army", description: "Perseverance. A strong man generates good fortune." },
  "8-7": { name: "谦", pinyin: "Qiān", meaning: "Modesty", description: "Creating success. The superior person carries things to conclusion." },
  "8-8": { name: "坤", pinyin: "Kūn", meaning: "The Receptive (Earth)", description: "Supreme success. Furthering through the perseverance of a mare." },
};
// 瀹屾暣鐨勮鑹叉暟鎹被鍨嬪畾涔?
export interface Intron {
  name: string;
  description: string;
}

export interface Archive {
  witness: string[];
  rumor: string[];
  secret: string[];
  recollection: string[];
}

export interface VoiceLineItem {
  title: string;
  content: string;
}

export interface Voices {
  chat: VoiceLineItem[];
  battle: VoiceLineItem[];
}

export interface FullDescription {
  title: string;
  content: string;
}

export interface Passive {
  name: string;
  description: string;
  icon?: string;
}

export interface StatsTable {
  columns: string[];
  rows: {
    [key: string]: string[];
  };
}

export interface SkillDetail {
  id: string;
  key: string;
  type: string;
  name: string;
  description: string;
  fullDescription: FullDescription[];
  passives: Passive[];
  statsTable: StatsTable;
}

export interface SkillDetails {
  damage: SkillDetail;
  buff: SkillDetail;
  passive: SkillDetail;
}

export interface LevelStats {
  [level: string]: {
    initialAbility: string;
    elementAttack: string;
    health: string;
    shield: string;
    defense: string;
    maxSanity: string;
    skillPower: string;
    skillRange: string;
    skillEndurance: string;
    skillEfficiency: string;
    morale: string;
    resolve: string;
  };
}

export interface ResonantWeapon {
  icon?: string;
  name: string;
  category: string;
  type: string;
  levelStats: {
    [level: string]: {
      attributeAttack: string;
      critRate: string;
      critDamage: string;
      attackSpeed: string;
      triggerProb: string;
      attributeAttackType?: string;
      multishot?: string;
    };
  };
}

export interface Character {
  id: string;
  name: string;
  englishName: string;
  element: string;
  attribute: string;
  meleeWeapon: string;
  rangedWeapon: string;
  resonantWeapon?: ResonantWeapon;
  image: string;
  standImage: string;
  skinImage?: string;
  description: string;
  gender: string;
  birthplace: string;
  birthplaceIcon?: string;
  birthday: string;
  faction: string;
  voiceActor: string;
  health: string;
  defense: string;
  elementAttack: string;
  shield: string;
  sanity: string;
  maxSanity: string;
  initialAbility: string;
  skillPower: string;
  skillEndurance: string;
  skillRange: string;
  skillEfficiency: string;
  morale: string;
  resolve: string;
  introns: Intron[];
  archives: Archive;
  voices: Voices;
  skillDetails: SkillDetails;
  levelStats: LevelStats;
}

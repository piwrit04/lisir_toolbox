import { Character } from '../types';

export const phoxhunter: Character = {
  id: 'phoxhunter',
  name: '狩月人',
  englishName: 'Phoxhunter',
  element: 'Lumino',
  attribute: '光',
  meleeWeapon: '单手剑',
  rangedWeapon: '突击枪',
  resonantWeapon: undefined,
  image: '/images/portrait/phoxhunter.png', 
  standImage: '/images/portrait/phoxhunter.png',
  skinImage: '/images/skin/phoxhunter.png',
  description: '你自一场险境生还，被放逐在长冬的北境艰难求生。',
  gender: '女',
  birthplace: '未知',
  birthplaceIcon: '/images/birthplace/none.png',
  birthday: '未知',
  faction: '未知',
  voiceActor: '巩大方（女）/邓宥希（男）',
  health: '120',
  defense: '300',
  elementAttack: '22',
  shield: '120',
  sanity: '',
  maxSanity: '100',
  initialAbility: '/',
  skillPower: '100%',
  skillEndurance: '100%',
  skillRange: '100%',
  skillEfficiency: '100%',
  morale: '0%',
  resolve: '0%',
  introns: [
    { name: '第一根源', description: '自身带有[白炽]时，[晨昏]的剑气伤害提高70.0%。' },
    { name: '第二根源', description: '释放[飞芒]时，生成1个半径10米[棱镜]领域，持续10秒。领域内的敌人被持续附加移动速度降低50.0%的效果。' },
    { name: '第三根源', description: '[晨昏]等级+2，[散射]等级+1。' },
    { name: '第四根源', description: '释放技能时，自身获得1层攻击速度提高9.0%的效果持续12秒，最多叠加4层。' },
    { name: '第五根源', description: '[飞芒]等级+2，[散射]等级+1。' },
    { name: '第六根源', description: '[白炽]额外提供暴击率提高54.0%的效果。' }
  ],
  archives: {
    witness: ['暂无'],
    rumor: ['暂无'],
    secret: ['暂无'],
    recollection: ['暂无']
  },
  voices: {
    chat: [
      { title: '', content: '' },
      { title: '', content: '' }
    ],
    battle: [
      { title: '', content: '' },
      { title: '', content: '' }
    ]
  },
    skillDetails: {
      damage: {
            id: "damage",
            key: "E",
            type: "伤害",
            name: "晨昏",
            description: "",
            fullDescription: [
                  {
                        title: "晨昏",
                        content: "释放2道剑气，对命中的敌人造成光属性伤害，并必定触发光属性额外效果。"
                  }
            ],
            passives: [
                  {
                        name: "技能耐久提升",
                        description: "技能耐久提升+6%",
                        icon: "/images/skill_node/skill_duration.png"
                  },
                  {
                        name: "技能耐久提升",
                        description: "技能耐久提升+9%",
                        icon: "/images/skill_node/skill_duration.png"
                  }
            ],
            statsTable: {
                  columns: [
                        "神智消耗",
                        "伤害",
                        "伤害半径"
                  ],
                  rows: {
                        0: [
                              "技能效益",
                              "技能威力",
                              "技能范围"
                        ],
                        1: [
                              "15",
                              "476.0%",
                              "10.0米"
                        ],
                        2: [
                              "15",
                              "583.0%",
                              "10.0米"
                        ],
                        3: [
                              "15",
                              "690%",
                              "10.0米"
                        ],
                        4: [
                              "15",
                              "797%",
                              "10.0米"
                        ],
                        5: [
                              "15",
                              "904%",
                              "10.0米"
                        ],
                        6: [
                              "15",
                              "1011%",
                              "10.0米"
                        ],
                        7: [
                              "15",
                              "1118%",
                              "10.0米"
                        ],
                        8: [
                              "15",
                              "1225%",
                              "10.0米"
                        ],
                        9: [
                              "15",
                              "1332%",
                              "10.0米"
                        ],
                        10: [
                              "15",
                              "1439%",
                              "10.0米"
                        ],
                        11: [
                              "15",
                              "1546%",
                              "10.0米"
                        ],
                        12: [
                              "15",
                              "1653%",
                              "10.0米"
                        ]
                  }
            }
      },
      buff: {
            id: "buff",
            key: "Q",
            type: "增益",
            name: "飞芒",
            description: "",
            fullDescription: [
                  {
                        title: "飞芒",
                        content: "对周围敌人造成光属性伤害，为自身和队友附加超限护盾，并附加[白炽]。"
                  },
                  {
                        title: "白炽",
                        content: "造成的武器伤害提高。"
                  }
            ],
            passives: [
                  {
                        name: "技能范围提升",
                        description: "技能范围提升+12%",
                        icon: "/images/skill_node/skill_range.png"
                  },
                  {
                        name: "技能范围提升",
                        description: "技能范围提升+18%",
                        icon: "/images/skill_node/skill_range.png"
                  }
            ],
            statsTable: {
                  columns: [
                        "神智消耗",
                        "伤害",
                        "伤害半径",
                        "超限护盾",
                        "持续时间",
                        "造成武器伤害提高"
                  ],
                  rows: {
                        0: [
                              "技能效益",
                              "技能威力",
                              "技能范围",
                              "技能威力",
                              "技能耐久",
                              "/"
                        ],
                        1: [
                              "35",
                              "702％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "15％"
                        ],
                        2: [
                              "35",
                              "859％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "19％"
                        ],
                        3: [
                              "35",
                              "1016%",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "23％"
                        ],
                        4: [
                              "35",
                              "1173%",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "27％"
                        ],
                        5: [
                              "35",
                              "1330％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "31％"
                        ],
                        6: [
                              "35",
                              "1487％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "35％"
                        ],
                        7: [
                              "35",
                              "1644％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "39％"
                        ],
                        8: [
                              "35",
                              "1801％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "43％"
                        ],
                        9: [
                              "35",
                              "1958％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "47％"
                        ],
                        10: [
                              "35",
                              "2115％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "51％"
                        ],
                        11: [
                              "35",
                              "2272％",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "55％"
                        ],
                        12: [
                              "35",
                              "2429%",
                              "10米",
                              "5.0％护盾",
                              "12秒",
                              "59％"
                        ]
                  }
            }
      },
      passive: {
            id: "passive",
            key: "P",
            type: "被动",
            name: "散射",
            description: "",
            fullDescription: [
                  {
                        title: "散射",
                        content: "造成伤害触发光属性额外效果时，在目标处造成次光属性范围伤害。效果每0.5秒最多触发1次。"
                  }
            ],
            passives: [
                  {
                        name: "流光",
                        description: "释放[飞芒]时，为自身和队友附加触发概率提高效果。\n持续时间 12秒\n触发概率提高 100%",
                        icon: "/images/skill_node/skill_node_1.png"
                  },
                  {
                        name: "锋锐",
                        description: "[仅在作为协战同伴登场时生效]\n自身和队友造成的武器伤害提高。\n造成武器伤害提高 8.0%",
                        icon: "/images/skill_node/skill_node_2.png"
                  }
            ],
            statsTable: {
                  columns: [
                        "伤害",
                        "伤害半径"
                  ],
                  rows: {
                        0: [
                              "技能威力",
                              "技能范围"
                        ],
                        1: [
                              "201％",
                              "3米"
                        ],
                        2: [
                              "257％",
                              "3米"
                        ],
                        3: [
                              "313％",
                              "3米"
                        ],
                        4: [
                              "369％",
                              "3米"
                        ],
                        5: [
                              "425％",
                              "3米"
                        ],
                        6: [
                              "481％",
                              "3米"
                        ],
                        7: [
                              "537％",
                              "3米"
                        ],
                        8: [
                              "593％",
                              "3米"
                        ],
                        9: [
                              "649％",
                              "3米"
                        ],
                        10: [
                              "705％",
                              "3米"
                        ],
                        11: [
                              "761％",
                              "3米"
                        ],
                        12: [
                              "817％",
                              "3米"
                        ]
                  }
            }
      }
},
    levelStats: {
    '1': {
      initialAbility: '/',
      elementAttack: '22',
      health: '120',
      shield: '120',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    },
    '20': {
      initialAbility: '/',
      elementAttack: '56.97',
      health: '311',
      shield: '311',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    },
    '30': {
      initialAbility: '冒险家',
      elementAttack: '83.43',
      health: '455',
      shield: '455',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    },
    '40': {
      initialAbility: '/',
      elementAttack: '114.25',
      health: '623',
      shield: '623',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    },
    '50': {
      initialAbility: '全神灌注',
      elementAttack: '146.12',
      health: '797',
      shield: '797',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    },
    '60': {
      initialAbility: '/',
      elementAttack: '188.51',
      health: '1028',
      shield: '1028',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    },
    '70': {
      initialAbility: '/',
      elementAttack: '224.67',
      health: '1225',
      shield: '1225',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    },
    '80': {
      initialAbility: '/',
      elementAttack: '276.15',
      health: '1506',
      shield: '1506',
      defense: '300',
      maxSanity: '100',
      skillPower: '100%',
      skillRange: '100%',
      skillEndurance: '100%',
      skillEfficiency: '100%',
      morale: '0%',
      resolve: '0%'
    }
    }
};

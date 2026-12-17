// 角色培养数据集（133 名角色）：武器、圣遗物、天赋优先级、主词条、配队、培养建议
// 由 tools/build-site.js 生成，请勿手改；中文内容维护在 tools/zh-builds*.js
const CHARACTERS = [
  {
    "id": "aino",
    "avatar": "assets/img/avatars/aino.png",
    "name": "爱诺",
    "element": "水",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "西风弓",
        "note": "充能循环，平民首选"
      },
      {
        "name": "匣里灭辰",
        "note": "水伤+暴击，后台伤害拉满"
      },
      {
        "name": "若水",
        "note": "生命拐+伤害，毕业替代"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能转大招增伤，毕业首选"
      },
      {
        "name": "沉沦之心 4件",
        "note": "后台水伤流"
      },
      {
        "name": "千岩牢固 2 + 沉沦之心 2",
        "note": "过渡方案"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "爱诺月绽放队: 爱诺+纳西妲+行秋+白术",
      "爱诺超绽放队: 爱诺+纳西妲+行秋+菲谢尔"
    ],
    "tip": "水系后台挂水副C，配合草系与月反应队收益极高；大招期间高频挂水。"
  },
  {
    "id": "albedo",
    "avatar": "assets/img/avatars/albedo.png",
    "name": "阿贝多",
    "element": "岩",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤+暴击，后台伤害拉满"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御力流，结晶伤害核心"
      },
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐+护盾"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗，草系反应队用"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "阿贝多纯岩队: 阿贝多+钟离+娜维娅+五郎",
      "阿贝多绽放队: 阿贝多+纳西妲+行秋+白术"
    ],
    "tip": "岩系后台副C，结晶伤害与全队元素精通拐；纯岩队核心。"
  },
  {
    "id": "alhaitham",
    "avatar": "assets/img/avatars/alhaitham.png",
    "name": "艾尔海森",
    "element": "草",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗，激化队核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "激化雷伤流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "艾尔海森激化队: 艾尔海森+纳西妲+八重神子+钟离",
      "艾尔海森超绽放队: 艾尔海森+纳西妲+行秋+白术"
    ],
    "tip": "草系站场主C，梦境机制；激化队核心输出。"
  },
  {
    "id": "aloy",
    "avatar": "assets/img/avatars/aloy.png",
    "name": "埃洛伊",
    "element": "冰",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "极寒的领到之弓",
        "note": "冰伤特化"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗辅助"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "艾莉冻结队: 艾莉+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系后台副C，冰元素精通拐；冻结队可用。"
  },
  {
    "id": "alyosha",
    "avatar": "assets/img/avatars/alyosha.png",
    "name": "阿罗夏",
    "element": "雷",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "艾莉丝激化队: 艾莉丝+艾尔海森+纳西妲+钟离"
    ],
    "tip": "雷系辅助，能量转换与雷附着；激化队可用。"
  },
  {
    "id": "amber",
    "avatar": "assets/img/avatars/amber.png",
    "name": "安柏",
    "element": "火",
    "weaponType": "弓",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "反曲弓",
        "note": "免费获取"
      },
      {
        "name": "弓·风花之颂",
        "note": "活动获取"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "安达洛克蒸发队: 安达洛克+行秋+香菱+班尼特"
    ],
    "tip": "火系后台副C，蓄力箭；早期过渡角色。"
  },
  {
    "id": "anastasya",
    "avatar": "assets/img/avatars/anastasya.png",
    "name": "安娜丝塔夏",
    "element": "冰",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "银昼",
        "note": "五星专武，星反应增伤"
      },
      {
        "name": "若水",
        "note": "爆发伤害"
      },
      {
        "name": "阿莫斯之弓",
        "note": "输出过渡"
      },
      {
        "name": "终末嗟叹之诗",
        "note": "辅助形态可选"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冰伤输出流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能爆发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "暴击流备选"
      }
    ],
    "mainStats": {
      "sands": "攻击力%/充能效率",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "安娜丝塔夏星超导队: 安娜丝塔夏+达妮卡+菲谢尔+钟离",
      "安娜丝塔夏星扩散队: 安娜丝塔夏+枫原万叶+芙宁娜+班尼特"
    ],
    "tip": "冰系星超导/星扩散体系核心，前后场双形态自由切换；专武「银昼」，兼有治疗能力。"
  },
  {
    "id": "arataki_itto",
    "avatar": "assets/img/avatars/arataki_itto.png",
    "name": "荒泷一斗",
    "element": "岩",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御力流核心"
      },
      {
        "name": "千岩牢固 4件",
        "note": "防御拐流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "防御力/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "一斗纯岩队: 一斗+五郎+钟离+阿贝多",
      "一斗月结晶队: 一斗+五郎+那维莱特+芙宁娜"
    ],
    "tip": "岩系站场主C，防御力体系；需纯岩队支撑。"
  },
  {
    "id": "arlecchino",
    "avatar": "assets/img/avatars/arlecchino.png",
    "name": "阿蕾奇诺",
    "element": "火",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "蒸发过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "奥黛塔蒸发队: 奥黛塔+香菱+行秋+班尼特",
      "奥黛塔纯火队: 奥黛塔+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，重击机制；深渊表现强势。"
  },
  {
    "id": "baizhu",
    "avatar": "assets/img/avatars/baizhu.png",
    "name": "白术",
    "element": "草",
    "weaponType": "法器",
    "rarity": 5,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "白羽心弦",
        "note": "生命值治疗首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "海染砗磲 4件",
        "note": "治疗泡流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/生命值%",
      "goblet": "生命值%",
      "circlet": "治疗加成"
    },
    "teams": [
      "白术绽放队: 白术+纳西妲+行秋+阿贝多"
    ],
    "tip": "水系治疗，梦境机制；绽放队可用。"
  },
  {
    "id": "barbara",
    "avatar": "assets/img/avatars/barbara.png",
    "name": "芭芭拉",
    "element": "水",
    "weaponType": "法器",
    "rarity": 4,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "试作金珀",
        "note": "治疗特化，免费获取"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "海染砗磲 4件",
        "note": "治疗泡流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      }
    ],
    "mainStats": {
      "sands": "充能效率/生命值%",
      "goblet": "生命值%",
      "circlet": "治疗加成"
    },
    "teams": [
      "芭芭拉冻结队: 芭芭拉+神里绫华+莫娜+重云"
    ],
    "tip": "水系治疗，大招持续挂水；探索与深渊双修。"
  },
  {
    "id": "beidou",
    "avatar": "assets/img/avatars/beidou.png",
    "name": "北斗",
    "element": "雷",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "北斗感电队: 北斗+菲谢尔+行秋+凯亚",
      "北斗超绽放队: 北斗+纳西妲+行秋+白术"
    ],
    "tip": "雷系后台副C，雷元素伤害；感电与超绽放队可用。"
  },
  {
    "id": "bennett",
    "avatar": "assets/img/avatars/bennett.png",
    "name": "班尼特",
    "element": "火",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻·好运剑",
      "技能·热情过载",
      "大招·美妙旅程"
    ],
    "talentNote": "大招是价值核心，技能按充能循环升；普攻不点。",
    "weapons": [
      {
        "name": "西风剑",
        "note": "充能循环，免费获取"
      },
      {
        "name": "暗铁剑",
        "note": "充能兼顾，平替"
      },
      {
        "name": "风鹰剑",
        "note": "充能+治疗，兼顾生存"
      }
    ],
    "artifacts": [
      {
        "name": "充能沙漏 + 攻击杯 + 充能头",
        "note": "充能效率是命门，大招需要快速充能"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能转增伤，平替方案"
      },
      {
        "name": "宗室 4件",
        "note": "全队攻击加成核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减火抗辅助"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "治疗加成/暴击率"
    },
    "teams": [
      "班尼特蒸发队: 班尼特+香菱+行秋+重云",
      "班尼特纯火队: 班尼特+迪卢克+香菱+夏洛蒂",
      "班尼特激化队: 班尼特+纳西妲+艾尔海森+钟离"
    ],
    "tip": "六星战神：大招治疗+攻击加成，任何队伍都能塞。充能是硬需求，200%起步。"
  },
  {
    "id": "candace",
    "avatar": "assets/img/avatars/candace.png",
    "name": "坎蒂丝",
    "element": "水",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "技能伤害流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗辅助"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "坎黛丝绽放队: 坎黛丝+纳西妲+行秋+白术"
    ],
    "tip": "水系长柄辅助，重击附魔与抗打断，绽放队可用；大招期间挂水。"
  },
  {
    "id": "charlotte",
    "avatar": "assets/img/avatars/charlotte.png",
    "name": "夏洛蒂",
    "element": "冰",
    "weaponType": "法器",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "夏洛蒂纯火队: 夏洛蒂+香菱+班尼特+迪卢克"
    ],
    "tip": "火法器站场副C，侦查收益；纯火队可用。"
  },
  {
    "id": "chasca",
    "avatar": "assets/img/avatars/chasca.png",
    "name": "恰斯卡",
    "element": "风",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "恰斯卡纯岩队: 恰斯卡+钟离+娜维娅+五郎"
    ],
    "tip": "岩系站场主C，弓箭机制；纯岩队可用。"
  },
  {
    "id": "chevreuse",
    "avatar": "assets/img/avatars/chevreuse.png",
    "name": "夏沃蕾",
    "element": "火",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "火伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减火抗"
      },
      {
        "name": "宗室 4件",
        "note": "攻击拐"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "夏沃蕾蒸发队: 夏沃蕾+香菱+行秋+班尼特"
    ],
    "tip": "火系长柄辅助，护盾与抗打断，蒸发队可用。"
  },
  {
    "id": "chiori",
    "avatar": "assets/img/avatars/chiori.png",
    "name": "千织",
    "element": "岩",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "千织纯岩队: 千织+钟离+娜维娅+五郎"
    ],
    "tip": "岩系辅助，梦境机制；纯岩队可用。"
  },
  {
    "id": "chongyun",
    "avatar": "assets/img/avatars/chongyun.png",
    "name": "重云",
    "element": "冰",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "冰伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      },
      {
        "name": "冰元素 2+宗室 2",
        "note": "过渡"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "重云融化队: 重云+班尼特+香菱+行秋",
      "重云冰队: 重云+神里绫华+莫娜+迪奥娜"
    ],
    "tip": "冰系辅助，冰附魔与冰伤；融化与冻结队可用。"
  },
  {
    "id": "citlali",
    "avatar": "assets/img/avatars/citlali.png",
    "name": "茜特菈莉",
    "element": "冰",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "神里综艺",
        "note": "草伤首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "茜特菈莉烈绽放队: 茜特菈莉+纳西妲+行秋+白术"
    ],
    "tip": "草系站场主C，绽放机制；烈绽放队核心。"
  },
  {
    "id": "clorinde",
    "avatar": "assets/img/avatars/clorinde.png",
    "name": "克洛琳德",
    "element": "雷",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "克洛琳德枫丹队: 克洛琳德+那维莱特+芙宁娜+哥伦比娅"
    ],
    "tip": "水系单手剑站场主C，猎印机制；枫丹体系核心。"
  },
  {
    "id": "collei",
    "avatar": "assets/img/avatars/collei.png",
    "name": "柯莱",
    "element": "草",
    "weaponType": "弓",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "王下近侍",
        "note": "普攻流首选"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "黄金剧团 4件",
        "note": "战技流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "柯莱绽放队: 柯莱+纳西妲+行秋+白术"
    ],
    "tip": "草系副C，召唤机制；绽放队可用。"
  },
  {
    "id": "columbina",
    "avatar": "assets/img/avatars/columbina.png",
    "name": "哥伦比娅",
    "element": "水",
    "weaponType": "法器",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "防御力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "哥伦比娅月结晶队: 哥伦比娅+那维莱特+芙宁娜+琳妮特"
    ],
    "tip": "岩系辅助，护盾与结晶；纯岩队可用。"
  },
  {
    "id": "cyno",
    "avatar": "assets/img/avatars/cyno.png",
    "name": "赛诺",
    "element": "雷",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "赛诺纯雷队: 赛诺+菲谢尔+丽莎+凯亚"
    ],
    "tip": "雷系站场主C，狼形态；纯雷队可用。"
  },
  {
    "id": "dahlia",
    "avatar": "assets/img/avatars/dahlia.png",
    "name": "塔利雅",
    "element": "水",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "白羽心弦",
        "note": "生命值治疗首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "海染砗磲 4件",
        "note": "治疗泡流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/生命值%",
      "goblet": "生命值%",
      "circlet": "治疗加成"
    },
    "teams": [
      "达达利亚绽放队: 达达利亚+纳西妲+行秋+白术"
    ],
    "tip": "草系治疗，梦境机制；绽放队可用。"
  },
  {
    "id": "danica",
    "avatar": "assets/img/avatars/danica.png",
    "name": "达妮卡",
    "element": "雷",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "春潮",
        "note": "五星专武，辅助与输出兼顾"
      },
      {
        "name": "西风大剑",
        "note": "充能循环，队辅首选"
      },
      {
        "name": "祭礼大剑",
        "note": "充能过渡"
      },
      {
        "name": "螭骨剑",
        "note": "前台输出形态可用"
      }
    ],
    "artifacts": [
      {
        "name": "宗室 4件",
        "note": "全队攻击力增益"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能循环"
      },
      {
        "name": "如雷的盛怒 4件",
        "note": "前台输出形态"
      }
    ],
    "mainStats": {
      "sands": "充能效率/攻击力%",
      "goblet": "雷元素伤害加成/攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "达妮卡星超导队: 达妮卡+安娜丝塔夏+菲谢尔+钟离",
      "达妮卡双雷队: 达妮卡+雷电将军+班尼特+香菱"
    ],
    "tip": "雷系后台盾辅兼减抗拐，星超导体系核心；护盾、协同雷伤与全队攻击力增益兼备，也可切前台输出。"
  },
  {
    "id": "dehya",
    "avatar": "assets/img/avatars/dehya.png",
    "name": "迪希雅",
    "element": "火",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "蒸发过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "迪希雅蒸发队: 迪希雅+香菱+行秋+班尼特",
      "迪希雅纯火队: 迪希雅+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，重击机制；蒸发与纯火双修。"
  },
  {
    "id": "diluc",
    "avatar": "assets/img/avatars/diluc.png",
    "name": "迪卢克",
    "element": "火",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻·逆焰之刃",
      "技能·逆焰之刃·焰沃",
      "大招·逆焰之刃·焚天"
    ],
    "talentNote": "普攻+重击是主要输出，技能与大招按需；蒸发队需堆充能。",
    "weapons": [
      {
        "name": "桂木斩长正",
        "note": "锻造大剑，充能+技能回能，蒸发队适配，免费获取"
      },
      {
        "name": "螭骨剑",
        "note": "事件获取，重击增伤，迪卢克经典四星"
      },
      {
        "name": "狼的末路",
        "note": "专武，普攻+大招双收益"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能转大招增伤，蒸发队首选"
      },
      {
        "name": "绝缘 2 + 追忆 2",
        "note": "过渡充能散件"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "纯火流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "迪卢克蒸发队: 迪卢克+行秋+香菱+班尼特",
      "迪卢克纯火队: 迪卢克+香菱+班尼特+夏洛蒂"
    ],
    "tip": "蒸发队主C：普攻+重击+大招火伤。护盾是硬需求，重击流需堆充能。"
  },
  {
    "id": "diona",
    "avatar": "assets/img/avatars/diona.png",
    "name": "迪奥娜",
    "element": "冰",
    "weaponType": "弓",
    "rarity": 4,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风剑",
        "note": "充能辅助首选"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      },
      {
        "name": "暗铁剑",
        "note": "充能兼顾"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "防御力%",
      "circlet": "治疗加成/暴击率"
    },
    "teams": [
      "迪奥娜冻结队: 迪奥娜+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系治疗/护盾辅助；冻结队核心奶妈。"
  },
  {
    "id": "dori",
    "avatar": "assets/img/avatars/dori.png",
    "name": "多莉",
    "element": "雷",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风剑",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "暗铁剑",
        "note": "充能兼顾"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "海染砗磲 4件",
        "note": "治疗泡"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "生命值%",
      "circlet": "治疗加成"
    },
    "teams": [
      "多莉超绽放队: 多莉+纳西妲+行秋+白术"
    ],
    "tip": "雷系治疗，梦境机制；超绽放队可用。"
  },
  {
    "id": "durin",
    "avatar": "assets/img/avatars/durin.png",
    "name": "杜林",
    "element": "火",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "防御力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "迪卢克纯岩队: 迪卢克+钟离+娜维娅+五郎"
    ],
    "tip": "岩系辅助，护盾机制；纯岩队可用。"
  },
  {
    "id": "emilie",
    "avatar": "assets/img/avatars/emilie.png",
    "name": "艾梅莉埃",
    "element": "草",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "艾梅莉埃蒸发队: 艾梅莉埃+香菱+行秋+班尼特"
    ],
    "tip": "火系站场副C，梦境机制；蒸发与纯火双修。"
  },
  {
    "id": "escoffier",
    "avatar": "assets/img/avatars/escoffier.png",
    "name": "爱可菲",
    "element": "冰",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "火伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减火抗"
      },
      {
        "name": "宗室 4件",
        "note": "攻击拐"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "埃洛伊蒸发队: 埃洛伊+香菱+行秋+班尼特"
    ],
    "tip": "火系长柄辅助，能量与抗打断；蒸发队可用。"
  },
  {
    "id": "eula",
    "avatar": "assets/img/avatars/eula.png",
    "name": "优菈",
    "element": "冰",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "优菈物理队: 优菈+雷泽+菲谢尔+罗莎莉亚",
      "优菈冻结队: 优菈+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系站场主C，大招冰伤；物理与冰双修。"
  },
  {
    "id": "faruzan",
    "avatar": "assets/img/avatars/faruzan.png",
    "name": "珐露珊",
    "element": "风",
    "weaponType": "弓",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "终末嗟叹之诗",
        "note": "精通攻击拐首选"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "珐露珊激化队: 珐露珊+艾尔海森+纳西妲+钟离"
    ],
    "tip": "风系辅助，弓箭减抗；激化队核心拐。"
  },
  {
    "id": "fischl",
    "avatar": "assets/img/avatars/fischl.png",
    "name": "菲谢尔",
    "element": "雷",
    "weaponType": "弓",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "冬极白星",
        "note": "后台伤害首选"
      },
      {
        "name": "绝弦",
        "note": "精通流"
      },
      {
        "name": "弓 · 风花之颂",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "菲谢尔激化队: 菲谢尔+纳西妲+艾尔海森+钟离",
      "菲谢尔超绽放队: 菲谢尔+纳西妲+行秋+白术"
    ],
    "tip": "雷系后台副C，至幻书；激化与超绽放双修。"
  },
  {
    "id": "flins",
    "avatar": "assets/img/avatars/flins.png",
    "name": "菲林斯",
    "element": "雷",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风法器",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "水伤流"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "技能伤害流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "菲林斯绽放队: 菲林斯+纳西妲+行秋+白术"
    ],
    "tip": "水系辅助，梦境机制；绽放队可用。"
  },
  {
    "id": "freminet",
    "avatar": "assets/img/avatars/freminet.png",
    "name": "菲米尼",
    "element": "冰",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "冰伤充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "冰伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "弗兰姆星超导队: 弗兰姆+桑多涅+八重神子+菲谢尔"
    ],
    "tip": "冰系站场主C，潜艇机制；星超导体系核心。"
  },
  {
    "id": "furina",
    "avatar": "assets/img/avatars/furina.png",
    "name": "芙宁娜",
    "element": "水",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻·沙龙之舞",
      "技能·万众狂欢",
      "大招·万水流涌"
    ],
    "talentNote": "技能与大招决定增伤面板，普攻几乎不用点（技能普攻版除外）。",
    "weapons": [
      {
        "name": "圣显之钥",
        "note": "专武，生命值拐+全队元素精通，增伤面板拉满"
      },
      {
        "name": "西风剑",
        "note": "充能循环，平民过渡"
      },
      {
        "name": "天目影打刀",
        "note": "充能+增伤，深渊平替"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "技能施放后普攻伤害大增，芙宁娜增伤核心"
      },
      {
        "name": "黄金剧团 2 + 千岩 2",
        "note": "过渡方案"
      },
      {
        "name": "海染砗磲 4件",
        "note": "治疗泡流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/生命值%",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "芙宁娜枫丹队: 芙宁娜+那维莱特+哥伦比娅+琳妮特",
      "芙宁娜纯火队: 芙宁娜+香菱+班尼特+迪卢克"
    ],
    "tip": "全能增伤拐：生命值越高增伤越多，可以适配任意元素队。技能等级优先，大招按需。"
  },
  {
    "id": "gaming",
    "avatar": "assets/img/avatars/gaming.png",
    "name": "嘉明",
    "element": "火",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "蒸发过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "嘉明蒸发队: 嘉明+香菱+行秋+班尼特",
      "嘉明纯火队: 嘉明+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，重击机制；蒸发与纯火双修，需要攻击拐。"
  },
  {
    "id": "ganyu",
    "avatar": "assets/img/avatars/ganyu.png",
    "name": "甘雨",
    "element": "冰",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻·寒霜之矢",
      "技能·山泽麟迹",
      "大招·降众天华"
    ],
    "talentNote": "二段蓄力是主要输出，技能与普攻同步升，大招按需。",
    "weapons": [
      {
        "name": "试作澹月",
        "note": "蓄力特化，免费获取"
      },
      {
        "name": "阿莫斯之弓",
        "note": "蓄力伤害拉满，深渊平替"
      },
      {
        "name": "冬极白星",
        "note": "专武，蓄力与大招兼顾"
      },
      {
        "name": "试做澹月",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结队毕业：冻结增伤+冰伤"
      },
      {
        "name": "冰风 2 + 冰套 2",
        "note": "融化/永冻过渡方案"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "大招流"
      },
      {
        "name": "追忆之注连 4件",
        "note": "蓄力流过渡"
      }
    ],
    "mainStats": {
      "sands": "攻击力%/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "甘雨冻结队: 甘雨+神里绫华+莫娜+万叶",
      "甘雨融化队: 甘雨+班尼特+香菱+重云"
    ],
    "tip": "二段蓄力融化/永冻主C：蓄力箭+大招冻结覆盖。护盾是硬需求，重击流需堆充能。"
  },
  {
    "id": "gorou",
    "avatar": "assets/img/avatars/gorou.png",
    "name": "五郎",
    "element": "岩",
    "weaponType": "弓",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助首选"
      },
      {
        "name": "西风长枪",
        "note": "充能辅助"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "防御拐核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "防御力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "五郎纯岩队: 五郎+荒泷一斗+钟离+阿贝多",
      "五郎月结晶队: 五郎+那维莱特+芙宁娜+娜维娅"
    ],
    "tip": "岩系辅助，防御力拐；纯岩队核心。"
  },
  {
    "id": "hu_tao",
    "avatar": "assets/img/avatars/hu_tao.png",
    "name": "胡桃",
    "element": "火",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "护摩之杖",
        "note": "生命值流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/生命值%",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "胡桃蒸发队: 胡桃+行秋+香菱+钟离",
      "胡桃纯火队: 胡桃+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，生命值体系；蒸发流核心。"
  },
  {
    "id": "iansan",
    "avatar": "assets/img/avatars/iansan.png",
    "name": "伊安珊",
    "element": "雷",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "伊安珊激化队: 伊安珊+艾尔海森+纳西妲+钟离"
    ],
    "tip": "雷系辅助，攻速与雷附着；激化队可用。"
  },
  {
    "id": "ifa",
    "avatar": "assets/img/avatars/ifa.png",
    "name": "伊法",
    "element": "风",
    "weaponType": "法器",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "伊法纯岩队: 伊法+钟离+娜维娅+五郎"
    ],
    "tip": "岩系副C，战技结晶伤害；纯岩队可用。"
  },
  {
    "id": "illuga",
    "avatar": "assets/img/avatars/illuga.png",
    "name": "叶洛亚",
    "element": "岩",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "防御力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "叶洛亚纯岩队: 叶洛亚+荒泷一斗+五郎+钟离"
    ],
    "tip": "岩系辅助，护盾与减抗；纯岩队可用。"
  },
  {
    "id": "ineffa",
    "avatar": "assets/img/avatars/ineffa.png",
    "name": "伊涅芙",
    "element": "雷",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "伊涅芙月感电队: 伊涅芙+菲林斯+爱诺+菲谢尔"
    ],
    "tip": "雷系辅助，能量与减抗；月感电体系核心。"
  },
  {
    "id": "jahoda",
    "avatar": "assets/img/avatars/jahoda.png",
    "name": "雅珂达",
    "element": "风",
    "weaponType": "弓",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "雅珂达激化队: 雅珂达+艾尔海森+纳西妲+钟离"
    ],
    "tip": "风系辅助，扩散减抗；激化队可用。"
  },
  {
    "id": "jean",
    "avatar": "assets/img/avatars/jean.png",
    "name": "琴",
    "element": "风",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "雾切之回光",
        "note": "攻击加成首选"
      },
      {
        "name": "暗巷闪光",
        "note": "充能攻击过渡"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "宗室 4件",
        "note": "全队攻击加成"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "治疗加成/暴击率"
    },
    "teams": [
      "琴双水队: 琴+那维莱特+芙宁娜+琳妮特"
    ],
    "tip": "风系全能辅助，治疗与攻击加成；万叶平替。"
  },
  {
    "id": "kachina",
    "avatar": "assets/img/avatars/kachina.png",
    "name": "卡齐娜",
    "element": "岩",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "卡齐娜纯岩队: 卡齐娜+钟离+娜维娅+五郎"
    ],
    "tip": "岩系副C，战技岩伤；纯岩队可用。"
  },
  {
    "id": "kaedehara_kazuha",
    "avatar": "assets/img/avatars/kaedehara_kazuha.png",
    "name": "枫原万叶",
    "element": "风",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻·我流剑",
      "技能·千早振",
      "大招·流雨·袖"
    ],
    "talentNote": "技能与精通决定增伤，大招聚怪；普攻不点。",
    "weapons": [
      {
        "name": "苍古自由之誓",
        "note": "精通拐+减抗，免费获取"
      },
      {
        "name": "铁蜂刺",
        "note": "精通特化，平替"
      },
      {
        "name": "雾切之回光",
        "note": "专武，精通+伤害双收益"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "扩散减抗40%，风系核心"
      },
      {
        "name": "翠绿 2 + 翠绿 2",
        "note": "过渡方案"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "万叶冻结队: 万叶+神里绫华+莫娜+迪奥娜",
      "万叶激化队: 万叶+艾尔海森+纳西妲+钟离",
      "万叶绽放队: 万叶+纳西妲+行秋+白术"
    ],
    "tip": "增伤拐天花板：技能按精通风属扩散增伤+40%，大招聚怪。精通是命门。"
  },
  {
    "id": "kaeya",
    "avatar": "assets/img/avatars/kaeya.png",
    "name": "凯亚",
    "element": "冰",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "凯亚冻结队: 凯亚+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系后台副C，霜凯持续冰伤；冻结队可用。"
  },
  {
    "id": "kamisato_ayaka",
    "avatar": "assets/img/avatars/kamisato_ayaka.png",
    "name": "神里绫华",
    "element": "冰",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻·冰错之刃",
      "技能·神里流·冰华",
      "大招·神里流·霜灭"
    ],
    "talentNote": "普攻+重击是主要输出，技能与大招按需；永冻队需堆充能。",
    "weapons": [
      {
        "name": "天目影打刀",
        "note": "充能+伤害，免费获取"
      },
      {
        "name": "雾切之回光",
        "note": "专武，普攻+大招双收益"
      },
      {
        "name": "黑剑",
        "note": "暴击+治疗，平替"
      },
      {
        "name": "波乱月白经津",
        "note": "大月卡武器"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结队毕业：冻结增伤+冰伤"
      },
      {
        "name": "冰风 2 + 冰套 2",
        "note": "融化/永冻过渡方案"
      },
      {
        "name": "黄金剧团 4件",
        "note": "战技流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "攻击力%/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "绫华冻结队: 绫华+莫娜+万叶+迪奥娜",
      "绫华纯冰队: 绫华+重云+班尼特+香菱"
    ],
    "tip": "永冻队主C：普攻+重击+大招冻结覆盖。护盾是硬需求，重击流需堆充能。"
  },
  {
    "id": "kamisato_ayato",
    "avatar": "assets/img/avatars/kamisato_ayato.png",
    "name": "神里绫人",
    "element": "水",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "雾切之回光",
        "note": "大月卡武器"
      },
      {
        "name": "匣里日月",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "绫人蒸发队: 绫人+班尼特+香菱+行秋"
    ],
    "tip": "水系站场主C，瞬水剑机制；蒸发流核心。"
  },
  {
    "id": "kaveh",
    "avatar": "assets/img/avatars/kaveh.png",
    "name": "卡维",
    "element": "草",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "黄金剧团 4件",
        "note": "战技流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "卡维绽放队: 卡维+纳西妲+行秋+白术",
      "卡维激化队: 卡维+纳西妲+艾尔海森+钟离"
    ],
    "tip": "草系副C，战技与重击伤害；绽放队可用。"
  },
  {
    "id": "keqing",
    "avatar": "assets/img/avatars/keqing.png",
    "name": "刻晴",
    "element": "雷",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "刻晴激化队: 刻晴+菲谢尔+纳西妲+钟离",
      "刻晴感电队: 刻晴+菲谢尔+行秋+丽莎"
    ],
    "tip": "雷系站场主C，大招雷伤；激化与感电双修。"
  },
  {
    "id": "kinich",
    "avatar": "assets/img/avatars/kinich.png",
    "name": "基尼奇",
    "element": "草",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "激化雷伤"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "基尼奇激化队: 基尼奇+纳西妲+八重神子+钟离"
    ],
    "tip": "草系站场主C，猎犬机制；激化队核心。"
  },
  {
    "id": "kirara",
    "avatar": "assets/img/avatars/kirara.png",
    "name": "绮良良",
    "element": "草",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "王下近侍",
        "note": "普攻流首选"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "黄金剧团 4件",
        "note": "战技流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "绮良良绽放队: 绮良良+纳西妲+行秋+白术"
    ],
    "tip": "草系副C，元素战技后重击伤害；绽放队可用。"
  },
  {
    "id": "klee",
    "avatar": "assets/img/avatars/klee.png",
    "name": "可莉",
    "element": "火",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "可莉蒸发队: 可莉+行秋+香菱+班尼特",
      "可莉纯火队: 可莉+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，炸弹机制；蒸发与纯火双修。"
  },
  {
    "id": "kujou_sara",
    "avatar": "assets/img/avatars/kujou_sara.png",
    "name": "九条裟罗",
    "element": "雷",
    "weaponType": "弓",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "终末嗟叹之诗",
        "note": "精通攻击拐首选"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "九条裟罗激化队: 九条裟罗+艾尔海森+纳西妲+钟离",
      "九条裟罗超绽放队: 九条裟罗+纳西妲+行秋+白术"
    ],
    "tip": "雷系攻击拐，攻速加成；激化队核心。"
  },
  {
    "id": "kuki_shinobu",
    "avatar": "assets/img/avatars/kuki_shinobu.png",
    "name": "久岐忍",
    "element": "雷",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风弓",
        "note": "充能治疗首选"
      },
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "海染砗磲 4件",
        "note": "治疗泡"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "生命值%",
      "circlet": "治疗加成/暴击率"
    },
    "teams": [
      "久岐忍超绽放队: 久岐忍+纳西妲+行秋+白术"
    ],
    "tip": "雷系治疗，战技治疗量随生命值；超绽放队核心。"
  },
  {
    "id": "lan_yan",
    "avatar": "assets/img/avatars/lan_yan.png",
    "name": "蓝砚",
    "element": "风",
    "weaponType": "法器",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "蓝砚激化队: 蓝砚+艾尔海森+纳西妲+钟离"
    ],
    "tip": "风系副C，战技风伤；激化队可用。"
  },
  {
    "id": "lauma",
    "avatar": "assets/img/avatars/lauma.png",
    "name": "菈乌玛",
    "element": "草",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "冰伤充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "冰伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "莱欧拉星超导队: 莱欧拉+桑多涅+八重神子+菲谢尔",
      "莱欧拉冻结队: 莱欧拉+神里绫华+莫娜+重云"
    ],
    "tip": "冰系站场主C，重击机制；星超导体系核心。"
  },
  {
    "id": "layla",
    "avatar": "assets/img/avatars/layla.png",
    "name": "莱依拉",
    "element": "冰",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "防御力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "莱依拉冻结队: 莱依拉+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系护盾辅助，梦之巡护；冻结队核心。"
  },
  {
    "id": "linnea",
    "avatar": "assets/img/avatars/linnea.png",
    "name": "莉奈娅",
    "element": "岩",
    "weaponType": "弓",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "莉奈娅月结晶队: 莉奈娅+那维莱特+芙宁娜+哥伦比娅"
    ],
    "tip": "岩系辅助，治疗与月结晶；月结晶队核心。"
  },
  {
    "id": "lisa",
    "avatar": "assets/img/avatars/lisa.png",
    "name": "丽莎",
    "element": "雷",
    "weaponType": "法器",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "丽莎感电队: 丽莎+菲谢尔+行秋+凯亚"
    ],
    "tip": "雷系副C，大招持续挂雷；感电队可用。"
  },
  {
    "id": "lohen",
    "avatar": "assets/img/avatars/lohen.png",
    "name": "洛恩",
    "element": "冰",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "冰伤充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "冰伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "洛恩星超导队: 洛恩+桑多涅+八重神子+菲谢尔"
    ],
    "tip": "冰系站场主C，重击机制；星超导体系核心。"
  },
  {
    "id": "lynette",
    "avatar": "assets/img/avatars/lynette.png",
    "name": "琳妮特",
    "element": "风",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "琳妮特枫丹队: 琳妮特+那维莱特+芙宁娜+哥伦比娅"
    ],
    "tip": "水系副C，战技水伤；枫丹体系常用。"
  },
  {
    "id": "lyney",
    "avatar": "assets/img/avatars/lyney.png",
    "name": "林尼",
    "element": "火",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "冬极白星",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "绝弦",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "林尼纯火队: 林尼+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，大招鸟机制；纯火队核心。"
  },
  {
    "id": "manekin",
    "avatar": "assets/img/avatars/manekin.png",
    "name": "奇偶",
    "element": "无",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风剑",
        "note": "充能辅助首选"
      },
      {
        "name": "祭礼剑",
        "note": "战技循环"
      },
      {
        "name": "黎明神剑",
        "note": "成本最低的过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能爆发流"
      },
      {
        "name": "宗室 4件",
        "note": "辅助增伤流"
      },
      {
        "name": "翠绿之影 4件",
        "note": "风元素形态可用"
      }
    ],
    "mainStats": {
      "sands": "充能效率/攻击力%",
      "goblet": "对应元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "奇偶随心队: 奇偶+旅行者（同元素）+辅助+治疗"
    ],
    "tip": "千星奇域人偶「奇偶」，元素类型随旅行者变化；单手剑副C/辅助，可编入队伍同行。"
  },
  {
    "id": "mavuika",
    "avatar": "assets/img/avatars/mavuika.png",
    "name": "玛薇卡",
    "element": "火",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "蒸发过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "玛薇卡蒸发队: 玛薇卡+香菱+行秋+班尼特",
      "玛薇卡纯火队: 玛薇卡+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，机制全面；蒸发与纯火双修。"
  },
  {
    "id": "mika",
    "avatar": "assets/img/avatars/mika.png",
    "name": "米卡",
    "element": "冰",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助首选"
      },
      {
        "name": "西风长枪",
        "note": "充能辅助"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      },
      {
        "name": "冰元素 2+宗室 2",
        "note": "过渡"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "米卡冻结队: 米卡+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系攻速拐，攻击力加成；冻结队核心。"
  },
  {
    "id": "mitya",
    "avatar": "assets/img/avatars/mitya.png",
    "name": "米提亚",
    "element": "雷",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "米提亚激化队: 米提亚+菲谢尔+纳西妲+钟离"
    ],
    "tip": "雷系站场主C，大招雷伤；激化与感电双修。"
  },
  {
    "id": "mona",
    "avatar": "assets/img/avatars/mona.png",
    "name": "莫娜",
    "element": "水",
    "weaponType": "法器",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "讨龙英杰谭",
        "note": "辅助增伤，零成本"
      },
      {
        "name": "天空之卷",
        "note": "攻击力与爆发伤害"
      },
      {
        "name": "流浪乐章",
        "note": "核爆爆发首选"
      },
      {
        "name": "试作金珀",
        "note": "充能续航过渡"
      }
    ],
    "artifacts": [
      {
        "name": "宗室 4件",
        "note": "全队攻击力增益"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能爆发流"
      },
      {
        "name": "沉沦之心 4件",
        "note": "水伤过渡"
      }
    ],
    "mainStats": {
      "sands": "充能效率/攻击力%",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "莫娜永冻队: 神里绫华+莫娜+迪奥娜+枫原万叶",
      "莫娜核爆队: 莫娜+班尼特+香菱+砂糖"
    ],
    "tip": "水系爆发增伤辅助，星异增伤+后台挂水；永冻与核爆队核心。"
  },
  {
    "id": "mualani",
    "avatar": "assets/img/avatars/mualani.png",
    "name": "玛拉妮",
    "element": "水",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "玛拉妮枫丹队: 玛拉妮+那维莱特+芙宁娜+哥伦比娅"
    ],
    "tip": "水系站场主C，泡泡机制；枫丹体系核心。"
  },
  {
    "id": "nahida",
    "avatar": "assets/img/avatars/nahida.png",
    "name": "纳西妲",
    "element": "草",
    "weaponType": "法器",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻·所闻遍计",
      "技能·所闻遍计·真如",
      "大招·心景成象"
    ],
    "talentNote": "技能等级决定绽放伤害与精通拐，大招开挂但耗能高；普攻不点。",
    "weapons": [
      {
        "name": "流浪的晚星",
        "note": "精通+充能，免费获取，绽放体系够用"
      },
      {
        "name": "祭祀之杖",
        "note": "技能等级+精通，深渊毕业前平替"
      },
      {
        "name": "千夜浮梦",
        "note": "专武，全队精通+100，绽放体系毕业"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "元素战技命中后降敌方草抗30%，绽放队核心"
      },
      {
        "name": "深林 2 + 少女 2",
        "note": "过渡方案"
      },
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "纳西妲绽放队: 纳西妲+行秋+白术+阿贝多",
      "纳西妲激化队: 纳西妲+艾尔海森+万叶+钟离",
      "纳西妲超绽放队: 纳西妲+雷电将军+行秋+白术"
    ],
    "tip": "草反应体系万金油：超绽放/烈绽放/蔓激化都靠她挂草与精通拐。技能等级优先，大招看循环需求。"
  },
  {
    "id": "navia",
    "avatar": "assets/img/avatars/navia.png",
    "name": "娜维娅",
    "element": "岩",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流核心"
      },
      {
        "name": "千岩牢固 4件",
        "note": "防御拐流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "防御力/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "娜维娅纯岩队: 娜维娅+五郎+钟离+阿贝多",
      "娜维娅月结晶队: 娜维娅+五郎+那维莱特+芙宁娜"
    ],
    "tip": "岩系站场主C，结晶机制；需要防御拐支撑。"
  },
  {
    "id": "nefer",
    "avatar": "assets/img/avatars/nefer.png",
    "name": "奈芙尔",
    "element": "草",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "神里综艺",
        "note": "草伤首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "奈芙尔绽放队: 奈芙尔+纳西妲+行秋+白术"
    ],
    "tip": "草系副C，梦境伤害；绽放队可用。"
  },
  {
    "id": "neuvillette",
    "avatar": "assets/img/avatars/neuvillette.png",
    "name": "那维莱特",
    "element": "水",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻·衡平裁割",
      "技能·叠波之鳞",
      "大招·浩浩终流"
    ],
    "talentNote": "普攻是主要输出，技能与大招按需；重击流需堆生命。",
    "weapons": [
      {
        "name": "遗祀玉珑",
        "note": "生命拐+重击，免费获取"
      },
      {
        "name": "万劫真理",
        "note": "生命特化，平替"
      },
      {
        "name": "图莱杜拉的回响",
        "note": "专武，重击流毕业"
      },
      {
        "name": "万世流涌大典",
        "note": "充能流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "逐影猎人 4件",
        "note": "生命值拐+伤害，那维莱特毕业"
      },
      {
        "name": "逐影 2 + 黄金剧团 2",
        "note": "过渡方案"
      },
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "那维莱特枫丹队: 那维莱特+芙宁娜+哥伦比娅+琳妮特",
      "那维莱特绽放队: 那维莱特+纳西妲+行秋+白术"
    ],
    "tip": "重击流主C：生命值越高重击越痛，大招提供重击特化。聚怪/减抗是硬需求。"
  },
  {
    "id": "nicole",
    "avatar": "assets/img/avatars/nicole.png",
    "name": "尼可",
    "element": "火",
    "weaponType": "法器",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "尼可蒸发队: 尼可+香菱+行秋+班尼特"
    ],
    "tip": "火系副C，战技火伤；蒸发队可用。"
  },
  {
    "id": "nilou",
    "avatar": "assets/img/avatars/nilou.png",
    "name": "妮露",
    "element": "水",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助首选"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "黄金剧团 4件",
        "note": "战技流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "生命值%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "妮露绽放队: 妮露+纳西妲+行秋+白术"
    ],
    "tip": "水系辅助，水舞机制；绽放队核心。"
  },
  {
    "id": "ningguang",
    "avatar": "assets/img/avatars/ningguang.png",
    "name": "凝光",
    "element": "岩",
    "weaponType": "法器",
    "rarity": 4,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "防御拐流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "凝光纯岩队: 凝光+五郎+钟离+阿贝多"
    ],
    "tip": "岩系站场主C，大招星落；纯岩队可用。"
  },
  {
    "id": "noelle",
    "avatar": "assets/img/avatars/noelle.png",
    "name": "诺艾尔",
    "element": "岩",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "防御力%",
      "circlet": "治疗加成/暴击率"
    },
    "teams": [
      "诺艾尔纯岩队: 诺艾尔+钟离+娜维娅+五郎"
    ],
    "tip": "岩系治疗/副C，战技大剑；纯岩队可用。"
  },
  {
    "id": "odette",
    "avatar": "assets/img/avatars/odette.png",
    "name": "奥黛塔",
    "element": "冰",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "奥黛塔星超导队: 奥黛塔+桑多涅+八重神子+菲谢尔",
      "奥黛塔冻结队: 奥黛塔+神里绫华+莫娜+重云"
    ],
    "tip": "冰系站场主C，星超导体系；至冬核心。"
  },
  {
    "id": "ororon",
    "avatar": "assets/img/avatars/ororon.png",
    "name": "欧洛伦",
    "element": "雷",
    "weaponType": "弓",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "欧洛伦超绽放队: 欧洛伦+纳西妲+行秋+白术"
    ],
    "tip": "雷系副C，暗影机制；超绽放队可用。"
  },
  {
    "id": "prune",
    "avatar": "assets/img/avatars/prune.png",
    "name": "布伦妮",
    "element": "风",
    "weaponType": "法器",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "布伦妮激化队: 布伦妮+艾尔海森+纳西妲+钟离"
    ],
    "tip": "风系辅助，扩散减抗；激化队可用。"
  },
  {
    "id": "qiqi",
    "avatar": "assets/img/avatars/qiqi.png",
    "name": "七七",
    "element": "冰",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能治疗首选"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "生命值%",
      "circlet": "治疗加成"
    },
    "teams": [
      "七七冻结队: 七七+神里绫华+莫娜+重云"
    ],
    "tip": "冰系治疗，蜜折机制；冻结队可用。"
  },
  {
    "id": "raiden_shogun",
    "avatar": "assets/img/avatars/raiden_shogun.png",
    "name": "雷电将军",
    "element": "雷",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻·源流",
      "技能·梦想一刀",
      "大招·奥义·梦想真说"
    ],
    "talentNote": "大招是灵魂，技能次之，普攻最后点（雷国体系里普攻几乎不用）。",
    "weapons": [
      {
        "name": "渔获",
        "note": "大招特化，免费获取，深渊毕业前平替"
      },
      {
        "name": "天空之脊",
        "note": "充能+暴击，兼顾循环与伤害"
      },
      {
        "name": "薙草之稻光",
        "note": "专武，充能转增伤，大招循环完美"
      },
      {
        "name": "和璞鸢",
        "note": "攻击流"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能效率按比例转化为大招增伤，雷系通用毕业"
      },
      {
        "name": "绝缘 2 + 追忆 2",
        "note": "过渡充能散件"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "激化雷伤"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "雷神激化队: 雷电将军+纳西妲+八重神子+万叶",
      "雷神超绽放队: 雷电将军+纳西妲+行秋+白术",
      "雷神国家队: 雷电将军+香菱+行秋+班尼特"
    ],
    "tip": "雷国核心：开大后普攻转为协同雷伤，同时为全队充能。建议堆充能 250%+，大招期间站场输出。"
  },
  {
    "id": "razor",
    "avatar": "assets/img/avatars/razor.png",
    "name": "雷泽",
    "element": "雷",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "雷泽纯雷队: 雷泽+菲谢尔+丽莎+凯亚"
    ],
    "tip": "雷系站场主C，狼形态；纯雷队可用。"
  },
  {
    "id": "rosaria",
    "avatar": "assets/img/avatars/rosaria.png",
    "name": "罗莎莉亚",
    "element": "冰",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "罗莎莉亚冻结队: 罗莎莉亚+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系后台副C，冰棱机制；冻结队可用。"
  },
  {
    "id": "sandrone",
    "avatar": "assets/img/avatars/sandrone.png",
    "name": "桑多涅",
    "element": "冰",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "冰伤充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "冰伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "桑多涅星超导队: 桑多涅+八重神子+菲谢尔+爱可菲"
    ],
    "tip": "冰系站场主C，重击机制；星超导体系核心。"
  },
  {
    "id": "sangonomiya_kokomi",
    "avatar": "assets/img/avatars/sangonomiya_kokomi.png",
    "name": "珊瑚宫心海",
    "element": "水",
    "weaponType": "法器",
    "rarity": 5,
    "role": "奶妈",
    "talents": [
      "普攻·水之普通",
      "技能·海月之兹",
      "大招·海月化生"
    ],
    "talentNote": "大招治疗量极高，技能提供挂水与减抗；普攻按站场需求点（永冻队需要）。",
    "weapons": [
      {
        "name": "试作金珀",
        "note": "治疗特化，免费获取"
      },
      {
        "name": "试作白金",
        "note": "永冻站场流平替"
      },
      {
        "name": "不灭月华",
        "note": "专武，治疗+挂水+增伤，一体化"
      },
      {
        "name": "白羽心弦",
        "note": "生命值流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "海染砗磲 4件",
        "note": "治疗附带的结晶泡泡造成物理伤害，奶量越高泡泡越痛"
      },
      {
        "name": "深林 2 + 海染 2",
        "note": "过渡方案"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      }
    ],
    "mainStats": {
      "sands": "充能效率/生命值%",
      "goblet": "生命值%",
      "circlet": "治疗加成/暴击率"
    },
    "teams": [
      "心海绽放队: 心海+纳西妲+行秋+白术",
      "心海超绽放队: 心海+纳西妲+雷电将军+行秋"
    ],
    "tip": "最安全的永冻队奶妈：治疗稳定、挂水持续、减抗大招。零氪友好，技能等级优先。"
  },
  {
    "id": "sayu",
    "avatar": "assets/img/avatars/sayu.png",
    "name": "早柚",
    "element": "风",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风双手剑",
        "note": "充能辅助"
      },
      {
        "name": "雨裁",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "早柚激化队: 早柚+艾尔海森+纳西妲+钟离"
    ],
    "tip": "风系副C，旋球机制；激化队可用。"
  },
  {
    "id": "sethos",
    "avatar": "assets/img/avatars/sethos.png",
    "name": "赛索斯",
    "element": "雷",
    "weaponType": "弓",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "赛索斯超绽放队: 赛索斯+纳西妲+行秋+白术"
    ],
    "tip": "雷系副C，战技雷伤；超绽放队可用。"
  },
  {
    "id": "shenhe",
    "avatar": "assets/img/avatars/shenhe.png",
    "name": "申鹤",
    "element": "冰",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      },
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "申鹤冻结队: 申鹤+神里绫华+莫娜+万叶"
    ],
    "tip": "冰系增伤辅助，冰翎机制；冻结队核心。"
  },
  {
    "id": "shikanoin_heizou",
    "avatar": "assets/img/avatars/shikanoin_heizou.png",
    "name": "鹿野院平藏",
    "element": "风",
    "weaponType": "法器",
    "rarity": 4,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "风元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "鹿野院平藏风队: 鹿野院平藏+万叶+珐露珊+班尼特"
    ],
    "tip": "风系站场主C，真空弹机制；需要风增伤拐。"
  },
  {
    "id": "sigewinne",
    "avatar": "assets/img/avatars/sigewinne.png",
    "name": "希格雯",
    "element": "水",
    "weaponType": "弓",
    "rarity": 5,
    "role": "奶妈",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "白羽心弦",
        "note": "生命值流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "海染砗磲 4件",
        "note": "治疗泡流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "护盾增伤"
      }
    ],
    "mainStats": {
      "sands": "充能效率/生命值%",
      "goblet": "生命值%",
      "circlet": "治疗加成"
    },
    "teams": [
      "希格雯枫丹队: 希格雯+那维莱特+芙宁娜+琳妮特"
    ],
    "tip": "水系治疗，泡泡机制；枫丹体系常用。"
  },
  {
    "id": "skirk",
    "avatar": "assets/img/avatars/skirk.png",
    "name": "丝柯克",
    "element": "冰",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "冰伤充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "冰伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "丝柯克星超导队: 丝柯克+桑多涅+八重神子+菲谢尔"
    ],
    "tip": "冰系站场主C，重击机制；星超导体系核心。"
  },
  {
    "id": "sucrose",
    "avatar": "assets/img/avatars/sucrose.png",
    "name": "砂糖",
    "element": "风",
    "weaponType": "法器",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "苍古自由之誓",
        "note": "精通拐首选"
      },
      {
        "name": "铁蜂刺",
        "note": "纪行武器替代"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "砂糖激化队: 砂糖+艾尔海森+纳西妲+钟离",
      "砂糖超绽放队: 砂糖+纳西妲+行秋+白术"
    ],
    "tip": "风系精通拐，扩散增伤；激化队核心。"
  },
  {
    "id": "tartaglia",
    "avatar": "assets/img/avatars/tartaglia.png",
    "name": "达达利亚",
    "element": "水",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "雾切之回光",
        "note": "大月卡武器"
      },
      {
        "name": "匣里日月",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "达达利亚蒸发队: 达达利亚+班尼特+香菱+行秋",
      "达达利亚纯火队: 达达利亚+香菱+班尼特+夏洛蒂"
    ],
    "tip": "水系站场主C，近战附魔；蒸发流核心。"
  },
  {
    "id": "thoma",
    "avatar": "assets/img/avatars/thoma.png",
    "name": "托马",
    "element": "火",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "火伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减火抗"
      },
      {
        "name": "宗室 4件",
        "note": "攻击拐"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "托马蒸发队: 托马+香菱+行秋+班尼特"
    ],
    "tip": "火系护盾/挂火辅助；蒸发队可用。"
  },
  {
    "id": "tighnari",
    "avatar": "assets/img/avatars/tighnari.png",
    "name": "提纳里",
    "element": "草",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "王下近侍",
        "note": "蓄力流首选"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "激化雷伤"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "提纳里激化队: 提纳里+纳西妲+八重神子+钟离"
    ],
    "tip": "草系站场主C，蓄力箭；激化队核心。"
  },
  {
    "id": "traveler_anemo",
    "avatar": "assets/img/avatars/traveler_anemo.png",
    "name": "旅行者（风）",
    "element": "风",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "风旅者激化队: 风旅者+艾尔海森+纳西妲+钟离"
    ],
    "tip": "风系全能辅助，旅行者通用；激化队可用。"
  },
  {
    "id": "traveler_cryo",
    "avatar": "assets/img/avatars/traveler_cryo.png",
    "name": "旅行者（冰）",
    "element": "冰",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "雾切之回光",
        "note": "冰伤爆发首选"
      },
      {
        "name": "磐岩结绿",
        "note": "暴击与生命收益"
      },
      {
        "name": "天空之刃",
        "note": "充能攻击兼顾"
      },
      {
        "name": "西风剑",
        "note": "充能辅助过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冰伤核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能爆发流"
      },
      {
        "name": "宗室 4件",
        "note": "辅助流备选"
      }
    ],
    "mainStats": {
      "sands": "攻击力%/充能效率",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "冰主星超导队: 旅行者（冰）+达妮卡+菲谢尔+钟离",
      "冰主冻结队: 旅行者（冰）+神里绫华+枫原万叶+珊瑚宫心海"
    ],
    "tip": "冰元素旅行者，至冬七天神像共鸣解锁；冰系站场输出，适配星超导与星扩散体系。"
  },
  {
    "id": "traveler_dendro",
    "avatar": "assets/img/avatars/traveler_dendro.png",
    "name": "旅行者（草）",
    "element": "草",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗核心"
      },
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "草旅者绽放队: 草旅者+纳西妲+行秋+白术"
    ],
    "tip": "草系全能辅助，旅行者通用；绽放队核心。"
  },
  {
    "id": "traveler_electro",
    "avatar": "assets/img/avatars/traveler_electro.png",
    "name": "旅行者（雷）",
    "element": "雷",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "雷旅者激化队: 雷旅者+艾尔海森+纳西妲+钟离"
    ],
    "tip": "雷系全能辅助，旅行者通用；激化队可用。"
  },
  {
    "id": "traveler_geo",
    "avatar": "assets/img/avatars/traveler_geo.png",
    "name": "旅行者（岩）",
    "element": "岩",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "岩旅者纯岩队: 岩旅者+钟离+娜维娅+五郎"
    ],
    "tip": "岩系全能辅助，旅行者通用；纯岩队可用。"
  },
  {
    "id": "traveler_hydro",
    "avatar": "assets/img/avatars/traveler_hydro.png",
    "name": "旅行者（水）",
    "element": "水",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害流"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "水旅者枫丹队: 水旅者+那维莱特+芙宁娜+琳妮特"
    ],
    "tip": "水系全能辅助，旅行者通用；枫丹体系可用。"
  },
  {
    "id": "traveler_none",
    "avatar": "assets/img/avatars/traveler_none.png",
    "name": "旅行者（无）",
    "element": "无",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风剑",
        "note": "充能过渡"
      },
      {
        "name": "祭礼剑",
        "note": "战技循环过渡"
      },
      {
        "name": "黎明神剑",
        "note": "前期低成本"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能过渡"
      },
      {
        "name": "宗室 4件",
        "note": "辅助过渡"
      },
      {
        "name": "翠绿之影 4件",
        "note": "风形态可用"
      }
    ],
    "mainStats": {
      "sands": "充能效率",
      "goblet": "攻击力%",
      "circlet": "暴击率"
    },
    "teams": [
      "旅行者基础形态: 七天神像共鸣后可切换各元素形态（详见对应旅行者条目）"
    ],
    "tip": "初始无元素的旅行者；与七天神像共鸣后可切换为风/岩/雷/草/水/火/冰等元素形态。"
  },
  {
    "id": "traveler_pyro",
    "avatar": "assets/img/avatars/traveler_pyro.png",
    "name": "旅行者（火）",
    "element": "火",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减火抗"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "火旅者蒸发队: 火旅者+香菱+行秋+班尼特"
    ],
    "tip": "火系全能辅助，旅行者通用；蒸发队可用。"
  },
  {
    "id": "valeriy",
    "avatar": "assets/img/avatars/valeriy.png",
    "name": "瓦列里",
    "element": "雷",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "雷伤流"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减雷抗"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "瓦列里超绽放队: 瓦列里+纳西妲+行秋+白术"
    ],
    "tip": "雷系副C，战技雷伤；超绽放队可用。"
  },
  {
    "id": "varesa",
    "avatar": "assets/img/avatars/varesa.png",
    "name": "瓦雷莎",
    "element": "雷",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "黎明神剑",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "瓦雷莎激化队: 瓦雷莎+菲谢尔+纳西妲+钟离"
    ],
    "tip": "雷系站场主C，大招雷伤；激化与感电双修。"
  },
  {
    "id": "varka",
    "avatar": "assets/img/avatars/varka.png",
    "name": "法尔伽",
    "element": "风",
    "weaponType": "双手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "大月卡武器"
      },
      {
        "name": "匣里龙吟",
        "note": "过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "风元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "法尔伽风队: 法尔伽+万叶+珐露珊+班尼特"
    ],
    "tip": "风系站场主C，大招爆发；纯风队可用。"
  },
  {
    "id": "venti",
    "avatar": "assets/img/avatars/venti.png",
    "name": "温迪",
    "element": "风",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻·翠绿之矢",
      "技能·风神之诗",
      "大招·风神之诗·神代"
    ],
    "talentNote": "大招聚怪+风套减抗是核心，技能次之，普攻最后点。",
    "weapons": [
      {
        "name": "终末嗟叹之诗",
        "note": "充能+精通拐，专武级体验"
      },
      {
        "name": "绝弦",
        "note": "精通+伤害，免费获取"
      },
      {
        "name": "西风猎弓",
        "note": "充能循环，平民过渡"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "扩散减抗40%，风系核心"
      },
      {
        "name": "翠绿 2 + 翠绿 2",
        "note": "过渡方案"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "温迪冻结队: 温迪+神里绫华+莫娜+迪奥娜",
      "温迪激化队: 温迪+艾尔海森+纳西妲+钟离"
    ],
    "tip": "聚怪天花板：大招聚怪+风套减抗，深渊多波次必备。风元素队/扩散队核心。"
  },
  {
    "id": "vesna",
    "avatar": "assets/img/avatars/vesna.png",
    "name": "薇斯纳",
    "element": "风",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "充能流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "风伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "风元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "薇斯纳风队: 薇斯纳+万叶+珐露珊+班尼特"
    ],
    "tip": "风系站场主C，重击机制；纯风队可用。"
  },
  {
    "id": "vodyanitsa",
    "avatar": "assets/img/avatars/vodyanitsa.png",
    "name": "沃雅妮莎",
    "element": "水",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "黄金剧团 4件",
        "note": "战技伤害核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "沃雅妮莎枫丹队: 沃雅妮莎+那维莱特+芙宁娜+哥伦比娅"
    ],
    "tip": "水系站场主C，泡泡机制；枫丹体系核心。"
  },
  {
    "id": "wanderer",
    "avatar": "assets/img/avatars/wanderer.png",
    "name": "流浪者",
    "element": "风",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "充能流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "风伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "风元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "散兵下落队: 散兵+珐露珊+万叶+班尼特",
      "散兵激化队: 散兵+纳西妲+艾尔海森+钟离"
    ],
    "tip": "风系站场主C，御风飞行；下落队核心。"
  },
  {
    "id": "wriothesley",
    "avatar": "assets/img/avatars/wriothesley.png",
    "name": "莱欧斯利",
    "element": "冰",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "冰伤充能首选"
      },
      {
        "name": "匣里灭辰",
        "note": "冰伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "冰风迷途的勇士 4件",
        "note": "冻结增伤"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减冰抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "冰元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "莱欧斯利星超导队: 莱欧斯利+桑多涅+八重神子+菲谢尔"
    ],
    "tip": "冰系站场主C，重拳机制；星超导体系核心。"
  },
  {
    "id": "xiangling",
    "avatar": "assets/img/avatars/xiangling.png",
    "name": "香菱",
    "element": "火",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻·白火轮转",
      "技能·锅巴出击",
      "大招·旋转火轮"
    ],
    "talentNote": "大招是全部价值所在，技能次之，普攻最后点（国家队普攻版例外）。",
    "weapons": [
      {
        "name": "渔获",
        "note": "大招特化，免费获取，深渊毕业前首选"
      },
      {
        "name": "匣里灭辰",
        "note": "火伤+暴击，大招伤害拉满"
      },
      {
        "name": "天空之脊",
        "note": "充能暴击兼顾"
      },
      {
        "name": "螫刺",
        "note": "充能首选"
      },
      {
        "name": "匣里龙吟",
        "note": "蒸发过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能转大招增伤，香菱毕业首选"
      },
      {
        "name": "绝缘 2 + 追忆 2",
        "note": "过渡充能散件"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "香菱蒸发队: 香菱+行秋+班尼特+重云",
      "香菱纯火队: 香菱+班尼特+迪卢克+夏洛蒂"
    ],
    "tip": "四星火系副C天花板：锅巴挂火，大招站场烧锅。国家队/蒸发队核心，技能等级优先。"
  },
  {
    "id": "xianyun",
    "avatar": "assets/img/avatars/xianyun.png",
    "name": "闲云",
    "element": "风",
    "weaponType": "法器",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风法器",
        "note": "充能辅助"
      },
      {
        "name": "流浪的晚星",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "元素精通",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "闲云下落队: 闲云+散兵+珐露珊+班尼特"
    ],
    "tip": "风系辅助，气流机制；下落队核心。"
  },
  {
    "id": "xiao",
    "avatar": "assets/img/avatars/xiao.png",
    "name": "魈",
    "element": "风",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "波乱月白经津",
        "note": "站场流首选"
      },
      {
        "name": "螫刺",
        "note": "充能流"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "风元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "魈下落队: 魈+珐露珊+万叶+班尼特",
      "魈激化队: 魈+纳西妲+艾尔海森+钟离"
    ],
    "tip": "风系站场主C，大招跳跃；下落队核心。"
  },
  {
    "id": "xilonen",
    "avatar": "assets/img/avatars/xilonen.png",
    "name": "希诺宁",
    "element": "岩",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "西风长枪",
        "note": "充能辅助首选"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "防御力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "希诺宁纯岩队: 希诺宁+荒泷一斗+五郎+钟离",
      "希诺宁月结晶队: 希诺宁+那维莱特+芙宁娜+娜维娅"
    ],
    "tip": "岩系辅助，结晶机制；纯岩队核心。"
  },
  {
    "id": "xingqiu",
    "avatar": "assets/img/avatars/xingqiu.png",
    "name": "行秋",
    "element": "水",
    "weaponType": "单手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻·古华剑法",
      "技能·水剑·画雨笼山",
      "大招·画雨笼山·裁雨"
    ],
    "talentNote": "大招是价值核心，技能次之；普攻按站场需求点（国家队普攻版例外）。",
    "weapons": [
      {
        "name": "匣里日月",
        "note": "雨帘剑特化，免费获取"
      },
      {
        "name": "天目影打刀",
        "note": "充能+雨帘剑，深渊平替"
      },
      {
        "name": "雾切之回光",
        "note": "专武，雨帘剑+伤害拉满"
      },
      {
        "name": "祭礼剑",
        "note": "战技充能首选"
      },
      {
        "name": "西风剑",
        "note": "充能辅助"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能转大招增伤，行秋毕业首选"
      },
      {
        "name": "绝缘 2 + 追忆 2",
        "note": "过渡充能散件"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "攻击拐"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "行秋蒸发队: 行秋+香菱+班尼特+重云",
      "行秋绽放队: 行秋+纳西妲+白术+阿贝多"
    ],
    "tip": "蒸发/永冻双修：雨帘剑提供减伤与减耗，大招挂水持续。充能是硬需求。"
  },
  {
    "id": "xinyan",
    "avatar": "assets/img/avatars/xinyan.png",
    "name": "辛焱",
    "element": "火",
    "weaponType": "双手剑",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "火伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减火抗"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "辛焱纯火队: 辛焱+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系副C，护盾机制；纯火队可用。"
  },
  {
    "id": "yae_miko",
    "avatar": "assets/img/avatars/yae_miko.png",
    "name": "八重神子",
    "element": "雷",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "冬极白星",
        "note": "后台伤害首选"
      },
      {
        "name": "绝弦",
        "note": "精通流"
      },
      {
        "name": "弓 · 风花之颂",
        "note": "白嫖过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "如雷的欢悦 4件",
        "note": "雷伤流"
      },
      {
        "name": "饰金之梦 4件",
        "note": "精通流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "雷元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "八重神子激化队: 八重神子+纳西妲+艾尔海森+钟离",
      "八重神子超绽放队: 八重神子+纳西妲+行秋+白术"
    ],
    "tip": "雷系后台副C，狐灵机制；激化队核心。"
  },
  {
    "id": "yanfei",
    "avatar": "assets/img/avatars/yanfei.png",
    "name": "烟绯",
    "element": "火",
    "weaponType": "法器",
    "rarity": 4,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "四风原典",
        "note": "法器伤害首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "流浪乐章",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "烟绯蒸发队: 烟绯+行秋+香菱+班尼特",
      "烟绯纯火队: 烟绯+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，重击机制；蒸发与纯火双修。"
  },
  {
    "id": "yaoyao",
    "avatar": "assets/img/avatars/yaoyao.png",
    "name": "瑶瑶",
    "element": "草",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "匣里灭辰",
        "note": "充能辅助"
      },
      {
        "name": "西风长枪",
        "note": "充能辅助"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "黄金剧团 4件",
        "note": "战技流"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "草元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "爻光绽放队: 爻光+纳西妲+行秋+白术"
    ],
    "tip": "草系副C，战技草伤；绽放队可用。"
  },
  {
    "id": "yelan",
    "avatar": "assets/img/avatars/yelan.png",
    "name": "夜兰",
    "element": "水",
    "weaponType": "弓",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻·潜影幽痕",
      "技能·萦络纵命",
      "大招·渊图玲珑骰"
    ],
    "talentNote": "大招是价值核心，技能次之；普攻不点。",
    "weapons": [
      {
        "name": "若水",
        "note": "生命拐+伤害，免费获取"
      },
      {
        "name": "绝弦",
        "note": "精通+伤害，平替"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能转大招增伤，夜兰毕业首选"
      },
      {
        "name": "绝缘 2 + 追忆 2",
        "note": "过渡充能散件"
      },
      {
        "name": "沉沦之心 4件",
        "note": "纯输出流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "攻击拐"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "水元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "夜兰蒸发队: 夜兰+香菱+班尼特+行秋",
      "夜兰超绽放队: 夜兰+纳西妲+行秋+白术"
    ],
    "tip": "后台雷伤+生命拐：开大后雷伤按生命值结算，同时为全队充能。充能是硬需求。"
  },
  {
    "id": "yoimiya",
    "avatar": "assets/img/avatars/yoimiya.png",
    "name": "宵宫",
    "element": "火",
    "weaponType": "弓",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素爆发 ≥ 元素战技",
    "weapons": [
      {
        "name": "冬极白星",
        "note": "站场流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "充能过渡"
      },
      {
        "name": "绝弦",
        "note": "精通流"
      }
    ],
    "artifacts": [
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "炽烈的炎之魔女 4件",
        "note": "蒸发流"
      },
      {
        "name": "逐影猎人 4件",
        "note": "普攻流"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "火元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "宵宫纯火队: 宵宫+香菱+班尼特+夏洛蒂"
    ],
    "tip": "火系站场主C，重击机制；纯火队核心。"
  },
  {
    "id": "yumemizuki_mizuki",
    "avatar": "assets/img/avatars/yumemizuki_mizuki.png",
    "name": "梦见月瑞希",
    "element": "风",
    "weaponType": "法器",
    "rarity": 5,
    "role": "主C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "法舞津舞",
        "note": "充能流首选"
      },
      {
        "name": "匣里灭辰",
        "note": "风伤流"
      },
      {
        "name": "西风法器",
        "note": "充能过渡"
      }
    ],
    "artifacts": [
      {
        "name": "翠绿之影 4件",
        "note": "风套减抗核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减草抗"
      }
    ],
    "mainStats": {
      "sands": "充能效率/元素精通",
      "goblet": "风元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "梦见月瑞希下落队: 梦见月瑞希+珐露珊+万叶+班尼特"
    ],
    "tip": "风系站场主C，幻想机制；下落队核心。"
  },
  {
    "id": "yun_jin",
    "avatar": "assets/img/avatars/yun_jin.png",
    "name": "云堇",
    "element": "岩",
    "weaponType": "长柄",
    "rarity": 4,
    "role": "辅助",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "终末嗟叹之诗",
        "note": "精通攻击拐首选"
      },
      {
        "name": "西风弓",
        "note": "充能辅助"
      },
      {
        "name": "鸦木弓",
        "note": "锻造过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐核心"
      },
      {
        "name": "绝缘之旗印 4件",
        "note": "充能流"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "攻击力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "云堇纯岩队: 云堇+荒泷一斗+五郎+钟离"
    ],
    "tip": "岩系攻击拐，云堇机制；纯岩队核心。"
  },
  {
    "id": "zhongli",
    "avatar": "assets/img/avatars/zhongli.png",
    "name": "钟离",
    "element": "岩",
    "weaponType": "长柄",
    "rarity": 5,
    "role": "辅助",
    "talents": [
      "普攻·岩雨",
      "技能·地心",
      "大招·天星"
    ],
    "talentNote": "大招减抗与护盾是核心，技能按盾量需求升；普攻基本不点。",
    "weapons": [
      {
        "name": "黑缨枪",
        "note": "护盾强效+150%，平民首选，零成本"
      },
      {
        "name": "决斗之枪",
        "note": "精通与暴击兼顾，护盾厚度也够用"
      },
      {
        "name": "贯虹之槊",
        "note": "专武，护盾量拉满，重击收益高"
      },
      {
        "name": "匣里灭辰",
        "note": "充能辅助首选"
      },
      {
        "name": "西风长枪",
        "note": "充能辅助"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "千岩牢固 4件",
        "note": "护盾强效+20%，大招命中后全队攻击+20%、护盾强效+20%，钟离体系核心"
      },
      {
        "name": "千岩牢固 2 + 悠古的磐岩 2",
        "note": "过渡方案，护盾与岩伤双收益"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      },
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "纯岩防御"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "防御力%",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "钟离纯岩队: 钟离+荒泷一斗+五郎+阿贝多",
      "钟离激化队: 钟离+艾尔海森+纳西妲+万叶",
      "钟离绽放队: 钟离+纳西妲+行秋+白术"
    ],
    "tip": "盾位天花板：长按技能套盾，大招全岩抗性-20%。配队灵活，岩队/物理队/深渊拆盾都能带。精炼材料前期优先保技能等级。"
  },
  {
    "id": "zibai",
    "avatar": "assets/img/avatars/zibai.png",
    "name": "兹白",
    "element": "岩",
    "weaponType": "单手剑",
    "rarity": 5,
    "role": "副C",
    "talents": [
      "普攻",
      "元素战技",
      "元素爆发"
    ],
    "talentNote": "元素战技 ≥ 元素爆发",
    "weapons": [
      {
        "name": "螫刺",
        "note": "充能辅助"
      },
      {
        "name": "匣里灭辰",
        "note": "岩伤流"
      },
      {
        "name": "黑岩刺枪",
        "note": "攻击过渡"
      }
    ],
    "artifacts": [
      {
        "name": "华馆梦醒形骸记 4件",
        "note": "防御流"
      },
      {
        "name": "千岩牢固 4件",
        "note": "增伤拐"
      },
      {
        "name": "深林的记忆 4件",
        "note": "减抗辅助"
      }
    ],
    "mainStats": {
      "sands": "元素精通/充能效率",
      "goblet": "岩元素伤害加成",
      "circlet": "暴击率/暴击伤害"
    },
    "teams": [
      "兹白纯岩队: 兹白+钟离+娜维娅+五郎"
    ],
    "tip": "岩系副C，战技岩伤；纯岩队可用。"
  }
];

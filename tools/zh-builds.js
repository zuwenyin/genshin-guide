// 中文培养内容：武器/圣遗物/天赋/配队。id 与 paimon 角色 id 对应。
window.ZH_BUILDS = {
  aino: {
    talent: "元素爆发 ≥ 元素战技",
    tip: "水系后台挂水副C，配合草系与月反应队收益极高；大招期间高频挂水。",
    weapons: [
      { name: "西风弓", note: "充能循环，平民首选" },
      { name: "匣里灭辰", note: "水伤+暴击，后台伤害拉满" },
      { name: "若水", note: "生命拐+伤害，毕业替代" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能转大招增伤，毕业首选" },
      { name: "沉沦之心 4件", note: "后台水伤流" },
      { name: "千岩牢固 2 + 沉沦之心 2", note: "过渡方案" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "水元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["爱诺月绽放队: 爱诺+纳西妲+行秋+白术", "爱诺超绽放队: 爱诺+纳西妲+行秋+菲谢尔"]
  },
  albedo: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "岩系后台副C，结晶伤害与全队元素精通拐；纯岩队核心。",
    weapons: [
      { name: "螫刺", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "岩伤+暴击，后台伤害拉满" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "华馆梦醒形骸记 4件", note: "防御力流，结晶伤害核心" },
      { name: "千岩牢固 4件", note: "增伤拐+护盾" },
      { name: "深林的记忆 4件", note: "减草抗，草系反应队用" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "岩元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["阿贝多纯岩队: 阿贝多+钟离+娜维娅+五郎", "阿贝多绽放队: 阿贝多+纳西妲+行秋+白术"]
  },
  alhaitham: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "草系站场主C，梦境机制；激化队核心输出。",
    weapons: [
      { name: "波乱月白经津", note: "站场流首选" },
      { name: "匣里灭辰", note: "充能过渡" },
      { name: "黎明神剑", note: "白嫖过渡" }
    ],
    artifacts: [
      { name: "深林的记忆 4件", note: "减草抗，激化队核心" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "如雷的欢悦 4件", note: "激化雷伤流" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "草元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["艾尔海森激化队: 艾尔海森+纳西妲+八重神子+钟离", "艾尔海森超绽放队: 艾尔海森+纳西妲+行秋+白术"]
  },
  aloy: {
    talent: "元素爆发 ≥ 元素战技",
    tip: "冰系后台副C，冰元素精通拐；冻结队可用。",
    weapons: [
      { name: "极寒的领到之弓", note: "冰伤特化" },
      { name: "西风弓", note: "充能辅助" },
      { name: "鸦木弓", note: "锻造过渡" }
    ],
    artifacts: [
      { name: "冰风迷途的勇士 4件", note: "冻结增伤核心" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减冰抗辅助" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "冰元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["艾莉冻结队: 艾莉+神里绫华+莫娜+万叶"]
  },
  alyosha: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "雷系辅助，能量转换与雷附着；激化队可用。",
    weapons: [
      { name: "匣里灭辰", note: "雷伤流" },
      { name: "西风弓", note: "充能辅助" },
      { name: "鸦木弓", note: "锻造过渡" }
    ],
    artifacts: [
      { name: "深林的记忆 4件", note: "减雷抗" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "如雷的欢悦 4件", note: "雷伤流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "攻击力%", circlet: "暴击率/暴击伤害" },
    teams: ["艾莉丝激化队: 艾莉丝+艾尔海森+纳西妲+钟离"]
  },
  amber: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "火系后台副C，蓄力箭；早期过渡角色。",
    weapons: [
      { name: "反曲弓", note: "免费获取" },
      { name: "弓·风花之颂", note: "活动获取" },
      { name: "鸦木弓", note: "锻造过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "炽烈的炎之魔女 4件", note: "蒸发流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "火元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["安达洛克蒸发队: 安达洛克+行秋+香菱+班尼特"]
  },
  arataki_itto: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "岩系站场主C，防御力体系；需纯岩队支撑。",
    weapons: [
      { name: "螫刺", note: "充能首选" },
      { name: "匣里灭辰", note: "大月卡武器" },
      { name: "匣里龙吟", note: "过渡" }
    ],
    artifacts: [
      { name: "华馆梦醒形骸记 4件", note: "防御力流核心" },
      { name: "千岩牢固 4件", note: "防御拐流" },
      { name: "绝缘之旗印 4件", note: "充能流" }
    ],
    mainStats: { sands: "防御力/充能效率", goblet: "岩元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["一斗纯岩队: 一斗+五郎+钟离+阿贝多", "一斗月结晶队: 一斗+五郎+那维莱特+芙宁娜"]
  },
  arlecchino: {
    talent: "元素爆发 ≥ 元素战技",
    tip: "火系站场主C，重击机制；深渊表现强势。",
    weapons: [
      { name: "螫刺", note: "充能首选" },
      { name: "匣里灭辰", note: "大月卡武器" },
      { name: "匣里龙吟", note: "蒸发过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "炽烈的炎之魔女 4件", note: "蒸发流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "火元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["奥黛塔蒸发队: 奥黛塔+香菱+行秋+班尼特", "奥黛塔纯火队: 奥黛塔+香菱+班尼特+夏洛蒂"]
  },
  baizhu: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "水系治疗，梦境机制；绽放队可用。",
    weapons: [
      { name: "白羽心弦", note: "生命值治疗首选" },
      { name: "匣里灭辰", note: "充能过渡" },
      { name: "西风法器", note: "充能辅助" }
    ],
    artifacts: [
      { name: "海染砗磲 4件", note: "治疗泡流" },
      { name: "千岩牢固 4件", note: "护盾增伤" },
      { name: "绝缘之旗印 4件", note: "充能流" }
    ],
    mainStats: { sands: "充能效率/生命值%", goblet: "生命值%", circlet: "治疗加成" },
    teams: ["白术绽放队: 白术+纳西妲+行秋+阿贝多"]
  },
  barbara: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "水系治疗，大招持续挂水；探索与深渊双修。",
    weapons: [
      { name: "试作金珀", note: "治疗特化，免费获取" },
      { name: "西风法器", note: "充能辅助" },
      { name: "匣里灭辰", note: "充能过渡" }
    ],
    artifacts: [
      { name: "海染砗磲 4件", note: "治疗泡流" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "千岩牢固 4件", note: "护盾增伤" }
    ],
    mainStats: { sands: "充能效率/生命值%", goblet: "生命值%", circlet: "治疗加成" },
    teams: ["芭芭拉冻结队: 芭芭拉+神里绫华+莫娜+重云"]
  },
  beidou: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "雷系后台副C，雷元素伤害；感电与超绽放队可用。",
    weapons: [
      { name: "螫刺", note: "充能首选" },
      { name: "匣里灭辰", note: "大月卡武器" },
      { name: "匣里龙吟", note: "过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "如雷的欢悦 4件", note: "雷伤流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "雷元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["北斗感电队: 北斗+菲谢尔+行秋+凯亚", "北斗超绽放队: 北斗+纳西妲+行秋+白术"]
  },
  bennett: {
    talent: "元素爆发 ≥ 元素战技",
    tip: "火系全能辅助，大招攻击加成+治疗；任何队伍都能塞。",
    weapons: [
      { name: "西风剑", note: "充能循环，免费获取" },
      { name: "暗铁剑", note: "充能兼顾，平替" },
      { name: "风鹰剑", note: "充能+治疗，兼顾生存" }
    ],
    artifacts: [
      { name: "宗室 4件", note: "全队攻击加成核心" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减火抗辅助" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "攻击力%", circlet: "治疗加成/暴击率" },
    teams: ["班尼特蒸发队: 班尼特+香菱+行秋+重云", "班尼特纯火队: 班尼特+迪卢克+香菱+夏洛蒂", "班尼特激化队: 班尼特+纳西妲+艾尔海森+钟离"]
  },
  candace: {
    talent: "元素爆发 ≥ 元素战技",
    tip: "水系长柄辅助，重击附魔与抗打断，绽放队可用；大招期间挂水。",
    weapons: [
      { name: "西风长枪", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "雷伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "黄金剧团 4件", note: "技能伤害流" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减草抗辅助" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "水元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["坎黛丝绽放队: 坎黛丝+纳西妲+行秋+白术"]
  },
  charlotte: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "火法器站场副C，侦查收益；纯火队可用。",
    weapons: [
      { name: "四风原典", note: "法器伤害首选" },
      { name: "匣里灭辰", note: "充能过渡" },
      { name: "流浪乐章", note: "精通流" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "炽烈的炎之魔女 4件", note: "蒸发流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "火元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["夏洛蒂纯火队: 夏洛蒂+香菱+班尼特+迪卢克"]
  },
  chasca: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "岩系站场主C，弓箭机制；纯岩队可用。",
    weapons: [
      { name: "螫刺", note: "充能辅助" },
      { name: "匣里灭辰", note: "岩伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "华馆梦醒形骸记 4件", note: "防御流" },
      { name: "千岩牢固 4件", note: "增伤拐" },
      { name: "深林的记忆 4件", note: "减抗辅助" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "岩元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["恰斯卡纯岩队: 恰斯卡+钟离+娜维娅+五郎"]
  },
  chevreuse: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "火系长柄辅助，护盾与抗打断，蒸发队可用。",
    weapons: [
      { name: "西风长枪", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "火伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减火抗" },
      { name: "宗室 4件", note: "攻击拐" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "攻击力%", circlet: "暴击率/暴击伤害" },
    teams: ["夏沃蕾蒸发队: 夏沃蕾+香菱+行秋+班尼特"]
  },
  chiori: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "岩系辅助，梦境机制；纯岩队可用。",
    weapons: [
      { name: "螫刺", note: "充能辅助" },
      { name: "匣里灭辰", note: "岩伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "华馆梦醒形骸记 4件", note: "防御流" },
      { name: "千岩牢固 4件", note: "增伤拐" },
      { name: "深林的记忆 4件", note: "减抗辅助" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "岩元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["千织纯岩队: 千织+钟离+娜维娅+五郎"]
  },
  chongyun: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "冰系辅助，冰附魔与冰伤；融化与冻结队可用。",
    weapons: [
      { name: "西风长枪", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "冰伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减冰抗" },
      { name: "冰元素 2+宗室 2", note: "过渡" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "攻击力%", circlet: "暴击率/暴击伤害" },
    teams: ["重云融化队: 重云+班尼特+香菱+行秋", "重云冰队: 重云+神里绫华+莫娜+迪奥娜"]
  },
  citlali: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "草系站场主C，绽放机制；烈绽放队核心。",
    weapons: [
      { name: "神里综艺", note: "草伤首选" },
      { name: "匣里灭辰", note: "充能过渡" },
      { name: "流浪的晚星", note: "精通流" }
    ],
    artifacts: [
      { name: "深林的记忆 4件", note: "减草抗" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "饰金之梦 4件", note: "精通流" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "草元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["茜特菈莉烈绽放队: 茜特菈莉+纳西妲+行秋+白术"]
  },
  clorinde: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "水系单手剑站场主C，猎印机制；枫丹体系核心。",
    weapons: [
      { name: "波乱月白经津", note: "站场流首选" },
      { name: "匣里灭辰", note: "充能过渡" },
      { name: "黎明神剑", note: "白嫖过渡" }
    ],
    artifacts: [
      { name: "黄金剧团 4件", note: "战技伤害核心" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "沉沦之心 4件", note: "纯输出流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "水元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["克洛琳德枫丹队: 克洛琳德+那维莱特+芙宁娜+哥伦比娅"]
  },
  collei: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "草系副C，召唤机制；绽放队可用。",
    weapons: [
      { name: "王下近侍", note: "普攻流首选" },
      { name: "西风弓", note: "充能辅助" },
      { name: "鸦木弓", note: "锻造过渡" }
    ],
    artifacts: [
      { name: "深林的记忆 4件", note: "减草抗" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "黄金剧团 4件", note: "战技流" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "草元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["柯莱绽放队: 柯莱+纳西妲+行秋+白术"]
  },
  columbina: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "岩系辅助，护盾与结晶；纯岩队可用。",
    weapons: [
      { name: "西风长枪", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "岩伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "千岩牢固 4件", note: "护盾增伤" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "华馆梦醒形骸记 4件", note: "纯岩防御" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "防御力%", circlet: "暴击率/暴击伤害" },
    teams: ["哥伦比娅月结晶队: 哥伦比娅+那维莱特+芙宁娜+琳妮特"]
  },
  cyno: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "雷系站场主C，狼形态；纯雷队可用。",
    weapons: [
      { name: "螫刺", note: "充能首选" },
      { name: "匣里灭辰", note: "大月卡武器" },
      { name: "匣里龙吟", note: "过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "如雷的欢悦 4件", note: "雷伤流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "雷元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["赛诺纯雷队: 赛诺+菲谢尔+丽莎+凯亚"]
  },
  dahlia: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "草系治疗，梦境机制；绽放队可用。",
    weapons: [
      { name: "白羽心弦", note: "生命值治疗首选" },
      { name: "匣里灭辰", note: "充能过渡" },
      { name: "西风法器", note: "充能辅助" }
    ],
    artifacts: [
      { name: "海染砗磲 4件", note: "治疗泡流" },
      { name: "千岩牢固 4件", note: "护盾增伤" },
      { name: "绝缘之旗印 4件", note: "充能流" }
    ],
    mainStats: { sands: "充能效率/生命值%", goblet: "生命值%", circlet: "治疗加成" },
    teams: ["达达利亚绽放队: 达达利亚+纳西妲+行秋+白术"]
  },
  dehya: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "火系站场主C，重击机制；蒸发与纯火双修。",
    weapons: [
      { name: "螫刺", note: "充能首选" },
      { name: "匣里灭辰", note: "大月卡武器" },
      { name: "匣里龙吟", note: "蒸发过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "炽烈的炎之魔女 4件", note: "蒸发流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "火元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["迪希雅蒸发队: 迪希雅+香菱+行秋+班尼特", "迪希雅纯火队: 迪希雅+香菱+班尼特+夏洛蒂"]
  },
  diluc: {
    talent: "元素爆发 ≥ 元素战技",
    tip: "火系站场主C，重击机制；蒸发队核心。",
    weapons: [
      { name: "桂木斩长正", note: "锻造大剑，充能+技能回能，蒸发队适配" },
      { name: "螭骨剑", note: "事件获取，重击增伤" },
      { name: "狼的末路", note: "专武，普攻+大招双收益" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能转大招增伤，蒸发队首选" },
      { name: "炽烈的炎之魔女 4件", note: "纯火流" },
      { name: "绝缘 2 + 追忆 2", note: "过渡充能散件" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "火元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["迪卢克蒸发队: 迪卢克+行秋+香菱+班尼特", "迪卢克纯火队: 迪卢克+香菱+班尼特+夏洛蒂"]
  },
  diona: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "冰系治疗/护盾辅助；冻结队核心奶妈。",
    weapons: [
      { name: "西风剑", note: "充能辅助首选" },
      { name: "黎明神剑", note: "白嫖过渡" },
      { name: "暗铁剑", note: "充能兼顾" }
    ],
    artifacts: [
      { name: "千岩牢固 4件", note: "护盾增伤核心" },
      { name: "深林的记忆 4件", note: "减冰抗" },
      { name: "绝缘之旗印 4件", note: "充能流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "防御力%", circlet: "治疗加成/暴击率" },
    teams: ["迪奥娜冻结队: 迪奥娜+神里绫华+莫娜+万叶"]
  },
  dori: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "雷系治疗，梦境机制；超绽放队可用。",
    weapons: [
      { name: "西风剑", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "雷伤流" },
      { name: "暗铁剑", note: "充能兼顾" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减雷抗" },
      { name: "海染砗磲 4件", note: "治疗泡" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "生命值%", circlet: "治疗加成" },
    teams: ["多莉超绽放队: 多莉+纳西妲+行秋+白术"]
  },
  durin: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "岩系辅助，护盾机制；纯岩队可用。",
    weapons: [
      { name: "西风长枪", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "岩伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "千岩牢固 4件", note: "增伤拐" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "华馆梦醒形骸记 4件", note: "纯岩防御" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "防御力%", circlet: "暴击率/暴击伤害" },
    teams: ["迪卢克纯岩队: 迪卢克+钟离+娜维娅+五郎"]
  },
  emilie: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "火系站场副C，梦境机制；蒸发与纯火双修。",
    weapons: [
      { name: "四风原典", note: "法器伤害首选" },
      { name: "匣里灭辰", note: "充能过渡" },
      { name: "流浪乐章", note: "精通流" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "炽烈的炎之魔女 4件", note: "蒸发流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "火元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["艾梅莉埃蒸发队: 艾梅莉埃+香菱+行秋+班尼特"]
  },
  escoffier: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "火系长柄辅助，能量与抗打断；蒸发队可用。",
    weapons: [
      { name: "西风长枪", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "火伤流" },
      { name: "黑岩刺枪", note: "攻击过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减火抗" },
      { name: "宗室 4件", note: "攻击拐" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "攻击力%", circlet: "暴击率/暴击伤害" },
    teams: ["埃洛伊蒸发队: 埃洛伊+香菱+行秋+班尼特"]
  },
  eula: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "冰系站场主C，大招冰伤；物理与冰双修。",
    weapons: [
      { name: "螫刺", note: "充能首选" },
      { name: "匣里灭辰", note: "大月卡武器" },
      { name: "匣里龙吟", note: "过渡" }
    ],
    artifacts: [
      { name: "冰风迷途的勇士 4件", note: "冻结增伤核心" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "逐影猎人 4件", note: "普攻流" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "冰元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["优菈物理队: 优菈+雷泽+菲谢尔+罗莎莉亚", "优菈冻结队: 优菈+神里绫华+莫娜+万叶"]
  },
  faruzan: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "风系辅助，弓箭减抗；激化队核心拐。",
    weapons: [
      { name: "终末嗟叹之诗", note: "精通攻击拐首选" },
      { name: "西风弓", note: "充能辅助" },
      { name: "鸦木弓", note: "锻造过渡" }
    ],
    artifacts: [
      { name: "翠绿之影 4件", note: "风套减抗核心" },
      { name: "深林的记忆 4件", note: "减草抗" },
      { name: "绝缘之旗印 4件", note: "充能流" }
    ],
    mainStats: { sands: "元素精通", goblet: "元素精通", circlet: "暴击率/暴击伤害" },
    teams: ["珐露珊激化队: 珐露珊+艾尔海森+纳西妲+钟离"]
  },
  fischl: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "雷系后台副C，至幻书；激化与超绽放双修。",
    weapons: [
      { name: "冬极白星", note: "后台伤害首选" },
      { name: "绝弦", note: "精通流" },
      { name: "弓 · 风花之颂", note: "白嫖过渡" }
    ],
    artifacts: [
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "如雷的欢悦 4件", note: "雷伤流" },
      { name: "饰金之梦 4件", note: "精通流" }
    ],
    mainStats: { sands: "元素精通/充能效率", goblet: "雷元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["菲谢尔激化队: 菲谢尔+纳西妲+艾尔海森+钟离", "菲谢尔超绽放队: 菲谢尔+纳西妲+行秋+白术"]
  },
  flins: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "水系辅助，梦境机制；绽放队可用。",
    weapons: [
      { name: "西风法器", note: "充能辅助首选" },
      { name: "匣里灭辰", note: "水伤流" },
      { name: "流浪的晚星", note: "精通流" }
    ],
    artifacts: [
      { name: "黄金剧团 4件", note: "技能伤害流" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减草抗" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "水元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["菲林斯绽放队: 菲林斯+纳西妲+行秋+白术"]
  },
  freminet: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "冰系站场主C，潜艇机制；星超导体系核心。",
    weapons: [
      { name: "法舞津舞", note: "冰伤充能首选" },
      { name: "匣里灭辰", note: "冰伤流" },
      { name: "西风法器", note: "充能过渡" }
    ],
    artifacts: [
      { name: "冰风迷途的勇士 4件", note: "冻结增伤" },
      { name: "绝缘之旗印 4件", note: "充能流" },
      { name: "深林的记忆 4件", note: "减冰抗" }
    ],
    mainStats: { sands: "充能效率/元素精通", goblet: "冰元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["弗兰姆星超导队: 弗兰姆+桑多涅+八重神子+菲谢尔"]
  },
  furina: {
    talent: "元素战技 ≥ 元素爆发",
    tip: "水系全能增伤拐，生命值体系；枫丹队核心。",
    weapons: [
      { name: "圣显之钥", note: "专武，生命拐+精通" },
      { name: "西风剑", note: "充能循环，平民过渡" },
      { name: "天目影打刀", note: "充能+增伤，深渊平替" }
    ],
    artifacts: [
      { name: "黄金剧团 4件", note: "技能施放后普攻伤害大增，增伤核心" },
      { name: "黄金剧团 2 + 千岩 2", note: "过渡方案" },
      { name: "海染砗磲 4件", note: "治疗泡流" }
    ],
    mainStats: { sands: "充能效率/生命值%", goblet: "水元素伤害加成", circlet: "暴击率/暴击伤害" },
    teams: ["芙宁娜枫丹队: 芙宁娜+那维莱特+哥伦比娅+琳妮特", "芙宁娜纯火队: 芙宁娜+香菱+班尼特+迪卢克"]
  }
};

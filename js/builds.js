/* js/builds.js — 圣遗物装备配置引擎 + 渲染器
 * 对外暴露 window.Builds：
 *   Builds.setInfo(name)        — 套装名规范化后返回 { name, bonus2, bonus4 }，未知返回 null
 *   Builds.listSets()           — 全部收录套装、效果文本与推荐角色数（降序）
 *   Builds.getConfig(char)      — 根据角色数据推导五件位主词条、套装效果、副词条优先级、武器、配队、提示
 *   Builds.renderSlotsHtml(char)— 仅渲染五件位 HTML（根 .build-slots）
 *   Builds.renderHtml(char)     — 返回自包含的配装面板 HTML（根 .build-panel，可直接写入 #home-build-body）
 * 仅依赖 js/characters.js（顶层 CHARACTERS / window.CHARACTERS）与可选的 window.Guide.elementClass。
 */
(function () {
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  /* ===================== 1. 套装效果数据库 ===================== */
  var SET_DB = {
    '绝缘之旗印': {
      bonus2: '元素充能效率提高20%。',
      bonus4: '基于元素充能效率的25%，提高元素爆发造成的伤害。至多通过这种方式获得75%提升。'
    },
    '深林的记忆': {
      bonus2: '获得15%草元素伤害加成。',
      bonus4: '元素战技或元素爆发命中敌人后，使命中目标的草元素抗性降低30%，持续8秒。装备者处于队伍后台时，依然能触发该效果。'
    },
    '千岩牢固': {
      bonus2: '生命值提升20%。',
      bonus4: '元素战技命中敌人后，使队伍中附近的所有角色攻击力提升20%，护盾强效提升30%，持续3秒。该效果每0.5秒至多触发一次。装备者处于队伍后台时，依然能触发该效果。'
    },
    '逐影猎人': {
      bonus2: '普通攻击与重击造成的伤害提高15%。',
      bonus4: '当前生命值提升或降低时，暴击率提升12%，持续5秒，至多叠加3次。'
    },
    '如雷的盛怒': {
      bonus2: '获得15%雷元素伤害加成。',
      bonus4: '超载、感电、超导、超绽放反应造成的伤害提升40%，超激化反应带来的伤害提升提高20%。触发上述元素反应或原激化反应时，元素战技冷却时间减少1秒，该效果每0.8秒至多触发一次。'
    },
    '翠绿之影': {
      bonus2: '获得15%风元素伤害加成。',
      bonus4: '扩散反应造成的伤害提升60%，根据扩散的元素类型，降低受到影响的敌人40%的对应元素抗性，持续10秒。'
    },
    '华馆梦醒形骸记': {
      bonus2: '防御力提高30%。',
      bonus4: '装备此圣遗物套装的角色在场上用岩元素攻击命中敌人后获得一层「问答」，每0.3秒至多触发一次；处于队伍后台时，每3秒获得一层。「问答」至多叠加4层，每层提供6%防御力与6%岩元素伤害加成。每6秒若未获得「问答」效果，将损失一层。'
    },
    '炽烈的炎之魔女': {
      bonus2: '获得15%火元素伤害加成。',
      bonus4: '超载、燃烧、烈绽放反应造成的伤害提升40%，蒸发、融化反应的加成系数提高15%。施放元素战技后的10秒内，2件套的效果提高50%，该效果最多叠加3次。'
    },
    '黄金剧团': {
      bonus2: '元素战技造成的伤害提升20%。',
      bonus4: '元素战技造成的伤害提升25%；此外，处于队伍后台时，元素战技造成的伤害还将进一步提升25%。该效果将在角色离场后2秒清除。'
    },
    '冰风迷途的勇士': {
      bonus2: '获得15%冰元素伤害加成。',
      bonus4: '攻击处于冰元素影响下的敌人时，暴击率提高20%；若敌人处于冻结状态下，则暴击率额外提高20%。'
    },
    '沉沦之心': {
      bonus2: '获得15%水元素伤害加成。',
      bonus4: '施放元素战技后的15秒内，普通攻击与重击造成的伤害提高30%。'
    },
    '饰金之梦': {
      bonus2: '元素精通提高80点。',
      bonus4: '触发元素反应后的8秒内，会根据队伍内其他角色的元素类型，使装备者获得强化：队伍中每存在1个和装备者同类元素的角色，攻击力提升14%；每存在1个和装备者不同元素类型的角色，元素精通提升50点。上述每类效果至多计算3个角色。该效果每8秒至多触发一次。装备者处于队伍后台时，依然能触发该效果。'
    },
    '海染砗磲': {
      bonus2: '治疗加成提高15%。',
      bonus4: '装备此圣遗物套装的角色对队伍中的角色进行治疗时，将产生持续3秒的海染泡沫，记录治疗的生命值回复量（包括溢出值）。持续时间结束时，海染泡沫将会爆炸，对周围的敌人造成90%累计回复量的伤害（该伤害结算方式同感电、超导、超载、碎冰、扩散，但不受元素精通、等级或反应伤害加成效果影响）。每3.5秒至多产生一个海染泡沫；海染泡沫至多记录30000点回复量，含溢出部分的治疗量；自己的队伍中同时至多存在一个海染泡沫。装备者处于队伍后台时，依然能触发该效果。'
    },
    '宗室之仪': {
      bonus2: '元素爆发造成的伤害提升20%。',
      bonus4: '施放元素爆发后，队伍中所有角色攻击力提升20%，持续12秒。该效果不可叠加。'
    },
    '追忆之注连': {
      bonus2: '攻击力提高18%。',
      bonus4: '施放元素战技时，若该角色拥有15点或更多元素能量，将消耗15点元素能量，使接下来的10秒内，普通攻击、重击、下落攻击造成的伤害提高50%。'
    },
    '被怜爱的少女': {
      bonus2: '治疗加成提高15%。',
      bonus4: '施放元素战技或元素爆发后的10秒内，队伍中所有角色受治疗效果加成提高20%。'
    },
    '悠古的磐岩': {
      bonus2: '获得15%岩元素伤害加成。',
      bonus4: '获得结晶反应形成的晶片时，队伍中所有角色获得35%对应元素伤害加成，持续10秒。同时只能通过该效果获得一种元素伤害加成。'
    }
  };

  /* 别名 → 数据库规范名（含数据中出现的错别字「如雷的欢悦」与混用简称） */
  var NAME_ALIASES = {
    '绝缘': '绝缘之旗印',
    '绝缘之旗印': '绝缘之旗印',
    '深林': '深林的记忆',
    '深林的记忆': '深林的记忆',
    '千岩': '千岩牢固',
    '千岩牢固': '千岩牢固',
    '逐影': '逐影猎人',
    '逐影猎人': '逐影猎人',
    '如雷': '如雷的盛怒',
    '如雷的欢悦': '如雷的盛怒',
    '如雷的盛怒': '如雷的盛怒',
    '翠绿': '翠绿之影',
    '翠绿之影': '翠绿之影',
    '华馆': '华馆梦醒形骸记',
    '华馆梦醒形骸记': '华馆梦醒形骸记',
    '魔女': '炽烈的炎之魔女',
    '炽烈的炎之魔女': '炽烈的炎之魔女',
    '剧团': '黄金剧团',
    '黄金剧团': '黄金剧团',
    '冰风': '冰风迷途的勇士',
    '冰套': '冰风迷途的勇士',
    '冰元素': '冰风迷途的勇士',
    '冰风迷途的勇士': '冰风迷途的勇士',
    '沉沦': '沉沦之心',
    '沉沦之心': '沉沦之心',
    '饰金': '饰金之梦',
    '饰金之梦': '饰金之梦',
    '海染': '海染砗磲',
    '海染砗磲': '海染砗磲',
    '宗室': '宗室之仪',
    '宗室之仪': '宗室之仪',
    '追忆': '追忆之注连',
    '追忆之注连': '追忆之注连',
    '少女': '被怜爱的少女',
    '怜爱': '被怜爱的少女',
    '被怜爱的少女': '被怜爱的少女',
    '磐岩': '悠古的磐岩',
    '悠古的磐岩': '悠古的磐岩'
  };

  /* 4件套组合的副词条补充说明（渲染进 substats.note） */
  var SET_NOTES = {
    '冰风迷途的勇士': '冰风4件套对冰元素影响/冻结敌人最高提供40%暴击率，实战暴击率可只堆到约30%~40%，词条让给暴击伤害与攻击力%。',
    '逐影猎人': '逐影猎人4件套在生命值变动时最多叠加36%暴击率，副词条可优先暴击伤害。',
    '绝缘之旗印': '绝缘4件套按元素充能效率提升元素爆发伤害，充能可放心堆到200%以上。',
    '翠绿之影': '翠绿4件套扩散减抗收益高，风系辅助优先元素精通与充能。',
    '深林的记忆': '深林4件套降低草元素抗性，草系队伍优先保证充能、精通与暴击。',
    '千岩牢固': '千岩4件套依赖元素战技命中触发，生命值%与充能效率优先。',
    '华馆梦醒形骸记': '华馆4件套叠加防御力与岩元素伤害，防御力%与双暴优先。',
    '饰金之梦': '饰金4件套按队伍元素类型提供攻击/精通加成，元素精通收益提升。',
    '海染砗磲': '海染4件套按累计治疗量造成伤害，治疗加成与生命值%优先。',
    '黄金剧团': '黄金剧团4件套只强化元素战技伤害，后台伤害占比高的角色收益更大。',
    '炽烈的炎之魔女': '魔女4件套提升反应系数与火元素伤害，元素精通与双暴收益高。',
    '沉沦之心': '沉沦4件套强化元素战技后的普攻与重击，暴击词条优先。',
    '宗室之仪': '宗室4件套为全队提供攻击力加成，优先保证元素爆发循环的充能。',
    '追忆之注连': '追忆4件套消耗15点元素能量强化普攻/重击，需保持元素能量在15点以上。',
    '被怜爱的少女': '少女4件套提升全队受治疗加成，治疗加成与生命值%优先。',
    '悠古的磐岩': '磐岩4件套靠拾取结晶提供对应元素增伤，多在岩队中担任辅助位。'
  };

  var GLYPHS = { flower: '花', plume: '羽', sands: '沙', goblet: '杯', circlet: '冠' };

  /* ===================== 2. 基础工具 ===================== */
  function cleanText(s) {
    return s == null ? '' : String(s).replace(/\s+/g, ' ').trim();
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function allCharacters() {
    try {
      if (typeof CHARACTERS !== 'undefined' && Array.isArray(CHARACTERS)) return CHARACTERS;
    } catch (e) { /* 忽略 */ }
    if (root && Array.isArray(root.CHARACTERS)) return root.CHARACTERS;
    return [];
  }

  function toCount(s) {
    if (s == null) return 2;
    var str = String(s).replace(/[０-９]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
    });
    if (/^\d+$/.test(str)) return parseInt(str, 10);
    var map = { '一': 1, '二': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6 };
    return map[str] || 2;
  }

  /* ===================== 3. 套装名规范化与解析 ===================== */
  function cleanSetKey(s) {
    return String(s == null ? '' : s)
      .replace(/[\s\u3000]+/g, '')
      .replace(/[0-9０-９]+|[一二两三四五六]/g, '')
      .replace(/件|套|圣遗物/g, '')
      .trim();
  }

  function lookupSet(input) {
    var name = input && typeof input === 'object' ? input.name : input;
    var key = cleanSetKey(name);
    if (!key) return null;
    var canon = NAME_ALIASES[key] || null;
    if (!canon) {
      var names = Object.keys(SET_DB);
      for (var i = 0; i < names.length; i++) {
        if (names[i].indexOf(key) === 0 || key.indexOf(names[i]) === 0) { canon = names[i]; break; }
      }
    }
    if (!canon || !SET_DB[canon]) return null;
    return { name: canon, bonus2: SET_DB[canon].bonus2, bonus4: SET_DB[canon].bonus4 };
  }

  function setInfo(name) {
    var info = lookupSet(name);
    return info ? { name: info.name, bonus2: info.bonus2, bonus4: info.bonus4 } : null;
  }

  function listSets() {
    var counts = {};
    allCharacters().forEach(function (ch) {
      var seen = {};
      var arts = ch && Array.isArray(ch.artifacts) ? ch.artifacts : [];
      arts.forEach(function (item) {
        var raw = item && typeof item === 'object' ? item.name : item;
        parseArtifactItem(raw, 0).sets.forEach(function (s) { seen[s.name] = true; });
      });
      Object.keys(seen).forEach(function (n) { counts[n] = (counts[n] || 0) + 1; });
    });
    return Object.keys(SET_DB).map(function (name) {
      return { name: name, bonus2: SET_DB[name].bonus2, bonus4: SET_DB[name].bonus4, count: counts[name] || 0 };
    }).sort(function (a, b) { return b.count - a.count; });
  }

  /* 解析一条圣遗物推荐文本（如「绝缘 2 + 追忆 2」「千岩牢固 4件」）。
   * 返回 { raw, sets:[{name,pieces,bonus2,bonus4}], unknown:[tok...], warnings:[...] } */
  function parseArtifactItem(raw, index) {
    var text = cleanText(raw);
    var result = { raw: text, sets: [], unknown: [], warnings: [] };
    if (!text) {
      result.warnings.push('第 ' + (index + 1) + ' 条圣遗物推荐为空，已跳过。');
      return result;
    }
    var segments = text.split(/[+＋]/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!segments.length) {
      result.warnings.push('圣遗物推荐「' + text + '」内容无法解析，已保留原文。');
      return result;
    }
    var map = {};
    var order = [];
    segments.forEach(function (seg) {
      var namePart = seg;
      var pieces = 2;
      var hadNumber = false;
      var m = seg.match(/^(.*?)\s*([0-9０-９]+|[一二两三四五六])\s*件?\s*$/);
      if (m && m[1] && m[1].trim()) {
        namePart = m[1];
        pieces = toCount(m[2]);
        hadNumber = true;
      }
      var found = lookupSet(namePart);
      if (!found) {
        result.unknown.push(seg);
        return;
      }
      if (hadNumber) {
        if (pieces < 2 || pieces === 3) {
          result.warnings.push('「' + seg + '」的件数异常，已按 2 件套计算。');
          pieces = 2;
        } else if (pieces > 4) {
          result.warnings.push('「' + seg + '」超过 4 件，已按 4 件套计算。');
          pieces = 4;
        }
      } else {
        pieces = 2;
      }
      if (map[found.name]) {
        map[found.name].pieces += pieces;
      } else {
        map[found.name] = { name: found.name, pieces: pieces, bonus2: found.bonus2, bonus4: found.bonus4 };
        order.push(found.name);
      }
    });
    order.forEach(function (name) {
      var s = map[name];
      var pieces = s.pieces;
      if (pieces !== 2 && pieces !== 4) {
        var fixed = pieces >= 4 ? 4 : 2;
        result.warnings.push('套装「' + name + '」合计 ' + pieces + ' 件，已按 ' + fixed + ' 件套计算。');
        pieces = fixed;
      }
      result.sets.push({ name: name, pieces: pieces, bonus2: s.bonus2, bonus4: s.bonus4 });
    });
    if (result.unknown.length) {
      result.warnings.push('圣遗物推荐「' + text + '」中的「' + result.unknown.join('、') + '」不是已收录的套装名，已保留原文。');
    }
    return result;
  }

  /* ===================== 4. 主词条拆分与规范化 ===================== */
  var STAT_ALIAS = {
    '充能效率': '元素充能效率',
    '充能': '元素充能效率',
    '元素充能': '元素充能效率',
    '暴击': '暴击率',
    '爆击率': '暴击率',
    '暴伤': '暴击伤害',
    '爆伤': '暴击伤害'
  };

  function normalizeStat(s) {
    var t = cleanText(s).replace(/／/g, '/').replace(/\s+/g, '');
    if (STAT_ALIAS[t]) return STAT_ALIAS[t];
    return t;
  }

  function splitOptions(v) {
    var parts = Array.isArray(v) ? v : String(v == null ? '' : v).split(/[\/／|｜、,，]/);
    var out = [];
    parts.forEach(function (p) {
      var n = normalizeStat(p);
      if (n && out.indexOf(n) === -1) out.push(n);
    });
    return out;
  }

  function makeSlot(key, label, options) {
    var opts = options ? options.slice() : [];
    return {
      key: key,
      label: label,
      main: opts.length ? opts.join(' / ') : '待定',
      options: opts,
      primary: opts.length ? opts[0] : '',
      alt: opts.slice(1),
      fixed: false
    };
  }

  /* ===================== 5. 副词条优先级规则 ===================== */
  function deriveSubstats(ctx) {
    var role = ctx.role;
    var el = ctx.element;
    var sands = ctx.sands || [];
    var goblet = ctx.goblet || [];
    var circlet = ctx.circlet || [];
    var all = sands.concat(goblet, circlet);
    var isHP = all.indexOf('生命值%') !== -1;
    var isDEF = all.indexOf('防御力%') !== -1;
    var pct = isHP ? '生命值%' : (isDEF ? '防御力%' : '攻击力%');
    var hasCrit = circlet.indexOf('暴击率') !== -1 || circlet.indexOf('暴击伤害') !== -1;
    var hasHeal = circlet.indexOf('治疗加成') !== -1;
    var windy = el === '风' || el === '草';
    var hasEnergyWeapon = /西风|祭礼|终末/.test(ctx.weaponText || '');
    var priority = [];
    var roleTip;

    if (role === '奶妈') {
      if (hasHeal) priority.push('治疗加成');
      priority.push(pct);
      priority.push('元素充能效率');
      if (el === '草') priority.push('元素精通');
      if (hasCrit || hasEnergyWeapon) priority.push('暴击率');
      if (priority.length < 3) priority.push('暴击率');
      roleTip = '冠位主词条优先治疗加成，再按角色倍率堆生命值%或攻击力%';
    } else if (role === '辅助') {
      priority.push('元素充能效率');
      if (hasHeal) priority.push('治疗加成');
      if (windy) {
        priority.push('元素精通');
        if (hasCrit || hasEnergyWeapon) { priority.push('暴击率'); priority.push('暴击伤害'); }
        priority.push(pct);
      } else {
        priority.push(pct);
        if (hasCrit || hasEnergyWeapon) { priority.push('暴击率'); priority.push('暴击伤害'); }
      }
      if (priority.length < 3) priority.push('元素精通');
      roleTip = '辅助优先保证元素充能效率与功能性主词条（充能/精通/生命/防御），西风类武器可补暴击率';
    } else {
      // 主C / 副C 以及未标注定位的角色
      priority.push('暴击率');
      priority.push('暴击伤害');
      var emFirst = el === '草' || el === '风' || sands.indexOf('元素精通') !== -1;
      if (emFirst) { priority.push('元素精通'); priority.push(pct); }
      else { priority.push(pct); priority.push('元素精通'); }
      priority.push('元素充能效率');
      if (hasHeal) priority.push('治疗加成');
      roleTip = '输出位优先双暴，再补对应倍率的百分比属性（攻击力%/生命值%/防御力%），反应/草/风体系提前元素精通';
    }

    var out = [];
    priority.forEach(function (p) { if (p && out.indexOf(p) === -1) out.push(p); });
    if (!out.length) out = ['暴击率', '暴击伤害', '攻击力%'];
    if (out.length > 6) out = out.slice(0, 6);

    var noteParts = ['通用模板，仅供参考。副词条遵循「暴击率 : 暴击伤害 ≈ 1 : 2」原则，先保证暴击率再堆暴击伤害；' + roleTip + '。'];
    var setNoteCount = 0;
    (ctx.fourPiece || []).forEach(function (nm) {
      if (setNoteCount >= 2) return;
      if (SET_NOTES[nm]) { noteParts.push(SET_NOTES[nm]); setNoteCount++; }
    });
    if (hasHeal) noteParts.push('「治疗加成」只能作为理之冠主词条，列入排序表示冠位优先选择治疗加成。');
    if (isHP) noteParts.push('主词条含生命值%，副词条可兼顾生命值%与元素充能效率。');
    if (isDEF) noteParts.push('主词条含防御力%，副词条可兼顾防御力%与双暴。');
    if (windy && role !== '奶妈' && role !== '辅助') noteParts.push('风/草体系可兼顾元素精通（扩散/反应收益）。');

    return { priority: out, note: noteParts.join('') };
  }

  /* ===================== 6. getConfig ===================== */
  function getConfig(char) {
    var c = char && typeof char === 'object' ? char : {};
    var warnings = [];
    var name = cleanText(c.name) || '未命名角色';
    var element = cleanText(c.element);
    var role = cleanText(c.role) || '主C';
    var weaponType = cleanText(c.weaponType);
    var rarity = parseInt(c.rarity, 10);
    if (!isFinite(rarity)) rarity = 0;
    rarity = Math.max(0, Math.min(5, rarity));
    var id = cleanText(c.id);
    var avatar = cleanText(c.avatar) || (id ? 'assets/img/avatars/' + id + '.png' : '');

    var ms = c.mainStats && typeof c.mainStats === 'object' ? c.mainStats : {};
    var sands = splitOptions(ms.sands);
    var goblet = splitOptions(ms.goblet);
    var circlet = splitOptions(ms.circlet);
    if (!sands.length) warnings.push('缺少时之沙主词条数据，已显示为「待定」。');
    if (!goblet.length) warnings.push('缺少空之杯主词条数据，已显示为「待定」。');
    if (!circlet.length) warnings.push('缺少理之冠主词条数据，已显示为「待定」。');

    var slots = [
      { key: 'flower', label: '生之花', main: '生命值', options: ['生命值'], primary: '生命值', alt: [], fixed: true },
      { key: 'plume', label: '死之羽', main: '攻击力', options: ['攻击力'], primary: '攻击力', alt: [], fixed: true },
      makeSlot('sands', '时之沙', sands),
      makeSlot('goblet', '空之杯', goblet),
      makeSlot('circlet', '理之冠', circlet)
    ];

    var rawList = Array.isArray(c.artifacts) ? c.artifacts : [];
    var setItems = [];
    var sets = [];
    var fourPiece = [];
    rawList.forEach(function (item, idx) {
      var isObj = item && typeof item === 'object';
      var raw = isObj ? cleanText(item.name) : cleanText(item);
      var note = isObj ? cleanText(item.note) : '';
      if (!raw) return;
      var parsed = parseArtifactItem(raw, idx);
      warnings = warnings.concat(parsed.warnings);
      var bonuses = [];
      parsed.sets.forEach(function (s) {
        bonuses.push('2件套：' + s.bonus2);
        if (s.pieces >= 4) {
          bonuses.push('4件套：' + s.bonus4);
          if (fourPiece.indexOf(s.name) === -1) fourPiece.push(s.name);
        }
        sets.push({ name: s.name, pieces: s.pieces, note: note, bonus2: s.bonus2, bonus4: s.bonus4, raw: parsed.raw });
      });
      setItems.push({ raw: parsed.raw, note: note, sets: parsed.sets, bonuses: bonuses, unknown: parsed.unknown });
    });
    if (!setItems.length) warnings.push('暂无圣遗物推荐数据。');

    var weapons = [];
    (Array.isArray(c.weapons) ? c.weapons : []).forEach(function (w) {
      var wn = '';
      var wnote = '';
      if (w && typeof w === 'object') { wn = cleanText(w.name); wnote = cleanText(w.note); }
      else { wn = cleanText(w); }
      if (wn) weapons.push({ name: wn, note: wnote });
    });
    if (!weapons.length) warnings.push('暂无推荐武器数据。');

    var teams = (Array.isArray(c.teams) ? c.teams : []).map(function (t) { return cleanText(t); }).filter(Boolean);
    var tip = cleanText(c.tip);

    var substats = deriveSubstats({
      role: role,
      element: element,
      sands: sands,
      goblet: goblet,
      circlet: circlet,
      weaponText: weapons.map(function (w) { return w.name; }).join(' '),
      fourPiece: fourPiece
    });

    return {
      id: id,
      name: name,
      avatar: avatar,
      element: element,
      role: role,
      weaponType: weaponType,
      rarity: rarity,
      slots: slots,
      sets: sets,
      setItems: setItems,
      substats: substats,
      weapons: weapons,
      teams: teams,
      tip: tip,
      warnings: warnings,
      primary: {
        flower: slots[0].primary,
        plume: slots[1].primary,
        sands: slots[2].primary,
        goblet: slots[3].primary,
        circlet: slots[4].primary
      }
    };
  }

  /* ===================== 7. 渲染 ===================== */
  var AVATAR_ONERROR = "var p=this.parentNode;this.style.display='none';if(p){var f=p.querySelector('.build-avatar-fallback');if(f){f.className+=' build-avatar-on';}}";

  function elementClass(el) {
    if (!el) return '';
    var g = root.Guide;
    if (g && typeof g.elementClass === 'function') {
      try {
        var c = g.elementClass(el);
        if (c && typeof c === 'string') return c;
      } catch (e) { /* 回退到默认类名 */ }
    }
    return 'element-' + el;
  }

  function renderSlotCard(slot) {
    var glyph = GLYPHS[slot.key] || '·';
    var tags = '';
    if (slot.fixed) {
      tags += '<span class="build-badge build-badge-fixed">固定</span>';
    } else {
      tags += '<span class="build-badge build-badge-main">主</span>';
      if (slot.alt && slot.alt.length) tags += '<span class="build-badge build-badge-alt">备</span>';
    }
    var altHtml = '';
    if (!slot.fixed && slot.alt && slot.alt.length) {
      altHtml = '<div class="build-alt">备选：' + slot.alt.map(function (a) {
        return '<span class="build-alt-item">' + esc(a) + '</span>';
      }).join('<span class="build-alt-sep"> / </span>') + '</div>';
    }
    return '<div class="build-slot build-slot-' + esc(slot.key) + '" data-slot="' + esc(slot.key) + '">' +
      '<div class="build-slot-glyph" aria-hidden="true">' + esc(glyph) + '</div>' +
      '<div class="build-slot-label">' + esc(slot.label) + '</div>' +
      '<div class="build-main">' + esc(slot.main) + '</div>' +
      altHtml +
      '<div class="build-slot-tags">' + tags + '</div>' +
      '</div>';
  }

  function renderSlots(cfg) {
    return '<div class="build-slots">' + cfg.slots.map(renderSlotCard).join('') + '</div>';
  }

  function renderSlotsHtml(char) {
    return renderSlots(getConfig(char));
  }

  function renderSetItem(item) {
    var raw = item && item.raw ? item.raw : '';
    var sets = item && Array.isArray(item.sets) ? item.sets : [];
    var unknown = item && Array.isArray(item.unknown) ? item.unknown : [];
    var note = item && item.note ? item.note : '';
    var out = '<div class="build-set' + (sets.length ? '' : ' build-set-unknown') + '">';
    out += '<div class="build-set-head">';
    out += '<span class="build-set-raw">' + esc(raw) + '</span>';
    if (sets.length) {
      out += '<span class="build-set-combo">' + sets.map(function (s) {
        return esc(s.name) + ' × ' + s.pieces + ' 件';
      }).join(' + ') + '</span>';
    } else {
      out += '<span class="build-badge build-badge-warn">未识别</span>';
    }
    out += '</div>';
    sets.forEach(function (s) {
      out += '<div class="build-set-part">';
      out += '<span class="build-set-name">' + esc(s.name) + '</span>';
      out += '<span class="build-badge build-badge-2">2件套</span>';
      if (s.pieces >= 4) out += '<span class="build-badge build-badge-4">4件套</span>';
      out += '<span class="build-set-pieces">共 ' + s.pieces + ' 件</span>';
      out += '</div>';
      out += '<div class="build-bonus">';
      out += '<div class="build-bonus-row"><span class="build-bonus-tag build-bonus-tag-2">2件套</span><span class="build-bonus-text">' + esc(s.bonus2) + '</span></div>';
      if (s.pieces >= 4) {
        out += '<div class="build-bonus-row"><span class="build-bonus-tag build-bonus-tag-4">4件套</span><span class="build-bonus-text">' + esc(s.bonus4) + '</span></div>';
      }
      out += '</div>';
    });
    if (unknown.length) {
      out += '<div class="build-set-unknown-part">未能识别：<span class="build-warn-text">' + esc(unknown.join('、')) + '</span></div>';
    }
    if (!sets.length) {
      out += '<div class="build-set-warn">未能识别该条推荐的套装名，已保留原文；可对照常见套装名（如 绝缘之旗印 / 深林的记忆 / 翠绿之影 / 千岩牢固）手动对应。</div>';
    }
    if (note) out += '<div class="build-set-note">' + esc(note) + '</div>';
    out += '</div>';
    return out;
  }

  function parseTeam(text) {
    var s = cleanText(text);
    if (!s) return null;
    var idx = s.search(/[:：]/);
    var name = '';
    var body = s;
    if (idx !== -1) {
      name = s.slice(0, idx).trim();
      body = s.slice(idx + 1).trim();
    }
    var members = body.split(/[+＋]/).map(function (m) { return cleanText(m); }).filter(Boolean);
    if (!name && members.length <= 1) return { name: s, members: [] };
    return { name: name, members: members };
  }

  function renderTeams(teams) {
    var out = '<ul class="build-list build-teams">';
    teams.forEach(function (t) {
      var tm = parseTeam(t);
      if (!tm) return;
      out += '<li class="build-team">';
      if (tm.name) out += '<span class="build-team-name">' + esc(tm.name) + '</span>';
      if (tm.members.length) {
        out += '<span class="build-team-members">' + tm.members.map(function (m) {
          return '<span class="build-team-member">' + esc(m) + '</span>';
        }).join('') + '</span>';
      }
      out += '</li>';
    });
    out += '</ul>';
    return out;
  }

  function buildHtml(char) {
    var cfg = getConfig(char);
    var elClass = elementClass(cfg.element);
    var rootCls = 'build-panel' + (elClass ? ' ' + elClass : '');
    var stars = '';
    for (var si = 0; si < cfg.rarity; si++) stars += '★';
    var initial = (cfg.name || '角').trim().charAt(0) || '角';
    var h = '';

    h += '<div class="' + esc(rootCls) + '" data-build-role="' + esc(cfg.role) + '">';

    /* 头部 */
    h += '<div class="build-head">';
    h += '<div class="build-head-avatar">';
    if (cfg.avatar) {
      h += '<img class="build-avatar" src="' + esc(cfg.avatar) + '" alt="' + esc(cfg.name) + ' 头像" loading="lazy" decoding="async" onerror="' + esc(AVATAR_ONERROR) + '">';
      h += '<span class="build-avatar-fallback" aria-hidden="true">' + esc(initial) + '</span>';
    } else {
      h += '<span class="build-avatar-fallback build-avatar-on" aria-hidden="true">' + esc(initial) + '</span>';
    }
    h += '</div>';
    h += '<div class="build-head-info">';
    h += '<h3 class="build-name">' + esc(cfg.name) + '</h3>';
    h += '<div class="build-meta">';
    if (cfg.element) h += '<span class="build-meta-item build-meta-element">' + esc(cfg.element) + '元素</span>';
    if (cfg.role) h += '<span class="build-meta-item build-meta-role">' + esc(cfg.role) + '</span>';
    if (cfg.weaponType) h += '<span class="build-meta-item build-meta-weapon">' + esc(cfg.weaponType) + '</span>';
    if (stars) h += '<span class="build-meta-item build-meta-stars" aria-label="' + cfg.rarity + '星">' + stars + '</span>';
    h += '</div>';
    h += '</div>';
    h += '</div>';

    /* 数据提示 */
    if (cfg.warnings.length) {
      h += '<div class="build-warnings">';
      cfg.warnings.forEach(function (w) {
        h += '<div class="build-warn"><span class="build-warn-band">提示</span><span class="build-warn-text">' + esc(w) + '</span></div>';
      });
      h += '</div>';
    }

    /* A. 圣遗物五件位 */
    h += '<section class="build-section build-section-slots">';
    h += '<h4 class="build-section-title">圣遗物 · 五件位</h4>';
    h += renderSlots(cfg);
    h += '</section>';

    /* B. 套装推荐 */
    h += '<section class="build-section build-section-sets">';
    h += '<h4 class="build-section-title">套装推荐</h4>';
    if (cfg.setItems.length) {
      h += '<div class="build-sets">' + cfg.setItems.map(renderSetItem).join('') + '</div>';
    } else {
      h += '<p class="build-empty">暂无套装推荐数据。</p>';
    }
    h += '</section>';

    /* C + D：副词条优先级 + 推荐武器 */
    h += '<div class="build-columns">';
    h += '<section class="build-section build-section-substats">';
    h += '<h4 class="build-section-title">副词条优先级</h4>';
    if (cfg.substats.priority.length) {
      var chips = cfg.substats.priority.map(function (p, i) {
        return '<li class="build-subchip"><span class="build-subrank">' + (i + 1) + '</span><span class="build-substat">' + esc(p) + '</span></li>';
      }).join('<li class="build-subarrow" aria-hidden="true">›</li>');
      h += '<div class="build-substats"><ol class="build-sub-priority">' + chips + '</ol>';
      if (cfg.substats.note) h += '<p class="build-subnote">' + esc(cfg.substats.note) + '</p>';
      h += '</div>';
    } else {
      h += '<p class="build-empty">暂无副词条建议。</p>';
    }
    h += '</section>';

    h += '<section class="build-section build-section-weapons">';
    h += '<h4 class="build-section-title">推荐武器</h4>';
    if (cfg.weapons.length) {
      h += '<ul class="build-list build-weapons">';
      cfg.weapons.forEach(function (w) {
        h += '<li class="build-weapon"><span class="build-weapon-name">' + esc(w.name) + '</span><span class="build-weapon-sep"> — </span><span class="build-weapon-note">' + esc(w.note) + '</span></li>';
      });
      h += '</ul>';
    } else {
      h += '<p class="build-empty">暂无推荐武器。</p>';
    }
    h += '</section>';
    h += '</div>';

    /* E + F：推荐配队 + 培养提示 */
    h += '<div class="build-columns">';
    h += '<section class="build-section build-section-teams">';
    h += '<h4 class="build-section-title">推荐配队</h4>';
    if (cfg.teams.length) {
      h += renderTeams(cfg.teams);
    } else {
      h += '<p class="build-empty">暂无推荐配队。</p>';
    }
    h += '</section>';

    h += '<section class="build-section build-section-tip">';
    h += '<h4 class="build-section-title">培养提示</h4>';
    if (cfg.tip) {
      h += '<p class="build-tip">' + esc(cfg.tip) + '</p>';
    } else {
      h += '<p class="build-empty">暂无培养提示。</p>';
    }
    h += '</section>';
    h += '</div>';

    h += '</div>';
    return h;
  }

  function renderHtml(char) {
    try {
      return buildHtml(char);
    } catch (err) {
      var nm = char && char.name ? cleanText(char.name) : '未知角色';
      return '<div class="build-panel build-panel-error"><div class="build-warn"><span class="build-warn-band">提示</span><span class="build-warn-text">「' + esc(nm) + '」的配装面板渲染失败，请刷新页面后重试。</span></div></div>';
    }
  }

  /* ===================== 8. 导出 ===================== */
  root.Builds = {
    setInfo: setInfo,
    listSets: listSets,
    getConfig: getConfig,
    renderSlotsHtml: renderSlotsHtml,
    renderHtml: renderHtml
  };
})();

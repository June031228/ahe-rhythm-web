export const APP_VERSION = '1.0.0';

export const routineItems = [
  { time: '06:30', title: '起床、洗漱', detail: '上厕所、洗漱，喝温水约200ml；周一、周三、周六空腹称重', category: '日常' },
  { time: '06:50', title: '吃早餐', detail: '预约粥＋鸡蛋；不喝普通牛奶', category: '饮食' },
  { time: '07:10', title: '出门通勤', detail: '听抖音精选说书或心理类，闭目休息', category: '日常' },
  { time: '08:20', title: '到公司', detail: '确定今天最重要的一件工作', category: '日常' },
  { time: '11:30', title: '吃午餐', detail: '吃昨晚预留饭菜；饭后慢走10至15分钟', category: '饮食' },
  { time: '15:45', title: '下午加餐', detail: '黄瓜、番茄或水果一份', category: '饮食' },
  { time: '18:20', title: '到家先装饭盒', detail: '先装明天午餐，再吃晚饭', category: '饮食' },
  { time: '20:00', title: '完成今日运动', detail: '进入运动页，按星期和身体状态执行当天计划', category: '运动' },
  { time: '21:10', title: '写当天日记', detail: '在 Obsidian 记录当天感想', category: '日常' },
  { time: '21:20', title: '预约明天早餐', detail: '粥料40至50克，设置06:20至06:25煮好', category: '饮食' },
  { time: '22:00', title: '准备睡觉', detail: '洗漱并停止刷手机', category: '日常' },
  { time: '22:30', title: '睡觉', detail: '关灯休息；睡眠优先于补运动或补学习', category: '日常' },
];

const proteinRounds = [
  [
    dish('香菇蒸去皮鸡腿肉', ['鸡肉', '香菇'], [['去皮鸡腿肉', 350, 'g', '肉蛋豆'], ['香菇', 250, 'g', '蔬菜菌菇']]),
    dish('番茄豆腐炖鱼片', ['番茄', '豆腐', '鱼'], [['鱼片', 300, 'g', '水产'], ['北豆腐', 300, 'g', '肉蛋豆'], ['番茄', 500, 'g', '蔬菜菌菇']]),
    dish('清蒸鲈鱼', ['鱼', '鲈鱼'], [['鲈鱼', 1, '条', '水产']]),
    dish('彩椒杏鲍菇炒鸡丁', ['鸡肉', '彩椒', '杏鲍菇'], [['去皮鸡肉', 350, 'g', '肉蛋豆'], ['彩椒', 2, '个', '蔬菜菌菇'], ['杏鲍菇', 2, '个', '蔬菜菌菇']]),
    dish('芹菜彩椒炒瘦牛肉', ['牛肉', '芹菜', '彩椒'], [['瘦牛肉', 250, 'g', '肉蛋豆'], ['芹菜', 1, '把', '蔬菜菌菇'], ['彩椒', 1, '个', '蔬菜菌菇']]),
    dish('青椒木耳炒里脊', ['猪肉', '里脊', '青椒', '木耳'], [['瘦猪里脊', 300, 'g', '肉蛋豆'], ['青椒', 2, '个', '蔬菜菌菇'], ['干木耳', 30, 'g', '蔬菜菌菇']]),
    dish('葱姜蒸鳕鱼', ['鱼', '鳕鱼'], [['鳕鱼', 320, 'g', '水产']]),
  ],
  [
    dish('番茄土豆炖去皮鸡肉', ['鸡肉', '番茄', '土豆'], [['去皮鸡肉', 350, 'g', '肉蛋豆'], ['番茄', 400, 'g', '蔬菜菌菇'], ['土豆', 300, 'g', '主食']]),
    dish('香菇肉末烧豆腐', ['猪肉', '豆腐', '香菇'], [['瘦猪肉末', 180, 'g', '肉蛋豆'], ['北豆腐', 400, 'g', '肉蛋豆'], ['香菇', 200, 'g', '蔬菜菌菇']]),
    dish('清蒸鲳鱼', ['鱼', '鲳鱼'], [['鲳鱼', 1, '条', '水产']]),
    dish('秋葵蒸鸡腿肉', ['鸡肉', '秋葵'], [['去皮鸡腿肉', 350, 'g', '肉蛋豆'], ['秋葵', 300, 'g', '蔬菜菌菇']]),
    dish('番茄炖瘦牛肉', ['牛肉', '番茄'], [['瘦牛肉', 260, 'g', '肉蛋豆'], ['番茄', 500, 'g', '蔬菜菌菇']]),
    dish('西葫芦炒里脊', ['猪肉', '里脊', '西葫芦'], [['瘦猪里脊', 300, 'g', '肉蛋豆'], ['西葫芦', 2, '根', '蔬菜菌菇']]),
    dish('菌菇蒸鱼片', ['鱼', '菌菇'], [['鱼片', 320, 'g', '水产'], ['混合菌菇', 250, 'g', '蔬菜菌菇']]),
  ],
  [
    dish('木耳山药炒鸡片', ['鸡肉', '木耳', '山药'], [['鸡胸肉', 350, 'g', '肉蛋豆'], ['山药', 1, '根', '主食'], ['干木耳', 30, 'g', '蔬菜菌菇']]),
    dish('西兰花虾仁豆腐', ['虾', '豆腐', '西兰花'], [['虾仁', 220, 'g', '水产'], ['北豆腐', 300, 'g', '肉蛋豆'], ['西兰花', 1, '颗', '蔬菜菌菇']]),
    dish('番茄蒸龙利鱼', ['鱼', '龙利鱼', '番茄'], [['龙利鱼', 320, 'g', '水产'], ['番茄', 400, 'g', '蔬菜菌菇']]),
    dish('口蘑彩椒炒鸡丁', ['鸡肉', '口蘑', '彩椒'], [['去皮鸡肉', 350, 'g', '肉蛋豆'], ['口蘑', 250, 'g', '蔬菜菌菇'], ['彩椒', 2, '个', '蔬菜菌菇']]),
    dish('芹菜香干炒牛肉', ['牛肉', '芹菜', '香干'], [['瘦牛肉', 240, 'g', '肉蛋豆'], ['芹菜', 1, '把', '蔬菜菌菇'], ['香干', 200, 'g', '肉蛋豆']]),
    dish('白菜豆腐烩里脊', ['猪肉', '里脊', '白菜', '豆腐'], [['瘦猪里脊', 250, 'g', '肉蛋豆'], ['白菜', 500, 'g', '蔬菜菌菇'], ['北豆腐', 250, 'g', '肉蛋豆']]),
    dish('清蒸多宝鱼', ['鱼', '多宝鱼'], [['多宝鱼', 1, '条', '水产']]),
  ],
  [
    dish('南瓜菌菇蒸鸡肉', ['鸡肉', '南瓜', '菌菇'], [['去皮鸡肉', 350, 'g', '肉蛋豆'], ['南瓜', 500, 'g', '主食'], ['混合菌菇', 200, 'g', '蔬菜菌菇']]),
    dish('番茄里脊烧豆腐', ['猪肉', '里脊', '豆腐', '番茄'], [['瘦猪里脊', 220, 'g', '肉蛋豆'], ['北豆腐', 350, 'g', '肉蛋豆'], ['番茄', 400, 'g', '蔬菜菌菇']]),
    dish('清蒸黄花鱼', ['鱼', '黄花鱼'], [['黄花鱼', 2, '条', '水产']]),
    dish('西兰花胡萝卜炒鸡片', ['鸡肉', '西兰花', '胡萝卜'], [['鸡胸肉', 350, 'g', '肉蛋豆'], ['西兰花', 1, '颗', '蔬菜菌菇'], ['胡萝卜', 2, '根', '蔬菜菌菇']]),
    dish('洋葱彩椒炒瘦牛肉', ['牛肉', '洋葱', '彩椒'], [['瘦牛肉', 250, 'g', '肉蛋豆'], ['洋葱', 1, '个', '蔬菜菌菇'], ['彩椒', 2, '个', '蔬菜菌菇']]),
    dish('芹菜香干炒里脊', ['猪肉', '里脊', '芹菜', '香干'], [['瘦猪里脊', 280, 'g', '肉蛋豆'], ['芹菜', 1, '把', '蔬菜菌菇'], ['香干', 180, 'g', '肉蛋豆']]),
    dish('萝卜清炖鱼片', ['鱼', '萝卜'], [['鱼片', 320, 'g', '水产'], ['白萝卜', 1, '根', '蔬菜菌菇']]),
  ],
];

const dinnerSides = [
  dish('蒜蓉油麦菜', ['油麦菜'], [['油麦菜', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('清炒菜心', ['菜心'], [['菜心', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('蒜蓉生菜', ['生菜'], [['生菜', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('清炒小青菜', ['青菜'], [['绿叶菜', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('蒜蓉空心菜', ['空心菜'], [['空心菜', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('清炒菠菜', ['菠菜'], [['菠菜', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('白灼芥蓝', ['芥蓝'], [['芥蓝', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('蒜蓉娃娃菜', ['娃娃菜'], [['娃娃菜', 2, '颗', '蔬菜菌菇']], '晚餐多吃'),
  dish('清炒茼蒿', ['茼蒿'], [['茼蒿', 1, '把', '蔬菜菌菇']], '晚餐多吃'),
  dish('蒜蓉西兰花', ['西兰花'], [['西兰花', 1, '颗', '蔬菜菌菇']], '晚餐多吃'),
];

const lunchSides = [
  dish('番茄西葫芦', ['番茄', '西葫芦'], [['番茄', 300, 'g', '蔬菜菌菇'], ['西葫芦', 1, '根', '蔬菜菌菇']], '次日多带'),
  dish('胡萝卜炒西葫芦', ['胡萝卜', '西葫芦'], [['胡萝卜', 1, '根', '蔬菜菌菇'], ['西葫芦', 1, '根', '蔬菜菌菇']], '次日多带'),
  dish('口蘑炒彩椒', ['口蘑', '彩椒'], [['口蘑', 250, 'g', '蔬菜菌菇'], ['彩椒', 1, '个', '蔬菜菌菇']], '次日多带'),
  dish('番茄烧茄子', ['番茄', '茄子'], [['番茄', 300, 'g', '蔬菜菌菇'], ['茄子', 2, '根', '蔬菜菌菇']], '次日多带'),
  dish('冬瓜木耳', ['冬瓜', '木耳'], [['冬瓜', 500, 'g', '蔬菜菌菇'], ['干木耳', 25, 'g', '蔬菜菌菇']], '次日多带'),
  dish('芹菜炒香干', ['芹菜', '香干'], [['芹菜', 1, '把', '蔬菜菌菇'], ['香干', 180, 'g', '肉蛋豆']], '次日多带'),
  dish('秋葵木耳', ['秋葵', '木耳'], [['秋葵', 300, 'g', '蔬菜菌菇'], ['干木耳', 25, 'g', '蔬菜菌菇']], '次日多带'),
  dish('白菜烧豆腐', ['白菜', '豆腐'], [['白菜', 500, 'g', '蔬菜菌菇'], ['北豆腐', 300, 'g', '肉蛋豆']], '次日多带'),
  dish('山药炒荷兰豆', ['山药', '荷兰豆'], [['山药', 1, '根', '主食'], ['荷兰豆', 250, 'g', '蔬菜菌菇']], '次日多带'),
  dish('南瓜蒸百合', ['南瓜', '百合'], [['南瓜', 500, 'g', '主食'], ['鲜百合', 2, '个', '蔬菜菌菇']], '次日多带'),
];

const neutralSides = [
  dish('番茄炒蛋', ['番茄', '鸡蛋'], [['番茄', 400, 'g', '蔬菜菌菇'], ['鸡蛋', 3, '个', '肉蛋豆']], '平均分配'),
  dish('菌菇烧豆腐', ['菌菇', '豆腐'], [['混合菌菇', 250, 'g', '蔬菜菌菇'], ['北豆腐', 300, 'g', '肉蛋豆']], '平均分配'),
  dish('青椒炒鸡蛋', ['青椒', '鸡蛋'], [['青椒', 2, '个', '蔬菜菌菇'], ['鸡蛋', 3, '个', '肉蛋豆']], '平均分配'),
  dish('木耳炒山药', ['木耳', '山药'], [['干木耳', 25, 'g', '蔬菜菌菇'], ['山药', 1, '根', '主食']], '平均分配'),
  dish('番茄炖豆腐', ['番茄', '豆腐'], [['番茄', 350, 'g', '蔬菜菌菇'], ['北豆腐', 350, 'g', '肉蛋豆']], '平均分配'),
  dish('香菇炒鸡蛋', ['香菇', '鸡蛋'], [['香菇', 250, 'g', '蔬菜菌菇'], ['鸡蛋', 3, '个', '肉蛋豆']], '平均分配'),
  dish('西兰花炒口蘑', ['西兰花', '口蘑'], [['西兰花', 1, '颗', '蔬菜菌菇'], ['口蘑', 200, 'g', '蔬菜菌菇']], '平均分配'),
  dish('胡萝卜炒香干', ['胡萝卜', '香干'], [['胡萝卜', 2, '根', '蔬菜菌菇'], ['香干', 180, 'g', '肉蛋豆']], '平均分配'),
  dish('洋葱炒鸡蛋', ['洋葱', '鸡蛋'], [['洋葱', 1, '个', '蔬菜菌菇'], ['鸡蛋', 3, '个', '肉蛋豆']], '平均分配'),
  dish('丝瓜炒蛋', ['丝瓜', '鸡蛋'], [['丝瓜', 2, '根', '蔬菜菌菇'], ['鸡蛋', 3, '个', '肉蛋豆']], '平均分配'),
];

function dish(name, ingredients, shopping, allocation = '平均分配') {
  return { name, ingredients, shopping: shopping.map(([item, qty, unit, category]) => ({ item, qty, unit, category })), allocation };
}

const allDishes = [...proteinRounds.flat(), ...dinnerSides, ...lunchSides, ...neutralSides];
const knownIngredients = [...new Set(allDishes.flatMap((item) => item.ingredients))].sort((a, b) => b.length - a.length);

export function parseExclusions(input = '') {
  const original = input.trim();
  if (!original) return [];
  const cleaned = original.replace(/不吃|不要|避免|忌口|不喜欢|不能吃|少吃|不想吃|尽量不吃/g, '');
  const pieces = cleaned.split(/[，,、；;。\.\s/]+/).map((item) => item.trim()).filter(Boolean);
  const matches = knownIngredients.filter((ingredient) => cleaned.includes(ingredient));
  const dishMatches = allDishes.filter((item) => cleaned.includes(item.name)).map((item) => item.name);
  return [...new Set([...pieces, ...matches, ...dishMatches])].filter((item) => item.length > 0);
}

function isBlocked(item, exclusions) {
  const haystack = `${item.name}${item.ingredients.join('')}`;
  return exclusions.some((token) => haystack.includes(token) || token.includes(item.name));
}

function selectAllowed(pool, start, exclusions, used = new Set()) {
  for (let offset = 0; offset < pool.length; offset += 1) {
    const item = pool[(start + offset) % pool.length];
    if (!isBlocked(item, exclusions) && !used.has(item.name)) {
      used.add(item.name);
      return item;
    }
  }
  const allowed = pool.find((item) => !isBlocked(item, exclusions));
  if (allowed) return allowed;
  return { name: '请手动替换（当前忌口覆盖本类菜品）', ingredients: [], shopping: [], allocation: '平均分配' };
}

function mondayOf(date) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = result.getDay() || 7;
  result.setDate(result.getDate() - day + 1);
  result.setHours(0, 0, 0, 0);
  return result;
}

function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function currentWeekInfo(date = new Date()) {
  const monday = mondayOf(date);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  return {
    key: dateKey(monday),
    label: `${monday.getMonth() + 1}月${monday.getDate()}日－${sunday.getMonth() + 1}月${sunday.getDate()}日`,
  };
}

function weightTrend(feedback, history, weekKey) {
  const current = Number(feedback.averageWeight);
  const previous = [...history].reverse().find((item) => Number(item.averageWeight) > 0 && item.weekKey !== weekKey);
  if (!Number.isFinite(current) || !previous) return { delta: null, text: '' };
  const delta = Number((current - Number(previous.averageWeight)).toFixed(1));
  if (delta <= -1.5) return { delta, text: `较上次下降${Math.abs(delta)}斤，下降偏快，本周不再压低主食。` };
  if (delta >= 1) return { delta, text: `较上次增加${delta}斤，本周先保持结构并观察，不采用极端减量。` };
  return { delta, text: `较上次变化${delta > 0 ? '+' : ''}${delta}斤，继续保持温和节奏。` };
}

function stapleAdvice(feedback, trend) {
  const needsMore = feedback.hunger === '经常很饿' || feedback.energy === '容易疲劳' || feedback.menstrual === '经期不适' || (trend.delta !== null && trend.delta <= -1.5);
  const lowerAppetite = feedback.hunger === '食欲较低';
  if (needsMore) return '晚餐熟主食100–120克；次日午餐150–180克';
  if (lowerAppetite) return '晚餐熟主食70–90克；次日午餐110–140克，优先保证蛋白质';
  return '晚餐熟主食80–100克；次日午餐120–150克';
}

function aggregateShopping(days, scale) {
  const map = new Map();
  days.flatMap((day) => day.dishes).flatMap((item) => item.shopping).forEach((entry) => {
    const key = `${entry.category}|${entry.item}|${entry.unit}`;
    const current = map.get(key) || { ...entry, qty: 0 };
    current.qty += entry.qty * scale;
    map.set(key, current);
  });
  const basics = [
    { item: '鸡蛋（早餐）', qty: 7, unit: '个', category: '早餐加餐' },
    { item: '杂粮/燕麦/小米', qty: 400, unit: 'g', category: '早餐加餐' },
    { item: '水果', qty: 7, unit: '份', category: '早餐加餐' },
    { item: '黄瓜或小番茄', qty: 5, unit: '份', category: '早餐加餐' },
    { item: '大米/杂粮米', qty: 1000, unit: 'g', category: '主食' },
  ];
  basics.forEach((entry) => map.set(`${entry.category}|${entry.item}|${entry.unit}`, entry));
  return [...map.values()]
    .map((entry) => ({ ...entry, qty: Math.max(entry.unit === 'g' ? 10 : 1, Math.round(entry.qty / (entry.unit === 'g' ? 10 : 1)) * (entry.unit === 'g' ? 10 : 1)) }))
    .sort((a, b) => a.category.localeCompare(b.category, 'zh-CN') || a.item.localeCompare(b.item, 'zh-CN'));
}

export function formatShoppingQty(entry) {
  if (entry.unit === 'g' && entry.qty >= 1000) return `${(entry.qty / 1000).toFixed(entry.qty % 1000 ? 1 : 0)}kg`;
  return `${entry.qty}${entry.unit}`;
}

export function generateMenu({ feedback, previousPlan = null, history = [], settings = {}, date = new Date(), forceNext = false }) {
  const week = currentWeekInfo(date);
  const previousGeneration = previousPlan?.weekKey === week.key ? previousPlan.generation : (previousPlan?.generation ?? -1);
  const generation = forceNext || previousPlan ? previousGeneration + 1 : Math.abs(Number(week.key.replaceAll('-', ''))) % proteinRounds.length;
  const roundIndex = ((generation % proteinRounds.length) + proteinRounds.length) % proteinRounds.length;
  const exclusions = parseExclusions(`${feedback.exclusions || ''} ${feedback.notes || ''}`);
  const usedDinner = new Set();
  const usedLunch = new Set();
  const usedNeutral = new Set();
  const dinnerDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const lunchDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const dishCount = Number(settings.dishCount) === 3 ? 3 : 4;
  const trend = weightTrend(feedback, history, week.key);
  const staple = stapleAdvice(feedback, trend);
  const days = dinnerDays.map((dinnerDay, index) => {
    const main = selectAllowed(proteinRounds[roundIndex], index, exclusions);
    const dinner = selectAllowed(dinnerSides, roundIndex * 2 + index, exclusions, usedDinner);
    const lunch = selectAllowed(lunchSides, roundIndex * 3 + index, exclusions, usedLunch);
    const neutral = selectAllowed(neutralSides, roundIndex * 4 + index, exclusions, usedNeutral);
    const dishes = dishCount === 3 ? [main, dinner, lunch] : [main, dinner, lunch, neutral];
    return { dinnerDay, lunchDay: lunchDays[index], label: `${dinnerDay}晚餐／${lunchDays[index]}午餐`, staple, dishes };
  });
  const people = Math.max(1, Number(settings.dinnerPeople) || 2);
  const boxes = Math.max(0, Number(settings.lunchBoxes) || 1);
  const scale = (people + boxes) / 3;
  const shopping = aggregateShopping(days, scale);
  const rationaleParts = [];
  if (trend.text) rationaleParts.push(trend.text);
  if (feedback.hunger === '经常很饿' || feedback.energy === '容易疲劳') rationaleParts.push('本周容易饥饿或疲劳，午餐主食适度增加，不追求快速下降。');
  else if (feedback.menstrual === '经期不适') rationaleParts.push('本周以温热熟食和恢复为主，不刻意压低主食。');
  else rationaleParts.push('身体反馈平稳，保持温和份量，并按周更换菜池。');
  if (feedback.symptom?.trim()) rationaleParts.push(`已记录身体反馈：${feedback.symptom.trim()}。如持续或加重，请及时就医评估。`);
  return {
    weekKey: week.key,
    weekLabel: week.label,
    generation,
    roundIndex,
    status: 'draft',
    createdAt: new Date().toISOString(),
    days,
    shopping,
    rationale: rationaleParts.join(''),
    exclusions,
    feedbackSnapshot: { ...feedback },
  };
}

const workouts = {
  0: [
    plan('恢复拉伸＋轻松散步', '30–35分钟', '瑜伽垫、伸展带', ['慢走20分钟', '髋屈肌拉伸2×30秒', '大腿后侧拉伸2×30秒', '站姿胸椎旋转2×8', '腹式呼吸3分钟'], '周日恢复，为下周蓄力。'),
    plan('舒展瑜伽＋散步', '30分钟', '瑜伽垫、伸展带', ['轻松散步15分钟', '站姿侧屈2×8', '臀部拉伸2×30秒', '靠墙胸椎伸展2×8', '腹式呼吸3分钟'], '周日保持活动，不安排补练。'),
  ],
  1: [
    plan('下肢力量 A', '35–40分钟', '弹力绳、哑铃或壶铃', ['热身5分钟', '椅子深蹲3×10', '臀桥3×12', '扶墙反向弓步2×8/侧', '弹力绳侧走2×10/侧', '死虫2×8/侧'], '臀腿和核心为主，不压手腕。'),
    plan('臀腿力量 B', '35–40分钟', '弹力绳、壶铃', ['热身5分钟', '壶铃杯式深蹲3×10', '罗马尼亚硬拉3×10', '台阶踏步2×10/侧', '蚌式开合2×12/侧', '仰卧交替抬腿2×8/侧'], '更换下肢动作，保持每周新鲜感。'),
  ],
  2: [
    plan('Switch低冲击有氧拳击', '30–35分钟', 'Switch有氧拳击', ['热身5分钟', '低冲击有氧拳击20分钟', '原地慢走3分钟', '小腿与髋部拉伸5分钟'], '周二有氧；手腕舒适时轻握拳，不追求击打力量。'),
    plan('全民舞蹈有氧', '30–35分钟', 'Switch全民舞蹈', ['热身5分钟', '选择中低强度舞曲20–25分钟', '原地慢走3分钟', '下肢拉伸5分钟'], '用舞蹈替换拳击，避免运动总是重复。'),
  ],
  3: [
    plan('主动恢复', '25–30分钟', '瑜伽垫', ['饭后散步20分钟', '站姿骨盆活动2×8', '靠墙胸椎伸展2×8', '臀部与大腿后侧拉伸5分钟'], '周三降低负荷，只做恢复。'),
    plan('轻松骑行或室内走', '25–30分钟', '自行车或瑜伽垫', ['轻松骑行/室内走20分钟', '提踵2×15', '髋部拉伸2×30秒', '腹式呼吸3分钟'], '保持活动量，但不累计疲劳。'),
  ],
  4: [
    plan('全身力量 B', '35–40分钟', '弹力绳、哑铃或壶铃', ['热身5分钟', '壶铃/哑铃髋铰链3×10', '台阶踏步3×8/侧', '弹力绳划船2×12', '站姿肩胛后缩2×12', '提踵3×15', '死虫2×8/侧'], '兼顾背部和下肢，避免撑地。'),
    plan('全身力量 C', '35–40分钟', '弹力绳、哑铃', ['热身5分钟', '相扑深蹲3×10', '臀桥行进2×10', '弹力绳坐姿划船3×10', '侧向迈步2×10/侧', '农夫行走3×40秒'], '以站姿和仰卧动作为主，减少手腕负担。'),
  ],
  5: [
    plan('趣味有氧', '25–35分钟', '音乐拳击墙靶或Switch', ['热身5分钟', '舞蹈/低冲击拳击二选一20分钟', '轻松拉伸5分钟'], '用喜欢的运动结束工作周。'),
    plan('无绳跳绳低冲击间歇', '25–30分钟', '无绳跳绳', ['热身5分钟', '低冲击跳绳40秒＋慢走40秒×10', '原地慢走3分钟', '小腿、髋部拉伸5分钟'], '采用不离地或微离地版本，膝踝不适时改为舞蹈。'),
  ],
  6: [
    plan('周末综合运动', '45–60分钟', '自行车、Switch、哑铃任选', ['自行车或Switch有氧30分钟', '椅子深蹲＋臀桥＋弹力绳侧走各10次，循环2轮', '全身拉伸10分钟'], '周末完成本周最长的一次运动。'),
    plan('舞蹈＋臀腿循环', '45–55分钟', 'Switch、弹力绳、瑜伽垫', ['Switch舞蹈25–30分钟', '硬拉＋台阶踏步＋蚌式开合各10次，循环2轮', '慢走与拉伸10分钟'], '周末组合有氧和力量。'),
  ],
};

function plan(title, duration, equipment, steps, reason) {
  return { title, duration, equipment, steps, reason, mode: '标准版' };
}

function weekVariant(date) {
  const start = new Date(date.getFullYear(), 0, 1);
  const days = Math.floor((date - start) / 86400000);
  return Math.floor(days / 7) % 2;
}

export function workoutFor(date = new Date(), condition = {}) {
  const base = structuredClone(workouts[date.getDay()][weekVariant(date)]);
  const severe = condition.energy === '很疲劳' || condition.wrist === '明显不适' || condition.otherPain === '明显不适';
  const light = condition.energy === '疲劳' || condition.wrist === '轻微不适' || condition.otherPain === '轻微不适';
  if (severe) {
    return {
      title: '身体恢复日', mode: '恢复版', duration: '15–20分钟', equipment: '瑜伽垫、热敷包',
      steps: ['正常吃晚饭', '饭后慢走10分钟', '只做不引起疼痛的轻柔拉伸5分钟', '按原计划准备睡觉'],
      reason: '身体反馈触发恢复版：不补练、不跳跃；持续或加重的不适请就医评估。',
    };
  }
  if (light) {
    base.title = `${base.title} · 减量`;
    base.mode = '轻量版';
    base.duration = '20–25分钟';
    base.steps = base.steps.slice(0, 4).map((step) => step.replace(/3×/g, '2×').replace(/30分钟/g, '20分钟').replace(/20分钟/g, '15分钟'));
    base.reason = condition.wrist === '轻微不适' ? '保留当天运动类型，去除击打、撑地和引起手腕不适的动作。' : '保留当天运动类型，总时长或组数减少约三分之一。';
  }
  if (condition.backCold) {
    base.steps.unshift('盐袋热敷或室内动态热身5分钟（温热即可，避免烫伤）');
    base.reason += ' 后背发凉时延长室内热身，不在冷地面久坐。';
  }
  if (condition.hipBump) {
    base.steps = base.steps.map((step) => step.includes('自行车') ? '室内走或Switch低冲击有氧20分钟' : step);
    base.reason += ' 臀部不适时避免长时间骑行和直接压迫。';
  }
  return base;
}

export function formatLocalDate(date = new Date()) {
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${date.getMonth() + 1}月${date.getDate()}日 ${weekdays[date.getDay()]}`;
}

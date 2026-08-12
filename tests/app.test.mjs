import test from 'node:test';
import assert from 'node:assert/strict';
import { currentWeekInfo, generateMenu, parseExclusions, workoutFor } from '../js/data.js';

const feedback = {
  averageWeight: '110.0', energy: '正常', hunger: '刚好', sleep: '7–8小时',
  menstrual: '不在经期', symptom: '', exclusions: '', notes: '',
};
const settings = { dinnerPeople: 2, lunchBoxes: 1, dishCount: 4 };

test('动态计算周一至周日，不写死日期', () => {
  const info = currentWeekInfo(new Date(2026, 7, 12));
  assert.equal(info.key, '2026-08-10');
  assert.equal(info.label, '8月10日－8月16日');
});

test('生成7天、每天4菜并包含分配建议', () => {
  const plan = generateMenu({ feedback, history: [], settings, date: new Date(2026, 7, 12) });
  assert.equal(plan.days.length, 7);
  assert.ok(plan.days.every((day) => day.dishes.length === 4));
  assert.ok(plan.days.every((day) => day.dishes.some((dish) => dish.allocation === '晚餐多吃')));
  assert.ok(plan.days.every((day) => day.dishes.some((dish) => dish.allocation === '次日多带')));
  assert.ok(plan.shopping.length > 15);
});

test('“不吃冬瓜木耳”能拆出并过滤两个食材', () => {
  const exclusions = parseExclusions('不吃冬瓜木耳');
  assert.ok(exclusions.includes('冬瓜'));
  assert.ok(exclusions.includes('木耳'));
  const plan = generateMenu({ feedback: { ...feedback, exclusions: '不吃冬瓜木耳' }, history: [], settings, date: new Date(2026, 7, 12) });
  const names = plan.days.flatMap((day) => day.dishes.map((dish) => `${dish.name}${dish.ingredients.join('')}`)).join('');
  assert.equal(names.includes('冬瓜'), false);
  assert.equal(names.includes('木耳'), false);
});

test('即使反馈不变，换一批仍切换菜池', () => {
  const first = generateMenu({ feedback, history: [], settings, date: new Date(2026, 7, 12) });
  const next = generateMenu({ feedback, previousPlan: first, history: [], settings, date: new Date(2026, 7, 12), forceNext: true });
  assert.notEqual(next.roundIndex, first.roundIndex);
  assert.notEqual(next.days[0].dishes[0].name, first.days[0].dishes[0].name);
});

test('每日运动按星期不同，身体不适才降级', () => {
  const monday = workoutFor(new Date(2026, 7, 10), { energy: '正常', wrist: '无不适', otherPain: '没有' });
  const tuesday = workoutFor(new Date(2026, 7, 11), { energy: '正常', wrist: '无不适', otherPain: '没有' });
  assert.equal(monday.mode, '标准版');
  assert.notEqual(monday.title, tuesday.title);
  const light = workoutFor(new Date(2026, 7, 10), { energy: '疲劳', wrist: '无不适', otherPain: '没有' });
  assert.equal(light.mode, '轻量版');
  const recovery = workoutFor(new Date(2026, 7, 10), { energy: '很疲劳', wrist: '无不适', otherPain: '没有' });
  assert.equal(recovery.mode, '恢复版');
});

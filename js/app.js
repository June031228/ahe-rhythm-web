import {
  APP_VERSION,
  currentWeekInfo,
  formatLocalDate,
  formatShoppingQty,
  generateMenu,
  routineItems,
  workoutFor,
} from './data.js';

const STORAGE_KEY = 'ahe-rhythm-web-state-v1';
const content = document.querySelector('#appContent');
const settingsDialog = document.querySelector('#settingsDialog');
const settingsContent = document.querySelector('#settingsContent');
const importFile = document.querySelector('#importFile');
const toast = document.querySelector('#toast');
let activeTab = 'routine';
let toastTimer;

const defaultState = {
  profile: { targetWeight: '', dinnerPeople: 2, lunchBoxes: 1, dishCount: 4 },
  feedback: {
    averageWeight: '',
    energy: '正常',
    hunger: '刚好',
    sleep: '7–8小时',
    menstrual: '不在经期',
    symptom: '',
    exclusions: '',
    notes: '',
  },
  menuPlan: null,
  menuNeedsRefresh: false,
  feedbackHistory: [],
  shoppingChecks: {},
  workoutConditions: {},
  workoutLogs: {},
};

let state = loadState();
ensureWeeklyDraft();
render();
renderSettings();
updateConnectionStatus();

document.querySelectorAll('.tab-button').forEach((button) => {
  button.addEventListener('click', () => {
    activeTab = button.dataset.tab;
    document.querySelectorAll('.tab-button').forEach((item) => item.classList.toggle('active', item === button));
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

document.querySelector('#settingsBtn').addEventListener('click', () => {
  renderSettings();
  settingsDialog.showModal();
});

content.addEventListener('click', handleContentClick);
content.addEventListener('change', handleContentChange);
settingsContent.addEventListener('click', handleSettingsClick);
settingsContent.addEventListener('change', handleSettingsChange);
importFile.addEventListener('change', importBackup);
window.addEventListener('online', updateConnectionStatus);
window.addEventListener('offline', updateConnectionStatus);

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

function freshState() {
  return structuredClone(defaultState);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    return {
      ...freshState(),
      ...parsed,
      profile: { ...defaultState.profile, ...(parsed.profile || {}) },
      feedback: { ...defaultState.feedback, ...(parsed.feedback || {}) },
      feedbackHistory: parsed.feedbackHistory || [],
      shoppingChecks: parsed.shoppingChecks || {},
      workoutConditions: parsed.workoutConditions || {},
      workoutLogs: parsed.workoutLogs || {},
    };
  } catch {
    return freshState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function ensureWeeklyDraft() {
  const current = currentWeekInfo();
  if (state.menuPlan?.weekKey === current.key) return;
  state.menuPlan = generateMenu({
    feedback: state.feedback,
    previousPlan: state.menuPlan,
    history: state.feedbackHistory,
    settings: state.profile,
  });
  state.menuNeedsRefresh = false;
  state.shoppingChecks = { [state.menuPlan.weekKey]: {} };
  saveState();
}

function render() {
  if (activeTab === 'food') content.innerHTML = renderFood();
  else if (activeTab === 'workout') content.innerHTML = renderWorkout();
  else content.innerHTML = renderRoutine();
}

function renderRoutine() {
  const date = new Date();
  return `
    <section class="hero">
      <p class="eyebrow">${escapeHtml(formatLocalDate(date))}</p>
      <h2>照着节奏走，不追求满分</h2>
      <p>系统通知、完成、取消完成和延期，统一在苹果“提醒事项”中操作。</p>
    </section>
    <section class="card notice-card">
      <strong>提醒系统已经设置完成</strong>
      <p>每天23:50自动生成次日任务；查重后不会重复。网页不读取苹果提醒事项，因此这里展示计划，实际打卡以“提醒事项”为准。</p>
      <div class="tip-grid">
        <div class="tip-pill">点一下<br>完成</div>
        <div class="tip-pill">再点一下<br>取消完成</div>
        <div class="tip-pill">长按通知<br>延期</div>
      </div>
    </section>
    <section class="card">
      <div class="card-head">
        <div><h3 class="card-title">工作日固定作息</h3><p class="card-subtitle">与“阿禾·生成明日提醒”保持一致</p></div>
        <span class="status-badge confirmed">12项</span>
      </div>
      <div class="routine-list">
        ${routineItems.map((item) => `
          <article class="routine-item">
            <time class="routine-time">${item.time}</time>
            <div class="routine-body">
              <div class="card-head" style="margin-bottom:3px"><h3>${escapeHtml(item.title)}</h3>${categoryTag(item.category)}</div>
              <p>${escapeHtml(item.detail)}</p>
            </div>
          </article>`).join('')}
      </div>
    </section>
    <section class="card compact">
      <h3 class="card-title">个人提升的低负担安排</h3>
      <p class="card-subtitle" style="margin-top:8px">每天21:10只写当日日记。PMP和六西格玛主要放在周末；工作日只有精力充足时再安排20–30分钟，不挤占睡眠。</p>
    </section>`;
}

function renderFood() {
  const plan = state.menuPlan;
  const target = state.profile.targetWeight ? `目标体重：${escapeHtml(state.profile.targetWeight)}斤以内` : '温和减重，不追求快速下降';
  const history = state.feedbackHistory.slice(-6).reverse();
  return `
    <section class="hero">
      <p class="eyebrow">${escapeHtml(plan.weekLabel)} · ${target}</p>
      <h2>每周换菜，也根据身体反馈调整</h2>
      <p>不适和忌口会参与生成；即使反馈不变，新一周也会自动换一组菜。</p>
    </section>
    <section class="card">
      <div class="card-head"><div><h3 class="card-title">本周身体反馈</h3><p class="card-subtitle">输入内容自动保存在本机，重新生成后才会改变菜单。</p></div></div>
      <div class="form-grid split">
        ${inputField('平均体重（斤）', 'averageWeight', state.feedback.averageWeight, '例如：110.0', 'decimal')}
        ${choiceField('精神状态', 'energy', ['很好', '正常', '容易疲劳'])}
        ${choiceField('饥饿感', 'hunger', ['经常很饿', '刚好', '食欲较低'])}
        ${choiceField('睡眠', 'sleep', ['少于7小时', '7–8小时', '8小时以上'])}
        ${choiceField('经期', 'menstrual', ['不在经期', '经期正常', '经期不适'])}
      </div>
      <div class="form-grid" style="margin-top:12px">
        ${textareaField('身体不适', 'symptom', state.feedback.symptom, '例如：后背发凉、手腕不适；持续或加重请就医评估')}
        ${textareaField('不吃或不喜欢的食材/菜', 'exclusions', state.feedback.exclusions, '例如：不吃冬瓜木耳、香菜')}
        ${textareaField('补充说明', 'notes', state.feedback.notes, '例如：本周想吃清淡一点')}
      </div>
      ${state.menuNeedsRefresh ? '<p class="filter-message">反馈已更新，请点击“按最新反馈重新生成”，确认后再启用。</p>' : ''}
      <div class="button-row">
        <button class="button" data-action="generate-menu">按最新反馈重新生成</button>
        <button class="button secondary" data-action="shuffle-menu">只换一批菜</button>
      </div>
    </section>
    <div class="menu-toolbar">
      <div><h3>晚餐及次日午餐</h3><p>第${plan.roundIndex + 1}组菜池 · ${plan.days[0].dishes.length}个菜/天</p></div>
      <span class="status-badge ${plan.status === 'confirmed' ? 'confirmed' : ''}">${plan.status === 'confirmed' ? '已启用' : '待确认'}</span>
    </div>
    <section class="card compact">
      <p class="rationale">${escapeHtml(plan.rationale)}</p>
      ${plan.exclusions.length ? `<p class="filter-message">已读取并避开：${plan.exclusions.map(escapeHtml).join('、')}</p>` : ''}
    </section>
    <section class="menu-days">
      ${plan.days.map((day) => renderMenuDay(day)).join('')}
    </section>
    ${renderShopping(plan)}
    <div class="button-row" style="margin-bottom:14px">
      <button class="button ${plan.status === 'confirmed' ? 'confirmed' : ''}" data-action="confirm-menu">${plan.status === 'confirmed' ? '✓ 本周菜单已启用' : '确认并启用本周菜单'}</button>
      <button class="button ghost" data-action="share-menu">分享给阿姨</button>
    </div>
    <section class="card compact">
      <div class="card-head"><div><h3 class="card-title">最近体重记录</h3><p class="card-subtitle">确认菜单时保存本周记录</p></div></div>
      ${history.length ? history.map((item) => `<div class="dish-row"><span class="dish-name">${escapeHtml(item.weekLabel || item.weekKey)}</span><span class="shopping-qty">${escapeHtml(item.averageWeight || '未填写')}斤</span></div>`).join('') : '<div class="empty">确认第一周菜单后开始形成记录。</div>'}
    </section>`;
}

function renderMenuDay(day) {
  return `<article class="card">
    <div class="card-head"><div><h3 class="card-title">${escapeHtml(day.label)}</h3><p class="card-subtitle">先装次日饭盒，再吃晚餐</p></div></div>
    <div class="dish-list">
      ${day.dishes.map((item) => `<div class="dish-row"><span class="dish-name">${escapeHtml(item.name)}</span><span class="allocation ${item.allocation === '晚餐多吃' ? 'dinner' : item.allocation === '次日多带' ? 'lunch' : ''}">${escapeHtml(item.allocation)}</span></div>`).join('')}
    </div>
    <p class="staple">主食：${escapeHtml(day.staple)}</p>
  </article>`;
}

function renderShopping(plan) {
  const groups = Object.groupBy ? Object.groupBy(plan.shopping, (item) => item.category) : plan.shopping.reduce((acc, item) => ((acc[item.category] ||= []).push(item), acc), {});
  const checked = state.shoppingChecks[plan.weekKey] || {};
  return `<section class="card">
    <div class="card-head">
      <div><h3 class="card-title">一周采购清单</h3><p class="card-subtitle">按晚餐${state.profile.dinnerPeople}人＋次日带饭${state.profile.lunchBoxes}份估算</p></div>
      <button class="text-button" data-action="copy-shopping">复制清单</button>
    </div>
    <div class="shopping-groups">
      ${Object.entries(groups).map(([category, items]) => `<div class="shopping-group"><h4>${escapeHtml(category)}</h4>${items.map((item) => {
        const key = shoppingKey(item);
        return `<label class="shopping-item ${checked[key] ? 'checked' : ''}"><input type="checkbox" data-shopping-key="${escapeAttr(key)}" ${checked[key] ? 'checked' : ''}><span>${escapeHtml(item.item)}</span><b class="shopping-qty">${escapeHtml(formatShoppingQty(item))}</b></label>`;
      }).join('')}</div>`).join('')}
    </div>
  </section>`;
}

function renderWorkout() {
  const today = new Date();
  const key = localDateKey(today);
  const condition = state.workoutConditions[key] || { energy: '正常', wrist: '无不适', otherPain: '没有', backCold: false, hipBump: false };
  const plan = workoutFor(today, condition);
  const completed = Boolean(state.workoutLogs[key]?.completed);
  const weekDays = lastSevenDays(today).map((date) => ({ date, done: Boolean(state.workoutLogs[localDateKey(date)]?.completed) }));
  return `
    <section class="hero">
      <p class="eyebrow">${escapeHtml(formatLocalDate(today))}</p>
      <h2>正常按星期训练，不随意改成休息</h2>
      <p>身体不适时只降低强度；运动类型每周轮换，不会一直是散步。</p>
    </section>
    <section class="card">
      <div class="card-head"><div><h3 class="card-title">开始前快速检查</h3><p class="card-subtitle">选择后立即调整今天的具体动作</p></div></div>
      <div class="form-grid">
        ${workoutChoice('精力', 'energy', ['正常', '疲劳', '很疲劳'], condition)}
        ${workoutChoice('手腕', 'wrist', ['无不适', '轻微不适', '明显不适'], condition)}
        ${workoutChoice('其他明显疼痛', 'otherPain', ['没有', '轻微不适', '明显不适'], condition)}
        <div class="choice-row">
          <label class="check-choice"><input type="checkbox" data-condition-check="backCold" ${condition.backCold ? 'checked' : ''}> 后背发凉</label>
          <label class="check-choice"><input type="checkbox" data-condition-check="hipBump" ${condition.hipBump ? 'checked' : ''}> 臀部疙瘩不适</label>
        </div>
      </div>
    </section>
    <div class="mode-banner ${plan.mode === '轻量版' ? 'light' : plan.mode === '恢复版' ? 'recovery' : ''}"><strong>${escapeHtml(plan.mode)}</strong><span>${escapeHtml(plan.duration)}</span></div>
    <section class="card">
      <div class="card-head"><div><h3 class="card-title">${escapeHtml(plan.title)}</h3><p class="card-subtitle">器材：${escapeHtml(plan.equipment)}</p></div></div>
      <div class="workout-steps">${plan.steps.map((step) => `<div class="workout-step">${escapeHtml(step)}</div>`).join('')}</div>
      <p class="reason">${escapeHtml(plan.reason)}</p>
    </section>
    <section class="card compact">
      <h3 class="card-title">执行原则</h3>
      <ul class="principles">
        <li>手腕不做引起疼痛的撑地、推举或用力击打动作。</li>
        <li>臀部疙瘩、后背发凉若持续、加重或伴疼痛，请先就医评估。</li>
        <li>没做满不补练，睡眠优先。</li>
      </ul>
    </section>
    <button class="button ${completed ? 'danger' : ''}" style="width:100%;margin-bottom:13px" data-action="toggle-workout">${completed ? '取消今日运动完成记录' : `完成并记录${escapeHtml(plan.mode)}`}</button>
    <section class="card compact">
      <div class="card-head"><div><h3 class="card-title">近7天记录</h3><p class="card-subtitle">网页运动记录可随时取消</p></div></div>
      <div class="streak">${weekDays.map(({ date, done }) => `<div class="streak-day ${done ? 'done' : ''}"><span>${['日','一','二','三','四','五','六'][date.getDay()]}</span><strong>${done ? '✓' : date.getDate()}</strong></div>`).join('')}</div>
    </section>`;
}

function renderSettings() {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  settingsContent.innerHTML = `
    <section class="card">
      <div class="card-head"><div><h3 class="card-title">份量设置</h3><p class="card-subtitle">只保存在这台设备，并用于采购量估算</p></div></div>
      <div class="two-columns">
        ${settingsNumber('晚餐人数', 'dinnerPeople', state.profile.dinnerPeople, 1, 6)}
        ${settingsNumber('次日带饭份数', 'lunchBoxes', state.profile.lunchBoxes, 0, 4)}
      </div>
      <div class="two-columns" style="margin-top:10px">
        ${settingsNumber('目标体重（斤）', 'targetWeight', state.profile.targetWeight, 70, 200, 'decimal')}
        <div class="field"><label>每日菜数</label><select data-setting="dishCount"><option value="3" ${Number(state.profile.dishCount) === 3 ? 'selected' : ''}>3个菜</option><option value="4" ${Number(state.profile.dishCount) === 4 ? 'selected' : ''}>4个菜</option></select></div>
      </div>
      <p class="card-subtitle" style="margin-top:10px">修改人数或菜数后，请到饮食页重新生成菜单，采购清单会同步更新。</p>
    </section>
    <section class="card">
      <div class="card-head"><div><h3 class="card-title">安装到iPhone主屏幕</h3><p class="card-subtitle">${standalone ? '当前已从主屏幕运行' : '首次联网打开并安装后，可断网使用'}</p></div><span class="status-badge ${standalone ? 'confirmed' : ''}">${standalone ? '已安装' : '待安装'}</span></div>
      <ol class="install-steps"><li>必须使用Safari打开网页。</li><li>点击底部“分享”按钮。</li><li>选择“添加到主屏幕”。</li><li>以后从桌面“阿禾节奏”图标进入。</li></ol>
    </section>
    <section class="card">
      <div class="card-head"><div><h3 class="card-title">本地数据备份</h3><p class="card-subtitle">清理Safari网站数据前先导出备份</p></div></div>
      <p class="privacy-note">体重、反馈、忌口和打卡均保存在浏览器本机，不上传服务器。更换手机或清理Safari数据时，需要手动导入备份。</p>
      <div class="button-row"><button class="button" data-setting-action="export">导出备份</button><button class="button ghost" data-setting-action="import">导入备份</button></div>
    </section>
    <section class="card compact"><button class="button danger" style="width:100%" data-setting-action="reset">清空本机全部数据</button></section>
    <p class="version">阿禾日常节奏 Web v${APP_VERSION}</p>`;
}

function handleContentClick(event) {
  const choice = event.target.closest('[data-feedback-choice]');
  if (choice) {
    state.feedback[choice.dataset.feedbackChoice] = choice.dataset.value;
    state.menuNeedsRefresh = true;
    saveState();
    render();
    return;
  }
  const conditionChoice = event.target.closest('[data-condition-choice]');
  if (conditionChoice) {
    const key = localDateKey(new Date());
    const condition = state.workoutConditions[key] || { energy: '正常', wrist: '无不适', otherPain: '没有', backCold: false, hipBump: false };
    condition[conditionChoice.dataset.conditionChoice] = conditionChoice.dataset.value;
    state.workoutConditions[key] = condition;
    saveState();
    render();
    return;
  }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  if (action === 'generate-menu' || action === 'shuffle-menu') regenerateMenu();
  if (action === 'confirm-menu') confirmMenu();
  if (action === 'copy-shopping') copyShopping();
  if (action === 'share-menu') shareMenu();
  if (action === 'toggle-workout') toggleWorkout();
}

function handleContentChange(event) {
  const feedbackField = event.target.dataset.feedbackField;
  if (feedbackField) {
    state.feedback[feedbackField] = event.target.value.trim();
    state.menuNeedsRefresh = true;
    saveState();
    render();
    return;
  }
  const shopping = event.target.dataset.shoppingKey;
  if (shopping) {
    const weekKey = state.menuPlan.weekKey;
    state.shoppingChecks[weekKey] ||= {};
    state.shoppingChecks[weekKey][shopping] = event.target.checked;
    saveState();
    event.target.closest('.shopping-item').classList.toggle('checked', event.target.checked);
    return;
  }
  const conditionCheck = event.target.dataset.conditionCheck;
  if (conditionCheck) {
    const key = localDateKey(new Date());
    const condition = state.workoutConditions[key] || { energy: '正常', wrist: '无不适', otherPain: '没有', backCold: false, hipBump: false };
    condition[conditionCheck] = event.target.checked;
    state.workoutConditions[key] = condition;
    saveState();
    render();
  }
}

function handleSettingsClick(event) {
  const action = event.target.closest('[data-setting-action]')?.dataset.settingAction;
  if (action === 'export') exportBackup();
  if (action === 'import') importFile.click();
  if (action === 'reset' && confirm('确定清空本机全部菜单、体重反馈和运动记录吗？此操作无法撤销。')) {
    localStorage.removeItem(STORAGE_KEY);
    state = freshState();
    ensureWeeklyDraft();
    settingsDialog.close();
    render();
    showToast('本机数据已清空');
  }
}

function handleSettingsChange(event) {
  const field = event.target.dataset.setting;
  if (!field) return;
  const numeric = ['dinnerPeople', 'lunchBoxes', 'dishCount'].includes(field);
  state.profile[field] = numeric ? Number(event.target.value) : event.target.value;
  state.menuNeedsRefresh = true;
  saveState();
  showToast('设置已保存，重新生成菜单后生效');
}

function regenerateMenu() {
  state.menuPlan = generateMenu({
    feedback: state.feedback,
    previousPlan: state.menuPlan,
    history: state.feedbackHistory,
    settings: state.profile,
    forceNext: true,
  });
  state.menuNeedsRefresh = false;
  state.shoppingChecks[state.menuPlan.weekKey] = {};
  saveState();
  render();
  showToast('已生成新的菜单草案');
}

function confirmMenu() {
  state.menuPlan.status = 'confirmed';
  state.menuNeedsRefresh = false;
  const week = currentWeekInfo();
  const record = { weekKey: week.key, weekLabel: week.label, averageWeight: state.feedback.averageWeight, confirmedAt: new Date().toISOString() };
  const index = state.feedbackHistory.findIndex((item) => item.weekKey === week.key);
  if (index >= 0) state.feedbackHistory[index] = record;
  else state.feedbackHistory.push(record);
  saveState();
  render();
  showToast('本周菜单已确认启用');
}

function toggleWorkout() {
  const today = new Date();
  const key = localDateKey(today);
  const condition = state.workoutConditions[key] || { energy: '正常', wrist: '无不适', otherPain: '没有', backCold: false, hipBump: false };
  const current = state.workoutLogs[key];
  state.workoutLogs[key] = { completed: !current?.completed, completedAt: new Date().toISOString(), condition, plan: workoutFor(today, condition) };
  saveState();
  render();
  showToast(state.workoutLogs[key].completed ? '今日运动已记录' : '已取消完成记录');
}

function menuText(includeShopping = false) {
  const plan = state.menuPlan;
  const menu = plan.days.map((day) => `${day.label}\n${day.dishes.map((item) => `• ${item.name}（${item.allocation}）`).join('\n')}\n主食：${day.staple}`).join('\n\n');
  if (!includeShopping) return `阿禾本周菜单｜${plan.weekLabel}\n\n${menu}`;
  const shopping = plan.shopping.map((item) => `□ ${item.item} ${formatShoppingQty(item)}`).join('\n');
  return `阿禾本周菜单｜${plan.weekLabel}\n\n${menu}\n\n一周采购清单\n${shopping}`;
}

async function copyShopping() {
  const text = state.menuPlan.shopping.map((item) => `□ ${item.item} ${formatShoppingQty(item)}`).join('\n');
  try {
    await navigator.clipboard.writeText(text);
    showToast('采购清单已复制');
  } catch {
    fallbackCopy(text);
  }
}

async function shareMenu() {
  const text = menuText(true);
  if (navigator.share) {
    try { await navigator.share({ title: '阿禾本周菜单', text }); } catch {}
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  area.remove();
  showToast('内容已复制');
}

function exportBackup() {
  const payload = { app: '阿禾日常节奏', version: APP_VERSION, exportedAt: new Date().toISOString(), state };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `阿禾日常节奏备份-${localDateKey(new Date())}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast('备份文件已导出');
}

async function importBackup() {
  const file = importFile.files?.[0];
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    if (!payload.state || payload.app !== '阿禾日常节奏') throw new Error('invalid');
    state = { ...freshState(), ...payload.state, profile: { ...defaultState.profile, ...(payload.state.profile || {}) }, feedback: { ...defaultState.feedback, ...(payload.state.feedback || {}) } };
    saveState();
    ensureWeeklyDraft();
    settingsDialog.close();
    render();
    showToast('备份已恢复');
  } catch {
    alert('这个文件不是有效的“阿禾日常节奏”备份。');
  } finally {
    importFile.value = '';
  }
}

function inputField(label, field, value, placeholder, inputMode = 'text') {
  return `<div class="field"><label>${escapeHtml(label)}</label><input data-feedback-field="${field}" value="${escapeAttr(value)}" placeholder="${escapeAttr(placeholder)}" inputmode="${inputMode}"></div>`;
}

function textareaField(label, field, value, placeholder) {
  return `<div class="field"><label>${escapeHtml(label)}</label><textarea data-feedback-field="${field}" placeholder="${escapeAttr(placeholder)}">${escapeHtml(value)}</textarea></div>`;
}

function choiceField(label, field, values) {
  return `<div><span class="field-label">${escapeHtml(label)}</span><div class="choice-row">${values.map((value) => `<button class="choice ${state.feedback[field] === value ? 'selected' : ''}" data-feedback-choice="${field}" data-value="${escapeAttr(value)}">${escapeHtml(value)}</button>`).join('')}</div></div>`;
}

function workoutChoice(label, field, values, condition) {
  return `<div><span class="field-label">${escapeHtml(label)}</span><div class="choice-row">${values.map((value) => `<button class="choice ${condition[field] === value ? 'selected' : ''}" data-condition-choice="${field}" data-value="${escapeAttr(value)}">${escapeHtml(value)}</button>`).join('')}</div></div>`;
}

function settingsNumber(label, field, value, min, max, inputMode = 'numeric') {
  return `<div class="field"><label>${escapeHtml(label)}</label><input data-setting="${field}" value="${escapeAttr(value)}" type="number" min="${min}" max="${max}" inputmode="${inputMode}"></div>`;
}

function categoryTag(category) {
  const className = category === '饮食' ? 'food' : category === '运动' ? 'workout' : '';
  return `<span class="category-tag ${className}">${escapeHtml(category)}</span>`;
}

function shoppingKey(item) {
  return `${item.category}|${item.item}|${item.unit}`;
}

function localDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function lastSevenDays(today) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(date.getDate() - 6 + index);
    return date;
  });
}

function updateConnectionStatus() {
  const online = navigator.onLine;
  document.querySelector('#offlineDot').classList.toggle('offline', !online);
  document.querySelector('#offlineText').textContent = online ? '本地保存 · 可离线使用' : '当前离线 · 功能仍可使用';
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, '&#96;');
}

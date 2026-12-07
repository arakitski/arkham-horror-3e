/* ==========================================================================
   ARKHAM HORROR 3RD EDITION — INTERACTIVE BRIEFING LOGIC
   ========================================================================== */

const INVESTIGATORS = [
  {
    id: 'tommy',
    name: 'Томми Малдун',
    en: 'Tommy Muldoon',
    profession: 'Полицейский-новичок',
    monogram: 'ТМ',
    roles: ['guardian'],
    roleLabels: ['Защитник'],
    recommended: true,
    health: 7,
    sanity: 5,
    focus: 2,
    skills: { lore: 2, influence: 2, observation: 3, strength: 3, will: 3 },
    scores: { combat: 4.5, clues: 2.5, magic: 1.5, mobility: 2.5 },
    abilityName: 'Защитить невинных',
    ability: 'Перехватывает монстров, которые пытаются вступить в бой с союзником в его локации. Начинает с верным карабином «Бекки».',
    vibe: 'Идеален для того, кто любит быть щитом команды, держать удар и геройски прикрывать друзей от стай упырей.'
  },
  {
    id: 'michael',
    name: 'Майкл Макглен',
    en: 'Michael McGlen',
    profession: 'Гангстер',
    monogram: 'ММ',
    roles: ['guardian', 'rogue'],
    roleLabels: ['Защитник', 'Ловкач'],
    recommended: true,
    health: 8,
    sanity: 4,
    focus: 2,
    skills: { lore: 2, influence: 3, observation: 1, strength: 4, will: 3 },
    scores: { combat: 5, clues: 1, magic: 1, mobility: 2 },
    abilityName: 'Сила убеждения',
    ability: 'Максимум здоровья (8) и Силы (4). Тяжёлый боец с арсеналом (томми-ган и взрывчатка), созданный для зачистки элитных культистов.',
    vibe: 'Для тех, кто решает загадки Лавкрафта свинцом и динамитом, но берегитесь: рассудок всего 4 — держите рядом мистика!'
  },
  {
    id: 'agnes',
    name: 'Агнес Бейкер',
    en: 'Agnes Baker',
    profession: 'Официантка',
    monogram: 'АБ',
    roles: ['mystic', 'guardian'],
    roleLabels: ['Мистик', 'Защитник'],
    recommended: true,
    health: 6,
    sanity: 6,
    focus: 2,
    skills: { lore: 4, influence: 2, observation: 2, strength: 2, will: 3 },
    scores: { combat: 3.5, clues: 2, magic: 5, mobility: 2 },
    abilityName: 'Магия крови',
    ability: 'Может получать физический урон вместо ужаса при чтении заклинаний и усиливать Знания (+2) за счёт ран или останков.',
    vibe: 'Боевой маг-универсал: снимает жетоны безысходности и сжигает чудовищ тайной магией, рискуя собственной кровью.'
  },
  {
    id: 'minh',
    name: 'Минь Тхи Фан',
    en: 'Minh Thi Phan',
    profession: 'Секретарь',
    monogram: 'МФ',
    roles: ['seeker', 'survivor'],
    roleLabels: ['Искатель', 'Выживший'],
    recommended: true,
    health: 5,
    sanity: 7,
    focus: 3,
    skills: { lore: 3, influence: 3, observation: 3, strength: 2, will: 2 },
    scores: { combat: 1.5, clues: 4.5, magic: 3, mobility: 3 },
    abilityName: 'Аналитический ум',
    ability: 'Невероятная командная поддержка: помогает союзникам рядом с проверками и быстро исследует улики с лимитом фокуса 3.',
    vibe: 'Мозг отряда. Если вы любите координировать команду, спасать чужие броски и молниеносно двигать сюжет Архива.'
  },
  {
    id: 'wendy',
    name: 'Венди Адамс',
    en: 'Wendy Adams',
    profession: 'Беспризорница',
    monogram: 'ВА',
    roles: ['survivor'],
    roleLabels: ['Выживший'],
    recommended: true,
    health: 5,
    sanity: 7,
    focus: 3,
    skills: { lore: 3, influence: 1, observation: 4, strength: 2, will: 3 },
    scores: { combat: 1.5, clues: 4, magic: 2.5, mobility: 5 },
    abilityName: 'Ускользающая тень',
    ability: 'Высочайшее Внимание (4) и бесплатное перемещение при уклонении от монстров — проходит сквозь осаду и собирает улики на бегу.',
    vibe: 'Для любителей хитрости, манёвров и безумного паркура по крышам Аркхэма, пока культисты хватают воздух.'
  },
  {
    id: 'norman',
    name: 'Норман Уизерс',
    en: 'Norman Withers',
    profession: 'Астроном',
    monogram: 'НУ',
    roles: ['seeker', 'mystic'],
    roleLabels: ['Искатель', 'Мистик'],
    recommended: true,
    health: 4,
    sanity: 8,
    focus: 2,
    skills: { lore: 3, influence: 1, observation: 3, strength: 2, will: 4 },
    scores: { combat: 1, clues: 4, magic: 4.5, mobility: 2 },
    abilityName: 'Знамения в звёздах',
    ability: 'Железный рассудок (8) и Воля (4). Заглядывает в колоды событий, предвидит вспышки безысходности и контролирует хаос.',
    vibe: 'Старый учёный, который смотрит в бездну без страха. Хрупкий в драке, но бесценен для контроля карты.'
  },
  {
    id: 'daniela',
    name: 'Даниэла Рейес',
    en: 'Daniela Reyes',
    profession: 'Механик',
    monogram: 'ДР',
    roles: ['rogue', 'survivor'],
    roleLabels: ['Ловкач', 'Выживший'],
    recommended: false,
    health: 7,
    sanity: 5,
    focus: 3,
    skills: { lore: 3, influence: 3, observation: 1, strength: 3, will: 3 },
    scores: { combat: 3.5, clues: 2, magic: 2.5, mobility: 4 },
    abilityName: 'Золотые руки',
    ability: 'Получает бесплатный жетон концентрации при сборе ресурсов. Крепкая, быстрая и универсальная с лимитом фокуса 3.',
    vibe: 'Надёжный универсал для тех, кто любит темп, гибкость и ощущение «я сама всё починю — и мотор, и культиста».'
  },
  {
    id: 'jenny',
    name: 'Дженни Барнс',
    en: 'Jenny Barnes',
    profession: 'Дилетантка',
    monogram: 'ДБ',
    roles: ['rogue', 'seeker'],
    roleLabels: ['Ловкач', 'Искатель'],
    recommended: false,
    health: 6,
    sanity: 6,
    focus: 2,
    skills: { lore: 1, influence: 4, observation: 2, strength: 3, will: 3 },
    scores: { combat: 3, clues: 2.5, magic: 1, mobility: 3.5 },
    abilityName: 'Доверительный фонд',
    ability: 'Богата со старта и постоянно получает деньги. Скупает лучшее оружие и артефакты для всей команды, решая проблемы деньгами.',
    vibe: 'Два кольта, шикарное пальто и бездонный кошелёк — для тех, кто любит быть спонсором и звездой вечеринки.'
  },
  {
    id: 'marie',
    name: 'Мари Ламбо',
    en: 'Marie Lambeau',
    profession: 'Джазовая певица',
    monogram: 'МЛ',
    roles: ['mystic', 'survivor'],
    roleLabels: ['Мистик', 'Выживший'],
    recommended: false,
    health: 5,
    sanity: 7,
    focus: 3,
    skills: { lore: 3, influence: 4, observation: 2, strength: 2, will: 2 },
    scores: { combat: 2, clues: 2.5, magic: 4, mobility: 3 },
    abilityName: 'На бис!',
    ability: 'Позволяет другому сыщику скопировать только что выполненное ей действие, разгоняя эффективность всего стола.',
    vibe: 'Максимум атмосферы 1920-х: джаз, харизма, вуду-магия и блестящая синергия с сильными бойцами или искателями.'
  },
  {
    id: 'dexter',
    name: 'Декстер Дрейк',
    en: 'Dexter Drake',
    profession: 'Фокусник',
    monogram: 'ДД',
    roles: ['mystic'],
    roleLabels: ['Мистик'],
    recommended: false,
    health: 5,
    sanity: 7,
    focus: 2,
    skills: { lore: 4, influence: 3, observation: 2, strength: 2, will: 2 },
    scores: { combat: 3, clues: 2.5, magic: 5, mobility: 2.5 },
    abilityName: 'Ловкость рук',
    ability: 'Мастер заклинаний (Знания 4). Быстрее других жонглирует магическими активами и справляется с ценой потусторонних ритуалов.',
    vibe: 'Чистый оккультист с налётом сценического шика — для фанатов мощных заклинаний и трюков из рукава.'
  },
  {
    id: 'rex',
    name: 'Рекс Мёрфи',
    en: 'Rex Murphy',
    profession: 'Репортёр',
    monogram: 'РМ',
    roles: ['seeker', 'rogue'],
    roleLabels: ['Искатель', 'Ловкач'],
    recommended: false,
    health: 4,
    sanity: 8,
    focus: 2,
    skills: { lore: 3, influence: 2, observation: 3, strength: 2, will: 3 },
    scores: { combat: 1.5, clues: 5, magic: 2, mobility: 3 },
    abilityName: 'Проклятие репортёра',
    ability: 'Приносит сенсации и дополнительные улики, но ходит под личным проклятием (вечный риск — успехи даются тяжелее).',
    vibe: 'Выбор для азартных игроков с чувством юмора, готовых смеяться в лицо невезению ради горячей сенсации!'
  },
  {
    id: 'calvin',
    name: 'Кэлвин Райт',
    en: 'Calvin Wright',
    profession: 'Одержимый',
    monogram: 'КР',
    roles: ['guardian', 'rogue'],
    roleLabels: ['Защитник', 'Ловкач'],
    recommended: false,
    health: 6,
    sanity: 6,
    focus: 1,
    skills: { lore: 3, influence: 3, observation: 3, strength: 3, will: 1 },
    scores: { combat: 3.5, clues: 3, magic: 2.5, mobility: 2.5 },
    abilityName: 'Цена сделки',
    ability: 'Чем больше на нём ран и ужаса, тем опаснее он становится. Готов принимать чужую боль, балансируя на самом краю гибели.',
    vibe: 'Самый драматичный персонаж коробки: адреналиновая игра на грани жизни и рассудка для любителей острых ощущений.'
  }
];

const MYTHOS_TOKENS = [
  {
    icon: '🩸',
    type: 'danger',
    title: 'Распространение безысходности',
    desc: 'Тянем карту события снизу колоды и кладём жетон безысходности в указанный район. Если там скопится слишком много — город начинает рушиться!'
  },
  {
    icon: '👁️',
    type: 'danger',
    title: 'Появление монстра',
    desc: 'Из теней Аркхэма выползает новая тварь (упырь или культист в маске) и выходит на охоту в одном из районов.'
  },
  {
    icon: '🔍',
    type: 'clue',
    title: 'Появление улики!',
    desc: 'Хорошая новость! В городе обнаруживается свежая зацепка — бегите туда и исследуйте её, чтобы продвинуть сюжет Архива.'
  },
  {
    icon: '📰',
    type: 'neutral',
    title: 'Газетный заголовок',
    desc: 'Тянем карту Заголовка: в Аркхэме происходит неожиданное событие — от полицейского рейда до странного затмения.'
  },
  {
    icon: '⚡',
    type: 'danger',
    title: 'Расплата (Reckoning)',
    desc: 'Срабатывают все зловещие эффекты со значком расплаты на монстрах, картах сценария и проклятиях сыщиков!'
  },
  {
    icon: '🌫️',
    type: 'neutral',
    title: 'Тихая ночь (Пустой жетон)',
    desc: 'Редкая передышка: туман над Мискатоником спокоен, ничего плохого не происходит. Можно перевести дух!'
  }
];

const SQUAD_PRESETS = {
  2: ['tommy', 'minh'],
  3: ['tommy', 'agnes', 'minh'],
  4: ['tommy', 'agnes', 'minh', 'wendy'],
  5: ['michael', 'tommy', 'agnes', 'minh', 'norman']
};

let currentFilter = 'all';
let selectedSquad = ['tommy', 'agnes', 'minh', 'wendy'];
let diceCount = 3;
let diceState = 'normal'; // normal | blessed | cursed

// ==========================================================================
// RENDER INVESTIGATORS
// ==========================================================================

function renderSkillPips(val) {
  let html = '';
  for (let i = 1; i <= 4; i++) {
    const cls = i <= val ? (val >= 4 ? 'pip high' : 'pip filled') : 'pip';
    html += `<span class="${cls}"></span>`;
  }
  return html;
}

function renderInvestigators() {
  const grid = document.getElementById('investigatorsGrid');
  if (!grid) return;

  const list = INVESTIGATORS.filter(inv => {
    if (currentFilter === 'all') return true;
    if (currentFilter === 'recommended') return inv.recommended;
    return inv.roles.includes(currentFilter);
  });

  grid.innerHTML = list.map(inv => {
    const isSelected = selectedSquad.includes(inv.id);
    const rolesHtml = inv.roles.map((r, idx) =>
      `<span class="role-pill role-${r}">${inv.roleLabels[idx]}</span>`
    ).join('');

    return `
      <article class="inv-card ${isSelected ? 'selected' : ''}" data-id="${inv.id}">
        ${inv.recommended ? '<span class="inv-rec-badge">★ Против Умордхота</span>' : ''}
        <div class="inv-head">
          <div class="inv-seal" aria-hidden="true">${inv.monogram}</div>
          <div>
            <h3 class="inv-name">${inv.name}</h3>
            <div class="inv-title">${inv.profession}</div>
          </div>
        </div>

        <div class="inv-roles">${rolesHtml}</div>

        <div class="inv-vitals">
          <div class="vital-item vital-hp">
            <span>Здоровье</span>
            <strong>♥ ${inv.health}</strong>
          </div>
          <div class="vital-item vital-san">
            <span>Рассудок</span>
            <strong>◈ ${inv.sanity}</strong>
          </div>
          <div class="vital-item vital-foc">
            <span>Фокус</span>
            <strong>✦ ${inv.focus}</strong>
          </div>
        </div>

        <div class="inv-skills">
          <div class="skill-row"><span>Знания</span><div class="skill-pips">${renderSkillPips(inv.skills.lore)}</div><span>${inv.skills.lore}</span></div>
          <div class="skill-row"><span>Общение</span><div class="skill-pips">${renderSkillPips(inv.skills.influence)}</div><span>${inv.skills.influence}</span></div>
          <div class="skill-row"><span>Внимание</span><div class="skill-pips">${renderSkillPips(inv.skills.observation)}</div><span>${inv.skills.observation}</span></div>
          <div class="skill-row"><span>Сила</span><div class="skill-pips">${renderSkillPips(inv.skills.strength)}</div><span>${inv.skills.strength}</span></div>
          <div class="skill-row"><span>Воля</span><div class="skill-pips">${renderSkillPips(inv.skills.will)}</div><span>${inv.skills.will}</span></div>
        </div>

        <div class="inv-ability">
          <strong>${inv.abilityName}:</strong> ${inv.ability}
        </div>
        <p class="inv-vibe">${inv.vibe}</p>

        <button type="button" class="inv-select-btn" onclick="toggleInvestigator('${inv.id}')">
          ${isSelected ? '✓ В отряде (убрать)' : '+ Взять в отряд'}
        </button>
      </article>
    `;
  }).join('');
}

// ==========================================================================
// TEAM BUILDER LOGIC
// ==========================================================================

function toggleInvestigator(id) {
  const idx = selectedSquad.indexOf(id);
  if (idx >= 0) {
    selectedSquad.splice(idx, 1);
  } else {
    if (selectedSquad.length >= 6) {
      showToast('Максимум в «Ужасе Аркхэма» — 6 сыщиков!');
      return;
    }
    selectedSquad.push(id);
  }
  renderInvestigators();
  renderSquad();
}

function applyPreset(size) {
  selectedSquad = [...SQUAD_PRESETS[size]];
  renderInvestigators();
  renderSquad();
  showToast(`Подобран сбалансированный отряд на ${size} игроков против Умордхота`);
}

function clearSquad() {
  selectedSquad = [];
  renderInvestigators();
  renderSquad();
}

function renderSquad() {
  const slots = document.getElementById('squadSlots');
  const navCount = document.getElementById('navSquadCount');
  const adviceEl = document.getElementById('squadAdvice');
  const members = selectedSquad.map(id => INVESTIGATORS.find(i => i.id === id)).filter(Boolean);

  if (navCount) navCount.textContent = members.length;

  if (!members.length) {
    slots.innerHTML = '<span class="squad-empty">Нажмите «+ Взять в отряд» на карточках ниже или выберите готовый состав сверху.</span>';
    updateBar('metricCombat', 0);
    updateBar('metricClues', 0);
    updateBar('metricMagic', 0);
    updateBar('metricMobility', 0);
    adviceEl.innerHTML = 'Отряд пока пуст. Выберите от 1 до 6 сыщиков, чтобы проверить баланс против <strong>Умордхота</strong>.';
    return;
  }

  slots.innerHTML = members.map(m => `
    <span class="squad-tag">
      <strong>${m.name}</strong>
      <small style="color:var(--text-muted)">(${m.profession})</small>
      <button type="button" aria-label="Убрать ${m.name}" onclick="toggleInvestigator('${m.id}')">×</button>
    </span>
  `).join('');

  // Calculate coverage (max useful cap scales nicely for 2-4 players)
  const cap = Math.max(8, members.length * 3.1);
  const sum = key => members.reduce((acc, m) => acc + m.scores[key], 0);
  const pct = key => Math.min(100, Math.round((sum(key) / cap) * 100));

  const combat = pct('combat');
  const clues = pct('clues');
  const magic = pct('magic');
  const mobility = pct('mobility');

  updateBar('metricCombat', combat);
  updateBar('metricClues', clues);
  updateBar('metricMagic', magic);
  updateBar('metricMobility', mobility);

  const warnings = [];
  if (combat < 55) warnings.push('мало боевой мощи (добавьте Томми Малдуна или Майкла Макглена против упырей)');
  if (clues < 55) warnings.push('слабый сбор улик (Минь Тхи Фан, Венди или Норман сильно ускорят Архив)');
  if (magic < 45) warnings.push('не хватает контроля безысходности (пригодится Агнес, Норман или Декстер)');

  if (warnings.length === 0) {
    adviceEl.innerHTML = `<strong>Отличный баланс против Умордхота!</strong> Отряд из ${members.length} сыщиков готов и к стычкам с культистами, и к быстрому расследованию.`;
  } else {
    adviceEl.innerHTML = `<strong>Совет для сценария «Пир для Умордхота»:</strong> ${warnings.join('; ')}.`;
  }
}

function updateBar(id, percent) {
  const fill = document.getElementById(id);
  const val = document.getElementById(id + 'Val');
  if (!fill || !val) return;
  fill.style.width = percent + '%';
  fill.classList.remove('good', 'warn');
  if (percent >= 70) fill.classList.add('good');
  else if (percent > 0 && percent < 45) fill.classList.add('warn');
  val.textContent = percent + '%';
}

function copySquadToClipboard() {
  const members = selectedSquad.map(id => INVESTIGATORS.find(i => i.id === id)).filter(Boolean);
  if (!members.length) {
    showToast('Сначала выберите хотя бы одного сыщика!');
    return;
  }
  const lines = [
    '🕯️ Ужас Аркхэма (3-я редакция) — «Пир для Умордхота»',
    `Наш отряд (${members.length}):`,
    ...members.map(m => `• ${m.name} (${m.profession}) — ${m.roleLabels.join(' / ')}`),
    'Встречаемся в Аркхэме!'
  ];
  navigator.clipboard.writeText(lines.join('\n')).then(() => {
    showToast('Состав отряда скопирован — можно вставить в чат!');
  }).catch(() => {
    showToast('Не удалось скопировать автоматически');
  });
}

// ==========================================================================
// MYTHOS CUP INTERACTIVE DRAW
// ==========================================================================

function drawMythosToken() {
  const token = MYTHOS_TOKENS[Math.floor(Math.random() * MYTHOS_TOKENS.length)];
  const circle = document.getElementById('mythosCircle');
  const title = document.getElementById('mythosTitle');
  const desc = document.getElementById('mythosDesc');

  circle.classList.remove('pop', 'danger', 'clue');
  void circle.offsetWidth; // trigger reflow
  circle.textContent = token.icon;
  circle.classList.add('pop');
  if (token.type === 'danger') circle.classList.add('danger');
  if (token.type === 'clue') circle.classList.add('clue');

  title.textContent = token.title;
  desc.textContent = token.desc;
}

// ==========================================================================
// SKILL TEST DICE SIMULATOR
// ==========================================================================

function setDiceCount(n, btn) {
  diceCount = n;
  document.querySelectorAll('.dice-count-btns .dice-opt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function setDiceState(state, btn) {
  diceState = state;
  document.querySelectorAll('.dice-state-btns .dice-opt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function rollSkillTest() {
  const tray = document.getElementById('diceTray');
  const verdict = document.getElementById('diceVerdict');
  const threshold = diceState === 'blessed' ? 4 : (diceState === 'cursed' ? 6 : 5);

  let successes = 0;
  const rolls = [];
  for (let i = 0; i < diceCount; i++) {
    const val = Math.floor(Math.random() * 6) + 1;
    const isSuccess = val >= threshold;
    if (isSuccess) successes++;
    rolls.push({ val, isSuccess });
  }

  tray.innerHTML = rolls.map(r =>
    `<div class="die ${r.isSuccess ? 'success' : ''}">${r.val}</div>`
  ).join('');

  if (successes === 0) {
    verdict.style.color = '#e06666';
    verdict.textContent = `ПРОВАЛ (0 успехов) — тьма Аркхэма берёт своё... (можно потратить жетон концентрации на переброс!)`;
  } else if (successes === 1) {
    verdict.style.color = '#7bd6b2';
    verdict.textContent = `УСПЕХ! Выпал 1 успех (нужно ${threshold}+). Проверка пройдена!`;
  } else {
    verdict.style.color = '#7bd6b2';
    verdict.textContent = `БЛЕСТЯЩИЙ УСПЕХ! Выпало успехов: ${successes} (порог ${threshold}+).`;
  }
}

// ==========================================================================
// UI HELPERS & INIT
// ==========================================================================

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

document.addEventListener('DOMContentLoaded', () => {
  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderInvestigators();
    });
  });

  // Mobile menu
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
  }

  renderInvestigators();
  renderSquad();
});

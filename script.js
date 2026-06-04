const maxBossHp = 600;
const calendarYear = 2026;
const questDamage = 100;

const levelText = document.querySelector('#levelText');
const expText = document.querySelector('#expText');
const expBar = document.querySelector('#expBar');
const clearText = document.querySelector('#clearText');
const bossHpText = document.querySelector('#bossHpText');
const bossHpBar = document.querySelector('#bossHpBar');
const battleMessage = document.querySelector('#battleMessage');
const bossSprite = document.querySelector('.battle-stage__boss');
const questGrid = document.querySelector('#questGrid');
const questError = document.querySelector('#questError');

const todoForm = document.querySelector('#todoForm');
const todoTitle = document.querySelector('#todoTitle');
const todoDate = document.querySelector('#todoDate');
const todoMessage = document.querySelector('#todoMessage');
const calendarTitle = document.querySelector('#calendarTitle');
const calendarGrid = document.querySelector('#calendarGrid');
const prevMonthBtn = document.querySelector('#prevMonthBtn');
const nextMonthBtn = document.querySelector('#nextMonthBtn');

const modeBtn = document.querySelector('#modeBtn');
const modeTitle = document.querySelector('#modeTitle');
const modeText = document.querySelector('#modeText');
const cheerText = document.querySelector('#cheerText');
const stopCheerBtn = document.querySelector('#stopCheerBtn');
const restartCheerBtn = document.querySelector('#restartCheerBtn');

const recordForm = document.querySelector('#recordForm');
const subject = document.querySelector('#subject');
const minutes = document.querySelector('#minutes');
const goal = document.querySelector('#goal');
const recordMessage = document.querySelector('#recordMessage');

const cheerMessages = [
  '완벽보다 제출이 먼저다.',
  '퀘스트 하나만 깨도 보스 HP는 줄어든다.',
  '오늘 30분이 마감 전날의 나를 구한다.',
  '기말고사는 보스전이다. 공략법은 반복이다.',
  '쉬는 것도 전략이다. 포기는 전략이 아니다.'
];

const fallbackQuests = [
  { id: 'fallback-web', tag: 'HTML/CSS', title: '웹퍼블리싱', description: '최종 페이지 구조를 점검하고 반응형 레이아웃을 확인하기' },
  { id: 'fallback-report', tag: 'REPORT', title: '설명서 작성', description: '주제, 사용 기술, 품질 기준, AI 활용 사례를 정리하기' },
  { id: 'fallback-calendar', tag: 'TODO', title: '일정 등록', description: '남은 과제와 시험 일정을 2026 캘린더에 입력하기' },
  { id: 'fallback-review', tag: 'REVIEW', title: '개념 정리', description: '헷갈리는 수업 개념과 용어를 한 장 요약본으로 압축하기' },
  { id: 'fallback-focus', tag: 'FOCUS', title: '집중 루틴', description: '집중 모드를 켜고 25분 동안 한 가지 퀘스트만 처리하기' },
  { id: 'fallback-deploy', tag: 'DEPLOY', title: '배포 확인', description: '제출 전 파일 경로, 이미지 표시, 공개 URL 접속 여부 점검하기' }
];

let quests = [];
let clearedCount = 0;
let exp = 0;
let bossHp = maxBossHp;
let cheerIndex = 0;
let cheerTimer = null;
let todos = [];
let calendarDate = new Date(calendarYear, 5, 1);

function saveTodos() {
  try {
    localStorage.setItem('finalBossTodos', JSON.stringify(todos));
  } catch (error) {
    todoMessage.textContent = '일정은 표시되지만 현재 환경에서는 저장되지 않을 수 있습니다.';
  }
}

function loadTodos() {
  try {
    todos = JSON.parse(localStorage.getItem('finalBossTodos') || '[]');
  } catch (error) {
    todos = [];
  }
}

function updateBattleStatus() {
  const level = Math.floor(exp / 200) + 1;
  const bossPercent = (bossHp / maxBossHp) * 100;
  const expPercent = Math.min((exp / maxBossHp) * 100, 100);

  levelText.textContent = level;
  expText.textContent = exp;
  expBar.style.width = `${expPercent}%`;
  clearText.textContent = `${clearedCount} / ${quests.length}`;
  bossHpText.textContent = bossHp;
  bossHpBar.style.width = `${bossPercent}%`;

  if (bossHp === 0) {
    battleMessage.textContent = 'VICTORY! 기말고사 보스 공략 준비가 끝났다.';
  } else {
    battleMessage.textContent = `남은 HP ${bossHp}. 다음 퀘스트로 공격하자.`;
  }
}

function createQuestCard(quest) {
  const card = document.createElement('article');
  const tag = document.createElement('span');
  const title = document.createElement('h3');
  const description = document.createElement('p');
  const button = document.createElement('button');

  card.className = 'quest-card';
  card.dataset.id = quest.id;
  tag.className = 'quest-card__tag';
  tag.textContent = quest.tag;
  title.textContent = quest.title;
  description.textContent = quest.description;
  button.className = 'pixel-button pixel-button--blue';
  button.type = 'button';
  button.textContent = `완료 +${questDamage} EXP`;

  card.append(tag, title, description, button);
  questGrid.appendChild(card);
}

function renderQuests() {
  questGrid.textContent = '';
  quests.forEach(createQuestCard);
  updateBattleStatus();
}

async function loadQuests() {
  try {
    const response = await fetch('data/quests.json');

    if (!response.ok) {
      throw new Error('퀘스트 데이터를 불러오지 못했습니다.');
    }

    quests = await response.json();
    renderQuests();
  } catch (error) {
    questError.textContent = '퀘스트 데이터를 불러오는 중 문제가 생겼습니다. 기본 퀘스트를 표시합니다.';
    quests = fallbackQuests;
    renderQuests();
  }
}

function clearQuest(card) {
  if (card.classList.contains('is-cleared')) {
    return;
  }

  card.classList.add('is-cleared');
  card.querySelector('button').disabled = true;
  card.querySelector('button').textContent = 'CLEAR';
  clearedCount += 1;
  exp += questDamage;
  bossHp = Math.max(0, bossHp - questDamage);

  bossSprite.classList.add('is-hit');
  setTimeout(() => {
    bossSprite.classList.remove('is-hit');
  }, 420);

  updateBattleStatus();
}

function getDateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function renderCalendar() {
  const month = calendarDate.getMonth();
  const firstDay = new Date(calendarYear, month, 1).getDay();
  const lastDate = new Date(calendarYear, month + 1, 0).getDate();
  const today = new Date();

  calendarTitle.textContent = `${calendarYear}년 ${month + 1}월`;
  prevMonthBtn.disabled = month === 0;
  nextMonthBtn.disabled = month === 11;
  calendarGrid.textContent = '';

  for (let i = 0; i < firstDay; i += 1) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'calendar-day calendar-day--empty';
    calendarGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= lastDate; day += 1) {
    const dateKey = getDateKey(calendarYear, month, day);
    const dayTodos = todos.filter((todo) => todo.date === dateKey);
    const cell = document.createElement('div');
    const number = document.createElement('span');
    const isToday = today.getFullYear() === calendarYear
      && today.getMonth() === month
      && today.getDate() === day;

    cell.className = `calendar-day${isToday ? ' calendar-day--today' : ''}`;
    number.className = 'calendar-day__number';
    number.textContent = day;
    cell.appendChild(number);

    dayTodos.forEach((todo) => {
      const todoButton = document.createElement('button');
      todoButton.className = 'calendar-todo';
      todoButton.type = 'button';
      todoButton.dataset.id = todo.id;
      todoButton.textContent = todo.title;
      todoButton.title = `${todo.title} 삭제`;
      cell.appendChild(todoButton);
    });

    calendarGrid.appendChild(cell);
  }
}

function changeCheerMessage() {
  cheerIndex = (cheerIndex + 1) % cheerMessages.length;
  cheerText.textContent = cheerMessages[cheerIndex];
}

function startCheer() {
  if (cheerTimer === null) {
    cheerTimer = setInterval(changeCheerMessage, 3000);
  }
}

questGrid.addEventListener('click', (event) => {
  const button = event.target.closest('button');

  if (button) {
    clearQuest(button.closest('.quest-card'));
  }
});

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!todoForm.checkValidity()) {
    todoMessage.textContent = '할 일과 2026년 날짜를 입력해 주세요.';
    return;
  }

  if (!todoDate.value.startsWith(`${calendarYear}-`)) {
    todoMessage.textContent = '2026년 일정만 등록할 수 있습니다.';
    return;
  }

  todos.push({
    id: String(Date.now()),
    title: todoTitle.value.trim(),
    date: todoDate.value
  });
  saveTodos();

  const selectedDate = new Date(`${todoDate.value}T00:00:00`);
  calendarDate = new Date(calendarYear, selectedDate.getMonth(), 1);
  renderCalendar();
  todoMessage.textContent = '캘린더에 퀘스트가 등록되었습니다.';
  todoForm.reset();
});

calendarGrid.addEventListener('click', (event) => {
  const todoButton = event.target.closest('.calendar-todo');

  if (!todoButton) {
    return;
  }

  todos = todos.filter((todo) => todo.id !== todoButton.dataset.id);
  saveTodos();
  renderCalendar();
  todoMessage.textContent = '선택한 일정이 삭제되었습니다.';
});

prevMonthBtn.addEventListener('click', () => {
  if (calendarDate.getMonth() > 0) {
    calendarDate = new Date(calendarYear, calendarDate.getMonth() - 1, 1);
    renderCalendar();
  }
});

nextMonthBtn.addEventListener('click', () => {
  if (calendarDate.getMonth() < 11) {
    calendarDate = new Date(calendarYear, calendarDate.getMonth() + 1, 1);
    renderCalendar();
  }
});

modeBtn.addEventListener('click', () => {
  document.body.classList.toggle('focus-mode');
  const isFocusMode = document.body.classList.contains('focus-mode');

  modeTitle.textContent = isFocusMode ? '집중 모드 ON' : '기본 모드';
  modeText.textContent = isFocusMode
    ? '지금은 보스전 준비 시간입니다. 한 가지 퀘스트만 처리하세요.'
    : '퀘스트를 고르고 하나씩 처리할 준비가 되었다.';
  modeBtn.textContent = isFocusMode ? '기본 모드로 전환' : '집중 모드 ON';
});

stopCheerBtn.addEventListener('click', () => {
  clearInterval(cheerTimer);
  cheerTimer = null;
  cheerText.textContent = '자동 응원 메시지를 멈췄습니다.';
});

restartCheerBtn.addEventListener('click', () => {
  startCheer();
  cheerText.textContent = cheerMessages[cheerIndex];
});

recordForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!recordForm.checkValidity()) {
    recordMessage.textContent = '과목명, 공부 시간, 목표를 모두 입력해 주세요.';
    return;
  }

  const newQuest = {
    id: `custom-${Date.now()}`,
    tag: `${minutes.value}MIN`,
    title: subject.value.trim(),
    description: goal.value.trim()
  };

  quests.push(newQuest);
  createQuestCard(newQuest);
  recordMessage.textContent = '새 퀘스트가 추가되었습니다.';
  clearText.textContent = `${clearedCount} / ${quests.length}`;
  recordForm.reset();
});

loadTodos();
renderCalendar();
loadQuests();
startCheer();

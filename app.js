// ===== DATA =====

const SKILLS = [
  { id: 'js',     name: 'JavaScript', unlocked: true  },
  { id: 'react',  name: 'React',      unlocked: false },
  { id: 'node',   name: 'Node.js',    unlocked: false },
  { id: 'ts',     name: 'TypeScript', unlocked: false },
  { id: 'python', name: 'Python',     unlocked: false },
];

const CHALLENGES = {
  js: [
    'Explain closures and write an example',
    'Reverse a string without using .reverse()',
    'Build a simple promise chain',
    'Write a debounce function from scratch',
    'Explain event delegation with an example',
  ],
  react: [
    'Build a counter component with hooks',
    'Explain the useEffect dependency array',
    'Create a custom useFetch hook',
    'Implement a controlled form input',
    'Explain React reconciliation',
  ],
  node: [
    'Create a REST endpoint with Express',
    'Explain the Node.js event loop',
    'Build middleware for request logging',
    'Read a file using async/await',
    'Set up and use environment variables',
  ],
  ts: [
    'Define an interface vs a type alias',
    'Write a generic function',
    'Type a React component\'s props',
    'Explain union and intersection types',
    'Use utility types: Partial, Pick, Omit',
  ],
  python: [
    'Write a list comprehension',
    'Explain decorators with an example',
    'Implement a class with __init__',
    'Use context managers (with statement)',
    'Build a generator function',
  ],
};

const LEVELS = [
  'Novice', 'Apprentice', 'Journeyman',
  'Craftsman', 'Expert', 'Master', 'Grandmaster',
];

// ===== STATE =====

let state = {
  xp:           0,
  totalXP:      0,
  level:        1,
  streak:       1,
  completed:    0,
  currentSkill: null,
};

// ===== RENDER SIDEBAR =====

function renderSidebar() {
  const list = document.getElementById('skillList');
  list.innerHTML = '';

  SKILLS.forEach((skill, i) => {
    const isActive = state.currentSkill && state.currentSkill.id === skill.id;

    const el = document.createElement('div');
    el.className = [
      'skill-item',
      skill.unlocked ? 'unlocked' : 'locked',
      isActive ? 'active' : '',
    ].join(' ').trim();

    el.style.animationDelay = (i * 0.07 + 0.3) + 's';

    el.innerHTML = `
      <div class="skill-dot ${skill.unlocked ? 'unlocked' : ''} ${isActive ? 'active' : ''}"></div>
      <span class="skill-name">${skill.name}</span>
      ${skill.unlocked
        ? `<span class="skill-xp">+50 XP</span>`
        : `<span class="lock-icon">🔒</span>`}
    `;

    el.onclick = skill.unlocked
      ? () => selectSkill(skill)
      : () => showToast('🔒 Unlock previous skills first');

    list.appendChild(el);
  });
}

// ===== SELECT SKILL =====

function selectSkill(skill) {
  state.currentSkill = skill;

  const pool = CHALLENGES[skill.id];
  const text = pool[Math.floor(Math.random() * pool.length)];

  const ct = document.getElementById('challengeText');
  ct.classList.add('swap');
  setTimeout(() => {
    ct.textContent = text;
    ct.style.color = 'var(--text)';
    ct.classList.remove('swap');
  }, 150);

  document.getElementById('challengeTag').textContent  = skill.name;
  document.getElementById('challengeTag').className    = 'panel-tag tag-active';
  document.getElementById('headerTitle').textContent   = skill.name;
  document.getElementById('headerSub').textContent     = 'Earn XP by completing challenges · ' + skill.name + ' track';
  document.getElementById('completeBtn').disabled      = false;
  document.getElementById('skipBtn').disabled          = false;

  renderSidebar();
}

// ===== GAIN XP =====

function gainXP(amount, originEl) {
  if (originEl) spawnFloat('+' + amount + ' XP', originEl);

  state.xp      += amount;
  state.totalXP += amount;

  const threshold = state.level * 100;
  if (state.xp >= threshold) {
    state.xp = state.xp - threshold;
    state.level++;
    flashScreen();
    showToast('🎉 Level up! You are now Level ' + state.level);
  }

  updateUI();
}

// ===== UNLOCK NEXT SKILL =====

function unlockNext() {
  const next = SKILLS.find(s => !s.unlocked);
  if (next) {
    next.unlocked = true;
    flashScreen();
    showToast('🔓 Unlocked: ' + next.name + '!');
    renderSidebar();
  }
}

// ===== UPDATE UI =====

function updateUI() {
  const threshold = state.level * 100;

  animateCount('xpNow', state.xp);
  document.getElementById('xpNext').textContent  = threshold;
  document.getElementById('xpFill').style.width  = (state.xp / threshold * 100) + '%';
  document.getElementById('levelNum').textContent = state.level;
  document.getElementById('levelLabel').textContent =
    LEVELS[Math.min(state.level - 1, LEVELS.length - 1)];

  animateCount('totalXP',   state.totalXP);
  animateCount('streak',    state.streak);
  animateCount('completed', state.completed);
}

// ===== ANIMATED COUNTER =====

function animateCount(id, target) {
  const el    = document.getElementById(id);
  const start = parseInt(el.textContent) || 0;
  if (start === target) return;

  bumpEl(id);

  const steps = 20;
  const inc   = (target - start) / steps;
  let   step  = 0;

  const timer = setInterval(() => {
    step++;
    el.textContent = Math.round(start + inc * step);
    if (step >= steps) {
      el.textContent = target;
      clearInterval(timer);
    }
  }, 400 / steps);
}

function bumpEl(id) {
  const el = document.getElementById(id);
  el.classList.remove('bump');
  void el.offsetWidth; // force reflow
  el.classList.add('bump');
}

// ===== FLOATING XP LABEL =====

function spawnFloat(text, btn) {
  const rect = btn.getBoundingClientRect();
  const el   = document.createElement('div');
  el.className   = 'xp-float';
  el.textContent = text;
  el.style.left  = (rect.left + rect.width / 2 - 20) + 'px';
  el.style.top   = (rect.top - 10) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

// ===== SCREEN FLASH =====

function flashScreen() {
  const el = document.createElement('div');
  el.className = 'unlock-flash';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 600);
}

// ===== TOAST =====

let toastTimer;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ===== SWAP CHALLENGE TEXT =====

function swapChallenge() {
  if (!state.currentSkill) return;
  const ct   = document.getElementById('challengeText');
  const pool = CHALLENGES[state.currentSkill.id];
  ct.classList.add('swap');
  setTimeout(() => {
    ct.textContent = pool[Math.floor(Math.random() * pool.length)];
    ct.classList.remove('swap');
  }, 150);
}

// ===== BUTTON EVENTS =====

document.getElementById('completeBtn').onclick = function () {
  if (!state.currentSkill) return;
  state.completed++;
  gainXP(50, this);
  if (state.completed % 3 === 0) unlockNext();
  swapChallenge();
  renderSidebar();
};

document.getElementById('skipBtn').onclick = () => {
  swapChallenge();
};

// ===== GITHUB API =====

document.getElementById('githubBtn').onclick = async function () {
  const username = prompt('Enter your GitHub username:');
  if (!username) return;

  const out = document.getElementById('apiOutput');
  out.className = 'output-area loading';
  out.innerHTML = '<span class="spinner"></span> Fetching GitHub repos...';

  try {
    const res   = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
    const repos = await res.json();

    if (!Array.isArray(repos)) {
      out.className   = 'output-area';
      out.textContent = 'User not found.';
      return;
    }

    const xp    = repos.length * 10;
    const stars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);

    gainXP(xp, this);

    out.className = 'output-area info';
    out.innerHTML = `
      <strong>@${username}</strong> · ${repos.length} repos · ${stars} stars
      <br><span style="color:var(--green2)">+${xp} XP awarded</span>
    `;
  } catch {
    out.className   = 'output-area';
    out.textContent = 'Could not fetch GitHub data.';
  }
};

// ===== QUOTE API =====

const FALLBACK_QUOTES = [
  { q: 'The expert in anything was once a beginner.',      a: 'Helen Hayes' },
  { q: 'Consistency is the key to mastery.',               a: 'Unknown'     },
  { q: 'Every day is a chance to improve.',                a: 'Unknown'     },
  { q: 'Push yourself, because no one else will.',         a: 'Unknown'     },
  { q: 'Small steps every day lead to big results.',       a: 'Unknown'     },
];

document.getElementById('quoteBtn').onclick = async function () {
  const out = document.getElementById('apiOutput');
  out.className = 'output-area loading';
  out.innerHTML = '<span class="spinner"></span> Loading quote...';

  try {
    const res = await fetch('https://api.api-ninjas.com/v1/quotes', {
      headers: { 'X-Api-Key': 'N4lEnILBSnmOH5Hf7p4q4bhrFkjAXLwUr3QTiAhE' },
    });
    if (!res.ok) throw new Error('API error');

    const data = await res.json();
    out.className = 'output-area info';
    out.innerHTML = `
      <em>"${data[0].quote}"</em>
      <br><span style="color:var(--muted);font-size:12px">— ${data[0].author}</span>
    `;
  } catch {
    const q = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
    out.className = 'output-area info';
    out.innerHTML = `
      <em>"${q.q}"</em>
      <br><span style="color:var(--muted);font-size:12px">— ${q.a}</span>
    `;
  }
};

// ===== INIT =====

renderSidebar();
updateUI();

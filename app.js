const skills = [
  { id: "js", name: "JavaScript", unlocked: true },
  { id: "react", name: "React", unlocked: false },
  { id: "node", name: "Node", unlocked: false }
];

const challenges = {
  js: ["Reverse a string", "Explain closures"],
  react: ["Build counter app", "Explain hooks"],
  node: ["Create API", "Explain middleware"]
};

let currentSkill = null;
let user = { xp: 0, level: 1, streak: 0 };

const skillsDiv = document.getElementById("skills");
const challengeEl = document.getElementById("challenge");
const output = document.getElementById("apiOutput");

function renderSkills() {
  skillsDiv.innerHTML = "";

  skills.forEach(skill => {
    const div = document.createElement("div");
    div.className = "skill " + (skill.unlocked ? "unlocked" : "locked");
    div.innerText = skill.name;

    div.onclick = () => {
      if (!skill.unlocked) return alert("Locked!");

      currentSkill = skill;
      const list = challenges[skill.id];
      challengeEl.innerText =
        list[Math.floor(Math.random() * list.length)];
    };

    skillsDiv.appendChild(div);
  });
}

// ===== COMPLETE =====
document.getElementById("completeBtn").onclick = () => {
  if (!currentSkill) return;

  gainXP(50);
  unlockNext();
};

// ===== XP =====
function gainXP(amount) {
  user.xp += amount;

  if (user.xp >= user.level * 100) {
    user.xp = 0;
    user.level++;
    output.innerText = "🎉 Level Up!";
  }

  updateUI();
}

// ===== UNLOCK =====
function unlockNext() {
  const next = skills.find(s => !s.unlocked);
  if (next) next.unlocked = true;

  renderSkills();
}

// ===== UI =====
function updateUI() {
  document.getElementById("xp").innerText = user.xp;
  document.getElementById("level").innerText = user.level;
  document.getElementById("streak").innerText = user.streak;

  document.getElementById("xpFill").style.width =
    (user.xp / (user.level * 100)) * 100 + "%";
}

// ===== GITHUB API =====
async function fetchGithub() {
  const username = prompt("GitHub username:");
  if (!username) return;

  output.innerText = "Loading GitHub...";

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await res.json();

    if (!Array.isArray(repos)) {
      output.innerText = "Invalid user ❌";
      return;
    }

    const xp = repos.length * 10;
    gainXP(xp);

    output.innerText = `🚀 ${repos.length} repos → +${xp} XP`;

  } catch {
    output.innerText = "GitHub error";
  }
}


async function getQuote() {
  output.innerText = "Loading quote...";

  const API_KEY = "N4lEnILBSnmOH5Hf7p4q4bhrFkjAXLwUr3QTiAhE";

  try {
    const res = await fetch("https://api.api-ninjas.com/v1/quotes", {
      method: "GET",
      headers: {
        "X-Api-Key": API_KEY
      }
    });

    if (!res.ok) throw new Error();

    const data = await res.json();

    output.innerText = `"${data[0].quote}" — ${data[0].author}`;

  } catch (err) {
    console.error(err);

    // fallback
    const fallback = [
      "Stay consistent.",
      "Build daily.",
      "You’re improving every day."
    ];

    output.innerText =
      fallback[Math.floor(Math.random() * fallback.length)];
  }
}

// ===== INIT =====
renderSkills();
updateUI();
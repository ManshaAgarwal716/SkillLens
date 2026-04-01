const skills = [
  { id: "js", name: "JavaScript", unlocked: true, dependsOn: [] },
  { id: "react", name: "React", unlocked: false, dependsOn: ["js"] },
  { id: "node", name: "Node.js", unlocked: false, dependsOn: ["js"] }
];

const graph = document.getElementById("graph");

function render() {
  graph.innerHTML = "";

  skills.forEach(skill => {
    const div = document.createElement("div");
    div.className = "node " + (skill.unlocked ? "unlocked" : "locked");
    div.innerText = skill.name;

    div.onclick = () => tryUnlock(skill);

    graph.appendChild(div);
  });
}

render();

function canUnlock(skill) {
  return skill.dependsOn.every(dep =>
    skills.find(s => s.id === dep).unlocked
  );
}

function tryUnlock(skill) {
  if (skill.unlocked) return;

  if (canUnlock(skill)) {
    skill.unlocked = true;
    render();
  } else {
    alert("Complete prerequisites first!");
  }
}

const btn = document.getElementById("suggestBtn");
const result = document.getElementById("aiResult");

const API_KEY = "GROK_API";

btn.onclick = async () => {
  result.innerText = "Thinking...";

  try {
    const completed = skills
      .filter(s => s.unlocked)
      .map(s => s.name)
      .join(", ");

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "llama3-8b-8192",
        messages: [
          {
            role: "user",
            content: `I know ${completed}. Suggest next skill in one line.`
          }
        ]
      })
    });

    const data = await response.json();
    result.innerText = data.choices[0].message.content;

  } catch (err) {
    result.innerText = "Error fetching AI suggestion";
    console.error(err);
  }
};
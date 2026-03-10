let currentCandidates = JSON.parse(localStorage.getItem("currentCandidates")) || [];
let historyData = JSON.parse(localStorage.getItem("historyData")) || [];

function saveData() {
  localStorage.setItem("currentCandidates", JSON.stringify(currentCandidates));
  localStorage.setItem("historyData", JSON.stringify(historyData));
}

function logout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("loggedUser");
  window.location.href = "login.html";
}

async function categorizeCandidate() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const qualification = document.getElementById("qualification").value;
  const jobRole = document.getElementById("jobRole").value;
  const experience = document.getElementById("experience").value;
  const age = document.getElementById("age").value;
  const dob = document.getElementById("dob").value;
  const skills = document.getElementById("skills").value;

  if (!name || !jobRole || !skills) {
    alert("Name, Job Role and Skills are required!");
    return;
  }

  const candidateText = `
Name: ${name}
Email: ${email}
Qualification: ${qualification}
Experience: ${experience}
Age: ${age}
DOB: ${dob}
Skills: ${skills}
`;

  const response = await fetch("http://localhost:5000/categorize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobRole, candidateText })
  });

  const data = await response.json();

  if (data.error) {
    document.getElementById("result").innerText = "Error: " + data.error;
    return;
  }

  document.getElementById("result").innerText =
    `Priority: ${data.priority} (Score: ${data.score})`;

  currentCandidates.push({
    name,
    role: jobRole,
    priority: data.priority,
    score: data.score
  });

  saveData();
  clearForm();
  updateTable();
}

function updateTable(list = currentCandidates) {
  const tbody = document.querySelector("#resultsTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  list.forEach(c => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${c.name}</td>
      <td>${c.role}</td>
      <td>${c.priority}</td>
    `;
    tbody.appendChild(row);
  });
}

function filterPriority(level) {
  if (level === "All") updateTable(currentCandidates);
  else updateTable(currentCandidates.filter(c => c.priority === level));
}

function newJobRole() {
  historyData = historyData.concat(currentCandidates);
  currentCandidates = [];
  saveData();
  updateTable();
  clearForm();
  document.getElementById("jobRole").value = "";
  document.getElementById("result").innerText = "";
  alert("New Job Role started");
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("qualification").value = "";
  document.getElementById("experience").value = "";
  document.getElementById("age").value = "";
  document.getElementById("dob").value = "";
  document.getElementById("skills").value = "";
}

window.onload = () => updateTable();
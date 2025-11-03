// ===== Users =====
const adminUser = "Admin";
let users = JSON.parse(localStorage.getItem("users")) || { "Admin": "2513" };
let schedules = JSON.parse(localStorage.getItem("schedules")) || [];
let events = JSON.parse(localStorage.getItem("events")) || [];
let reports = JSON.parse(localStorage.getItem("reports")) || [];

// ===== Login =====
function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("error-msg");

  if(users[username] && users[username] === password) {
    document.getElementById("login-container").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("welcome").innerText = `Welcome, ${username}!`;

    if(username === adminUser) {
      document.getElementById("admin-panel").style.display = "block";
    } else {
      document.getElementById("admin-panel").style.display = "none";
      document.getElementById("reportText").style.display = "block";
    }

    updateWindowContent("schedule");
    updateWindowContent("events");
    updateWindowContent("reports");
    displayEmployeeList();
    errorMsg.innerText = "";
  } else {
    errorMsg.innerText = "Incorrect name or code!";
  }
}

// ===== Admin Functions =====
function addEmployee() {
  const name = document.getElementById("newEmployeeName").value.trim();
  const pass = document.getElementById("newEmployeePass").value.trim();
  if(name && pass) {
    users[name] = pass;
    localStorage.setItem("users", JSON.stringify(users));
    displayEmployeeList();
    document.getElementById("newEmployeeName").value = "";
    document.getElementById("newEmployeePass").value = "";
  }
}

function displayEmployeeList() {
  const list = document.getElementById("employeeList");
  list.innerHTML = "";
  for(let user in users) {
    if(user !== adminUser){
      let li = document.createElement("li");
      li.innerText = `${user} - Code: ${users[user]}`;
      list.appendChild(li);
    }
  }
}

function addSchedule() {
  const info = document.getElementById("newSchedule").value.trim();
  const photo = document.getElementById("newSchedulePhoto").value.trim();
  if(info) {
    schedules.push({info, photo});
    localStorage.setItem("schedules", JSON.stringify(schedules));
    updateWindowContent("schedule");
  }
}

function addEvent() {
  const info = document.getElementById("newEvent").value.trim();
  const photo = document.getElementById("newEventPhoto").value.trim();
  if(info) {
    events.push({info, photo});
    localStorage.setItem("events", JSON.stringify(events));
    updateWindowContent("events");
  }
}

// ===== Display Windows =====
function updateWindowContent(type) {
  if(type==="schedule"){
    const ul = document.getElementById("scheduleList");
    ul.innerHTML="";
    schedules.forEach(s => {
      let li = document.createElement("li");
      li.innerText = s.info;
      ul.appendChild(li);
    });
  }
  if(type==="events"){
    const ul = document.getElementById("eventsList");
    ul.innerHTML="";
    events.forEach(e => {
      let li = document.createElement("li");
      li.innerText = e.info;
      ul.appendChild(li);
    });
  }
  if(type==="reports"){
    const ul = document.getElementById("reportsList");
    ul.innerHTML="";
    reports.forEach(r => {
      let li = document.createElement("li");
      li.innerText = `${r.name}: ${r.text}`;
      ul.appendChild(li);
    });
  }
}

// ===== Reports =====
function submitReport() {
  const text = document.getElementById("reportText").value.trim();
  const name = document.getElementById("welcome").innerText.replace("Welcome, ","");
  if(text){
    reports.push({name, text});
    localStorage.setItem("reports", JSON.stringify(reports));
    updateWindowContent("reports");
    document.getElementById("reportText").value="";
  }
}

const tickets = [
  {
    zone: "Helpdesk",
    title: "Login Problem",
    problem: "A user cannot log in to the company computer.",
    challenge: "Choose the best sentence with a modal auxiliary.",
    choices: [
      "The admin should check the password.",
      "The admin must eat the keyboard.",
      "The user shouldn't open the screen."
    ],
    answer: 0,
    success: "+2 Network Points. Good troubleshooting: password first.",
    fail: "-1 Energy. The first check should be the password or account status."
  },
  {
    zone: "Security Office",
    title: "Phishing Email",
    problem: "A user received a suspicious email with a dangerous link.",
    challenge: "Choose the correct safety rule.",
    choices: [
      "The user must click the link quickly.",
      "The user mustn't click on the suspicious link.",
      "The firewall should forget the email."
    ],
    answer: 1,
    success: "+2 Network Points. Correct: never click suspicious links.",
    fail: "-1 Energy. In cybersecurity, users mustn't click suspicious links."
  },
  {
    zone: "Server Room",
    title: "Server Down",
    problem: "The file server is down and users cannot access documents.",
    challenge: "Complete the conditional sentence correctly.",
    choices: [
      "If the server is down, you must check the service status.",
      "If the server is down, you should buy a printer.",
      "If the server is down, the mouse can fly."
    ],
    answer: 0,
    success: "+2 Network Points. Good: check service status before deeper actions.",
    fail: "-1 Time. The correct action is to check the server/service status."
  },
  {
    zone: "Network Room",
    title: "No Internet",
    problem: "A workstation has no Internet connection.",
    challenge: "Choose the best troubleshooting action.",
    choices: [
      "The admin should check the cable and network configuration.",
      "The admin must delete all files.",
      "The user can ignore the problem forever."
    ],
    answer: 0,
    success: "+2 Network Points. Cable and network configuration are good first checks.",
    fail: "-1 Energy. You should check physical and network settings first."
  },
  {
    zone: "Backup Station",
    title: "Backup Failed",
    problem: "The daily backup failed during the night.",
    challenge: "Choose the sentence that gives correct advice.",
    choices: [
      "You should check the backup logs.",
      "You mustn't save important data.",
      "If the backup fails, the router becomes a switch."
    ],
    answer: 0,
    success: "+2 Network Points. Logs help identify the cause.",
    fail: "-1 Time. Backup logs are the right first step."
  },
  {
    zone: "Firewall Zone",
    title: "Website Blocked",
    problem: "A business website does not load from inside the company network.",
    challenge: "Choose the correct conditional.",
    choices: [
      "If the firewall blocks the traffic, the website will not load.",
      "If the keyboard blocks the traffic, the website will cook.",
      "If the server sings, the switch must sleep."
    ],
    answer: 0,
    success: "+2 Network Points. Correct conditional and technical logic.",
    fail: "-1 Energy. The firewall can block traffic."
  },
  {
    zone: "Admin Console",
    title: "Weak Password",
    problem: "A user has a very weak password: 123456.",
    challenge: "Choose the best rule.",
    choices: [
      "The user must use a stronger password.",
      "The user can share the password.",
      "The admin should publish the password."
    ],
    answer: 0,
    success: "+2 Network Points. Strong passwords protect accounts.",
    fail: "-1 Energy. Passwords must be strong and private."
  },
  {
    zone: "Final Server",
    title: "Final Incident",
    problem: "The network is unstable after several incidents.",
    challenge: "Choose the best final action.",
    choices: [
      "The technician should document the incident and monitor the network.",
      "The technician must ignore all alerts.",
      "The user must uninstall the Internet."
    ],
    answer: 0,
    success: "+3 Network Points. Documentation and monitoring are professional actions.",
    fail: "-1 Time. After incidents, you should document and monitor."
  }
];

const zones = ["Helpdesk", "Security Office", "Network Room", "Server Room", "Firewall Zone", "Backup Station", "Admin Console", "Final Server"];

let score = 0;
let energy = 5;
let timeLeft = 8;
let solved = 0;
let currentTicket = null;
let currentIndex = 0;
let gameStarted = false;
let answered = false;
let deck = [];

const scoreEl = document.getElementById("score");
const energyEl = document.getElementById("energy");
const timeEl = document.getElementById("timeLeft");
const solvedEl = document.getElementById("solved");
const statusEl = document.getElementById("missionStatus");
const zonesEl = document.getElementById("zones");
const titleEl = document.getElementById("ticketTitle");
const zoneEl = document.getElementById("ticketZone");
const problemEl = document.getElementById("ticketProblem");
const challengeEl = document.getElementById("challengeText");
const choicesEl = document.getElementById("choices");
const logEl = document.getElementById("log");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function renderZones(activeZone) {
  zonesEl.innerHTML = "";
  zones.forEach((zone, index) => {
    const item = document.createElement("div");
    item.className = "zone" + (zone === activeZone ? " active" : "");
    item.innerHTML = `<strong>${index + 1}. ${zone}</strong><span>${zone === activeZone ? "ACTIVE" : "LOCKED"}</span>`;
    zonesEl.appendChild(item);
  });
}

function updateHud() {
  scoreEl.textContent = score;
  energyEl.textContent = energy;
  timeEl.textContent = timeLeft;
  solvedEl.textContent = solved;

  if (!gameStarted) {
    statusEl.textContent = "Ready";
    statusEl.style.color = "var(--green)";
  } else if (score >= 12) {
    statusEl.textContent = "Network Saved";
    statusEl.style.color = "var(--green)";
  } else if (energy <= 0 || timeLeft <= 0) {
    statusEl.textContent = "Mission Failed";
    statusEl.style.color = "var(--red)";
  } else {
    statusEl.textContent = "In Progress";
    statusEl.style.color = "var(--yellow)";
  }
}

function writeLog(message) {
  logEl.textContent += `\n${message}`;
  logEl.scrollTop = logEl.scrollHeight;
}

function startGame() {
  score = 0;
  energy = 5;
  timeLeft = 8;
  solved = 0;
  currentIndex = 0;
  gameStarted = true;
  answered = false;
  deck = shuffle(tickets);
  logEl.textContent = "Mission started. Draw your first ticket.";
  startBtn.disabled = true;
  nextBtn.disabled = true;
  drawTicket();
  updateHud();
}

function drawTicket() {
  if (score >= 12 || energy <= 0 || timeLeft <= 0) {
    endGame();
    return;
  }

  if (currentIndex >= deck.length) {
    deck = shuffle(tickets);
    currentIndex = 0;
  }

  currentTicket = deck[currentIndex];
  currentIndex++;
  answered = false;

  titleEl.textContent = currentTicket.title;
  zoneEl.textContent = currentTicket.zone;
  problemEl.textContent = currentTicket.problem;
  challengeEl.textContent = currentTicket.challenge;
  renderZones(currentTicket.zone);

  choicesEl.innerHTML = "";
  currentTicket.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = choice;
    btn.addEventListener("click", () => chooseAnswer(index, btn));
    choicesEl.appendChild(btn);
  });

  nextBtn.disabled = true;
  writeLog(`\nNew ticket: ${currentTicket.title} / Zone: ${currentTicket.zone}`);
}

function chooseAnswer(index) {
  if (answered || !gameStarted) return;
  answered = true;

  const buttons = document.querySelectorAll(".choice");
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === currentTicket.answer) button.classList.add("correct");
    if (i === index && i !== currentTicket.answer) button.classList.add("wrong");
  });

  if (index === currentTicket.answer) {
    score += currentTicket.title === "Final Incident" ? 3 : 2;
    solved += 1;
    writeLog(`CORRECT: ${currentTicket.success}`);
  } else {
    if (currentTicket.fail.includes("Time")) {
      timeLeft -= 1;
    } else {
      energy -= 1;
    }
    writeLog(`WRONG: ${currentTicket.fail}`);
  }

  timeLeft -= 1;
  updateHud();

  if (score >= 12 || energy <= 0 || timeLeft <= 0) {
    endGame();
  } else {
    nextBtn.disabled = false;
  }
}

function endGame() {
  nextBtn.disabled = true;
  startBtn.disabled = false;
  gameStarted = false;

  if (score >= 12) {
    titleEl.textContent = "Mission Complete";
    problemEl.textContent = "Congratulations! You saved the company network.";
    challengeEl.textContent = "You used technical English to solve IT incidents.";
    choicesEl.innerHTML = "";
    writeLog("\nMISSION COMPLETE: The network is saved.");
  } else {
    titleEl.textContent = "Mission Failed";
    problemEl.textContent = "The company network could not be saved in time.";
    challengeEl.textContent = "Try again and choose the best IT actions in English.";
    choicesEl.innerHTML = "";
    writeLog("\nMISSION FAILED: Restart the simulation and try again.");
  }

  updateHud();
}

function restartGame() {
  gameStarted = false;
  score = 0;
  energy = 5;
  timeLeft = 8;
  solved = 0;
  currentTicket = null;
  answered = false;

  titleEl.textContent = "Click “Start Game”";
  zoneEl.textContent = "Helpdesk";
  problemEl.textContent = "Start the simulation and solve IT incidents using technical English.";
  challengeEl.textContent = "You will practise IT vocabulary, modal auxiliaries and conditionals.";
  choicesEl.innerHTML = "";
  logEl.textContent = "System ready. Waiting for technician...";
  startBtn.disabled = false;
  nextBtn.disabled = true;
  renderZones("Helpdesk");
  updateHud();
}

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", drawTicket);
restartBtn.addEventListener("click", restartGame);

renderZones("Helpdesk");
updateHud();

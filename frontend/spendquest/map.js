let coins = 0;
const goal = 55;
let currentLevel = 1;

const coinText = document.getElementById("coin-count");
const progressFill = document.getElementById("progress-fill");
const taskPanel = document.getElementById("task-panel");
const taskText = document.getElementById("task-text");
const btnA = document.getElementById("choice-a");
const btnB = document.getElementById("choice-b");

document.querySelectorAll(".node").forEach(node => {
  node.addEventListener("click", () => {
    const level = parseInt(node.dataset.level);
    // Allow clicking on any task, not just the current level
    loadTask(level);
  });

  // Add hover event to fetch and display task info
  node.addEventListener("mouseenter", async () => {
    const level = parseInt(node.dataset.level);
    // Only fetch if we don't already have the data
    if (!node.dataset.text) {
      try {
        const res = await fetch(`http://localhost:5000/api/spendquest/level/${level}`);
        const scenario = await res.json();
        node.dataset.text = scenario.text;
        node.dataset.diff = scenario.difficulty.toUpperCase()[0];
      } catch (error) {
        console.error("Failed to load task data:", error);
      }
    }
  });
});

async function loadTask(level) {
  const res = await fetch(`http://localhost:5000/api/spendquest/level/${level}`);
  const scenario = await res.json();

  const node = document.querySelector(`.node[data-level="${level}"]`);
  node.dataset.text = scenario.text;
  node.dataset.diff = scenario.difficulty.toUpperCase()[0];

  taskPanel.classList.remove("hidden");
  taskText.textContent = scenario.text;

  btnA.textContent = `${scenario.options[0].choice} (+${scenario.options[0].reward})`;
  btnB.textContent = `${scenario.options[1].choice} (+${scenario.options[1].reward})`;

  btnA.onclick = () => choose(scenario.id, scenario.options[0].reward, level);
  btnB.onclick = () => choose(scenario.id, scenario.options[1].reward, level);
}

function choose(id, reward, level) {
  coins += reward;
  updateUI();
  completeLevel(level);
  taskPanel.classList.add("hidden");

  if (coins >= goal || currentLevel > 8) {
    openVault();
  }
}

function updateUI() {
  coinText.textContent = `Coins: ${coins} / ${goal}`;
  progressFill.style.width = Math.min((coins / goal) * 100, 100) + "%";
}

function completeLevel(level) {
  const node = document.querySelector(`.node[data-level="${level}"]`);
  node.classList.add("completed");
  // Update currentLevel to the next uncompleted level if this was the current one
  if (level === currentLevel) {
    currentLevel++;
  }
}

const rewards = [
  "Discount coupon",
  "5$",
  "Additional MemoryMatch game",
  "10 additional wallet points", 
  "20% off your next purchase" 
];

function getRandomReward() {
  return rewards[Math.floor(Math.random() * rewards.length)];
}

// Confetti effect when reaching the goal
function launchConfetti() {
  const duration = 1500;
  const end = Date.now() + duration;

  (function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });

    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

function openVault() {
  const overlay = document.getElementById("vault-overlay");
  const moneyBill = document.getElementById("money-bill");
  const rewardText = document.getElementById("reward-text");
  
  // Get random reward
  const randomReward = getRandomReward();
  rewardText.textContent = randomReward;
  
  // Launch confetti
  launchConfetti();
  
  overlay.classList.remove("hidden");
  
  // Animate money bill appearance
  setTimeout(() => {
    moneyBill.classList.add("show");
  }, 100);
}

document.getElementById("claim-reward").onclick = () => {
  const rewardText = document.getElementById("reward-text").textContent;
  alert(`🎉 ${rewardText} added to your wallet!`);
  const overlay = document.getElementById("vault-overlay");
  const moneyBill = document.getElementById("money-bill");
  
  // Reset animations
  moneyBill.classList.remove("show");
  
  setTimeout(() => {
    overlay.classList.add("hidden");
  }, 600);
};
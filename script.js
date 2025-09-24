let provider;
let signer;
let contract;

// آدرس و ABI قرارداد رو اینجا بذار (بعداً ازت می‌گیرم)
const CONTRACT_ADDRESS = "0xYourContractAddressHere";
const CONTRACT_ABI = [
  // بعداً ABI واقعی قرارداد رو اینجا می‌ذاریم
];

async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask not found!");
    return;
  }
  provider = new ethers.providers.Web3Provider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = provider.getSigner();
  document.getElementById("connectBtn").innerText = "Disconnect Wallet";
  document.getElementById("connectBtn").onclick = disconnectWallet;
}

function disconnectWallet() {
  provider = null;
  signer = null;
  document.getElementById("connectBtn").innerText = "Connect Wallet";
  document.getElementById("connectBtn").onclick = connectWallet;
}

function getFaucet() {
  window.open("https://faucet.testnet.example", "_blank"); // لینک فاستت رو اینجا بذار
}

let lastGMTime = null;
function sendGM() {
  const now = new Date();
  if (lastGMTime && now - lastGMTime < 24 * 60 * 60 * 1000) {
    alert("You can only send GM once every 24 hours!");
    return;
  }

  // اینجا تراکنش واقعی با قرارداد زده میشه
  // مثال: await contract.sendGM();

  lastGMTime = now;
  document.getElementById("gmBtn").disabled = true;
  startGMTimer();

  // آپدیت UI
  updateGMList("0xUserAddress...", now.toLocaleString());
}

function startGMTimer() {
  const timerEl = document.getElementById("gmTimer");
  let remaining = 24 * 60 * 60; // ثانیه

  function tick() {
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    timerEl.innerText = `Next GM in: ${hours}h ${minutes}m`;
    remaining--;
    if (remaining > 0) {
      setTimeout(tick, 1000);
    } else {
      document.getElementById("gmBtn").disabled = false;
      timerEl.innerText = "";
    }
  }
  tick();
}

function updateGMList(address, time) {
  const list = document.getElementById("gmList");
  const li = document.createElement("li");
  li.innerText = `${address} - ${time}`;
  list.prepend(li);

  // آپدیت تعداد کل GMها
  const totalEl = document.getElementById("totalGMs");
  totalEl.innerText = parseInt(totalEl.innerText) + 1;
}

// تغییر بخش‌های سمت راست بر اساس انتخاب منو
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");

  document.querySelectorAll(".menu li").forEach(li => li.classList.remove("active"));
  const activeItem = [...document.querySelectorAll(".section")].find(sec => sec.id === id);
  if (activeItem) {
    const menuId = id.replace("Section", "");
    document.getElementById(menuId).classList.add("active");
  }
}

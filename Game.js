let rooms = ["Bedroom", "Kitchen", "Basement", "Living Room", "Bathroom"];
let requiredItems = ["Key", "Hammer", "Plank", "Code Paper"];
let inventory = [];
let currentRoom = "";

let itemLocations = {};

function startGame() {
  const code = document.getElementById("referralInput").value;
  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");

  generateItems(code);
  moveRoom();
}

function generateItems(code) {
  if (code === "PikachuLi") {
    // All items in bathroom
    requiredItems.forEach(item => {
      itemLocations[item] = "Bathroom";
    });
  } else {
    // Random placement
    requiredItems.forEach(item => {
      let randomRoom = rooms[Math.floor(Math.random() * rooms.length)];
      itemLocations[item] = randomRoom;
    });
  }
}

function moveRoom() {
  currentRoom = rooms[Math.floor(Math.random() * rooms.length)];
  document.getElementById("roomName").innerText = "You are in: " + currentRoom;
  showItems();
}

function showItems() {
  let itemsDiv = document.getElementById("items");
  itemsDiv.innerHTML = "";

  requiredItems.forEach(item => {
    if (itemLocations[item] === currentRoom && !inventory.includes(item)) {
      let btn = document.createElement("button");
      btn.innerText = "Pick up " + item;
      btn.onclick = () => pickItem(item);
      itemsDiv.appendChild(btn);
    }
  });
}

function pickItem(item) {
  inventory.push(item);
  alert(item + " collected!");
  showItems();
}

function checkInventory() {
  alert("Inventory: " + inventory.join(", "));
}
const door = document.getElementById("door");
const message = document.getElementById("message");
const unlockSound = document.getElementById("unlockSound");
const errorSound = document.getElementById("errorSound");

async function login() {
  const username = document.getElementById("username").value;
  const pin = document.getElementById("pin").value;

  message.textContent = "Checking...";
  door.classList.remove("open");

  try {
    const response = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, pin }),
    });

    const text = await response.text();
    message.textContent = text;

    if (text.includes("Access Granted")) {
      // Swing door open
      door.classList.add("open");
      unlockSound.play();

      // Auto-lock after 5 seconds
      setTimeout(() => {
        door.classList.remove("open");
        message.textContent = "Door Locked 🔒";
      }, 5000);

    } else {
      errorSound.play();
      door.classList.remove("open");
    }

  } catch (err) {
    console.error(err);
    message.textContent = "Server Error ❌";
    door.classList.remove("open");
    errorSound.play();
  }
}
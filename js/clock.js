function updateClock() {
  const now = new Date();

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();

  document.querySelector("#clock").textContent =
    `${hours}:${minutes}:${seconds}`;

  document.querySelector("#date").textContent =
    `${day}/${month}/${year}`;

  // Mensajes personalizados según la hora

  const time = now.getHours() * 60 + now.getMinutes();

  let greeting;

  if (time === 0 || time > 1320) {
    greeting = "Buenas noches, es momento de descansar.";
  } else if (time <= 420) {
    greeting = "Descansa, mañana será otro gran día.";
  } else if (time <= 720) {
    greeting = "¡Buenos días! Hoy es un buen día para aprender.";
  } else if (time <= 840) {
    greeting = "Sigue avanzando, pero no olvides comer.";
  } else if (time <= 960) {
    greeting = "¡Espero que hayas tenido un buen almuerzo!";
  } else if (time <= 1080) {
    greeting = "¡Buenas tardes! Vamos con el último empujón.";
  } else {
    greeting = "Has trabajado mucho. También mereces descansar.";
  }

  document.querySelector("#greeting").textContent = greeting;
}

updateClock();

setInterval(updateClock, 1000);
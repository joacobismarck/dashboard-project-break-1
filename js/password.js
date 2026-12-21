const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+";

const allCharacters = uppercase + lowercase + numbers + symbols;

const lengthInput = document.querySelector("#password-length");
const result = document.querySelector("#password-result");
const generateButton = document.querySelector("#generate-password");
const copyButton = document.querySelector("#copy-password");
const message = document.querySelector("#password-message");

// Generar un índice aleatorio
function randomIndex(max) {
  const values = new Uint32Array(1);
  const limit = Math.floor(4294967296 / max) * max;

  do {
    crypto.getRandomValues(values);
  } while (values[0] >= limit);

  return values[0] % max;
}

// Seleccionar un carácter aleatorio
function randomCharacter(characters) {
  return characters[randomIndex(characters.length)];
}

// Generar contraseña
function generatePassword() {
  const length = Number(lengthInput.value);

  if (!Number.isInteger(length) || length < 12 || length > 50) {
    message.textContent = "Introduce una longitud entre 12 y 50.";
    result.value = "";
    return;
  }

  const password = [
    randomCharacter(uppercase),
    randomCharacter(lowercase),
    randomCharacter(numbers),
    randomCharacter(symbols)
  ];

  while (password.length < length) {
    password.push(randomCharacter(allCharacters));
  }

  // Mezclar los caracteres
  for (let i = password.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);

    [password[i], password[j]] = [password[j], password[i]];
  }

  result.value = password.join("");
  message.textContent = "¡Contraseña generada correctamente!";
}

// Copiar contraseña
async function copyPassword() {
  if (!result.value) {
    message.textContent = "Primero genera una contraseña.";
    return;
  }

  try {
    await navigator.clipboard.writeText(result.value);
    message.textContent = "¡Contraseña copiada!";
  } catch {
    message.textContent = "No se pudo copiar la contraseña.";
  }
}

generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);
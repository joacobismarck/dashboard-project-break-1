const form = document.querySelector("#links-form");
const titleInput = document.querySelector("#link-title");
const urlInput = document.querySelector("#link-url");
const linksList = document.querySelector("#links-list");
const message = document.querySelector("#links-message");

// Recuperar los enlaces guardados
let links = JSON.parse(localStorage.getItem("dashboard-links")) || [];

// Guardar enlaces
function saveLinks() {
  localStorage.setItem("dashboard-links", JSON.stringify(links));
}

// Mostrar enlaces
function renderLinks() {
  linksList.innerHTML = "";

  links.forEach((link, index) => {
    const item = document.createElement("li");

    item.classList.add("link-item");

    const anchor = document.createElement("a");

    anchor.textContent = link.title;
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Eliminar";
    deleteButton.classList.add("delete-link");

    deleteButton.addEventListener("click", () => {
      links.splice(index, 1);

      saveLinks();
      renderLinks();

      message.textContent = "Enlace eliminado.";
    });

    item.appendChild(anchor);
    item.appendChild(deleteButton);

    linksList.appendChild(item);
  });
}

// Añadir un nuevo enlace
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const url = urlInput.value.trim();

  if (!title || !url) {
    message.textContent = "Completa todos los campos.";
    return;
  }

  try {
    const validUrl = new URL(url);

    if (!["http:", "https:"].includes(validUrl.protocol)) {
      throw new Error("URL no válida");
    }

    links.push({
      title: title,
      url: validUrl.href
    });

    saveLinks();
    renderLinks();

    form.reset();

    message.textContent = "¡Enlace guardado correctamente!";

  } catch {
    message.textContent = "Introduce una dirección web válida.";
  }
});

// Mostrar los enlaces al cargar la página
renderLinks();
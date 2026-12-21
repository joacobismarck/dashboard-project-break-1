const backgroundImages = [
  "./assets/img/fondo-01.jpg",
  "./assets/img/fondo-02.jpg",
  "./assets/img/fondo-03.jpg",
  "./assets/img/fondo-04.jpg",
  "./assets/img/fondo-05.jpg",
  "./assets/img/fondo-06.jpg",
  "./assets/img/fondo-07.jpg",
  "./assets/img/fondo-08.jpg",
  "./assets/img/fondo-09.jpg",
  "./assets/img/fondo-10.jpg"
];

let previousIndex = -1;

function changeBackground() {
  let index;

  // Evitar repetir la imagen anterior
  do {
    index = Math.floor(Math.random() * backgroundImages.length);
  } while (index === previousIndex);

  previousIndex = index;

  document.body.style.backgroundImage =
    `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("${backgroundImages[index]}")`;
}

// Mostrar una imagen al cargar la página
changeBackground();

// Cambiar la imagen cada 15 segundos
setInterval(changeBackground, 15000);
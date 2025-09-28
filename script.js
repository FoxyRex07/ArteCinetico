const contenedor = document.querySelector('.carrusel-contenedor');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const items = Array.from(document.querySelectorAll('.carrusel-item'));

let index = 0;
const itemsVisible = 3;

function actualizarCarrusel(){
  // el 100% se divide entre itemsVisible para calcular el desplazamiento en %
  const desplazamiento = -(index * (100 / itemsVisible));
  contenedor.style.transform = `translateX(${desplazamiento}%)`;
}

nextBtn.addEventListener('click', () => {
  if (index < items.length - itemsVisible) {
    index++;
    actualizarCarrusel();
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    actualizarCarrusel();
  }
});

// Si quieres que empiece mostrando los primeros 3 correctamente:
actualizarCarrusel();

// main.js - Solo manejo de modales y carrusel
import { mostrarModal } from "./modals.js";

// Inicializar el carrusel manualmente
const carouselElement = document.querySelector('#carouselMasVendidos');
if (carouselElement && window.bootstrap) {
  new window.bootstrap.Carousel(carouselElement);
}

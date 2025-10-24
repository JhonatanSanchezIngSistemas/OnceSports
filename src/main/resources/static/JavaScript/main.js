// main.js
import { mostrarModal } from "./modals.js";

// Inicializar el carrusel manualmente
const carouselElement = document.querySelector('#carouselMasVendidos');
if (carouselElement && window.bootstrap) {
  new window.bootstrap.Carousel(carouselElement);
}

// Manejo del formulario "Agregar al carrito"
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.form-agregar-carrito').forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const productoId = form.getAttribute('data-producto-id');
      const cantidad = form.querySelector('input[name="cantidad"]').value;

      fetch('/carrito/agregar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `productoId=${productoId}&cantidad=${cantidad}`
      })
      .then(response => {
        if (response.redirected) {
          window.location.href = response.url; // Si no está logueado, redirige a login
        } else {
          // Mostrar notificación de éxito
          mostrarToast('Producto agregado al carrito');
        }
      });
    });
  });
});

// Toast de Bootstrap simple
function mostrarToast(mensaje) {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.position = 'fixed';
    toastContainer.style.top = '20px';
    toastContainer.style.right = '20px';
    toastContainer.style.zIndex = '9999';
    document.body.appendChild(toastContainer);
  }
  const toast = document.createElement('div');
  toast.className = 'toast align-items-center text-bg-success border-0 show mb-2';
  toast.role = 'alert';
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${mensaje}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

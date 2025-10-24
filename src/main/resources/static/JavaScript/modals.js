// modals.js
export function mostrarModal(id) {
  const modal = new bootstrap.Modal(document.getElementById(id));
  modal.show();
}

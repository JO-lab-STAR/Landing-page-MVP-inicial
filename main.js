// main.js – Interacciones mínimas para el preview

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('form-agenda');
  const mensaje = document.getElementById('form-mensaje');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      mensaje.textContent = '¡Gracias! Tu solicitud fue recibida. Te contactaremos en menos de 24 horas.';
      mensaje.style.color = '#1ed760';
      form.reset();
    });
  }
});

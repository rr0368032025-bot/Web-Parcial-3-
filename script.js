// Navegación móvil
const menuToggle = document.getElementById('menuToggle');
const navList = document.getElementById('navList');
menuToggle.addEventListener('click', () => {
  const open = navList.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.textContent = open ? '✕' : '☰';
});
navList.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navList.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

// Filtro interactivo del menú
const filters = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.filter;
  products.forEach(product => {
    product.hidden = selected !== 'todos' && product.dataset.category !== selected;
  });
}));

// Carrito demostrativo: suma de productos seleccionados
let count = 0;
let total = 0;
document.querySelectorAll('.add').forEach(button => button.addEventListener('click', () => {
  count += 1;
  total += Number(button.dataset.price);
  document.getElementById('cartItems').textContent = count;
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
  button.innerHTML = '¡Agregado! <span>✓</span>';
  setTimeout(() => button.innerHTML = 'Agregar al pedido <span>+</span>', 900);
}));
document.getElementById('clearCart').addEventListener('click', () => {
  count = 0; total = 0;
  document.getElementById('cartItems').textContent = '0';
  document.getElementById('cartTotal').textContent = '$0.00';
});

// Validación del formulario (demostración; no envía a un servidor)
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const output = document.getElementById('formMessage');
  const validEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!name || !email || !message) {
    output.textContent = 'Por favor, completa todos los campos.';
    output.style.color = '#c45d3c';
  } else if (!validEmail.test(email)) {
    output.textContent = 'Escribe un correo electrónico válido.';
    output.style.color = '#c45d3c';
  } else {
    output.textContent = `¡Gracias, ${name}! Tus datos se validaron correctamente.`;
    output.style.color = '#697b55';
    event.target.reset();
  }
});

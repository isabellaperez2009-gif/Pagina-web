let cart = JSON.parse(localStorage.getItem('aurelia_cart')) || [];

function saveCart() {
    localStorage.setItem('aurelia_cart', JSON.stringify(cart));
}

function formatBs(amount) {
    return 'Bs. ' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function toggleCart() {
    document.getElementById('cart-modal').classList.toggle('open');
}

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    saveCart();
    updateCartUI();
    document.getElementById('cart-modal').classList.add('open');
}

function updateCartUI() {
    const count = document.getElementById('cart-count');
    const itemsContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');

    if (!count || !itemsContainer || !totalEl) return;

    count.textContent = cart.length;

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-msg">Tu bolsa de compras está vacía.</p>';
        totalEl.textContent = 'Bs. 0.00';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(function(item, index) {
        total += item.price;
        html += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <span>${formatBs(item.price)}</span>
                </div>
                <button onclick="removeItem(${index})">Eliminar</button>
            </div>
        `;
    });

    itemsContainer.innerHTML = html;
    totalEl.textContent = formatBs(total);
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function checkout() {
    if (cart.length === 0) {
        alert('Tu bolsa está vacía. Añade un producto primero.');
        return;
    }
    alert('¡Gracias por tu compra exclusiva en Aurelia Paris! Procesando tu pedido VIP.');
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

function obtenerFechaHoy() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
}

function bloquearFechaHoy() {
    const inputFecha = document.getElementById('fecha');
    if (!inputFecha) return;

    const hoy = obtenerFechaHoy();
    inputFecha.value = hoy;
    inputFecha.min = hoy;
    inputFecha.max = hoy;
}

function enviarComentario(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const fecha = document.getElementById('fecha').value;
    const detalle = document.getElementById('detalle').value.trim();
    const feedback = document.getElementById('form-feedback');
    const hoy = obtenerFechaHoy();

    // Validación 1: Nombre máximo 50 caracteres y solo letras
    if (!nombre || nombre.length > 50 || !/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(nombre)) {
        feedback.style.color = '#FF8A8A';
        feedback.textContent = 'Ingresa un nombre válido (solo letras, máximo 50 caracteres).';
        return;
    }

    // Validación 2: Correo electrónico real con dominio válido
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const dominiosInvalidos = ['test.com', 'ejemplo.com', 'example.com', 'correo.com', 'fake.com', 'a.com'];
    const dominio = correo.includes('@') ? correo.split('@')[1].toLowerCase() : '';

    if (!regexCorreo.test(correo) || dominiosInvalidos.includes(dominio)) {
        feedback.style.color = '#FF8A8A';
        feedback.textContent = 'Ingresa un correo electrónico real (ej. nombre@gmail.com).';
        return;
    }

    // Validación 3: Fecha solo del año y día actual
    if (fecha !== hoy) {
        feedback.style.color = '#FF8A8A';
        feedback.textContent = `Solo se permite la fecha de hoy (${hoy}).`;
        bloquearFechaHoy();
        return;
    }

    if (!detalle) {
        feedback.style.color = '#FF8A8A';
        feedback.textContent = 'Por favor, escribe el detalle de tu comentario.';
        return;
    }

    const comentarios = JSON.parse(localStorage.getItem('aurelia_comentarios')) || [];
    comentarios.push({ nombre, correo, fecha, detalle });
    localStorage.setItem('aurelia_comentarios', JSON.stringify(comentarios));

    feedback.style.color = '#F3E5AB';
    feedback.textContent = `¡Gracias, ${nombre}! Tu mensaje del ${fecha} ha sido recibido. Te responderemos pronto a ${correo}.`;
    document.getElementById('vip-contact-form').reset();
    bloquearFechaHoy();
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    bloquearFechaHoy();
});
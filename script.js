const botonNavidad = document.querySelector("#btn-navidad");
const body = document.body;

const titulo = document.querySelector("#titulo-logo");
const productos = document.querySelector("#productos");
const reseñas = document.querySelector("#reseñas-logo");

botonNavidad.addEventListener("click", () => {
    body.classList.toggle("modo-navidad");

    if (body.classList.contains("modo-navidad")) {
        titulo.textContent = "🎄 Gloriedi Cafe 🎅";
        productos.textContent = "🎁 Nuestros productos navideños ❄️";
        reseñas.textContent = "🦌 Opiniones de nuestros clientes 🛷";
     
    } else {
        titulo.textContent = "☕ Gloriedi Cafe";
        productos.textContent = "Nuestros productos";
        reseñas.textContent = "Opiniones de nuestros clientes";

    }
});

const contenedorApi = document.querySelector("#productos-api");

async function cargarProductosAPI() {
    if (!contenedorApi) return;
    try {
        const respuesta = await fetch("https://dummyjson.com/products/category/groceries?limit=4");
        const datos = await respuesta.json();

        datos.products.forEach((prod) => {
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("card-producto");
            tarjeta.innerHTML = `
                <img src="${prod.thumbnail}" alt="${prod.title}">
                <h2>${prod.title}</h2>
                <p>${prod.description}</p>
                <span class="precio">${prod.price}$</span>
                <button type="button" class="add" data-id="api-${prod.id}" data-nombre="${prod.title}" data-precio="${prod.price}">
                    Agregar al carrito
                </button>
            `;
            contenedorApi.appendChild(tarjeta);
        });
    } catch (error) {
        console.error("Error al cargar productos de la API:", error);
    }
}

cargarProductosAPI();

// Carrito de compras

const CLAVE_CARRITO = "gloriedi_carrito";
let carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];

const btnAbrirCarrito = document.querySelector("#btn-carrito");
const panelCarrito = document.querySelector("#panel-carrito");
const listaCarrito = document.querySelector("#lista-carrito");
const contadorCarrito = document.querySelector("#contador-carrito");
const totalCarrito = document.querySelector("#total-carrito");
const mensajeCarrito = document.querySelector("#mensaje-carrito");
const btnSimularCompra = document.querySelector("#btn-simular-compra");
const btnVaciarCarrito = document.querySelector("#btn-vaciar-carrito");

function guardarCarrito() {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function renderizarCarrito() {
    if (!listaCarrito || !contadorCarrito || !totalCarrito) return;

    listaCarrito.innerHTML = "";
    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((item, index) => {
        total += item.precio * item.cantidad;
        cantidadTotal += item.cantidad;

        const fila = document.createElement("div");
        fila.classList.add("item-carrito");
        fila.innerHTML = `
            <span>${item.nombre} - ${item.precio}$</span>
            <div>
                <button type="button" class="restar-cant" data-index="${index}">-</button>
                <span>${item.cantidad}</span>
                <button type="button" class="sumar-cant" data-index="${index}">+</button>
                <button type="button" class="eliminar-item" data-index="${index}">Eliminar</button>
            </div>
        `;
        listaCarrito.appendChild(fila);
    });

    contadorCarrito.textContent = cantidadTotal;
    totalCarrito.textContent = `${total}$`;
    guardarCarrito();
}

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("add")) {
        const card = e.target.closest(".card-producto");
        const nombre = e.target.dataset.nombre || card.querySelector("h2").textContent.trim();
        const textoPrecio = e.target.dataset.precio || card.querySelector(".precio").textContent;
        const precio = parseFloat(String(textoPrecio).replace(/[^0-9.]/g, "")) || 0;

        const existente = carrito.find((prod) => prod.nombre === nombre);
        if (existente) {
            existente.cantidad += 1;
        } else {
            carrito.push({ nombre, precio, cantidad: 1 });
        }

        if (mensajeCarrito) mensajeCarrito.textContent = `"${nombre}" agregado al carrito.`;
        renderizarCarrito();
    }

    if (e.target.classList.contains("sumar-cant")) {
        const idx = Number(e.target.dataset.index);
        carrito[idx].cantidad += 1;
        renderizarCarrito();
    }

    if (e.target.classList.contains("restar-cant")) {
        const idx = Number(e.target.dataset.index);
        if (carrito[idx].cantidad > 1) {
            carrito[idx].cantidad -= 1;
        } else {
            carrito.splice(idx, 1);
        }
        renderizarCarrito();
    }

    if (e.target.classList.contains("eliminar-item")) {
        const idx = Number(e.target.dataset.index);
        carrito.splice(idx, 1);
        renderizarCarrito();
    }
});

if (btnAbrirCarrito && panelCarrito) {
    btnAbrirCarrito.addEventListener("click", () => {
        const oculto = panelCarrito.style.display === "none";
        panelCarrito.style.display = oculto ? "block" : "none";
    });
}

if (btnSimularCompra) {
    btnSimularCompra.addEventListener("click", () => {
        if (carrito.length === 0) {
            mensajeCarrito.textContent = "Tu carrito está vacío.";
            return;
        }
        carrito = [];
        renderizarCarrito();
        mensajeCarrito.textContent = "¡Su compra ha sido un exito! Gracias por elegir Gloriedi Cafe.";
    });
}

if (btnVaciarCarrito) {
    btnVaciarCarrito.addEventListener("click", () => {
        carrito = [];
        renderizarCarrito();
        mensajeCarrito.textContent = "Carrito vaciado.";
    });
}

renderizarCarrito();

//Formulario

const formContacto = document.querySelector(".form-contacto");
const mensajeFormulario = document.querySelector("#mensaje-formulario");

if (formContacto && mensajeFormulario) {
    formContacto.addEventListener("submit", (e) => {
        const nombre = document.querySelector("#nombre").value.trim();
        const email = document.querySelector("#email").value.trim();
        const mensaje = document.querySelector("#mensaje").value.trim();
        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (nombre.length < 2) {
            e.preventDefault();
            mensajeFormulario.textContent = "Por favor, ingresa un nombre válido (al menos 2 caracteres).";
            return;
        }
        if (!correoValido) {
            e.preventDefault();
            mensajeFormulario.textContent = "Por favor, ingresa un correo electrónico válido.";
            return;
        }
        if (mensaje.length < 5) {
            e.preventDefault();
            mensajeFormulario.textContent = "El mensaje debe tener al menos 5 caracteres.";
            return;
        }

        mensajeFormulario.textContent = "Enviando consulta...";
    });
}
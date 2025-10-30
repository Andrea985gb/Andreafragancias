// script.js

// ====================================================================
// 1. DATOS DE FRAGANCIAS
// ====================================================================

const fraganciasData = {
    hombre: [
      {
        nombre: "Ébano Salvia",
        marca: "Adolfo Domínguez",
        tipo: "Amaderados",
        descripcion: "Una fragancia masculina y elegante con notas de salvia, maderas oscuras y un toque ahumado. Ideal para la noche.",
        precio: "Q 469.00",
        imagen: "1.png" // Ruta de imagen de ejemplo
      },
      {
        nombre: "Bleu de Chanel",
        marca: "Chanel",
        tipo: "Amaderados",
        descripcion: "Un clásico atemporal con notas cítricas, aromáticas y un secado potente de cedro y sándalo.",
        precio: "Q 1,949.00",
        imagen: "2.png"
      },
      {
        nombre: "Bad Boy Extreme",
        marca: "Carolina Herrera",
        tipo: "Orientales",
        descripcion: "Intensa y seductora. Una mezcla de vetiver, cacao y un toque especiado que evoca el misterio y la sofisticación oriental.",
        precio: "Q 1,459.00",
        imagen: "3.png"
      },
      {
        nombre: "Spicebomb",
        marca: "Viktor & Rolf",
        tipo: "Orientales",
        descripcion: "Una explosión de especias: chili, azafrán y pimienta, con una base amaderada y dulce de vainilla y cuero.",
        precio: "Q 1,299.00",
        imagen: "4.png"
      },
      {
        nombre: "Polo Blue",
        marca: "Ralph Lauren",
        tipo: "Frutales",
        descripcion: "Aromas frescos de melón y pepino con notas acuáticas y amaderadas. Perfecta para el día a día y un aroma limpio.",
        precio: "Q 750.00",
        imagen: "5.png"
      },
      {
        nombre: "212 Heroes",
        marca: "Carolina Herrera",
        tipo: "Frutales",
        descripcion: "Moderno y vibrante. Combina el acorde de 'pera jengibre' con un fondo amaderado y toques de cuero.",
        precio: "Q 1,229.00",
        imagen: "6.png"
      },
       {
        nombre: "Azzaro Wanted",
        marca: "Azzaro",
        tipo: "Críticos",
        descripcion: "Fragancia que combina frescura cítrica intensa con especias, para el hombre atrevido y libre.  Notas de limón y vetiver.",
        precio: "Q 1,179.00",
        imagen: "7.png"
      },
      {
        nombre: "Acqua di Gio",
        marca: "Giorgio Armani",
        tipo: "Críticos",
        descripcion: "Un perfume icónico que evoca el Mediterráneo. Notas de bergamota, limón y un corazón marino y floral.",
        precio: "Q 875.00",
        imagen: "8.png"
      },
       {
        nombre: "Armaf Hunter",
        marca: "Armaf",
        tipo: "Florales",
        descripcion: "Un aroma con cuerpo, donde destacan las notas florales blancas (tuberosa, jazmín) suavizadas por el musgo y cedro. Un 'floral' moderno y masculino.",
        precio: "Q 349.00",
        imagen: "9.png"
      },
      {
        nombre: "Dior Sauvage (EDT)",
        marca: "Dior",
        tipo: "Florales",
        descripcion: "Una composición fresca, cruda y noble. Destaca la bergamota, con toques de lavanda y geranio sobre una base amaderada de Ambroxan.",
        precio: "Q 1,500.00",
        imagen: "10.png"
      },
    ],
    mujer: [
      {
        nombre: "Alien",
        marca: "Thierry Mugler",
        tipo: "Amaderados",
        descripcion: "Misterioso y poderoso, con un corazón de jazmín blanco sobre un fondo intensamente amaderado de cachemira y ámbar.",
        precio: "Q 1,100.00",
        imagen: "01.png"
      },
      {
        nombre: "Olympèa Onyx",
        marca: "Paco Rabanne",
        tipo: "Amaderados",
        descripcion: "Fusión de vainilla salada y notas amaderadas de sándalo y madera de cachemira. Un contraste dulce y potente.",
        precio: "Q 890.00",
        imagen: "02.png"
      },
      {
        nombre: "La Vie Est Belle",
        marca: "Lancôme",
        tipo: "Orientales",
        descripcion: "Un aroma dulce y cálido. Combina iris, pachulí y una sobredosis de vainilla y praliné para un efecto oriental gourmand.",
        precio: "Q 1,250.00",
        imagen: "03.png"
      },
      {
        nombre: "Black Opium",
        marca: "Yves Saint Laurent",
        tipo: "Orientales",
        descripcion: "Un café floral adictivo. El toque oriental lo da la vainilla y el café, creando una fragancia sensual y nocturna.",
        precio: "Q 1,350.00",
        imagen: "04.png"
      },
      {
        nombre: "Daisy Dream",
        marca: "Marc Jacobs",
        tipo: "Frutales",
        descripcion: "Ligero y etéreo, mezcla notas de mora, pomelo y pera con un corazón floral y un secado suave de maderas blancas.",
        precio: "Q 980.00",
        imagen: "05.png"
      },
      {
        nombre: "Viva La Juicy",
        marca: "Juicy Couture",
        tipo: "Frutales",
        descripcion: "Un aroma juguetón con toques de bayas silvestres, mandarina y un fondo dulce de caramelo y vainilla.",
        precio: "Q 650.00",
        imagen: "06.png"
      },
      {
        nombre: "Bright Crystal Absolu",
        marca: "Versace",
        tipo: "Críticos",
        descripcion: "Aroma chispeante con yuzu y granada, que evoluciona a un corazón floral y un fondo de almizcle.",
        precio: "Q 985.00",
        imagen: "07.png"
      },
      {
        nombre: "CK ONE",
        marca: "Calvin Klein",
        tipo: "Críticos",
        descripcion: "Unisex y refrescante. Un cóctel de bergamota, limón y té verde. El arquetipo de la fragancia cítrica y limpia.",
        precio: "Q 550.00",
        imagen: "08.png"
      },
       {
        nombre: "Gucci Bloom",
        marca: "Gucci",
        tipo: "Florales",
        descripcion: "Un bouquet floral blanco intensamente natural. Notas de nardo, jazmín y madreselva de Rangoon. Muy potente y femenino.",
        precio: "Q 1,400.00",
        imagen: "09.png"
      },
      {
        nombre: "J'adore",
        marca: "Dior",
        tipo: "Florales",
        descripcion: "Un ícono de la feminidad. Concentra las flores más nobles: ylang-ylang, rosa de Damasco y jazmín sambac.",
        precio: "Q 1,600.00",
        imagen: "010.png"
      },
    ],
  };

// ====================================================================
// 2. COMPONENTES Y LÓGICA DE RENDERING (En lugar de React)
// ====================================================================

const appContent = document.getElementById('app-content');

/**
 * Genera el HTML de una tarjeta de fragancia.
 * @param {object} fragancia - Objeto con datos de la fragancia.
 * @returns {string} HTML de la tarjeta.
 */
function FraganciaCard(fragancia) {
    // La clase 'fragancia-card-container' contendrá el evento de clic
    return `
        <div class="fragancia-card-container" data-flipped="false">
            <div class="fragancia-card-inner">
                <div class="card-front">
                    <img src="${fragancia.imagen}" alt="${fragancia.nombre}" />
                    <h3>${fragancia.nombre}</h3>
                    <p>Marca: ${fragancia.marca}</p>
                    <p style="font-weight: bold; color: var(--color-secundario);">${fragancia.precio}</p>
                    <small>(Haz clic para descripción)</small>
                </div>
                <div class="card-back">
                    <h4>Descripción</h4>
                    <p>${fragancia.descripcion}</p>
                    <p style="font-weight: bold;">Tipo: ${fragancia.tipo}</p>
                    <small>(Haz clic para volver)</small>
                </div>
            </div>
        </div>
    `;
}

/**
 * Renderiza la sección de formulario de clientes.
 * @param {string} mensajeInicial - Mensaje a mostrar al cargar.
 * @returns {string} HTML del formulario.
 */
function FormularioCliente(mensajeInicial = '') {
    return `
        <div class="formulario-cliente">
            <h2 style="color: var(--color-primario);">Ingreso de Información de Clientes</h2>
            <p>Suscríbete para recibir noticias y ofertas exclusivas.</p>
            
            ${mensajeInicial ? `<p id="form-message" style="color: green; font-weight: bold;">${mensajeInicial}</p>` : `<p id="form-message"></p>`}

            <form id="cliente-form">
                <input type="text" name="nombre" placeholder="Nombre" required />
                <input type="email" name="email" placeholder="Correo Electrónico" required />
                <select name="interes" required>
                    <option value="">Selecciona tu interés principal</option>
                    <option value="Amaderadas">Amaderadas</option>
                    <option value="Orientales">Orientales</option>
                    <option value="Florales">Florales</option>
                    <option value="Frutales">Frutales</option>
                    <option value="Críticos">Críticos</option>
                </select>
                <button type="submit">Suscribirse</button>
            </form>
        </div>
    `;
}

/**
 * Renderiza la página de Inicio (#home).
 */
function renderHome() {
    appContent.innerHTML = `
        <div class="seccion-pagina" style="max-width: 800px; margin: 0 auto; text-align: left;">
            <h2 style="color: var(--color-secundario); text-align: center;">Empresa "Aroma diferente"</h2>
            <h3 style="color: var(--color-acento); text-align: center;">Nuestra Historia</h3>
            <p style="line-height: 1.6;">
                En <strong>Aroma diferente</strong>, creemos que el aroma es la huella invisible de la personalidad. 
                Desde nuestra fundación, nos hemos dedicado a seleccionar y crear lociones y perfumes 
                que capturan esencias únicas para cada individuo, transformando el marketing en una 
                experiencia olfativa (Aromarketing) y desarrollando fragancias de marca exclusivas (Odotipos). 
                Nuestra pasión es ofrecer más que un perfume; ofrecemos una declaración.
            </p>
            
            <p style="line-height: 1.6;">
                Nuestra colección abarca desde los clásicos atemporales hasta las tendencias más vanguardistas, 
                asegurando que cada cliente encuentre su "aroma diferente". Explora nuestras categorías de 
                fragancias Amaderadas, Orientales, Florales, Frutales y Críticas para descubrir tu próxima firma olfativa.
            </p>

            <div style="text-align: center;">
                <img src="historia.jpg" alt="Historia de la empresa" style="width: 100%; max-width: 400px; margin: 20px 0; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);" />
            </div>
            
            ${FormularioCliente()}
        </div>
    `;
    attachFormHandler();
}

/**
 * Renderiza el HTML de un carrusel simple de un solo item.
 * @param {object[]} items - Array de fragancias para el carrusel.
 * @returns {string} HTML del carrusel.
 */
function Carrusel(items) {
    if (!items || items.length === 0) return '';
    
    // Usamos data-set para gestionar el estado de currentIndex en el DOM
    return `
        <div class="carrusel-container" id="carrusel-container" style="position: relative; max-width: 300px; margin: 20px auto; overflow: hidden;" data-index="0">
            <h3 style="color: var(--color-secundario);">PRODUCTO DESTACADO</h3>
            <div id="carrusel-slide">
                ${FraganciaCard(items[0])}
            </div>

            <button id="prev-slide" style="position: absolute; top: 50%; left: 0; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; padding: 10px; cursor: pointer;">&lt;</button>
            <button id="next-slide" style="position: absolute; top: 50%; right: 0; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; padding: 10px; cursor: pointer;">&gt;</button>
        </div>
    `;
}

/**
 * Renderiza la página de fragancias (Hombre o Mujer).
 * @param {string} genero - 'hombre' o 'mujer'.
 */
function renderFragancias(genero) {
    const data = fraganciasData[genero];
    const titulo = genero === 'hombre' ? 'Fragancias para Hombre' : 'Fragancias para Mujer';
    const categorias = [...new Set(data.map(f => f.tipo))];
    const carruselItems = data.filter(f => f.tipo === 'Orientales'); // Orientales como destacado
    
    let html = `
        <div class="seccion-pagina">
            <h2 style="color: var(--color-primario); text-align: center;">${titulo}</h2>
            
            ${Carrusel(carruselItems)}

            ${categorias.map((tipo) => `
                <section class="seccion-fragancia">
                    <h3 style="text-align: center;">${tipo.toUpperCase()}</h3>
                    <div class="fragancia-grid">
                        ${data
                            .filter(f => f.tipo === tipo)
                            .map(f => FraganciaCard(f))
                            .join('')
                        }
                    </div>
                </section>
            `).join('')}
            
            ${FormularioCliente()}
        </div>
    `;

    appContent.innerHTML = html;
    
    // Adjuntar handlers después de renderizar
    attachCardFlipHandlers();
    attachCarruselHandlers(carruselItems);
    attachFormHandler();
}

/**
 * Adjunta el manejador de eventos para voltear las tarjetas.
 */
function attachCardFlipHandlers() {
    document.querySelectorAll('.fragancia-card-container').forEach(card => {
        card.addEventListener('click', () => {
            const isFlipped = card.dataset.flipped === 'true';
            card.dataset.flipped = !isFlipped;
            card.classList.toggle('flipped');
        });
    });
}

/**
 * Adjunta el manejador del formulario.
 */
function attachFormHandler() {
    const form = document.getElementById('cliente-form');
    const messageElement = document.getElementById('form-message');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const nombre = formData.get('nombre');
            const interes = formData.get('interes');
            
            const mensaje = `¡Gracias, ${nombre}! Pronto recibirás información sobre fragancias ${interes}.`;
            messageElement.textContent = mensaje;

            // Simulación de limpieza y reset
            form.reset();
            setTimeout(() => {
                messageElement.textContent = '';
            }, 5000);
        });
    }
}

/**
 * Adjunta el manejador de eventos para el carrusel.
 */
function attachCarruselHandlers(items) {
    const carruselContainer = document.getElementById('carrusel-container');
    const prevButton = document.getElementById('prev-slide');
    const nextButton = document.getElementById('next-slide');
    const slideElement = document.getElementById('carrusel-slide');

    if (!carruselContainer || items.length === 0) return;

    const updateCarrusel = (newIndex) => {
        carruselContainer.dataset.index = newIndex;
        slideElement.innerHTML = FraganciaCard(items[newIndex]);
        // Re-adjuntar manejador de flip a la nueva tarjeta renderizada
        attachCardFlipHandlers(); 
    };

    prevButton.addEventListener('click', () => {
        let currentIndex = parseInt(carruselContainer.dataset.index);
        let newIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarrusel(newIndex);
    });

    nextButton.addEventListener('click', () => {
        let currentIndex = parseInt(carruselContainer.dataset.index);
        let newIndex = (currentIndex + 1) % items.length;
        updateCarrusel(newIndex);
    });
}

// ====================================================================
// 3. LÓGICA DE NAVEGACIÓN Y HAMBURGESA
// ====================================================================

/**
 * Función central que decide qué página renderizar basado en el hash de la URL.
 */
function handleRouting() {
    const hash = window.location.hash.slice(1); // Obtiene el hash sin el '#'

    // Lógica del Router simulada
    if (hash === 'hombre') {
        renderFragancias('hombre');
    } else if (hash === 'mujer') {
        renderFragancias('mujer');
    } else {
        renderHome();
    }
    closeMenu(); // Asegura que el menú se cierre al navegar
}

// Evento para escuchar cambios en el hash (simulación de navegación)
window.addEventListener('hashchange', handleRouting);
// Evento para cargar la página inicial al cargar el DOM
document.addEventListener('DOMContentLoaded', () => {
    // Si no hay hash, o el hash es #home, ir a home
    if (!window.location.hash || window.location.hash === '#home') {
        renderHome();
    } else {
        handleRouting();
    }
});

// Manejador del logo para volver a la Home
document.getElementById('logo-link').addEventListener('click', () => {
    window.location.hash = 'home';
});

// Lógica del Menú de Hamburguesa
const menuIcon = document.getElementById('menu-icon');
const navMenu = document.getElementById('nav-menu');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    navMenu.classList.toggle('open');
    overlay.classList.toggle('open');
}

function closeMenu() {
    navMenu.classList.remove('open');
    overlay.classList.remove('open');
}

menuIcon.addEventListener('click', toggleMenu);
overlay.addEventListener('click', closeMenu);
// Cierra el menú también al hacer clic en cualquier enlace interno
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});
// ==================== BASE DE DATOS DE CATEGORÍAS (CADA UNA CON SU PÁGINA) ====================
const SERVICIOS = [
  {
    id: "cortinas",
    etiqueta: "Cortinas",
    titulo: "Cortinas Tradicionales y Modernas",
    resumen:
      "Confección a medida en tules, blackout, lino y telas decorativas con caída elegante.",
    descripcionDetallada:
      "Diseñamos y confeccionamos cortinas personalizadas con sistemas de riel hotelero, wave (onda perfecta), ojales metálicos y pliegues clásicos. Trabajamos con telas importadas y nacionales que aportan elegancia, aislamiento térmico y control exacto de la luz natural en salas, comedores y dormitorios.",
    beneficios: [
      "Toma de medidas a domicilio",
      "Sistemas wave, riel y ojales",
      "Combinación tul + blackout",
      "Instalación y garantía incluida",
    ],
    imagen:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    ejemplos: [
      {
        titulo: "Sala Familiar en Barranco",
        detalle:
          "Proyecto de doble cortina: tul lino blanco translúcido combinado con paños blackout gris perla en sistema wave.",
        tipo: "Onda Perfecta",
        imagen:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      },
      {
        titulo: "Dormitorio Principal en Miraflores",
        detalle:
          "Confección de cortinas de techo a piso con ojales de acero cepillado para lograr oscuridad total y confort.",
        tipo: "Blackout + Tul",
        imagen:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "roller",
    etiqueta: "Roller",
    titulo: "Cortinas Roller Screen & Blackout",
    resumen:
      "Diseño minimalista ideal para oficinas y departamentos modernos con control solar.",
    descripcionDetallada:
      "Las cortinas Roller ofrecen una estética limpia y funcional. Contamos con sistemas Screen (filtran rayos UV sin perder la vista exterior), Blackout (bloqueo total de luz) y Roller Duo (alternancia entre franjas traslúcidas y opacas), en versión manual o motorizada.",
    beneficios: [
      "Protección UV para tus muebles",
      "Fácil limpieza y bajo mantenimiento",
      "Opciones Screen, Blackout y Duo",
      "Sistemas manuales o motorizados",
    ],
    imagen:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
    ejemplos: [
      {
        titulo: "Sala de Juntas Corporativa",
        detalle:
          "Instalación de 6 rollers Screen 5% en tono gris grafito para eliminar el reflejo en pantallas sin oscurecer el ambiente.",
        tipo: "Oficina Moderna",
        imagen:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80",
      },
      {
        titulo: "Departamento Loft en Surco",
        detalle:
          "Sistema Roller Duo en tonos beige arena instalado de muro a muro con cenefa decorativa de aluminio.",
        tipo: "Roller Duo",
        imagen:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "persianas",
    etiqueta: "Persianas",
    titulo: "Persianas Horizontales y Verticales",
    resumen:
      "Acabados en PVC, aluminio o madera para regular la entrada de luz con precisión.",
    descripcionDetallada:
      "Ideales para estudios, oficinas y dormitorios que buscan un toque clásico o ejecutivo. Permiten graduar la inclinación de las láminas para disfrutar de ventilación natural e iluminación controlada durante todo el día.",
    beneficios: [
      "Regulación precisa de luz y aire",
      "Modelos en madera, aluminio y PVC",
      "Alta resistencia a la humedad",
      "Perfectas para oficinas y consultorios",
    ],
    imagen:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
    ejemplos: [
      {
        titulo: "Estudio Privado en Chorrillos",
        detalle:
          "Persianas horizontales de madera natural nogal de 50mm que aportan calidez y elegancia ejecutiva.",
        tipo: "Madera Natural",
        imagen:
          "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80",
      },
      {
        titulo: "Clínica y Consultorio",
        detalle:
          "Persianas verticales en PVC lavable color blanco marfil, resistentes a la humedad y de fácil desinfección.",
        tipo: "PVC Vertical",
        imagen:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "stores",
    etiqueta: "Stores",
    titulo: "Stores Plegables a Medida",
    resumen:
      "Elegancia compacta que aporta calidez y sofisticación a ventanas medianas y estudios.",
    descripcionDetallada:
      "Los stores (estores romanos) se recogen formando pliegues horizontales perfectos. Son una excelente alternativa cuando se desea la calidez de una tela decorativa sin ocupar espacio lateral en la ventana.",
    beneficios: [
      "Pliegues uniformes y sofisticados",
      "No ocupan espacio lateral",
      "Telas lavables y desmontables",
      "Ideal para comedores y cocinas",
    ],
    imagen:
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1000&q=80",
    ejemplos: [
      {
        titulo: "Comedor Contemporáneo en San Borja",
        detalle:
          "Confección de 3 stores plegables en tela lino hueso con varillas ocultas para una caída uniforme.",
        tipo: "Lino Clásico",
        imagen:
          "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=80",
      },
      {
        titulo: "Cocina y Breakfast Bar",
        detalle:
          "Store en tela jacquard lavable que permite el ingreso de luz suave durante el día manteniendo la privacidad.",
        tipo: "A Medida",
        imagen:
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "forros",
    etiqueta: "Forro para Muebles",
    titulo: "Forros y Tapizado para Muebles",
    resumen:
      "Renueva y protege tus sofás, sillones y seccionales con telas resistentes y lavables.",
    descripcionDetallada:
      "Alarga la vida útil de tus muebles y cambia por completo el estilo de tu sala sin comprar un juego nuevo. Fabricamos forros ajustados con cierres ocultos, telas anti-rasguños para mascotas y opciones en terciopelo, chenille o microfibra.",
    beneficios: [
      "Telas antimanchas y lavables",
      "Opciones pet-friendly (mascotas)",
      "Ajuste exacto con cierres ocultos",
      "Amplia carta de colores elegantes",
    ],
    imagen:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
    ejemplos: [
      {
        titulo: "Sofá Seccional en L",
        detalle:
          "Confección completa de forro removible en tono vino elegante con tela antimanchas de fácil lavado.",
        tipo: "Seccional a Medida",
        imagen:
          "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=80",
      },
      {
        titulo: "Renovación de Sillones Vintage",
        detalle:
          "Juego de forros y cojines decorativos en lino azul índigo y gris claro para armonizar con las cortinas.",
        tipo: "Juego de Sala",
        imagen:
          "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "mantenimiento",
    etiqueta: "Servicio Técnico",
    titulo: "Instalaciones y Mantenimiento",
    resumen:
      "Instalación profesional, reparación de mecanismos, lavado y mantenimiento garantizado.",
    descripcionDetallada:
      "Nuestro equipo técnico se encarga de dejar cada sistema funcionando como el primer día: cambio de cadenas, frenos, soportes, motorización, desmontaje, lavado especializado a vapor y reinstalación puntual en tu domicilio u oficina.",
    beneficios: [
      "Cambio de repuestos y mecanismos",
      "Lavado profundo y desinfección",
      "Instalaciones en doble altura",
      "Soporte técnico garantizado",
    ],
    imagen:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80",
    ejemplos: [
      {
        titulo: "Mantenimiento Integral de Rollers",
        detalle:
          "Reemplazo de mecanismos desgastados, nivelación de tubos y limpieza profunda en un edificio de 4 pisos.",
        tipo: "Soporte Técnico",
        imagen:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
      },
      {
        titulo: "Instalación en Altura",
        detalle:
          "Montaje seguro de rieles hoteleros y cortinas de doble altura en una casa de playa con acabados invisibles.",
        tipo: "Instalación Segura",
        imagen:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
];

const NUMERO_WHATSAPP = "51999673956";

// ==================== INICIALIZACIÓN ====================
document.addEventListener("DOMContentLoaded", () => {
  renderCategoriasInicio();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
});

// ==================== RENDERIZAR TARJETAS EN INICIO ====================
function renderCategoriasInicio() {
  const grid = document.getElementById("servicesGrid");
  grid.innerHTML = SERVICIOS.map(
    (item) => `
    <article class="service-card">
      <img src="${item.imagen}" alt="${item.titulo}" />
      <div class="service-body">
        <span class="service-tag">${item.etiqueta}</span>
        <h3>${item.titulo}</h3>
        <p>${item.resumen}</p>
        <button type="button" class="btn-abrir-pagina" onclick="abrirPaginaCategoria('${item.id}')">
          Ver página y trabajos realizados →
        </button>
      </div>
    </article>
  `,
  ).join("");
}

// ==================== NAVEGACIÓN A PÁGINA DE CATEGORÍA ====================
function abrirPaginaCategoria(categoriaId) {
  const item = SERVICIOS.find((s) => s.id === categoriaId);
  if (!item) return;

  // Ocultar inicio y mostrar página de categoría
  document.getElementById("vista-inicio").classList.remove("active");
  document.getElementById("vista-categoria").classList.add("active");
  document.getElementById("navLinks").classList.remove("open");

  // Llenar datos de la categoría
  document.getElementById("catPageImg").src = item.imagen;
  document.getElementById("catPageTag").textContent = item.etiqueta;
  document.getElementById("catPageTitle").textContent = item.titulo;
  document.getElementById("catPageResumen").textContent = item.resumen;
  document.getElementById("catPageDesc").textContent =
    item.descripcionDetallada;

  // Beneficios
  document.getElementById("catPageBeneficios").innerHTML = item.beneficios
    .map((b) => `<li>✓ ${b}</li>`)
    .join("");

  // Navegación rápida entre páginas de categorías
  document.getElementById("catQuickNav").innerHTML = SERVICIOS.map(
    (cat) => `
    <button type="button" 
      class="cat-nav-pill ${cat.id === item.id ? "active" : ""}" 
      onclick="abrirPaginaCategoria('${cat.id}')">
      ${cat.etiqueta}
    </button>
  `,
  ).join("");

  // Servicios pasados realizados
  document.getElementById("catPageEjemplos").innerHTML = item.ejemplos
    .map(
      (ej) => `
    <article class="ejemplo-card">
      <img src="${ej.imagen}" alt="${ej.titulo}" />
      <div class="ejemplo-info">
        <span class="ejemplo-meta">${ej.tipo}</span>
        <h4>${ej.titulo}</h4>
        <p>${ej.detalle}</p>
      </div>
    </article>
  `,
    )
    .join("");

  // Enlace WhatsApp personalizado
  const mensaje = encodeURIComponent(
    `Hola AndréDecor, estuve viendo la página de ${item.titulo} y deseo solicitar una cotización.`,
  );
  document.getElementById("catPageWaBtn").href =
    `https://wa.me/${NUMERO_WHATSAPP}?text=${mensaje}`;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarInicio() {
  document.getElementById("vista-categoria").classList.remove("active");
  document.getElementById("vista-inicio").classList.add("active");
  document.getElementById("navLinks").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function irASeccion(sectionId) {
  mostrarInicio();
  setTimeout(() => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, 80);
}

// ==================== ENVÍO DE FORMULARIO A WHATSAPP ====================
function enviarWhatsApp(event) {
  event.preventDefault();
  const nombre = document.getElementById("waNombre").value.trim();
  const servicio = document.getElementById("waServicio").value;
  const mensaje = document.getElementById("waMensaje").value.trim();

  let texto = `Hola AndréDecor, mi nombre es ${nombre}. Estoy interesado(a) en: ${servicio}.`;
  if (mensaje) {
    texto += ` Detalles: ${mensaje}`;
  }

  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}

// ==================== ACORDEÓN DE PREGUNTAS FRECUENTES ====================
function toggleFaq(button) {
  const item = button.parentElement;
  const answer = item.querySelector(".faq-answer");
  const isOpen = item.classList.contains("open");

  // Cerrar las demás preguntas
  document.querySelectorAll(".faq-item").forEach((el) => {
    el.classList.remove("open");
    el.querySelector(".faq-answer").style.maxHeight = null;
  });

  // Abrir la seleccionada
  if (!isOpen) {
    item.classList.add("open");
    answer.style.maxHeight = answer.scrollHeight + "px";
  }
}

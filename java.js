// ====== MODAL Y DIALOGS ======
const serviceModal = document.getElementById('serviceModal');

// ====== CANVAS - GRÁFICO DE ESTADÍSTICAS ======
function drawSatisfactionChart() {
    const canvas = document.getElementById('satisfactionChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const data = [
        { label: 'Satisfechos', value: 78, color: '#22c55e' },
        { label: 'Neutrales', value: 15, color: '#f0a500' },
        { label: 'Insatisfechos', value: 7, color: '#ef4444' }
    ];

    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const chartWidth = width - (padding * 2);
    const chartHeight = height - (padding * 2);
    const barWidth = chartWidth / (data.length * 2);
    const maxValue = 100;

    // Limpiar canvas
    ctx.fillStyle = '#f9fafb';
    ctx.fillRect(0, 0, width, height);

    // Dibujar barras
    data.forEach((item, index) => {
        const x = padding + (index * (barWidth * 2)) + barWidth / 2;
        const barHeight = (item.value / maxValue) * chartHeight;
        const y = height - padding - barHeight;

        // Barra
        ctx.fillStyle = item.color;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Borde
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, barWidth, barHeight);

        // Texto valor
        ctx.fillStyle = '#333';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.value + '%', x + barWidth / 2, y - 10);

        // Texto label
        ctx.fillStyle = '#666';
        ctx.font = '14px Arial';
        ctx.fillText(item.label, x + barWidth / 2, height - padding + 25);
    });
}

// ====== OUTPUT ELEMENTO ====== 
function updateOutput() {
    const output = document.getElementById('resultado');
    if (output) {
        const currentTime = new Date().toLocaleTimeString();
        output.textContent = `Mensaje procesado a las ${currentTime}`;
        output.value = currentTime;
    }
}

// Mostrar detalles del servicio
function showServiceDetails(type) {
    const details = {
        empresas: {
            title: 'Limpieza Empresarial',
            description: '<p>Ofrecemos limpieza completa para oficinas, consultorios y locales comerciales con los máximos estándares de higiene y profesionalismo.</p><h4>Incluye:</h4><ul><li>Aspirado profundo de pisos y alfombras</li><li>Trapeado y desinfección de pisos</li><li>Limpieza de vidrios y espejos</li><li>Desinfección de áreas comunes</li><li>Retiro de residuos</li></ul><p><strong>Duración:</strong> 3-4 horas</p><p><strong>Precio base:</strong> $1,200 MXN</p>'
        },
        residencial: {
            title: 'Limpieza Residencial',
            description: '<p>Limpieza general y profunda adaptada a tus necesidades para casas y departamentos. Nos comprometemos a dejar tu hogar impecable.</p><h4>Opciones:</h4><ul><li>Limpieza General: mantenimiento regular</li><li>Limpieza Profunda: limpieza exhaustiva</li><li>Post-mudanza: preparación de espacios</li></ul><p><strong>Duración:</strong> 2-5 horas según el tamaño</p><p><strong>Precio base:</strong> $800 MXN</p>'
        },
        post: {
            title: 'Limpieza Post-Construcción',
            description: '<p>Servicio especializado para limpiar y desinfectar espacios después de trabajos de construcción o remodelación.</p><h4>Incluye:</h4><ul><li>Retiro de residuos y escombros</li><li>Aspirado industrial profundo</li><li>Limpieza de polvo en superficies</li><li>Desinfección completa</li><li>Limpieza de vidrios y acabados</li></ul><p><strong>Duración:</strong> Variable según el proyecto</p><p><strong>Precio:</strong> Cotización personalizada</p>'
        }
    };

    const service = details[type];
    if (!service) return;

    const content = serviceModal.querySelector('#serviceModalContent');
    content.innerHTML = `
        <h3>${service.title}</h3>
        ${service.description}
        <div style="margin-top: 24px;">
            <button class="btn btn-primary btn-full" onclick="scrollToContact()">
                <i class="fas fa-phone"></i> Solicitar Presupuesto
            </button>
        </div>
    `;
    serviceModal.showModal();
}

// Cerrar modal al hacer clic fuera
serviceModal.addEventListener('click', (e) => {
    if (e.target === serviceModal) {
        serviceModal.close();
    }
});

// ====== FORMULARIO DE CONTACTO ======
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', handleFormSubmit);

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
        nombre: formData.get('nombre'),
        email: formData.get('email'),
        telefono: formData.get('telefono'),
        servicio: formData.get('servicio'),
        mensaje: formData.get('mensaje')
    };

    // Validar datos
    if (!data.nombre || !data.email || !data.telefono || !data.mensaje) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }

    // Mostrar éxito
    showNotification('¡Solicitud enviada con éxito! Nos contactaremos pronto.', 'success');
    updateOutput();
    contactForm.reset();
}

// ====== NOTIFICACIONES ======
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ====== UTILIDADES ======
function scrollToContact() {
    serviceModal.close();
    document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
}

function openBooking() {
    scrollToContact();
}

// ====== MENU MÓVIL ======
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.querySelector('.main-nav');

mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    
    // Animar el botón
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans.forEach(span => span.classList.toggle('active'));
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans.forEach(span => span.classList.remove('active'));
    });
});

// ====== SMOOTH SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ====== EFECTO SCROLL HEADER ======
let lastScrollTop = 0;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.boxShadow = '0 4px 12px rgba(11, 90, 111, 0.2)';
    } else {
        header.style.boxShadow = '0 4px 16px rgba(11, 90, 111, 0.12)';
    }
    
    lastScrollTop = scrollTop;
});

// ====== ANIMACIÓN DE ELEMENTOS ======
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
}

document.addEventListener('DOMContentLoaded', observeElements);

// ====== CERRAR MODALES CON ESC ======
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        serviceModal.close();
    }
});

// Inicializar cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    drawSatisfactionChart();
    updateOutput();
});
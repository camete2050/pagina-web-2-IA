// Función para desplazarse a una sección
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Función para manejar el envío del formulario
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const messageDiv = document.getElementById('message');
    
    // Simular envío del formulario
    setTimeout(() => {
        messageDiv.textContent = '¡Mensaje enviado correctamente! Gracias por contactarme.';
        messageDiv.classList.remove('error');
        messageDiv.classList.add('success');
        form.reset();
        
        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            messageDiv.classList.remove('success');
        }, 5000);
    }, 500);
}

// Animación de barras de progreso cuando se entra en la sección
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.classList.contains('progress-bar')) {
                const currentWidth = entry.target.style.width;
                entry.target.style.width = '0%';
                
                setTimeout(() => {
                    entry.target.style.width = currentWidth;
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.progress-bar').forEach(bar => {
        observer.observe(bar);
    });
});

// Efecto hover en tarjetas de proyectos
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.3s ease-in-out';
        });
    });
});

// Agregar animación CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;
document.head.appendChild(style);

// Scroll activo en navegación
document.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#3498db';
        } else {
            link.style.color = 'white';
        }
    });
});

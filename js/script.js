// ========================================
// NAVEGAÇÃO - Scroll suave e menu mobile
// ========================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu mobile
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========================================
// SCROLL SUAVE PARA ÂNCORAS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// NAVBAR - Efeito ao scroll
// ========================================

const navbar = document.querySelector('.navbar');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    lastScrollY = window.scrollY;
    
    if (lastScrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 217, 255, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// ========================================
// ANIMAÇÃO DE ENTRADA - Intersection Observer
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.skill-card, .project-card, .contact-card, .info-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ========================================
// CONTADOR DE PROJETOS (opcional)
// ========================================

function countProjects() {
    const projectCards = document.querySelectorAll('.project-card');
    const projectCount = projectCards.length;
    console.log(`Total de projetos: ${projectCount}`);
    return projectCount;
}

// ========================================
// VALIDAÇÃO DE EMAIL (para futuro formulário)
// ========================================

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ========================================
// INICIALIZAÇÃO
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfólio carregado com sucesso!');
    countProjects();
    
    // Adicionar classe ao navbar ao carregar
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 217, 255, 0.1)';
    }
});

// ========================================
// EFEITO DE PARALLAX SUAVE (opcional)
// ========================================

window.addEventListener('scroll', () => {
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground && window.scrollY < window.innerHeight) {
        heroBackground.style.transform = `translateY(${window.scrollY * 0.5}px)`;
    }
});

// ========================================
// COPIAR EMAIL AO CLICAR (futuro)
// ========================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copiado para clipboard:', text);
    }).catch(err => {
        console.error('Erro ao copiar:', err);
    });
}

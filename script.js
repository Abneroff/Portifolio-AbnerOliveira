// Animações baseadas em scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar todos os elementos com classe fade-in
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Animar elementos do hero imediatamente ao carregar
window.addEventListener('load', () => {
    const heroElements = document.querySelectorAll('.hero .fade-in');
    heroElements.forEach(el => el.classList.add('visible'));

    // Animação da vinheta
    const vinheta = document.getElementById('vinheta');
    setTimeout(() => {
        vinheta.classList.add('hidden');
        setTimeout(() => {
            vinheta.style.display = 'none';
        }, 1000);
    }, 3000); // 3 segundos de vinheta
});

// Suavizar scroll para links de navegação
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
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

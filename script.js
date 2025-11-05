// Efeitos de animação para todas as páginas

document.addEventListener('DOMContentLoaded', function() {
    // 1. Efeito de fade-in ao carregar a página
    fadeInPage();
    
    // 2. Efeito de movimento com o cursor (parallax)
    setupParallaxEffects();
    
    // 3. Configura o IntersectionObserver para animações ao scroll
    setupScrollAnimations();
});

// Função para o efeito de fade-in ao carregar a página
function fadeInPage() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease-in-out';
    
    setTimeout(function() {
        document.body.style.opacity = '1';
    }, 100);
}

// Função para efeitos de parallax com movimento do cursor
function setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    if (parallaxElements.length > 0) {
        document.addEventListener('mousemove', function(e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.getAttribute('data-parallax-speed')) || 0.1;
                const xMove = x * speed * 100;
                const yMove = y * speed * 100;
                
                element.style.transform = `translate(${xMove}px, ${yMove}px)`;
            });
        });
    }
}

// Função para animações ao fazer scroll
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aparecer');
            }
        });
    }, { threshold: 0.1 });

    // Observa todos os elementos com a classe 'animar-scroll'
    document.querySelectorAll('.animar-scroll').forEach(element => {
        observer.observe(element);
    });
}

// Suaviza a transição entre páginas
document.querySelectorAll('a').forEach(link => {
    if (link.href && !link.href.startsWith('#')) {
        link.addEventListener('click', function(e) {
            // Não aplicar para links externos ou que abrem em nova aba
            if (!link.target && link.href.indexOf(window.location.host) !== -1) {
                e.preventDefault();
                document.body.style.opacity = '0';
                setTimeout(() => {
                    window.location.href = link.href;
                }, 500);
            }
        });
    }
});

// ====== EVENTO DO MENU HAMBURGUER ======
const menuBtn = document.querySelector('.menu-hamburguer');
const navMenu = document.querySelector('.dp-menu');

if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('ativo');
        menuBtn.classList.toggle('ativo'); // Adiciona/remove a classe ativo
    });
}
// ====== FIM DO EVENTO DO MENU HAMBURGUER ======
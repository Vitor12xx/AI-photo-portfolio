// filepath: /lucia-vega-portfolio/lucia-vega-portfolio/src/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for internal links
    const links = document.querySelectorAll('a[href^="#"]');
    for (const link of links) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Home page navbar transition to top
    const homeNav = document.querySelector('.home-nav');
    if (homeNav) {
        const navLinks = homeNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                if (window.location.pathname.endsWith('index.html')) {
                    e.preventDefault();

                    // Captura a posição atual da navbar
                    const rect = homeNav.getBoundingClientRect();
                    homeNav.style.position = 'fixed';
                    homeNav.style.top = rect.top + 'px';
                    homeNav.style.left = rect.left + 'px';
                    homeNav.style.transform = 'none';
                    homeNav.style.margin = '0';
                    homeNav.style.zIndex = '100';

                    // Força o repaint para garantir que o browser reconheça a posição inicial
                    void homeNav.offsetWidth;

                    // Aplica a transição e move para o topo central
                    homeNav.style.transition = 'all 0.7s cubic-bezier(.77,0,.18,1)';
                    homeNav.style.top = '32px';
                    homeNav.style.left = '50%';
                    homeNav.style.transform = 'translateX(-50%)';

                    setTimeout(() => {
                        window.location.href = link.getAttribute('href');
                    }, 700);
                }
            });
        });
    }

    // Fullscreen modal for images
    const modal = document.getElementById('img-modal');
    const modalImg = document.getElementById('modal-img');
    const closeBtn = document.querySelector('.close-modal');
    const galleryImgs = document.querySelectorAll('.gallery img, .gif-gallery img');

    galleryImgs.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            modal.classList.add('active');
            modalImg.src = img.src;
            modalImg.alt = img.alt;
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        modalImg.src = '';
        modalImg.alt = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            modalImg.src = '';
            modalImg.alt = '';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (modal.classList.contains('active') && (e.key === 'Escape' || e.key === 'Esc')) {
            modal.classList.remove('active');
            modalImg.src = '';
            modalImg.alt = '';
        }
    });
});
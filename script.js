document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const rocket = document.getElementById('rocket');
    const countdownEl = document.getElementById('countdown');
    const main = document.getElementById('main-content');

    if (!preloader || !rocket || !countdownEl || !main) {
        console.error("Preloader elements not found. Skipping intro.");
        if (preloader) preloader.style.display = 'none';
        if (main) {
            main.style.opacity = '1';
            main.style.pointerEvents = 'auto';
        }
        document.body.classList.remove('no-scroll');
        initializeRestOfSite();
        return;
    }
    document.body.classList.add('no-scroll');

    const tAfterAssemble = 900;
    const tHidePreloader = 600;

    function setCountdown(text) {
        if (countdownEl) countdownEl.textContent = text;
    }

    setTimeout(() => {
        rocket.classList.add('assembling');
        setTimeout(() => {
            rocket.classList.remove('assembling');
            rocket.classList.add('assembled');
            setCountdown('Systems nominal — ready for launch');
            
            setTimeout(() => {
                setCountdown('Launching in 3');
                setTimeout(() => setCountdown('Launching in 2'), 600);
                setTimeout(() => setCountdown('Launching in 1'), 1200);
                setTimeout(() => {
                    rocket.classList.add('launching');
                    setCountdown('Liftoff!');
                    setTimeout(() => {
                        preloader.classList.add('hidden');
                        main.style.opacity = '1';
                        main.style.pointerEvents = 'auto';
                        document.body.classList.remove('no-scroll');
                        setTimeout(() => {
                            if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader);
                        }, tHidePreloader);
                    }, 900);
                }, 1600);
            }, tAfterAssemble);

        }, 500);
        
        setTimeout(() => {
            const fins = rocket.querySelectorAll('.rocket-fin');
            fins.forEach((f, i) => {
                f.style.transitionDelay = `${i * 80}ms`;
            });
        }, 300);
    }, 200);

    initializeRestOfSite();

    setTimeout(() => {
        if (document.getElementById('preloader')) {
            const currentPreloader = document.getElementById('preloader');
            if (!currentPreloader.classList.contains('hidden')) {
                 currentPreloader.classList.add('hidden');
                 main.style.opacity = '1';
                 main.style.pointerEvents = 'auto';
                 document.body.classList.remove('no-scroll');
                 setTimeout(() => {
                     if (currentPreloader && currentPreloader.parentNode) currentPreloader.parentNode.removeChild(currentPreloader);
                 }, 600);
            }
        }
    }, 7000);
});

function initializeRestOfSite() {
    const animatedElements = document.querySelectorAll('.animate');
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    animatedElements.forEach(el => animationObserver.observe(el));

    const sections = document.querySelectorAll('.section');
    const navButtons = document.querySelectorAll('.nav-button');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navButtons.forEach(button => {
                    button.classList.remove('active');
                    if (button.getAttribute('href') === `#${entry.target.id}`) {
                        button.classList.add('active');
                    }
                });
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.5 });
    sections.forEach(section => navObserver.observe(section));

    const track = document.querySelector('.carousel-track');
    if (track) {
        const cards = Array.from(track.children);
        if (cards.length > 0) {
            cards.forEach(card => track.appendChild(card.cloneNode(true)));
            let currentIndex = 0;
            setInterval(() => {
                const cardWidth = cards[0].getBoundingClientRect().width;
                if (!cardWidth) return;
                currentIndex++;
                track.style.transition = 'transform 0.5s ease-in-out';
                track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
                if (currentIndex >= cards.length) {
                    setTimeout(() => {
                        track.style.transition = 'none';
                        currentIndex = 0;
                        track.style.transform = 'translateX(0)';
                    }, 500);
                }
            }, 3000);
        }
    }
}
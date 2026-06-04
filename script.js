/* ==========================================================================
   LÓGICA INTERACTIVA - ANIVERSARIO 2 MESES (HENRY & JUANITA)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 0. CONFIGURACIÓN DE FECHA Y AJUSTE DE MÚSICA
    // ==========================================================================
    // FECHA DE INICIO: 4 de Abril de 2026 (cada 04 es su aniversario)
    const START_DATE = new Date('2026-04-04T00:00:00');

    // Elementos de audio
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    const openBtn = document.getElementById('open-btn');

    // Intentar reproducir música al hacer click en el botón de bienvenida
    if (openBtn && bgMusic) {
        openBtn.addEventListener('click', () => {
            // Un retraso mínimo para permitir que el scroll comience antes de iniciar la música
            setTimeout(() => {
                playMusic();
            }, 300);
        });
    }

    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', toggleMusic);
    }

    function playMusic() {
        bgMusic.play()
            .then(() => {
                musicBtn.classList.add('playing');
                musicBtn.querySelector('i').className = 'fas fa-pause';
            })
            .catch(err => {
                console.log("Autoplay bloqueado por el navegador. Se necesita interacción directa.", err);
            });
    }

    function toggleMusic() {
        if (bgMusic.paused) {
            bgMusic.play();
            musicBtn.classList.add('playing');
            musicBtn.querySelector('i').className = 'fas fa-pause';
        } else {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
            musicBtn.querySelector('i').className = 'fas fa-music';
        }
    }


    // ==========================================================================
    // 1. RELOJ DE ANIVERSARIO (CONTADOR DINÁMICO)
    // ==========================================================================
    const monthsEl = document.getElementById('months');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        const now = new Date();
        
        // Si por alguna razón la fecha actual es anterior a la fecha de inicio
        if (now < START_DATE) {
            return;
        }

        // 1. Calcular Meses exactos transcurridos
        let elapsedYears = now.getFullYear() - START_DATE.getFullYear();
        let elapsedMonths = now.getMonth() - START_DATE.getMonth() + (elapsedYears * 12);
        
        let tempDate = new Date(START_DATE);
        tempDate.setMonth(tempDate.getMonth() + elapsedMonths);
        
        // Si al sumar los meses nos pasamos del día actual, retrocedemos un mes
        if (tempDate > now) {
            elapsedMonths--;
            tempDate = new Date(START_DATE);
            tempDate.setMonth(tempDate.getMonth() + elapsedMonths);
        }
        
        // 2. Calcular los Días transcurridos desde el último mes cumplido
        const msDiff = now.getTime() - tempDate.getTime();
        
        const elapsedDays = Math.floor(msDiff / (1000 * 60 * 60 * 24));
        const elapsedHours = Math.floor((msDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const elapsedMinutes = Math.floor((msDiff % (1000 * 60 * 60)) / (1000 * 60));
        const elapsedSeconds = Math.floor((msDiff % (1000 * 60)) / 1000);

        // Actualizar el DOM
        if (monthsEl) monthsEl.textContent = String(elapsedMonths).padStart(2, '0');
        if (daysEl) daysEl.textContent = String(elapsedDays).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(elapsedHours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(elapsedMinutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(elapsedSeconds).padStart(2, '0');
    }

    // Ejecutar inmediatamente y luego cada segundo
    updateCountdown();
    setInterval(updateCountdown, 1000);


    // ==========================================================================
    // 2. SISTEMA DE PARTÍCULAS CANVASES (CORAZONES Y DESTELLOS)
    // ==========================================================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');

    let particles = [];
    const maxParticles = 65;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Clase para representar un corazón flotante
    class HeartParticle {
        constructor(x, y, size, speedX, speedY, isBurst = false) {
            this.x = x || Math.random() * canvas.width;
            this.y = y || canvas.height + 20;
            this.size = size || Math.random() * 15 + 8;
            this.speedX = speedX || (Math.random() - 0.5) * 0.8;
            this.speedY = speedY || -(Math.random() * 0.8 + 0.5);
            this.opacity = Math.random() * 0.6 + 0.3;
            this.wobble = Math.random() * 100;
            this.wobbleSpeed = Math.random() * 0.02 + 0.01;
            this.color = Math.random() > 0.5 ? 'rgba(217, 4, 41,' : 'rgba(255, 204, 213,'; // Rojo o rosa
            this.isBurst = isBurst;
            this.life = isBurst ? Math.random() * 60 + 60 : null; // Si es explosión, tiene vida limitada
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.wobble) * 0.3;
            this.wobble += this.wobbleSpeed;

            if (this.isBurst) {
                this.life--;
                this.opacity = Math.max(0, this.life / 100);
            } else {
                // Desvanecer cuando llega arriba
                if (this.y < 50) {
                    this.opacity -= 0.005;
                }
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color + this.opacity + ')';
            
            // Dibujar un corazón usando curvas bezier
            ctx.beginPath();
            const x = this.x;
            const y = this.y;
            const size = this.size;
            
            ctx.moveTo(x, y + size / 4);
            ctx.quadraticCurveTo(x, y, x + size / 2, y);
            ctx.quadraticCurveTo(x + size, y, x + size, y + size / 3);
            ctx.quadraticCurveTo(x + size, y + size * 0.6, x + size / 2, y + size);
            ctx.quadraticCurveTo(x, y + size * 0.6, x, y + size / 3);
            ctx.quadraticCurveTo(x, y, x, y + size / 4);
            ctx.closePath();
            ctx.fill();
            
            ctx.restore();
        }
    }

    // Clase para representar un destello brillante dorado
    class SparkleParticle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = -(Math.random() * 0.4 + 0.1);
            this.opacity = Math.random() * 0.5 + 0.2;
            this.fadeSpeed = Math.random() * 0.004 + 0.002;
            this.grow = Math.random() > 0.5;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;

            if (this.grow) {
                this.opacity += this.fadeSpeed;
                if (this.opacity >= 0.8) this.grow = false;
            } else {
                this.opacity -= this.fadeSpeed;
                if (this.opacity <= 0.1) this.grow = true;
            }

            // Reposicionar si sale de pantalla
            if (this.y < -10) {
                this.y = canvas.height + 10;
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`; // Oro brillante
            ctx.shadowBlur = 8;
            ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }
    }

    // Inicializar partículas base
    function initParticles() {
        for (let i = 0; i < maxParticles / 2; i++) {
            particles.push(new HeartParticle(null, Math.random() * canvas.height));
            particles.push(new SparkleParticle());
        }
    }
    initParticles();

    // Loop de animación
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Añadir nuevos corazones flotantes de fondo progresivamente si no hay suficientes
        const regularHearts = particles.filter(p => p instanceof HeartParticle && !p.isBurst);
        if (regularHearts.length < maxParticles / 2 && Math.random() < 0.03) {
            particles.push(new HeartParticle());
        }

        particles.forEach((particle, index) => {
            particle.update();
            particle.draw();

            // Eliminar partículas que salieron o terminaron su vida
            if (particle instanceof HeartParticle) {
                if (particle.isBurst && particle.life <= 0) {
                    particles.splice(index, 1);
                } else if (!particle.isBurst && (particle.y < -30 || particle.opacity <= 0)) {
                    particles.splice(index, 1);
                }
            }
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // Crear explosión de corazones al hacer click en cualquier parte
    window.addEventListener('click', (e) => {
        // Ignorar si hace click en botones o elementos interactivos específicos para no interferir
        if (e.target.closest('button') || e.target.closest('a') || e.target.closest('.envelope') || e.target.closest('.timeline-content')) {
            return;
        }
        createHeartBurst(e.clientX, e.clientY);
    });

    function createHeartBurst(x, y, count = 12) {
        for (let i = 0; i < count; i++) {
            const size = Math.random() * 12 + 6;
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 3 + 1.5;
            const speedX = Math.cos(angle) * velocity;
            const speedY = Math.sin(angle) * velocity - 1; // Leve sesgo hacia arriba
            
            particles.push(new HeartParticle(x, y, size, speedX, speedY, true));
        }
    }


    // ==========================================================================
    // 3. CARRUSEL AUTOMÁTICO CON ZOOM SUAVE (GALERÍA)
    // ==========================================================================
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('next-btn');
    const prevButton = document.getElementById('prev-btn');
    const dotsNav = document.getElementById('carousel-nav');
    const dots = Array.from(dotsNav.children);

    let currentSlideIndex = 0;
    let carouselInterval;

    function updateCarousel(targetIndex) {
        // Asegurar límites circulares
        if (targetIndex >= slides.length) targetIndex = 0;
        if (targetIndex < 0) targetIndex = slides.length - 1;

        // Quitar clase activa del actual y poner al nuevo
        slides[currentSlideIndex].classList.remove('active');
        dots[currentSlideIndex].classList.remove('active');

        slides[targetIndex].classList.add('active');
        dots[targetIndex].classList.add('active');

        currentSlideIndex = targetIndex;
    }

    // Configurar controladores de clicks
    nextButton.addEventListener('click', () => {
        updateCarousel(currentSlideIndex + 1);
        resetAutoplay();
    });

    prevButton.addEventListener('click', () => {
        updateCarousel(currentSlideIndex - 1);
        resetAutoplay();
    });

    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('button');
        if (!targetDot) return;

        const targetIndex = dots.indexOf(targetDot);
        updateCarousel(targetIndex);
        resetAutoplay();
    });

    // Autoplay
    function startAutoplay() {
        carouselInterval = setInterval(() => {
            updateCarousel(currentSlideIndex + 1);
        }, 4500);
    }

    function resetAutoplay() {
        clearInterval(carouselInterval);
        startAutoplay();
    }

    startAutoplay();

    // Pausar autoplay al pasar el mouse por encima
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    carouselContainer.addEventListener('mouseleave', startAutoplay);

    // Desplazamiento táctil (Swipe) para dispositivos móviles
    let touchStartX = 0;
    let touchEndX = 0;

    carouselContainer.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselContainer.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50; // Mínima distancia para considerar un swipe
        if (touchStartX - touchEndX > swipeThreshold) {
            // Swipe Izquierda -> Siguiente foto
            updateCarousel(currentSlideIndex + 1);
            resetAutoplay();
        } else if (touchEndX - touchStartX > swipeThreshold) {
            // Swipe Derecha -> Anterior foto
            updateCarousel(currentSlideIndex - 1);
            resetAutoplay();
        }
    }


    // ==========================================================================
    // 4. CARTA DE AMOR INTERACTIVA (3D ENVELOPE)
    // ==========================================================================
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('envelope-letter');
    const seal = document.getElementById('envelope-seal');
    const closeLetterBtn = document.getElementById('close-letter-btn');
    
    // Crear el overlay dinámicamente si no existe
    let overlay = document.querySelector('.letter-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'letter-overlay';
        document.body.appendChild(overlay);
    }

    // 1. Click en sobre o sello lo abre y expande automáticamente la carta
    envelope.addEventListener('click', (e) => {
        // Si se hace click en cerrar la carta, no re-abrir
        if (e.target.closest('#close-letter-btn')) return;

        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');
            // Explosión de corazones en el sello
            if (seal) {
                const rect = seal.getBoundingClientRect();
                createHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
            }
            // EXPANDIR AUTOMÁTICAMENTE después de que el papel se deslice hacia arriba
            setTimeout(() => {
                expandLetter();
            }, 900);
        } else {
            // Si ya está abierto, cualquier click en el sobre lo expande
            expandLetter();
        }
    });

    // 2. Click en la carta abierta para expandirla directamente (seguridad)
    letter.addEventListener('click', (e) => {
        if (envelope.classList.contains('open') && !letter.classList.contains('expanded')) {
            e.stopPropagation(); // Evitar que lo procese el contenedor del sobre
            expandLetter();
        }
    });

    function expandLetter() {
        // Mover el papel al body para escapar del contexto de apilamiento (z-index) del sobre y evitar el blur
        document.body.appendChild(letter);
        
        // Pequeño retardo para asegurar que el navegador procese el cambio de nodo antes de animar
        setTimeout(() => {
            letter.classList.add('expanded');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Evitar scroll de fondo
        }, 20);
    }

    // 3. Cerrar la carta y volver al sobre CERRADO (reseteo animado)
    function closeLetter(e) {
        if (e) e.stopPropagation();
        
        letter.classList.remove('expanded');
        overlay.classList.remove('active');
        document.body.style.overflow = ''; // Devolver scroll
        
        // Esperar a que terminen las transiciones de salida (400ms) antes de reinsertar en el sobre
        setTimeout(() => {
            const pocket = envelope.querySelector('.envelope-pocket');
            envelope.insertBefore(letter, pocket);
            envelope.classList.remove('open');
        }, 400);
    }

    closeLetterBtn.addEventListener('click', closeLetter);
    overlay.addEventListener('click', closeLetter);


    // ==========================================================================
    // 5. ANIMACIONES AL HACER SCROLL (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
    const progressBar = document.getElementById('scroll-progress-bar');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Dejar de observar una vez revelado para mejorar rendimiento
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12, // Se activa cuando el 12% del elemento es visible
        rootMargin: '0px 0px -40px 0px' // Margen inferior para retrasar un poco la aparición
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Barra de progreso de lectura
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    });


    // ==========================================================================
    // 6. DISPARADOR DE LLUVIA DE CORAZONES (MENSAJE FINAL)
    // ==========================================================================
    const rainBtn = document.getElementById('rain-trigger-btn');
    const finalSection = document.getElementById('final');

    if (rainBtn) {
        rainBtn.addEventListener('click', (e) => {
            const rect = rainBtn.getBoundingClientRect();
            createHeartBurst(rect.left + rect.width / 2, rect.top, 25);
            triggerMassiveHeartRain();
        });
    }

    // Lluvia masiva de corazones al scrollear a la sección final (una sola vez)
    let finalReached = false;
    window.addEventListener('scroll', () => {
        if (!finalReached && finalSection) {
            const rect = finalSection.getBoundingClientRect();
            // Si el tope de la sección final entra en la vista
            if (rect.top < window.innerHeight - 100) {
                finalReached = true;
                triggerMassiveHeartRain();
            }
        }
    });

    function triggerMassiveHeartRain() {
        // Generar ráfagas de corazones en los bordes de la pantalla durante 2.5 segundos
        const duration = 2500;
        const intervalTime = 120;
        const totalSteps = duration / intervalTime;
        let step = 0;

        const interval = setInterval(() => {
            // Explosión de corazones en coordenadas x aleatorias cerca de la parte superior
            const randomX1 = Math.random() * (canvas.width * 0.4);
            const randomX2 = canvas.width - (Math.random() * (canvas.width * 0.4));
            
            // Simular caída o flotación desde arriba/abajo
            createHeartBurst(randomX1, canvas.height * 0.2, 5);
            createHeartBurst(randomX2, canvas.height * 0.2, 5);
            
            step++;
            if (step >= totalSteps) {
                clearInterval(interval);
            }
        }, intervalTime);
    }
});

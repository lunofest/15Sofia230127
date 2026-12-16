document.addEventListener('DOMContentLoaded', () => {
    document.body.style.overflow = 'auto';

    // 0. BACKGROUND MUSIC
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');

    const syncMusicUI = () => {
        if (!musicBtn || !bgMusic) return;
        musicBtn.classList.toggle('playing', !bgMusic.paused);
    };

    const playMusic = () => {
        if (!bgMusic) return;
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.then(syncMusicUI).catch(() => {
                if (musicBtn) musicBtn.classList.remove('playing');
            });
        } else {
            syncMusicUI();
        }
    };

    if (bgMusic && musicBtn) {
        bgMusic.addEventListener('play', syncMusicUI);
        bgMusic.addEventListener('pause', syncMusicUI);
        musicBtn.addEventListener('click', () => {
            if (bgMusic.paused) {
                playMusic();
            } else {
                bgMusic.pause();
            }
        });
    }

    // 1. INTRO / ENVELOPE
    const introOverlay = document.getElementById('intro-overlay');
    const openEnvelope = document.getElementById('open-envelope');

    if (introOverlay && openEnvelope) {
        document.body.style.overflow = 'hidden';

        let introOpened = false;

        const openIntro = () => {
            if (introOpened) return;
            introOpened = true;

            playMusic();
            introOverlay.classList.add('opened');

            setTimeout(() => {
                introOverlay.classList.add('hidden');
                document.body.style.overflow = 'auto';
                if (musicBtn) musicBtn.style.display = 'flex';
            }, 1200);

            setTimeout(() => {
                introOverlay.style.display = 'none';
            }, 2400);
        };

        introOverlay.addEventListener('click', openIntro);
        openEnvelope.setAttribute('role', 'button');
        openEnvelope.setAttribute('tabindex', '0');
        openEnvelope.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openIntro();
            }
        });
    }

    // 2. HERO SLIDER
    const sliderImages = document.querySelectorAll('.hero-slider img');
    let currentSlideIndex = 0;

    if (sliderImages.length > 0) {
        setInterval(() => {
            const currentImage = sliderImages[currentSlideIndex];

            currentSlideIndex = (currentSlideIndex + 1) % sliderImages.length;
            const nextImage = sliderImages[currentSlideIndex];

            currentImage.classList.remove('active');
            currentImage.classList.add('prev');
            nextImage.classList.add('active');

            setTimeout(() => {
                currentImage.classList.remove('prev');
            }, 1000);
        }, 5000);
    }

    // 3. COUNTDOWN TIMER
    const weddingDate = new Date('2027-01-23T22:00:00').getTime();
    const daysEl = document.getElementById('days');
    const hsEl = document.getElementById('hs');
    const minEl = document.getElementById('min');
    const segEl = document.getElementById('seg');

    if (daysEl) {
        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = weddingDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.innerText = days.toString().padStart(2, '0');
            hsEl.innerText = hours.toString().padStart(2, '0');
            minEl.innerText = minutes.toString().padStart(2, '0');
            segEl.innerText = seconds.toString().padStart(2, '0');

            if (distance < 0) {
                clearInterval(countdownTimer);
                document.getElementById('countdown').innerHTML = "¡Es hoy!';";
            }
        };

        const countdownTimer = setInterval(updateCountdown, 1000);
        updateCountdown();
    }

    // 5. GALLERY LIGHTBOX
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = 'flex';
            modalImg.src = img.src;
        });
    });

    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 6. SCROLL ANIMATIONS (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section > *:not(lord-icon):not(.scroll-arrow):not(.icono-balanceo), .card, .event-card, .gallery-item').forEach(el => {
        observer.observe(el);
    });

    // 7. FORM HANDLING - WhatsApp Integration
    const rsvpForm = document.getElementById('rsvp-form');
    const btnWhatsapp = document.getElementById('btn-whatsapp');
    const WHATSAPP_NUMBER = '543815642026';

    if (btnWhatsapp && rsvpForm) {
        btnWhatsapp.addEventListener('click', () => {
            // Validar campos requeridos
            const nombre = document.getElementById('nombre').value.trim();
            const asistencia = document.getElementById('asistencia').value;
            
            if (!nombre) {
                alert('Por favor ingresá tu nombre y apellido');
                document.getElementById('nombre').focus();
                return;
            }
            
            // Obtener valores
            const menu = document.getElementById('menu').value;
            const mensaje = document.getElementById('mensaje').value.trim();
            
            // Construir mensaje
            let texto = `¡Hola! Soy ${nombre}. `;
            if (asistencia === 'si') {
                texto += `Confirmo mi asistencia a tu fiesta de quince.`;
            } else {
                texto += `Lamento informarte que no podré asistir a tu fiesta de quince.`;
            }
            
            if (menu !== 'ninguno') {
                texto += ` Menú especial: ${menu.charAt(0).toUpperCase() + menu.slice(1)}.`;
            }
            
            if (mensaje) {
                texto += ` Mensaje: ${mensaje}`;
            }
            
            // Abrir WhatsApp
            const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(texto)}`;
            window.open(url, '_blank');
            
            // Limpiar formulario
            rsvpForm.reset();
        });
    }
});

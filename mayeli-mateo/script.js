// Configuración de estrellas animadas
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Star {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 2 + 0.8;
        this.alpha = Math.random() * 0.6 + 0.2;
        this.twinkleSpeed = 0.02 + Math.random() * 0.03;
        this.direction = Math.random() > 0.5 ? 1 : -1;
        this.originalAlpha = this.alpha;
    }
    
    update() {
        this.alpha += this.twinkleSpeed * this.direction;
        if (this.alpha > 0.8) {
            this.alpha = 0.8;
            this.direction = -1;
        } else if (this.alpha < 0.15) {
            this.alpha = 0.15;
            this.direction = 1;
        }
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 255, ${this.alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#ff88dd';
        ctx.fill();
    }
}

function initStars(count = 180) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push(new Star());
    }
}
initStars();

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animateStars);
}
animateStars();

// Corazones flotantes
const heartsContainer = document.getElementById('floatingHearts');

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.innerHTML = ['❤️', '💜', '🌸', '✨', '💖'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (12 + Math.random() * 22) + 'px';
    heart.style.animationDuration = (4 + Math.random() * 5) + 's';
    heart.style.opacity = 0.6 + Math.random() * 0.4;
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 600);

// Contador de días (basado en fecha de inicio o fijo a 68)
document.addEventListener('DOMContentLoaded', () => {
    const daysSpan = document.getElementById('daysCount');
    // Fecha de inicio: cambia si quieres que calcule desde una fecha real (ej. 20 de febrero)
    const startDate = new Date(2025, 1, 20); // 20 febrero 2025 (ajústalo a tu caso)
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    // Mostrar 68 si aún no alcanza o si prefieres mantener el poema
    if (diffDays >= 68 && diffDays < 200) {
        daysSpan.innerText = diffDays;
    } else {
        daysSpan.innerText = '68';
    }
    
    // Slider de frases
    let slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
    
    // Música: se activa al primer clic global
    const audio = document.getElementById('bgMusic');
    document.body.addEventListener('click', () => {
        if (audio && audio.paused) {
            audio.volume = 0.25;
            audio.play().catch(e => console.log("Para reproducir la música, toca en cualquier lado"));
        }
    }, { once: true });
    
    // Botón de agradecimiento con explosión de corazones
    const thanksBtn = document.getElementById('thankYouButton');
    if (thanksBtn) {
        thanksBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Lluvia especial de corazones
            for (let i = 0; i < 50; i++) {
                setTimeout(() => createHeart(), i * 60);
            }
            // Alerta romántica sutil
            const msg = document.createElement('div');
            msg.textContent = '💖 Gracias por ser mi lugar favorito, Mayeli 💖';
            msg.style.position = 'fixed';
            msg.style.bottom = '20%';
            msg.style.left = '50%';
            msg.style.transform = 'translateX(-50%)';
            msg.style.backgroundColor = 'rgba(0,0,0,0.8)';
            msg.style.backdropFilter = 'blur(10px)';
            msg.style.color = '#ffb7e6';
            msg.style.padding = '1rem 2rem';
            msg.style.borderRadius = '60px';
            msg.style.zIndex = '1000';
            msg.style.fontWeight = 'bold';
            msg.style.border = '1px solid #ff66cc';
            document.body.appendChild(msg);
            setTimeout(() => msg.remove(), 3500);
        });
    }
    
    // Scroll suave del hint
    const scrollHint = document.querySelector('.scroll-hint');
    if (scrollHint) {
        scrollHint.addEventListener('click', () => {
            document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Animación sutil al entrar con Intersection Observer para más efectos
    const observerCards = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.memory-card, .letter-card, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observerCards.observe(el);
    });
});



// ========== CARRUSEL INFINITO - SOLO AVANZA ==========
class InfiniteCarousel {
    constructor(imageNames, imagesPerView = 4) {
        this.images = imageNames; // Array con nombres de imágenes
        this.imagesPerView = imagesPerView;
        this.currentIndex = 0;
        this.isPlaying = true;
        this.intervalTime = 3000; // 3 segundos entre cada avance
        this.interval = null;
        
        // Crear array extendido para efecto infinito (duplicar imágenes)
        this.createExtendedImages();
        
        this.init();
    }
    
    createExtendedImages() {
        // Para efecto infinito, duplicamos las imágenes al inicio y al final
        const total = this.images.length;
        this.extendedImages = [...this.images];
        
        // Añadir imágenes al inicio para el efecto (las últimas)
        for (let i = total - this.imagesPerView; i < total; i++) {
            this.extendedImages.unshift(this.images[i]);
        }
        
        // Añadir imágenes al final para el efecto (las primeras)
        for (let i = 0; i < this.imagesPerView; i++) {
            this.extendedImages.push(this.images[i]);
        }
        
        // Ajustar currentIndex para empezar en la posición real (después del prefijo)
        this.virtualIndex = this.imagesPerView;
        this.totalExtended = this.extendedImages.length;
    }
    
    init() {
        this.track = document.getElementById('carouselTrackInfinite');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.playPauseIcon = document.getElementById('playPauseIcon');
        this.progressBar = document.getElementById('progressBar');
        this.currentRangeSpan = document.getElementById('currentRange');
        this.totalImagesSpan = document.getElementById('totalImagesCount');
        
        this.totalImagesSpan.textContent = this.images.length;
        this.render();
        this.startAutoPlay();
        this.addEventListeners();
        this.updateStatus();
    }
    
    render() {
        // Limpiar y renderizar todas las imágenes extendidas
        this.track.innerHTML = '';
        this.extendedImages.forEach((imgName, idx) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide-infinite';
            const img = document.createElement('img');
            img.src = imgName;
            img.alt = `Recuerdo ${idx + 1}`;
            slide.appendChild(img);
            this.track.appendChild(slide);
        });
        
        this.updatePosition();
    }
    
    updatePosition() {
        const slideWidth = this.track.children[0]?.offsetWidth || 0;
        const gap = 16; // gap entre imágenes en px
        const offset = this.virtualIndex * (slideWidth + gap);
        this.track.style.transform = `translateX(-${offset}px)`;
    }
    
    moveToNext() {
        // Resetear progreso
        this.resetProgressBar();
        
        // Avanzar al siguiente
        this.virtualIndex++;
        
        this.updatePosition();
        this.updateStatus();
        
        // Verificar si necesitamos reiniciar el ciclo
        const maxVirtual = this.totalExtended - this.imagesPerView;
        
        if (this.virtualIndex >= maxVirtual) {
            // Reiniciar posición después de la animación
            setTimeout(() => {
                this.virtualIndex = this.imagesPerView;
                this.track.style.transition = 'none';
                this.updatePosition();
                // Forzar reflow
                void this.track.offsetHeight;
                this.track.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            }, 600);
        }
    }
    
    updateStatus() {
        // Calcular rango actual de imágenes visibles
        let startReal = (this.virtualIndex - this.imagesPerView + 1);
        // Ajustar para mostrar números reales
        let endReal = startReal + this.imagesPerView - 1;
        
        // Normalizar para mostrar números del 1 al total
        const totalReal = this.images.length;
        
        let start = ((startReal - 1) % totalReal + totalReal) % totalReal + 1;
        let end = ((endReal - 1) % totalReal + totalReal) % totalReal + 1;
        
        if (start <= end) {
            this.currentRangeSpan.textContent = `${start}-${end}`;
        } else {
            this.currentRangeSpan.textContent = `${start}-${totalReal}, 1-${end}`;
        }
    }
    
    startAutoPlay() {
        if (this.interval) clearInterval(this.interval);
        this.interval = setInterval(() => {
            if (this.isPlaying) {
                this.moveToNext();
                this.startProgressAnimation();
            }
        }, this.intervalTime);
    }
    
    stopAutoPlay() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
    
    togglePlay() {
        this.isPlaying = !this.isPlaying;
        if (this.isPlaying) {
            this.startAutoPlay();
            this.playPauseIcon.className = 'fas fa-pause';
            this.startProgressAnimation();
        } else {
            this.stopAutoPlay();
            this.playPauseIcon.className = 'fas fa-play';
            this.resetProgressBar();
        }
    }
    
    startProgressAnimation() {
        this.resetProgressBar();
        this.progressBar.style.transition = `width ${this.intervalTime}ms linear`;
        this.progressBar.style.width = '100%';
    }
    
    resetProgressBar() {
        this.progressBar.style.transition = 'none';
        this.progressBar.style.width = '0%';
        // Forzar reflow
        void this.progressBar.offsetHeight;
    }
    
    addEventListeners() {
        this.playPauseBtn.addEventListener('click', () => this.togglePlay());
        
        // Pausar al hacer hover en el carrusel
        const carouselContainer = document.querySelector('.carousel-container');
        carouselContainer.addEventListener('mouseenter', () => {
            if (this.isPlaying) {
                this.stopAutoPlay();
                this.resetProgressBar();
            }
        });
        
        carouselContainer.addEventListener('mouseleave', () => {
            if (this.isPlaying) {
                this.startAutoPlay();
                this.startProgressAnimation();
            }
        });
        
        // Click en la barra de progreso para avanzar manualmente
        this.progressBar.parentElement.addEventListener('click', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = clickX / rect.width;
            // Avanzar inmediatamente
            this.moveToNext();
            this.startProgressAnimation();
        });
        
        // Actualizar posición al redimensionar
        window.addEventListener('resize', () => {
            this.updatePosition();
        });
    }
}

// Inicializar carrusel con tus imágenes
// Lista de imágenes (actualiza con tus nombres de archivo)
const imageList = [
    'imagen1.jpeg', 'imagen2.jpeg', 'imagen3.jpeg', 'imagen4.jpeg',
    'imagen5.jpeg', 'imagen6.jpeg', 'imagen7.jpeg', 'imagen8.jpeg',
    'imagen9.jpeg', 'imagen10.jpeg', 'imagen11.jpeg', 'imagen12.jpeg',
    'imagen13.jpeg', 'imagen14.jpeg', 'imagen15.jpeg', 'imagen16.jpeg',
    'imagen17.jpeg', 'imagen18.jpeg', 'imagen19.jpeg', 'imagen20.jpeg'
];

// Iniciar carrusel cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const carousel = new InfiniteCarousel(imageList, 4);
    
    // También puedes exponerlo globalmente si necesitas debug
    window.carousel = carousel;
});



// ========== REPRODUCTOR DE MÚSICA CON LOOP INFINITO ==========
class MusicPlayer {
    constructor() {
        // Tu canción - REPRODUCCIÓN INFINITA EN LOOP
        this.songUrl = 'cancion.mp3';  // <--- TU ARCHIVO DE CANCIÓN
        this.songTitle = 'Nuestra Canción';
        this.songArtist = 'Para Mayeli ❤️';
        
        this.audio = new Audio(this.songUrl);
        this.isPlaying = false;
        this.isMinimized = false;
        
        // Configurar loop infinito
        this.audio.loop = true;  // <--- ESTO HACE QUE LA CANCIÓN SE REPITA INFINITAMENTE
        
        this.init();
    }
    
    init() {
        // Elementos del DOM
        this.player = document.getElementById('musicPlayer');
        this.playPauseBtn = document.getElementById('playPauseMusicBtn');
        this.playPauseIcon = document.getElementById('musicPlayPauseIcon');
        this.toggleVisibilityBtn = document.getElementById('toggleVisibilityBtn');
        this.progressFill = document.getElementById('musicProgressFill');
        this.progressBar = document.querySelector('.music-progress-bar');
        this.currentTimeSpan = document.getElementById('currentTime');
        this.totalTimeSpan = document.getElementById('totalTime');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.currentTitleSpan = document.getElementById('currentSongTitle');
        this.currentArtistSpan = document.getElementById('currentSongArtist');
        
        // Establecer información de la canción
        this.currentTitleSpan.textContent = this.songTitle;
        this.currentArtistSpan.textContent = this.songArtist;
        
        // Event listeners
        this.playPauseBtn.addEventListener('click', () => this.togglePlay());
        this.toggleVisibilityBtn.addEventListener('click', () => this.toggleMinimize());
        this.progressBar.addEventListener('click', (e) => this.seek(e));
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        
        // Cuando la canción termina (por si acaso el loop falla)
        this.audio.addEventListener('ended', () => {
            // Reiniciar manualmente por si acaso
            this.audio.currentTime = 0;
            this.audio.play();
        });
        
        // Configurar volumen
        this.setVolume(40);
        
        // Intentar reproducción automática
        this.attemptAutoPlay();
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.audio.pause();
            this.playPauseIcon.className = 'fas fa-play';
        } else {
            this.audio.play();
            this.playPauseIcon.className = 'fas fa-pause';
        }
        this.isPlaying = !this.isPlaying;
    }
    
    updateProgress() {
        if (this.audio.duration) {
            const percent = (this.audio.currentTime / this.audio.duration) * 100;
            this.progressFill.style.width = `${percent}%`;
            this.currentTimeSpan.textContent = this.formatTime(this.audio.currentTime);
        }
    }
    
    updateDuration() {
        if (this.audio.duration) {
            this.totalTimeSpan.textContent = this.formatTime(this.audio.duration);
        }
    }
    
    seek(e) {
        const rect = this.progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        this.audio.currentTime = percent * this.audio.duration;
    }
    
    setVolume(value) {
        this.audio.volume = value / 100;
    }
    
    toggleMinimize() {
        this.isMinimized = !this.isMinimized;
        if (this.isMinimized) {
            this.player.classList.add('minimized');
            this.toggleVisibilityBtn.querySelector('i').className = 'fas fa-chevron-up';
        } else {
            this.player.classList.remove('minimized');
            this.toggleVisibilityBtn.querySelector('i').className = 'fas fa-chevron-down';
        }
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' + secs : secs}`;
    }
    
    attemptAutoPlay() {
        // Intentar reproducir automáticamente
        const playPromise = this.audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.isPlaying = true;
                this.playPauseIcon.className = 'fas fa-pause';
                console.log('🎵 Música reproduciéndose automáticamente');
                
                // Mostrar notificación de bienvenida
                this.showWelcomeMessage();
                
            }).catch((error) => {
                console.log('Autoplay bloqueado por el navegador');
                // Mostrar mensaje para que el usuario haga clic
                this.showAutoplayMessage();
                
                // Escuchar el primer clic en cualquier parte para reproducir
                const playOnInteraction = () => {
                    this.audio.play().then(() => {
                        this.isPlaying = true;
                        this.playPauseIcon.className = 'fas fa-pause';
                        document.removeEventListener('click', playOnInteraction);
                        document.removeEventListener('touchstart', playOnInteraction);
                    }).catch(e => console.log('Aún no se puede reproducir'));
                };
                
                document.addEventListener('click', playOnInteraction);
                document.addEventListener('touchstart', playOnInteraction);
            });
        }
    }
    
    showWelcomeMessage() {
        const message = document.createElement('div');
        message.textContent = '🎵 La música ha comenzado 🎵';
        message.style.position = 'fixed';
        message.style.bottom = '100px';
        message.style.right = '320px';
        message.style.backgroundColor = 'rgba(0,0,0,0.85)';
        message.style.backdropFilter = 'blur(12px)';
        message.style.color = '#ffb7e6';
        message.style.padding = '8px 16px';
        message.style.borderRadius = '40px';
        message.style.zIndex = '10001';
        message.style.fontSize = '0.8rem';
        message.style.border = '1px solid #ff66cc';
        message.style.animation = 'fadeInUp 0.3s ease';
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => message.remove(), 300);
        }, 2500);
    }
    
    showAutoplayMessage() {
        const message = document.createElement('div');
        message.textContent = '🎵 Haz clic en cualquier lugar para activar la música 🎵';
        message.style.position = 'fixed';
        message.style.bottom = '100px';
        message.style.right = '320px';
        message.style.backgroundColor = 'rgba(0,0,0,0.9)';
        message.style.backdropFilter = 'blur(12px)';
        message.style.color = '#ffb7e6';
        message.style.padding = '10px 20px';
        message.style.borderRadius = '40px';
        message.style.zIndex = '10001';
        message.style.fontSize = '0.85rem';
        message.style.border = '2px solid #ff66cc';
        message.style.animation = 'pulse 1s infinite';
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'fadeOut 0.5s ease';
            setTimeout(() => message.remove(), 500);
        }, 5000);
    }
}

// Iniciar el reproductor cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const musicPlayer = new MusicPlayer();
    window.musicPlayer = musicPlayer;
});

// Añadir animaciones faltantes si no existen
if (!document.querySelector('#dynamicAnimations')) {
    const animStyle = document.createElement('style');
    animStyle.id = 'dynamicAnimations';
    animStyle.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(10px); }
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.02); }
        }
    `;
    document.head.appendChild(animStyle);
}
// Global variables
let loadingProgress = 0;
let isLoading = true;

// Start loading
document.addEventListener('DOMContentLoaded', function() {
    startLoading();
    createBackgroundParticles();
});

function startLoading() {
    const progressFill = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');

    const loadingInterval = setInterval(() => {
        loadingProgress += Math.random() * 4 + 2;

        if (loadingProgress > 100) loadingProgress = 100;

        progressFill.style.width = loadingProgress + '%';
        progressPercent.textContent = Math.floor(loadingProgress) + '%';

        if (loadingProgress >= 100) {
            clearInterval(loadingInterval);
            setTimeout(() => {
                document.getElementById('loadingScreen').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('loadingScreen').style.display = 'none';
                    document.getElementById('mainContent').style.display = 'block';
                    initializeMain();
                    isLoading = false;
                }, 500);
            }, 800);
        }
    }, 300);
}

function createBackgroundParticles() {
    const particleBg = document.getElementById('particleBg');

    // Create only 20 subtle background particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'bg-particle';
        particle.innerHTML = ['✨', '💫', '⭐'][Math.floor(Math.random() * 3)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (8 + Math.random() * 4) + 's';
        particleBg.appendChild(particle);
    }
}

function initializeMain() {
    // Initialize all interactions
    setupClickEffects();
    setupButtonEvents();

    // Auto-show love text after 3 seconds
    setTimeout(() => {
        showLoveText();
    }, 3000);
}

function setupClickEffects() {
    document.addEventListener('click', function(e) {
        if (isLoading) return;
        createClickHeart(e.clientX, e.clientY);
    });
}

function createClickHeart(x, y) {
    const hearts = ['💖', '💕', '💗', '💝', '💘'];
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    document.body.appendChild(heart);

    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 2000);
}

function setupButtonEvents() {
    // Show love message button
    document.getElementById('showLoveBtn').addEventListener('click', () => {
        showLoveText();
        createMagicEffect();
    });

    // Love explosion button
    document.getElementById('explosionBtn').addEventListener('click', () => {
        createLoveExplosion();
    });

    // Show bouquet button
    document.getElementById('bouquetBtn').addEventListener('click', () => {
        showBouquet();
    });

    // Rose click effect
    document.getElementById('roseWrapper').addEventListener('click', () => {
        roseClickEffect();
    });
}

function showLoveText() {
    const loveText = document.getElementById('loveText');
    loveText.classList.add('show');

    // Add sparkle effect around rose
    const roseWrapper = document.getElementById('roseWrapper');
    createSparkleRing(roseWrapper);
}

function createMagicEffect() {
    // Create hearts around the rose
    const roseWrapper = document.getElementById('roseWrapper');
    const rect = roseWrapper.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 8; i++) {
        const angle = (i * 45) * Math.PI / 180;
        const distance = 100;
        const x = centerX + Math.cos(angle) * distance;
        const y = centerY + Math.sin(angle) * distance;

        setTimeout(() => {
            createClickHeart(x, y);
        }, i * 100);
    }
}

function createLoveExplosion() {
    // Create multiple hearts from center
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 200 + 50;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;

            createClickHeart(x, y);
        }, i * 80);
    }

    // Screen flash effect
    createScreenFlash();
}

function createScreenFlash() {
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, rgba(255,105,180,0.6) 0%, transparent 70%);
        z-index: 999;
        pointer-events: none;
    `;

    document.body.appendChild(flash);

    gsap.to(flash, {
        duration: 0.8,
        opacity: 0,
        onComplete: () => {
            document.body.removeChild(flash);
        }
    });
}

function showBouquet() {
    const bouquetWrapper = document.getElementById('bouquetWrapper');
    const roseWrapper = document.getElementById('roseWrapper');

    // Hide rose and show bouquet
    gsap.to(roseWrapper, {
        duration: 0.5,
        scale: 0,
        opacity: 0,
        onComplete: () => {
            bouquetWrapper.classList.add('show');

            // Create celebration effect
            createCelebrationHearts();
        }
    });
}

function createCelebrationHearts() {
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = window.innerHeight + 50;
            createFloatingHeart(x, y);
        }, i * 200);
    }
}

function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 25px;
        pointer-events: none;
        z-index: 1000;
        color: #ff69b4;
    `;

    document.body.appendChild(heart);

    gsap.to(heart, {
        duration: 4,
        y: -200,
        x: x + (Math.random() - 0.5) * 100,
        rotation: 360,
        scale: 0,
        opacity: 0,
        ease: "power2.out",
        onComplete: () => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }
    });
}

function roseClickEffect() {
    const roseImage = document.getElementById('roseImage');

    // Rose pulse effect
    gsap.to(roseImage, {
        duration: 0.3,
        scale: 1.1,
        yoyo: true,
        repeat: 1,
        ease: "elastic.out(1, 0.3)"
    });

    // Change rose glow color temporarily
    const roseGlow = roseImage.parentNode.querySelector('.rose-glow');
    const originalBackground = roseGlow.style.background;

    roseGlow.style.background = 'radial-gradient(circle, rgba(255, 215, 0, 0.5), transparent)';

    setTimeout(() => {
        roseGlow.style.background = originalBackground;
    }, 1000);

    createMagicEffect();
}

function createSparkleRing(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            font-size: 15px;
            color: #ffd700;
            pointer-events: none;
            z-index: 1000;
        `;

        const angle = (i * 30) * Math.PI / 180;
        const radius = 160;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';

        document.body.appendChild(sparkle);

        gsap.to(sparkle, {
            duration: 2,
            rotation: 360,
            scale: 0,
            opacity: 0,
            ease: "power2.out",
            onComplete: () => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }
        });
    }
}

// Subtle continuous background effects
setInterval(() => {
    if (!isLoading && Math.random() > 0.8) {
        const x = Math.random() * window.innerWidth;
        const y = window.innerHeight + 20;
        createFloatingHeart(x, y);
    }
}, 3000);

// Easter egg - Double click for special effect
let clickCount = 0;
document.addEventListener('click', () => {
    clickCount++;
    setTimeout(() => {
        if (clickCount === 2) {
            // Special double-click effect
            createLoveExplosion();
            showLoveText();

            // Special message
            const message = document.createElement('div');
            message.innerHTML = '💕 Double the clicks, double the love! 💕';
            message.style.cssText = `
                position: fixed;
                top: 20%;
                left: 50%;
                transform: translateX(-50%);
                font-family: 'Great Vibes', cursive;
                font-size: 1.8rem;
                color: #ffd700;
                text-shadow: 0 0 20px #ffd700;
                z-index: 1000;
                pointer-events: none;
            `;

            document.body.appendChild(message);

            gsap.to(message, {
                duration: 3,
                opacity: 0,
                y: -50,
                onComplete: () => {
                    if (message.parentNode) {
                        message.parentNode.removeChild(message);
                    }
                }
            });
        }
        clickCount = 0;
    }, 300);
});
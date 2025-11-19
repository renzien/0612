document.addEventListener("DOMContentLoaded", () => {
    // Intro Animation
    gsap.from(".hero-text h1", { duration: 1, x: -50, opacity: 0, ease: "power3.out" });
    gsap.from(".hero-text p", { duration: 1, x: -50, opacity: 0, delay: 0.3, ease: "power3.out" });
    gsap.from(".envelope-area", { duration: 1, scale: 0, opacity: 0, delay: 0.6, ease: "elastic.out(1, 0.5)" });
    // Hapus animasi balon karena elemennya sudah tidak ada

    // ANIMASI 3D PHOTO CAROUSEL (ANIME.JS)
    anime({
        targets: '.carousel',
        rotateY: '360deg', 
        duration: 20000,   
        loop: true,        
        easing: 'linear'   
    });

    // Animasi Muncul Carousel (Pop Up)
    gsap.from(".carousel-scene", { duration: 1.2, scale: 0, opacity: 0, delay: 0.5, ease: "back.out(1.2)" });

    // Timer 3 Detik untuk Hint
    setTimeout(() => {
        const arrowHint = document.getElementById('arrowHint');
        if (arrowHint) arrowHint.classList.add('show');
    }, 3000);
});

// --- 3D ANIMATION: "PAPER PLANE FLIGHT" (SURAT) ---
function animateOpenLetter() {
    const envelope = document.getElementById('heroEnvelope');
    const arrowHint = document.getElementById('arrowHint');
    
    if(arrowHint) arrowHint.style.display = 'none';

    // 1. Persiapan Clone
    const rect = envelope.getBoundingClientRect();
    const clone = envelope.cloneNode(true);
    
    clone.style.position = 'fixed';
    clone.style.top = rect.top + 'px';
    clone.style.left = rect.left + 'px';
    clone.style.width = rect.width + 'px';
    clone.style.height = rect.height + 'px';
    clone.style.zIndex = 1000;
    clone.style.margin = 0;
    clone.style.transformOrigin = "center center";
    clone.style.animation = 'none'; 
    clone.id = 'tempClone'; 

    document.body.appendChild(clone);
    
    envelope.style.opacity = '0';

    const centerX = window.innerWidth / 2 - rect.width / 2;
    const centerY = window.innerHeight / 2 - rect.height / 2;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // 2. Anime.js Timeline Sequence
    const tl = anime.timeline({
        easing: 'easeInOutSine'
    });

    tl
    // STEP A: TERBANG MANUVER (PAPER PLANE)
    .add({
        targets: clone,
        top: [
            { value: rect.top - 100, duration: 500, easing: 'easeOutQuad' }, 
            { value: h * 0.15, duration: 1000 },   
            { value: h * 0.7, duration: 1000 },    
            { value: centerY, duration: 1200, easing: 'spring(1, 80, 10, 0)' } 
        ],
        left: [
            { value: rect.left, duration: 200, easing: 'linear' }, 
            { value: w * 0.75, duration: 1000 },   
            { value: w * 0.15, duration: 1000 },   
            { value: centerX, duration: 1200, easing: 'spring(1, 80, 10, 0)' } 
        ],
        scale: [
            { value: 1, duration: 0 },
            { value: 0.6, duration: 1500 }, 
            { value: 3.5, duration: 2000, easing: 'easeOutCubic' } 
        ],
        rotateZ: [
            { value: 0, duration: 0 },
            { value: 25, duration: 800 },   
            { value: -25, duration: 1200 }, 
            { value: 0, duration: 1500, easing: 'spring(1, 80, 10, 0)' } 
        ],
        rotateX: [
            { value: 0, duration: 0 },
            { value: 40, duration: 500 },   
            { value: 0, duration: 1000 },   
            { value: -20, duration: 1000 }, 
            { value: 0, duration: 1200 }    
        ],
        rotateY: [
            { value: 0, duration: 0 },
            { value: 45, duration: 1000 },  
            { value: -45, duration: 1000 }, 
            { value: 0, duration: 1500 }    
        ]
    })
    // STEP B: BUKA TUTUP AMPLOP
    .add({
        targets: clone.querySelector('.envelope-flap'),
        rotateX: 180,
        duration: 400,
        easing: 'easeInQuad'
    }, '-=1000') 
    // STEP C: KERTAS NGINTIP
    .add({
        targets: clone.querySelector('.envelope-paper-preview'),
        translateY: -60,
        duration: 400,
        easing: 'easeOutQuad'
    }, '-=800')
    // STEP D: TRANSISI KE MODAL
    .add({
        targets: clone,
        opacity: 0,
        scale: 4.5,
        duration: 300,
        easing: 'easeInQuad',
        complete: function() {
            clone.remove();
            openModal();
        }
    });
}

// --- MODAL LOGIC ---
const modal = document.getElementById('letterModal');
const modalContent = document.getElementById('modalContent');

function openModal() {
    modal.classList.add('active');
    
    anime({
        targets: modalContent,
        scale: [0.5, 1],
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 800,
        easing: 'easeOutElastic(1, .6)'
    });
}

function closeModal() {
    anime({
        targets: modalContent,
        scale: 0.8,
        opacity: 0,
        duration: 300,
        easing: 'easeInQuad',
        complete: function() {
            modal.classList.remove('active');
            anime({
                targets: '#heroEnvelope',
                opacity: [0, 1],
                duration: 500,
                easing: 'linear'
            });
        }
    });
}

// --- PINDAH KE HADIAH ---
function goToGift() {
    closeModal();
    const giftSection = document.getElementById('giftSection');
    giftSection.style.display = 'flex';
    
    setTimeout(() => {
        giftSection.scrollIntoView({ behavior: 'smooth' });
        anime({
            targets: giftSection,
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 1000,
            delay: 300,
            easing: 'easeOutExpo'
        });
        initScratchCard();
    }, 500);
}

// --- SCRATCH CARD LOGIC ---
function initScratchCard() {
    const canvas = document.getElementById('scratchCanvas');
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('scratchCard');
    
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    ctx.fillStyle = '#C0C0C0'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#666';
    ctx.font = 'bold 16px Poppins';
    ctx.textAlign = 'center';
    ctx.fillText('GOSOK SINI', canvas.width/2, canvas.height/2);

    let isDrawing = false;

    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        let cx = e.touches ? e.touches[0].clientX : e.clientX;
        let cy = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: cx - rect.left, y: cy - rect.top };
    }

    function scratch(e) {
        if (!isDrawing) return;
        e.preventDefault();
        const pos = getPos(e);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 25, 0, Math.PI * 2);
        ctx.fill();
    }

    canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('mouseup', () => { isDrawing = false; });
    canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('touchmove', scratch);
    canvas.addEventListener('touchend', () => { isDrawing = false; });
}
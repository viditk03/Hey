// Particle creation for background
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize size, position, and duration
        const size = Math.random() * 5 + 2;
        const posX = Math.random() * 100;
        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 5;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        container.appendChild(particle);
    }
}

// Navigation between screens
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });
    const target = document.getElementById(screenId);
    target.classList.remove('hidden');
    // slight delay to allow display block to render before opacity transition
    setTimeout(() => target.classList.add('active'), 50);
}

// Card checking logic
function checkCards() {
    const totalCards = document.querySelectorAll('.flip-card').length;
    const flippedCards = document.querySelectorAll('.flip-card.flipped').length;
    
    if (flippedCards === totalCards) {
        const nextBtn = document.getElementById('next-btn');
        nextBtn.classList.remove('hidden');
        nextBtn.style.display = 'inline-block';
        // Add a nice pop-in animation
        nextBtn.style.animation = 'fadeInUp 0.5s forwards ease-out';
    }
}

// Typing effect
const letterText = "So, after thinking about how amazing you are... I realized I really want to get to know you better. I have a very important question to ask you...";
let charIndex = 0;
const typingSpeed = 50; // ms per char

function typeWriter() {
    if (charIndex < letterText.length) {
        document.getElementById('typed-text').innerHTML += letterText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, typingSpeed);
    } else {
        // Show question after typing finishes
        setTimeout(() => {
            const qc = document.getElementById('question-container');
            qc.style.display = 'block';
            setTimeout(() => qc.classList.remove('hidden'), 50);
            setupRunawayButton();
        }, 1000);
    }
}

// Runaway Button Logic
function setupRunawayButton() {
    const noBtn = document.getElementById('no-btn');
    const container = document.getElementById('question-container');
    
    // We make it absolute relative to viewport or container once it's set up
    // To ensure it doesn't break layout, let's keep it near the Yes button initially
    
    noBtn.addEventListener('mouseover', function() {
        // Calculate random positions within the window
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;
        
        // Ensure it stays within bounds
        const randomX = Math.max(20, Math.floor(Math.random() * maxX));
        const randomY = Math.max(20, Math.floor(Math.random() * maxY));
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.transition = 'all 0.2s ease-out';
    });

    // Also add touchstart for mobile
    noBtn.addEventListener('touchstart', function(e) {
        e.preventDefault(); // Prevent clicking
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;
        
        const randomX = Math.max(20, Math.floor(Math.random() * maxX));
        const randomY = Math.max(20, Math.floor(Math.random() * maxY));
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.transition = 'all 0.2s ease-out';
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    createParticles();

    document.getElementById('start-btn').addEventListener('click', () => {
        showScreen('gallery-section');
    });

    document.getElementById('next-btn').addEventListener('click', () => {
        showScreen('letter-section');
        // Start typing effect slightly after transition
        setTimeout(() => {
            document.getElementById('typed-text').innerHTML = ''; // reset
            charIndex = 0;
            typeWriter();
        }, 1000);
    });

    document.getElementById('yes-btn').addEventListener('click', () => {
        showScreen('success-section');
        triggerConfetti(); // Bonus if we want to add a simple confetti effect
    });
});

// Simple Confetti
function triggerConfetti() {
    const colors = ['#ff4b91', '#ffffff', '#ffd700'];
    for(let i=0; i<100; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'absolute';
        conf.style.width = '10px';
        conf.style.height = '10px';
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.top = -10 + 'px';
        conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        conf.style.zIndex = 1000;
        conf.style.pointerEvents = 'none';
        
        document.body.appendChild(conf);
        
        const duration = Math.random() * 3 + 2;
        const tx = (Math.random() - 0.5) * 200;
        
        conf.animate([
            { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            { transform: `translate(${tx}px, 100vh) rotate(${Math.random()*720}deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(.37,0,.63,1)',
            fill: 'forwards'
        });
        
        setTimeout(() => conf.remove(), duration * 1000);
    }
}

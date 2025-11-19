// Card flip functionality
const card = document.querySelector('.card');
const cardFront = document.querySelector('.card-front');
const cardBack = document.querySelector('.card-back');

card.addEventListener('click', () => {
    card.classList.toggle('flipped');
    
    // Create confetti when card is flipped
    if (card.classList.contains('flipped')) {
        createConfetti();
    }
});

// Create confetti animation
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff6b9d', '#c44569', '#a8e6cf', '#ffd3a5'];
    
    // Clear existing confetti
    confettiContainer.innerHTML = '';
    
    // Create 50 confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';
        confettiContainer.appendChild(confetti);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 5000);
}

// Add floating hearts on card back
function createFloatingHearts() {
    const cardBack = document.querySelector('.card-back');
    const hearts = ['💖', '💕', '💗', '💓', '💝', '💞', '💟'];
    
    setInterval(() => {
        if (card.classList.contains('flipped')) {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = '2em';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.opacity = '0.8';
            heart.style.pointerEvents = 'none';
            heart.style.animation = 'floatUp 3s ease-out forwards';
            cardBack.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }
    }, 1000);
}

// Add CSS for floating hearts animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(-600px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Start floating hearts
createFloatingHearts();

// Add sparkle effect on hover
cardFront.addEventListener('mousemove', (e) => {
    const sparkle = document.createElement('span');
    sparkle.textContent = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.left = e.offsetX + 'px';
    sparkle.style.top = e.offsetY + 'px';
    sparkle.style.fontSize = '1.5em';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = 'sparkleFade 1s ease-out forwards';
    cardFront.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
});

// Add CSS for sparkle fade animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent += `
    @keyframes sparkleFade {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.5) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(sparkleStyle);


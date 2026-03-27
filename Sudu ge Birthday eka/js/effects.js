// Visual Effects and Animations

function triggerConfetti() {
    var duration = 8 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 100 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 70 * (timeLeft / duration);

        // Party confetti colors
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.4), y: Math.random() - 0.2 },
            colors: ['#FBBF24', '#60A5FA', '#34D399', '#F472B6', '#A78BFA', '#ffffff'] // colorful party
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.6, 0.9), y: Math.random() - 0.2 },
            colors: ['#FBBF24', '#60A5FA', '#34D399', '#F472B6', '#A78BFA', '#ffffff']
        }));
    }, 250);
}


// Function to trigger the cake blowing surprise
function triggerSurprise() {
    const flame = document.getElementById('candle-flame');
    const cake = document.getElementById('magic-cake');

    // Prevent multiple triggers
    if (cake && cake.classList.contains('blown')) return;
    if (cake) cake.classList.add('blown');

    if (flame) {
        // Stop the flicker animation from overriding styles
        flame.style.animation = 'none';

        // Extinguish flame smoothly
        flame.style.transition = 'all 0.3s ease-out';
        flame.style.opacity = '0';
        flame.style.transform = 'translateX(-50%) scale(0)';
    }

    // Fire confetti after a slight delay
    setTimeout(() => {
        triggerConfetti();

        // Hide Instruction 
        const instruction = document.getElementById('cake-instruction');
        if (instruction) instruction.classList.add('hidden');

        // Show Party Cheer
        const cheer = document.getElementById('party-cheer');
        if (cheer) cheer.classList.remove('hidden');

    }, 300);
}

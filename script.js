const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const music = document.getElementById('bg-music');
const cleanBtn = document.querySelector('.clean-btn');
const hint = document.getElementById('hint');

// Set canvas size to full window
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function drawFlower(x, y) {
    const petalCount = 6;
    // Choose between the Pink and Orange hues from your image
    const hue = Math.random() > 0.5 ? 335 : 15; 

    // 1. Draw Organic Stem (Tapered Green)
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(x, y);
    // Curves the stem toward the bottom of the screen
    ctx.bezierCurveTo(x - 15, y + 100, x + 15, y + 200, x, canvas.height);
    ctx.strokeStyle = '#152b0d'; 
    ctx.lineWidth = 2;
    ctx.stroke();

    // 2. Draw Petals with Gradient and Glow
    for (let i = 0; i < petalCount; i++) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((i * Math.PI * 2) / petalCount);

        // Linear Gradient for depth
        const grad = ctx.createLinearGradient(0, 0, 0, -50);
        grad.addColorStop(0, `hsla(${hue}, 100%, 20%, 1)`); // Darker base
        grad.addColorStop(0.6, `hsla(${hue}, 100%, 50%, 1)`); // Bright middle
        grad.addColorStop(1, `hsla(${hue + 20}, 100%, 80%, 0.8)`); // Glowing tip

        ctx.fillStyle = grad;
        
        // Add the Bloom Glow
        ctx.shadowBlur = 25;
        ctx.shadowColor = `hsla(${hue}, 100%, 50%, 0.9)`;

        // Shape of a Lily Petal
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-15, -25, 0, -55);
        ctx.quadraticCurveTo(15, -25, 0, 0);
        ctx.fill();
        
        ctx.restore();
    }
}

// Global Click Event
window.addEventListener('mousedown', (e) => {
    // Prevent drawing a flower if the user clicks the "Clear" button
    if (e.target.closest('.clean-btn')) return;

    // Start music on first click and hide hint text
    if (music.paused) {
        music.play().catch(err => console.log("Audio waiting for user interaction."));
        hint.style.opacity = '0';
    }

    drawFlower(e.clientX, e.clientY);
});

// Clear Button Event
cleanBtn.addEventListener('click', () => {
    // Clear the drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Stop and reset the music
    music.pause();
    music.currentTime = 0;
    
    // Show the hint again
    hint.style.opacity = '1';
});
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the AOS (Animate on Scroll) library
    AOS.init({ duration: 800, once: false });

    // --- Nav Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        })
    }

    // --- Starfield Animation ---
    const canvas = document.getElementById('starfield');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const numStars = 300;
    const stars = [];

    const comets = [];

    function createComet() {
        const comet = {
            x: 0,
            y: 0,
            radius: Math.random() * 2 + 1,
            vx: 0,
            vy: 0,
            tailLength: Math.random() * 150 + 100,
        };
        // Randomize starting edge (top, left, right)
        const startEdge = Math.floor(Math.random() * 3);
        if (startEdge === 0) { // Top edge
            comet.x = Math.random() * canvas.width;
            comet.y = 0 - comet.tailLength;
            comet.vx = (Math.random() - 0.5) * 4;
            comet.vy = Math.random() * 3 + 2;
        } else { // Left or Right edge
            comet.x = startEdge === 1 ? 0 - comet.tailLength : canvas.width + comet.tailLength;
            comet.y = Math.random() * canvas.height;
            comet.vx = startEdge === 1 ? Math.random() * 3 + 2 : -(Math.random() * 3 + 2);
            comet.vy = (Math.random() - 0.5) * 4;
        }
        comets.push(comet);
    }

    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.5, // Star radius
            // Velocity creates a parallax effect
            velocity: Math.random() * 1 + 1
        });
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';

        stars.forEach(star => {
            star.y += star.velocity;

            if (star.y > canvas.height + star.radius) {
                star.y = 0 - star.radius;
                star.x = Math.random() * canvas.width;
            }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // --- Draw Stars ---
        ctx.fillStyle = 'white';
        stars.forEach(star => {
            star.y += star.velocity;
            if (star.y > canvas.height + star.radius) {
                star.y = 0 - star.radius;
                star.x = Math.random() * canvas.width;
            }
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        // --- Spawn & Draw Comets ---
        if (Math.random() > 0.997 && comets.length < 4) {
            createComet();
        }

        comets.forEach((comet, index) => {
            comet.x += comet.vx;
            comet.y += comet.vy;

            // Remove if off-screen
            if (comet.x < -comet.tailLength || comet.x > canvas.width + comet.tailLength || comet.y < -comet.tailLength || comet.y > canvas.height + comet.tailLength) {
                comets.splice(index, 1);
                return;
            }

            // Draw the tail
            const gradient = ctx.createLinearGradient(comet.x, comet.y, comet.x - comet.vx * comet.tailLength, comet.y - comet.vy * comet.tailLength);
            gradient.addColorStop(0, 'rgba(192, 132, 252, 0.8)'); // Light purple, almost white hot
            gradient.addColorStop(1, 'rgba(107, 33, 168, 0)'); // Fading to transparent purple

            ctx.beginPath();
            ctx.moveTo(comet.x, comet.y);
            ctx.lineTo(comet.x - comet.vx * comet.tailLength, comet.y - comet.vy * comet.tailLength);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = comet.radius;
            ctx.stroke();

            // Draw the head
            ctx.beginPath();
            ctx.arc(comet.x, comet.y, comet.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(220, 190, 255, 1)';
            ctx.shadowColor = 'rgba(192, 132, 252, 1)';
            ctx.shadowBlur = 15;
            ctx.fill();

            // Reset shadow for other elements
            ctx.shadowBlur = 0;
        });
    }

    animate();
});
        
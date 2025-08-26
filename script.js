document.addEventListener('DOMContentLoaded', () => {
    // Initialize the AOS (Animate on Scroll) library
    AOS.init({ duration: 1000, once: false });

    // --- Original button functionality can remain ---
    const heading = document.getElementById('main-heading');
    const button = document.getElementById('change-text-btn');

    if (button && heading) {
        button.addEventListener('click', () => {
            if (heading.textContent === 'Hello, World!') {
                heading.textContent = 'You clicked the button!';
            } else {
                heading.textContent = 'Hello, World!';
            }
        });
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

    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.5, // Star radius
            // Velocity creates a parallax effect
            velocity: Math.random() * 1 + 0.2 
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

    animate();
});
        
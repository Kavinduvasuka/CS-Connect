(() => {
    "use strict";

    if (document.getElementById("cs-tech-background")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "cs-tech-background";
    canvas.setAttribute("aria-hidden", "true");

    document.body.prepend(canvas);
    document.body.classList.add("cs-tech-enabled");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width, height, particles = [];
    let frame = 0;

    const mouse = {
        x: -1000,
        y: -1000
    };

    function resize() {
        width = innerWidth;
        height = innerHeight;

        const dpr = Math.min(devicePixelRatio || 1, 1.5);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(
            90,
            Math.max(25, Math.floor(width * height / 16000))
        );

        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - .5) * .45,
            vy: (Math.random() - .5) * .45,
            size: Math.random() * 1.5 + .5
        }));

        render(false);
    }

    addEventListener("pointermove", e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });

    addEventListener("pointerout", e => {
        if (!e.relatedTarget) {
            mouse.x = -1000;
            mouse.y = -1000;
        }
    });

    function drawGrid() {
        const gap = 55;

        ctx.strokeStyle = "rgba(81,215,255,.035)";
        ctx.lineWidth = 1;
        ctx.beginPath();

        for (let x = 0; x < width; x += gap) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
        }

        for (let y = 0; y < height; y += gap) {
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
        }

        ctx.stroke();
    }

    function render(move = true) {
        ctx.clearRect(0, 0, width, height);

        drawGrid();

        for (const p of particles) {
            if (move) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;
            }
        }

        for (let i = 0; i < particles.length; i++) {
            const a = particles[i];

            for (let j = i + 1; j < particles.length; j++) {
                const b = particles[j];

                const distance = Math.hypot(
                    a.x - b.x,
                    a.y - b.y
                );

                if (distance < 125) {
                    ctx.strokeStyle =
                        `rgba(81,215,255,${.22 * (1-distance/125)})`;

                    ctx.lineWidth = .7;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }

            const md = Math.hypot(
                a.x - mouse.x,
                a.y - mouse.y
            );

            if (move && md < 160) {
                ctx.strokeStyle =
                    `rgba(55,124,255,${.4 * (1-md/160)})`;

                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }

            ctx.fillStyle = "rgba(81,215,255,.65)";
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function animate() {
        frame = 0;

        if (document.hidden || reduced.matches) return;

        render(true);
        frame = requestAnimationFrame(animate);
    }

    function sync() {
        cancelAnimationFrame(frame);
        frame = 0;

        if (!document.hidden && !reduced.matches) {
            frame = requestAnimationFrame(animate);
        } else {
            render(false);
        }
    }

    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    resize();
    sync();
})();

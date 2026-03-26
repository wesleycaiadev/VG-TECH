/**
 * VG Tech — Canvas Circuit Animation
 */
(function () {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    var W, H, nodes = [], animId;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
        nodes = [];
        for (var i = 0; i < 70; i++) {
            nodes.push({
                x: Math.random() * W,
                y: Math.random() * H,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                pulse: Math.random() * Math.PI * 2
            });
        }
    }

    resize();
    window.addEventListener('resize', resize);

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function drawCircuit() {
        ctx.clearRect(0, 0, W, H);
        for (var k = 0; k < nodes.length; k++) {
            var n = nodes[k];
            n.x += n.vx; n.y += n.vy; n.pulse += 0.015;
            if (n.x < 0 || n.x > W) n.vx *= -1;
            if (n.y < 0 || n.y > H) n.vy *= -1;
        }
        for (var i = 0; i < nodes.length; i++) {
            for (var j = i + 1; j < nodes.length; j++) {
                var a = nodes[i], b = nodes[j];
                var d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 130) {
                    var alpha = (1 - d / 130) * 0.25;
                    ctx.strokeStyle = 'rgba(0,170,255,' + alpha + ')';
                    ctx.lineWidth = 0.6;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
            var glow = (0.5 + 0.5 * Math.sin(nodes[i].pulse)) * 0.6;
            ctx.fillStyle = 'rgba(0,200,255,' + glow + ')';
            ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 1.5, 0, Math.PI * 2); ctx.fill();
        }
        if (!prefersReducedMotion) {
            animId = requestAnimationFrame(drawCircuit);
        }
    }

    if (!prefersReducedMotion) {
        drawCircuit();
    } else {
        // Draw a single static frame
        drawCircuit();
    }
})();

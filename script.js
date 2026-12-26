const links = document.querySelectorAll(".dock a");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll("section").forEach(s => observer.observe(s));

const canvas = document.getElementById("points");
const ctx = canvas.getContext("2d");
const code = document.getElementById("code");
const buttons = document.querySelectorAll(".steps button");
const colours = ["#22d3ee", "#a78bfa", "#fbbf24"];
const queries = [
    "SELECT * FROM raw_data;\n-- messy, scattered values",
    "DELETE duplicates;\n-- tidy rows, consistent format",
    "SELECT segment, COUNT(*)\nFROM clean_data GROUP BY segment;",
    "CREATE CHART insights;\n-- a clear picture for decisions"
];
const dots = Array.from({ length: 120 }, (_, i) => ({ x: Math.random(), y: Math.random(), rx: Math.random(), ry: Math.random(), i }));
let step = 0, typing, mouse = null, auto;

function target(d) {
    if (step === 0) return [d.rx, d.ry];
    if (step === 1) return [0.08 + (d.i % 15) * 0.06, 0.1 + Math.floor(d.i / 15) * 0.11];
    const g = d.i % 3;
    if (step === 2) return [0.2 + g * 0.3 + (d.rx - 0.5) * 0.18, 0.5 + (d.ry - 0.5) * 0.35];
    const n = Math.floor(d.i / 3), height = [20, 40, 30][g];
    if (n >= height) return [0.05 + d.rx * 0.9, 0.97];
    return [0.17 + g * 0.3 + (n % 4) * 0.022, 0.9 - Math.floor(n / 4) * 0.075];
}

function show(next) {
    step = next;
    buttons.forEach((b, i) => b.classList.toggle("on", i === step));
    clearInterval(typing);
    let n = 0;
    typing = setInterval(() => {
        code.textContent = queries[step].slice(0, ++n);
        if (n >= queries[step].length) clearInterval(typing);
    }, 25);
}

function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w) { canvas.width = w; canvas.height = h; }
    ctx.clearRect(0, 0, w, h);
    dots.forEach(d => {
        const [tx, ty] = target(d);
        d.x += (tx - d.x) * 0.07;
        d.y += (ty - d.y) * 0.07;
        let x = d.x * w, y = d.y * h;
        if (mouse) {
            const dx = x - mouse[0], dy = y - mouse[1], dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < 60) { x += dx / dist * (60 - dist); y += dy / dist * (60 - dist); }
        }
        ctx.fillStyle = step < 2 ? "#64748b" : colours[d.i % 3];
        if (step === 1) ctx.fillStyle = "#5eead4";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    requestAnimationFrame(frame);
}

buttons.forEach(b => b.onclick = () => { clearInterval(auto); show(Number(b.dataset.step)); });
canvas.onpointermove = e => mouse = [e.offsetX, e.offsetY];
canvas.onpointerleave = () => mouse = null;
show(0);
auto = setInterval(() => show((step + 1) % 4), 4000);
frame();

// Glowing data cursor (mouse only)
if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const trail = Array.from({ length: 10 }, (_, i) => {
        const dot = document.createElement("div");
        dot.className = "glow";
        dot.style.scale = 1 - i * 0.08;
        dot.style.opacity = 0;
        document.body.appendChild(dot);
        return { dot, x: 0, y: 0 };
    });
    let px = 0, py = 0, seen = false;
    addEventListener("pointermove", e => {
        px = e.clientX;
        py = e.clientY;
        if (!seen) trail.forEach((t, i) => { t.x = px; t.y = py; t.dot.style.opacity = 1 - i * 0.09; });
        seen = true;
    });
    (function follow() {
        let x = px, y = py;
        trail.forEach(t => {
            t.x += (x - t.x) * 0.4;
            t.y += (y - t.y) * 0.4;
            t.dot.style.translate = `${t.x}px ${t.y}px`;
            x = t.x;
            y = t.y;
        });
        requestAnimationFrame(follow);
    })();
}

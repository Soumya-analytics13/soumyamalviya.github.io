const links = document.querySelectorAll(".dock a");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
}, { rootMargin: "0px 0px -40% 0px" });
document.querySelectorAll("section").forEach(s => observer.observe(s));

const data = {
    products: [["Maggi Noodles", 11003], ["Maggi Masala", 9155], ["Milkybar", 8623], ["Milkmaid", 8203], ["KitKat", 7770]],
    regions: [["East", 110], ["North", 141], ["South", 119], ["West", 130]]
};
const chart = document.getElementById("chart");
const readout = document.getElementById("readout");

function draw(name) {
    const max = Math.max(...data[name].map(d => d[1]));
    chart.innerHTML = "";
    data[name].forEach(([label, value]) => {
        const bar = document.createElement("button");
        bar.textContent = label;
        bar.style.height = "0%";
        bar.onclick = () => readout.textContent = label + ": " + value.toLocaleString("en-IN") + (name === "products" ? " units" : " orders");
        chart.appendChild(bar);
        setTimeout(() => bar.style.height = value / max * 100 + "%", 50);
    });
}
document.querySelectorAll(".tabs button").forEach(tab => tab.onclick = () => {
    document.querySelectorAll(".tabs button").forEach(t => t.classList.toggle("on", t === tab));
    draw(tab.dataset.set);
});
draw("products");

const bubble = document.querySelector(".bubble");
document.querySelectorAll(".float").forEach(icon => icon.onclick = () => bubble.textContent = icon.dataset.say);

document.querySelector(".hero").addEventListener("pointermove", e => {
    document.querySelectorAll(".float").forEach((icon, i) => {
        icon.style.setProperty("--mx", (e.clientX / innerWidth - 0.5) * (i + 1) * 12 + "px");
        icon.style.setProperty("--my", (e.clientY / innerHeight - 0.5) * (i + 1) * 12 + "px");
    });
});

const counter = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    counter.unobserve(entry.target);
    const end = Number(entry.target.dataset.count);
    const decimals = end % 1 ? 2 : 0;
    let step = 0;
    const timer = setInterval(() => {
        entry.target.textContent = (end * ++step / 40).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
        if (step === 40) clearInterval(timer);
    }, 30);
}));
document.querySelectorAll("[data-count]").forEach(n => counter.observe(n));

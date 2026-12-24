
// 1. Smooth navigation for website links

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#') && targetId.length > 1) {
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});


// 2. Display a welcome message in the console

console.log("Welcome to Soumya Malviya's Business Analyst Portfolio!");


// 3. Automatically update footer year

const footer = document.querySelector('footer');

if (footer) {
    footer.innerHTML =
        `<p>© ${new Date().getFullYear()} Soumya Malviya. All rights reserved.</p>`;
}


// 4. Highlight navigation links when clicked

document.querySelectorAll('nav ul a').forEach(link => {

    link.addEventListener('click', function() {

        document.querySelectorAll('nav ul a').forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });

});

(() => {
    const add = (tag, parent, text = "", cls = "") => {
        const el = document.createElement(tag);
        el.textContent = text;
        el.className = cls;
        parent.appendChild(el);
        return el;
    };

    const bar = add("div", document.body, "", "progress");
    const top = add("button", document.body, "↑", "to-top");
    top.setAttribute("aria-label", "Back to top");
    top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
    addEventListener("scroll", () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.width = (max ? scrollY / max * 100 : 0) + "%";
        top.style.display = scrollY > 400 ? "block" : "none";
    });

    const headline = document.querySelector(".hero h2");
    const full = headline.textContent;
    let i = 0;
    const typing = setInterval(() => {
        headline.textContent = full.slice(0, ++i);
        if (i >= full.length) clearInterval(typing);
    }, 45);

    const skills = document.querySelector("#skills p");
    const names = skills.textContent.split("|");
    skills.textContent = "";
    names.forEach(n => add("span", skills, n.trim(), "chip"));
})();

(() => {
    addEventListener("pointermove", e => {
        document.body.style.setProperty("--x", e.clientX + "px");
        document.body.style.setProperty("--y", e.clientY + "px");
    });

    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("pointermove", e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform =
                `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
        });
        card.addEventListener("pointerleave", () => card.style.transform = "");
    });
})();


const links = document.querySelectorAll(".dock a");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
}, { rootMargin: "0px 0px -40% 0px" });
document.querySelectorAll("section").forEach(s => observer.observe(s));

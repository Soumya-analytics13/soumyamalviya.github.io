const links = document.querySelectorAll(".dock a");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
}, { rootMargin: "0px 0px -40% 0px" });
document.querySelectorAll("section").forEach(s => observer.observe(s));

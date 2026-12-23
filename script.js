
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

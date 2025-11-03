/* ==== HAMBURGER MENU TOGGLE ==== */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

/* ==== ACTIVE NAV LINK ON SCROLL ==== */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100; // Adjusted for header height
        const sectionId = current.getAttribute("id");

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector(".nav-menu a[href*=" + sectionId + "]").classList.add("active");
        } else {
            document.querySelector(".nav-menu a[href*=" + sectionId + "]").classList.remove("active");
        }
    });
}
window.addEventListener("scroll", scrollActive);


/* ==== FADE-IN ANIMATION ON SCROLL ==== */
// Add the 'fade-in' class to all sections you want to animate
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
});

const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.1, // 10% of the item must be on screen
    rootMargin: "0px 0px -50px 0px" // Start 50px before it enters
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add("visible");
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
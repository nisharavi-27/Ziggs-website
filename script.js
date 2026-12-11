
// ============================
// ZIGGS IMAGE SLIDESHOW
// ============================

const slides = document.querySelectorAll(".slide");
const progressBars = document.querySelectorAll(".progress-bar");

const nextButton = document.getElementById("nextSlide");
const prevButton = document.getElementById("prevSlide");

let currentSlide = 0;
let slideInterval;

const slideDuration = 6000;

function showSlide(index) {

    slides[currentSlide].classList.remove("active");
    progressBars[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    progressBars[currentSlide].classList.add("active");

}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function startSlideshow() {

    clearInterval(slideInterval);

    slideInterval = setInterval(() => {
        nextSlide();
    }, slideDuration);

}

nextButton.addEventListener("click", () => {
    nextSlide();
    startSlideshow();
});

prevButton.addEventListener("click", () => {
    previousSlide();
    startSlideshow();
});

startSlideshow();


// ============================
// MOBILE HAMBURGER MENU
// ============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");
    menuToggle.classList.toggle("open");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// CLOSE MENU WHEN A LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// PAUSE SLIDESHOW WHEN USER PREFERS REDUCED MOTION

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    clearInterval(slideInterval);
}

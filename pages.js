
// ============================
// ZIGGS INNER PAGE NAVIGATION
// ============================

const pageMenu = document.getElementById("pageMenuToggle");
const pageNavigation = document.getElementById("pageNav");

if (pageMenu && pageNavigation) {

    pageMenu.addEventListener("click", () => {

        pageNavigation.classList.toggle("show");
        pageMenu.classList.toggle("open");

        const isOpen = pageNavigation.classList.contains("show");

        pageMenu.setAttribute("aria-expanded", isOpen);

    });

    pageNavigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            pageNavigation.classList.remove("show");
            pageMenu.classList.remove("open");
            pageMenu.setAttribute("aria-expanded", "false");

        });

    });
}


// ============================
// ZIGGS COLLECTION SLIDERS
// ============================

function createZiggsGallery(trackId, prevId, nextId, counterId, progressId) {

    const galleryTrack = document.getElementById(trackId);
    const previousButton = document.getElementById(prevId);
    const nextButton = document.getElementById(nextId);
    const counter = document.getElementById(counterId);
    const progress = document.getElementById(progressId);

    if (!galleryTrack || !previousButton || !nextButton) return;

    const galleryItems = galleryTrack.querySelectorAll(".gallery-item");

    if (!galleryItems.length) return;

    let galleryIndex = 0;

    function visibleItems() {
        return window.innerWidth <= 650 ? 1 : 3;
    }

    function maxIndex() {
        return Math.max(0, galleryItems.length - visibleItems());
    }

    function updateGallery() {

        galleryIndex = Math.min(galleryIndex, maxIndex());

        const itemWidth = galleryItems[0].getBoundingClientRect().width;

        galleryTrack.style.transform =
            `translateX(-${galleryIndex * itemWidth}px)`;

        if (counter) {
            counter.textContent =
                `${String(galleryIndex + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")}`;
        }

        if (progress) {
            const percentage =
                ((galleryIndex + 1) / galleryItems.length) * 100;

            progress.style.width = percentage + "%";
        }

        previousButton.disabled = galleryIndex === 0;
        nextButton.disabled = galleryIndex === maxIndex();

        previousButton.style.opacity =
            galleryIndex === 0 ? "0.4" : "1";

        nextButton.style.opacity =
            galleryIndex === maxIndex() ? "0.4" : "1";
    }

    nextButton.addEventListener("click", () => {

        if (galleryIndex < maxIndex()) {
            galleryIndex++;
            updateGallery();
        }

    });

    previousButton.addEventListener("click", () => {

        if (galleryIndex > 0) {
            galleryIndex--;
            updateGallery();
        }

    });

    window.addEventListener("resize", () => {
        galleryIndex = 0;
        updateGallery();
    });

    updateGallery();
}


// MEN SLIDER

createZiggsGallery(
    "menTrack",
    "menPrev",
    "menNext",
    "menCounter",
    "menProgress"
);


// WOMEN SLIDER

createZiggsGallery(
    "womenTrack",
    "womenPrev",
    "womenNext",
    "womenCounter",
    "womenProgress"
);

// ==============================
// ZIGGS APPOINTMENT POPUP
// ==============================

const appointmentPopup = document.getElementById("appointmentPopup");
const closeAppointment = document.getElementById("closeAppointment");
const appointmentForm = document.getElementById("appointmentForm");

// Open popup buttons
const appointmentButtons = document.querySelectorAll(
    ".page-book-btn, .book-appointment-btn"
);

appointmentButtons.forEach(button => {
    button.addEventListener("click", function(event) {
        event.preventDefault();
        appointmentPopup.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

// Close popup
closeAppointment.addEventListener("click", function() {
    appointmentPopup.classList.remove("active");
    document.body.style.overflow = "";
});

// Close when clicking outside the form
appointmentPopup.addEventListener("click", function(event) {
    if (event.target === appointmentPopup) {
        appointmentPopup.classList.remove("active");
        document.body.style.overflow = "";
    }
});

// Close using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        appointmentPopup.classList.remove("active");
        document.body.style.overflow = "";
    }
});

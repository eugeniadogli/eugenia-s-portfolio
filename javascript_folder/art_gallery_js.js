const galleryRevealElements = document.querySelectorAll(
    ".gallery-header-content, .artwork-card, .gallery-end"
);

document.body.classList.add("has-gallery-reveals");
galleryRevealElements.forEach((element) => element.classList.add("gallery-scroll-reveal"));

if ("IntersectionObserver" in window) {
    const galleryRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
    }, { threshold: 0.15 });

    galleryRevealElements.forEach((element) => galleryRevealObserver.observe(element));
} else {
    galleryRevealElements.forEach((element) => element.classList.add("is-visible"));
}

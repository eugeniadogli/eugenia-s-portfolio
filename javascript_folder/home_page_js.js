const introContent = document.querySelectorAll("#name-banner .name-layout, #welcome");
const scrollSections = document.querySelectorAll("#about, #purpose, #expectations");

document.body.classList.add("has-fade-in");
introContent.forEach((element) => element.classList.add("fade-in-on-load"));
scrollSections.forEach((section) => section.classList.add("scroll-reveal"));

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
    }, { threshold: 0.15 });

    scrollSections.forEach((section) => revealObserver.observe(section));
} else {
    scrollSections.forEach((section) => section.classList.add("is-visible"));
}
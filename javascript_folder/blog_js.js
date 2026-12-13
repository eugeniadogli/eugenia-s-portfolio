const journalRevealElements = document.querySelectorAll(
    ".blog_intro, .thought-heading, .thought-preview, .journal-note, .blog-end"
);

document.body.classList.add("has-journal-reveals");
journalRevealElements.forEach((element) => element.classList.add("journal-scroll-reveal"));

if ("IntersectionObserver" in window) {
    const journalRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
    }, { threshold: 0.15 });

    journalRevealElements.forEach((element) => journalRevealObserver.observe(element));
} else {
    journalRevealElements.forEach((element) => element.classList.add("is-visible"));
}

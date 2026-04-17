const allSection = document.querySelectorAll(".section");
const section1 = document.querySelector("#section__1");
const section2 = document.querySelector("#section__2");

const revealSection = function (entries, observer) {
  entries.forEach((entry) => {
    console.log(entry);

    if (!entry.isIntersecting) return;

    entry.target.classList.remove("section--hidden");

    // observer.unobserve(entry.target);
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

allSection.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add("section--hidden");
});

//STICKY NAV
const header = document.querySelector(".header");
const trigger = document.querySelector(".trigger");
const placeholder = document.querySelector(".header-placeholder");
const headerHeight = header.getBoundingClientRect().height;

const stickyNav = function (entries) {
  const [entry] = entries;

  if (!entry.isIntersecting) {
    header.classList.add("sticky");
    placeholder.style.height = `${headerHeight}px`;
  } else {
    header.classList.remove("sticky");
    placeholder.style.height = `0px`;
  }
};

const triggerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: "0px",
});

triggerObserver.observe(trigger);

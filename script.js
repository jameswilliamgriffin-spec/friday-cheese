const root = document.documentElement;
const parallaxItems = document.querySelectorAll("[data-parallax]");
const revealItems = document.querySelectorAll(".reveal");
const form = document.querySelector("#club-form");
const formMessage = document.querySelector("#form-message");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach(item => revealObserver.observe(item));

const updatePointer = event => {
  const x = (event.clientX / window.innerWidth) * 100;
  const y = (event.clientY / window.innerHeight) * 100;
  root.style.setProperty("--mx", `${x}%`);
  root.style.setProperty("--my", `${y}%`);

  parallaxItems.forEach(item => {
    const strength = Number(item.dataset.parallax);
    const moveX = (event.clientX - window.innerWidth / 2) * strength * 0.08;
    const moveY = (event.clientY - window.innerHeight / 2) * strength * 0.08;
    item.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
  });
};

const updateMagnet = event => {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  target.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px) translateY(-3px)`;
};

const resetMagnet = event => {
  event.currentTarget.style.transform = "";
};

document.addEventListener("pointermove", updatePointer, { passive: true });
document.querySelectorAll(".magnetic").forEach(button => {
  button.addEventListener("pointermove", updateMagnet);
  button.addEventListener("pointerleave", resetMagnet);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  formMessage.textContent = "Welcome to the club 🧀";
  form.classList.add("is-complete");
  form.reset();
});

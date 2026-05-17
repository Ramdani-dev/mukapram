document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute("href"));
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); }
      document.querySelector(".nav-links").classList.remove("open");
      document.querySelector(".hamburger").classList.remove("active");
    });
  });

  // Navbar scroll
  const nav = document.querySelector(".navbar");
  window.addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 50));

  // Hamburger
  const ham = document.querySelector(".hamburger");
  ham.addEventListener("click", () => {
    ham.classList.toggle("active");
    document.querySelector(".nav-links").classList.toggle("open");
  });

  // Scroll reveal
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

  // Active nav link
  const secs = document.querySelectorAll("[id]");
  const links = document.querySelectorAll(".nav-links a");
  window.addEventListener("scroll", () => {
    let cur = "";
    secs.forEach(s => { if (scrollY >= s.offsetTop - 130) cur = s.id; });
    links.forEach(l => {
      l.classList.toggle("active", l.getAttribute("href") === "#" + cur);
    });
  });

  // Back to top
  const btn = document.querySelector(".back-to-top");
  window.addEventListener("scroll", () => btn.classList.toggle("show", scrollY > 500));
  btn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  // Lightbox
  const modal = document.querySelector(".modal-overlay");
  const mImg = modal.querySelector("img");
  document.querySelectorAll(".gallery-item img").forEach(img => {
    img.addEventListener("click", () => { mImg.src = img.src; modal.classList.add("active"); });
  });
  modal.querySelector(".modal-close").addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("active"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") modal.classList.remove("active"); });
});

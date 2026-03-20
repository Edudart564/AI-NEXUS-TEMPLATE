document.addEventListener("DOMContentLoaded", () => {
  // Initialize Scroll Animations
  AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
  });

  // Form Logic
  const form = document.getElementById("ai-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Visual feedback effect on button
    const btn = form.querySelector("button");
    const originalText = btn.innerText;

    btn.innerText = "PROCESSING DATA...";
    btn.style.opacity = "0.7";

    setTimeout(() => {
      alert("Request sent to the agency's brain! We will contact you shortly.");
      btn.innerText = originalText;
      btn.style.opacity = "1";
      form.reset();
    }, 2000);
  });

  // Subtle background glow movement effect
  document.addEventListener("mousemove", (e) => {
    const glow = document.querySelector(".bg-glow");
    const x = e.clientX;
    const y = e.clientY;
    glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 242, 254, 0.07) 0%, transparent 40%)`;
  });
});

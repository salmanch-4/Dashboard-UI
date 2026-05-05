gsap.from(".sidebar", {
  x: -100,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
});

gsap.from(".topbar", {
  y: -50,
  opacity: 0,
  duration: 1,
  delay: 0.3,
  ease: "power2.out"
});

gsap.from(".stat-card", {
  y: 40,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  delay: 0.6,
  ease: "power2.out"
});
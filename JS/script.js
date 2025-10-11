// loading startTransition/////////////////////
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const content = document.getElementById("content");

  // Fade-out animation
  loader.style.transition = "opacity 0.5s ease";
  loader.style.opacity = "0";

  // Hide loader after fade
  setTimeout(() => {
    loader.style.display = "none";
    content.style.display = "block";
  }, 500);
});
// loading end///////////////////////////
// mouse follower start////////////////////
// === Select elements ===
const cursor = document.querySelector('.cursor');
const headings = document.querySelectorAll('h1, h2');

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;
const speed = parseFloat(getComputedStyle(document.documentElement)
  .getPropertyValue('--follow-speed'));

// === Smooth cursor motion ===
function animate() {
  currentX += (mouseX - currentX) * speed;
  currentY += (mouseY - currentY) * speed;
  cursor.style.left = `${currentX - cursor.offsetWidth / 2}px`;
  cursor.style.top = `${currentY - cursor.offsetHeight / 2}px`;
  requestAnimationFrame(animate);
}

// === Track mouse position ===
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// === Hover effect on text ===
headings.forEach((el) => {
  el.addEventListener('mouseenter', () => cursor.classList.add('active'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
});

// === Start animation ===
animate();

// mouse animetion/////////////////////////////

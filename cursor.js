document.addEventListener('DOMContentLoaded', () => {
  const cursor = document.querySelector('.cursor');

  if (!cursor) {
    console.warn("Custom cursor element not found!");
    return;
  }

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });

  // Optional: hide when mouse leaves window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });
});
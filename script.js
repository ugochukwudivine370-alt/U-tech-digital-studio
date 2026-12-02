// Welcome message
console.log("Welcome to U-Tech Digital Studio!");

// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function() {
    console.log("Navigation clicked:", this.textContent);
  });
});
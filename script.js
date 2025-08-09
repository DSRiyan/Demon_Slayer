const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    cards.forEach(card => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});



const sparksContainer = document.querySelector('.sparks-container');

function createSpark() {
  const spark = document.createElement('div');
  spark.classList.add('spark');

  // Random horizontal position
  spark.style.left = `${Math.random() * 100}%`;

  // Random size and delay
  const size = Math.random() * 4 + 2;
  spark.style.width = `${size}px`;
  spark.style.height = `${size}px`;
  spark.style.animationDuration = `${2 + Math.random() * 2}s`;
  spark.style.animationDelay = `${Math.random() * 2}s`;

  sparksContainer.appendChild(spark);

  // Remove after animation
  setTimeout(() => {
    spark.remove();
  }, 4000);
}

// Create sparks continuously
setInterval(createSpark, 150);


const goTopBtn = document.getElementById("goTopBtn");

// Show button when scrolled down
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    goTopBtn.classList.add("show");
  } else {
    goTopBtn.classList.remove("show");
  }
});

// Scroll smoothly to top
goTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

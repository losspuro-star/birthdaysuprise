const carousel = document.querySelector('.carousel');
const papers = document.querySelectorAll('.paper');
let currentIndex = 0;

function autoScroll() {
  currentIndex = (currentIndex + 1) % papers.length;
  const scrollX = currentIndex * window.innerWidth;
  carousel.scrollTo({ left: scrollX, behavior: 'smooth' });
}

// Scroll every 4 seconds
setInterval(autoScroll, 4000);
const track = document.getElementById('carouselTrack');
const cards = document.querySelectorAll('.carousel-card');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
let currentIndex = 0;
const visibleCards = window.innerWidth >= 1200 ? 4 : window.innerWidth > 900 ? 3 : 1; // Responsive

function updateCarousel() {
  const cardWidth = cards[0].offsetWidth + 32; // card width + gap
  const maxIndex = cards.length - visibleCards;
  if (currentIndex < 0) currentIndex = 0;
  if (currentIndex > maxIndex) currentIndex = maxIndex;
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}
prevBtn.onclick = () => {
  currentIndex--;
  updateCarousel();
}
nextBtn.onclick = () => {
  currentIndex++;
  updateCarousel();
}
window.addEventListener('resize', updateCarousel);
updateCarousel();
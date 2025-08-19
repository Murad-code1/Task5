const slider = document.getElementById('slider');
const cards = document.querySelectorAll('.card');
const totalCards = cards.length;

const firstClones = [];
const lastClones = [];

for (let i = 0; i < 3; i++) {
  firstClones.push(cards[i].cloneNode(true));
  lastClones.push(cards[totalCards - 1 - i].cloneNode(true));
}

lastClones.reverse().forEach(clone => slider.prepend(clone));
firstClones.forEach(clone => slider.append(clone));

let currentIndex = 3;
const cardWidthPercent = 100 / 3;

slider.style.transform = `translateX(${-currentIndex * cardWidthPercent}%)`;

function updateSlider(animate = true) {
  slider.style.transition = animate ? 'transform 0.5s ease-in-out' : 'none';
  slider.style.transform = `translateX(${-currentIndex * cardWidthPercent}%)`;
}

function nextSlide() {
  currentIndex++;
  updateSlider();
}

function prevSlide() {
  currentIndex--;
  updateSlider();
}

slider.addEventListener('transitionend', () => {
  if (currentIndex >= totalCards + 3) {
    currentIndex = 3;
    updateSlider(false);
  }
  if (currentIndex < 3) {
    currentIndex = totalCards + 2;
    updateSlider(false);
  }
});

// Cart counter
const cartCount = document.querySelector(".cart-count");
let count = 0;

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    count++;
    cartCount.textContent = count;
  }
});

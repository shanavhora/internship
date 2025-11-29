// Simple Image Slider Function (Rooms Page)
let currentIndex = 0;

function nextImage(id) {
  const images = document.querySelectorAll(`#${id} .slide-img`);
  images[currentIndex].style.display = "none";
  currentIndex = (currentIndex + 1) % images.length;
  images[currentIndex].style.display = "block";
}

function prevImage(id) {
  const images = document.querySelectorAll(`#${id} .slide-img`);
  images[currentIndex].style.display = "none";
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  images[currentIndex].style.display = "block";
}

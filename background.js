"use strict";

const imageFiles = [
  "download.png",
  "wall.png",
  "wall2.png",
  "wall3.png",
  "wall4.png",
  "wall5.png",
  "wall6.png"
];
const slides = document.querySelectorAll(".background-slide");

if (slides.length !== 2) {
  throw new Error("The background slideshow requires exactly two slide layers.");
}

let shuffledImages = [];
let imageIndex = 0;
let activeSlide = 0;
let currentImage = "";

function shuffleImages() {
  shuffledImages = imageFiles.slice();
  for (let index = shuffledImages.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledImages[index], shuffledImages[randomIndex]] =
      [shuffledImages[randomIndex], shuffledImages[index]];
  }

  if (shuffledImages.length > 1 && shuffledImages[0] === currentImage) {
    [shuffledImages[0], shuffledImages[1]] = [shuffledImages[1], shuffledImages[0]];
  }
  imageIndex = 0;
}

function showNextImage() {
  if (imageIndex >= shuffledImages.length) {
    shuffleImages();
  }

  const nextImage = shuffledImages[imageIndex];
  imageIndex += 1;

  const nextSlide = 1 - activeSlide;
  slides[nextSlide].style.backgroundImage = `url("${nextImage}")`;
  slides[nextSlide].classList.add("is-active");
  slides[activeSlide].classList.remove("is-active");
  activeSlide = nextSlide;
  currentImage = nextImage;
}

shuffleImages();
showNextImage();

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(showNextImage, 7000);
}

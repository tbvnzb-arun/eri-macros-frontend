// Keep external image requests resilient while imagery is sourced from Unsplash.
document.querySelectorAll('img[data-unsplash]').forEach((image) => {
  image.src = image.dataset.unsplash;
  image.addEventListener('error', () => {
    image.hidden = true;
    image.closest('.hero-product-image, .story-art')?.classList.add('image-unavailable');
  }, { once: true });
});

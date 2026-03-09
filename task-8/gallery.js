const largeImage = document.getElementById('large-image');
const caption = document.getElementById('caption');
const thumbs = document.querySelectorAll('.thumbnails img');

thumbs.forEach((thumb, idx) => {
  thumb.addEventListener('click', () => {
    thumbs.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    largeImage.src = thumb.dataset.large;
    caption.textContent = `Image ${idx + 1}`;
  });
});
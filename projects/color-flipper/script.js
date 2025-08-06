const flipBtn = document.querySelector('#flipBtn');
const container = document.querySelector('#colorFlipper');

flipBtn.addEventListener('click', () => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  const color = `rgb(${r}, ${g}, ${b})`;
  container.style.backgroundColor = color;
});

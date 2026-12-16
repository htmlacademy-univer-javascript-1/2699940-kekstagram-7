
const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

let currentScale = MAX_SCALE;

const updateScale = () => {
  scaleValue.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / 100})`;
};

const onScaleSmallerClick = () => {
  currentScale = Math.max(MIN_SCALE, currentScale - SCALE_STEP);
  updateScale();
};

const onScaleBiggerClick = () => {
  currentScale = Math.min(MAX_SCALE, currentScale + SCALE_STEP);
  updateScale();
};

const resetScale = () => {
  currentScale = MAX_SCALE;
  updateScale();
};

scaleSmaller.addEventListener('click', onScaleSmallerClick);
scaleBigger.addEventListener('click', onScaleBiggerClick);

updateScale();

export { resetScale };

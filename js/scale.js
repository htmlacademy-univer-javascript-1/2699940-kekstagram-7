
const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const scaleSmallerElement = document.querySelector('.scale__control--smaller');
const scaleBiggerElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewImageElement = document.querySelector('.img-upload__preview img');

let currentScale = MAX_SCALE;

// Обновление масштаба изображения
const updateScale = () => {
  scaleValueElement.value = `${currentScale}%`;
  previewImageElement.style.transform = `scale(${currentScale / 100})`;
};

// Уменьшение масштаба
const onScaleSmallerClick = () => {
  currentScale = Math.max(MIN_SCALE, currentScale - SCALE_STEP);
  updateScale();
};

// Увеличение масштаба
const onScaleBiggerClick = () => {
  currentScale = Math.min(MAX_SCALE, currentScale + SCALE_STEP);
  updateScale();
};

// Сброс масштаба
const resetScale = () => {
  currentScale = MAX_SCALE;
  updateScale();
};

// Обработчики событий
scaleSmallerElement.addEventListener('click', onScaleSmallerClick);
scaleBiggerElement.addEventListener('click', onScaleBiggerClick);

// Начальная установка масштаба
updateScale();

export { resetScale };

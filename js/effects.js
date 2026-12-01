
const effectsList = document.querySelector('.effects__list');
const previewImage = document.querySelector('.img-upload__preview img');

const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelInput = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');

const EFFECTS = {
  chrome: {
    filter: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: ''
  },
  sepia: {
    filter: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: ''
  },
  marvin: {
    filter: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%'
  },
  phobos: {
    filter: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px'
  },
  heat: {
    filter: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: ''
  }
};

let currentEffect = 'none';

// Создаём слайдер
noUiSlider.create(sliderElement, {
  range: {
    min: 0,
    max: 100
  },
  start: 100,
  step: 1,
  connect: 'lower'
});

// По умолчанию эффект оригинальный
effectLevelContainer.classList.add('hidden');

// Обновляем эффект при перемещении слайдера
sliderElement.noUiSlider.on('update', () => {
  const value = Number(sliderElement.noUiSlider.get());

  effectLevelInput.value = value;

  const effect = EFFECTS[currentEffect];

  if (!effect) {
    previewImage.style.removeProperty('filter');
    return;
  }

  previewImage.style.filter =
    `${effect.filter}(${value}${effect.unit})`;
});

// Сбрасываем настройки слайдера
const resetSlider = () => {
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: 0,
      max: 100
    },
    step: 1
  }, false);

  sliderElement.noUiSlider.set(100);
};

// Переключаем эффекты
effectsList.addEventListener('change', (evt) => {
  if (!evt.target.matches('.effects__radio')) {
    return;
  }

  currentEffect = evt.target.value;

  if (currentEffect === 'none') {
    effectLevelContainer.classList.add('hidden');
    resetSlider();
    return;
  }

  const effect = EFFECTS[currentEffect];

  effectLevelContainer.classList.remove('hidden');

  sliderElement.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step
  }, false);

  sliderElement.noUiSlider.set(effect.max);
});

// Полный сброс эффектов
const resetEffects = () => {
  currentEffect = 'none';

  document.querySelector('#effect-none').checked = true;

  effectLevelContainer.classList.add('hidden');

  previewImage.style.removeProperty('filter');

  resetSlider();

  effectLevelInput.value = 100;
};

export { resetEffects };

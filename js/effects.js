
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

const effectsListElement = document.querySelector('.effects__list');
const previewImageElement = document.querySelector('.img-upload__preview img');
const effectLevelContainerElement = document.querySelector('.img-upload__effect-level');
const effectLevelInputElement = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');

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
effectLevelContainerElement.classList.add('hidden');

// Обновляем эффект при перемещении слайдера
sliderElement.noUiSlider.on('update', () => {
  const value = Number(sliderElement.noUiSlider.get());

  effectLevelInputElement.value = value;

  const effect = EFFECTS[currentEffect];

  if (!effect) {
    previewImageElement.style.removeProperty('filter');
    return;
  }

  previewImageElement.style.filter =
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
effectsListElement.addEventListener('change', (evt) => {
  if (!evt.target.matches('.effects__radio')) {
    return;
  }

  currentEffect = evt.target.value;

  if (currentEffect === 'none') {
    effectLevelContainerElement.classList.add('hidden');
    resetSlider();
    return;
  }

  const effect = EFFECTS[currentEffect];

  effectLevelContainerElement.classList.remove('hidden');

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

  effectLevelContainerElement.classList.add('hidden');

  previewImageElement.style.removeProperty('filter');

  resetSlider();

  effectLevelInputElement.value = 100;
};

export { resetEffects };


import { debounce } from './util.js';
import { renderThumbnails } from './render-thumbnails.js';

const RANDOM_PICTURES_COUNT = 10;
const RERENDER_DELAY = 500;

// Получение случайных фотографий без повторений
const getRandomPictures = (pictures) => {
  const shuffledPictures = pictures.slice();

  for (let i = shuffledPictures.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffledPictures[i], shuffledPictures[randomIndex]] =
      [shuffledPictures[randomIndex], shuffledPictures[i]];
  }

  return shuffledPictures.slice(0, RANDOM_PICTURES_COUNT);
};

// Сортировка фотографий по количеству комментариев
const getDiscussedPictures = (pictures) =>
  pictures.slice().sort((a, b) => b.comments.length - a.comments.length);

// Инициализация фильтров
const initFilters = (pictures) => {
  const filtersElement = document.querySelector('.img-filters');
  const filtersForm = filtersElement.querySelector('.img-filters__form');

  const defaultButton = document.querySelector('#filter-default');
  const randomButton = document.querySelector('#filter-random');
  const discussedButton = document.querySelector('#filter-discussed');

  // Отображение фильтров после загрузки фотографий
  filtersElement.classList.remove('img-filters--inactive');

  // Отрисовка с задержкой 500 мс
  const renderFilteredPictures = debounce((filteredPictures) => {
    renderThumbnails(filteredPictures);
  }, RERENDER_DELAY);

  // Переключение активной кнопки
  const setActiveButton = (activeButton) => {
    filtersForm.querySelectorAll('.img-filters__button').forEach((button) => {
      button.classList.remove('img-filters__button--active');
    });

    activeButton.classList.add('img-filters__button--active');
  };

  // Обработка переключения фильтров
  const onFilterClick = (evt) => {
    const clickedButton = evt.target.closest('.img-filters__button');

    if (!clickedButton || clickedButton.classList.contains('img-filters__button--active')) {
      return;
    }

    setActiveButton(clickedButton);

    let filteredPictures = pictures;

    if (clickedButton === randomButton) {
      filteredPictures = getRandomPictures(pictures);
    }

    if (clickedButton === discussedButton) {
      filteredPictures = getDiscussedPictures(pictures);
    }

    if (clickedButton === defaultButton) {
      filteredPictures = pictures.slice();
    }

    renderFilteredPictures(filteredPictures);
  };

  filtersForm.addEventListener('click', onFilterClick);
};

export { initFilters };

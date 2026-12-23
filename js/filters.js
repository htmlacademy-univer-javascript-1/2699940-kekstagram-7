
import { debounce } from './util.js';
import { renderThumbnails } from './render-thumbnails.js';

const RANDOM_PICTURES_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_FILTER_CLASS = 'img-filters__button--active';
const FILTER_BUTTON_SELECTOR = '.img-filters__button';

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

const defaultFilterButtonElement = filtersFormElement.querySelector('#filter-default');
const randomFilterButtonElement = filtersFormElement.querySelector('#filter-random');
const discussedFilterButtonElement = filtersFormElement.querySelector('#filter-discussed');

const filterButtonElements = filtersFormElement.querySelectorAll(
  FILTER_BUTTON_SELECTOR
);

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

// Получение фотографий, отсортированных по количеству комментариев
const getDiscussedPictures = (pictures) =>
  pictures.slice().sort(
    (firstPicture, secondPicture) =>
      secondPicture.comments.length - firstPicture.comments.length
  );

// Переключение активной кнопки
const setActiveButton = (activeButtonElement) => {
  filterButtonElements.forEach((filterButtonElement) => {
    filterButtonElement.classList.remove(ACTIVE_FILTER_CLASS);
  });

  activeButtonElement.classList.add(ACTIVE_FILTER_CLASS);
};

// Получение фотографий для выбранного фильтра
const getFilteredPictures = (
  selectedFilterButtonElement,
  pictures,
  discussedPictures
) => {
  if (selectedFilterButtonElement === randomFilterButtonElement) {
    return getRandomPictures(pictures);
  }

  if (selectedFilterButtonElement === discussedFilterButtonElement) {
    return discussedPictures;
  }

  if (selectedFilterButtonElement === defaultFilterButtonElement) {
    return pictures.slice();
  }

  return null;
};

// Создание обработчика переключения фильтров
const createFilterClickHandler = (pictures, discussedPictures) => {
  const renderFilteredPictures = debounce(
    renderThumbnails,
    RERENDER_DELAY
  );

  return (evt) => {
    const selectedFilterButtonElement = evt.target.closest(
      FILTER_BUTTON_SELECTOR
    );

    if (
      !selectedFilterButtonElement ||
      selectedFilterButtonElement.classList.contains(ACTIVE_FILTER_CLASS)
    ) {
      return;
    }

    const filteredPictures = getFilteredPictures(
      selectedFilterButtonElement,
      pictures,
      discussedPictures
    );

    if (filteredPictures === null) {
      return;
    }

    setActiveButton(selectedFilterButtonElement);
    renderFilteredPictures(filteredPictures);
  };
};

// Инициализация фильтров
const initFilters = (pictures) => {
  const discussedPictures = getDiscussedPictures(pictures);

  filtersElement.classList.remove('img-filters--inactive');

  filtersFormElement.addEventListener(
    'click',
    createFilterClickHandler(pictures, discussedPictures)
  );
};

export { initFilters };

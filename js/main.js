
import { getData } from './api.js';
import { renderThumbnails } from './render-thumbnails.js';
import { initFilters } from './filters.js';
import './upload-form.js';

// Сообщение об ошибке загрузки фотографий
const showLoadError = () => {
  const errorTemplate = document.querySelector('#error');

  const errorElement = errorTemplate.content
    .firstElementChild
    .cloneNode(true);

  errorElement.querySelector('.error__title').textContent =
    'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  const errorButton = errorElement.querySelector('.error__button');

  errorButton.textContent = 'Закрыть';

  errorButton.addEventListener('click', () => {
    errorElement.remove();
  });

  document.body.append(errorElement);
};

// Получение фотографий с сервера
getData()
  .then((pictures) => {
    renderThumbnails(pictures);
    initFilters(pictures);
  })
  .catch(showLoadError);

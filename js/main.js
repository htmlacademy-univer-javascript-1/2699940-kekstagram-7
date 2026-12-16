
import { getData } from './api.js';
import { renderThumbnails } from './render-thumbnails.js';
import { initFilters } from './filters.js';
import './upload-form.js';

// Сообщение об ошибке загрузки фотографий
const showLoadError = () => {
  const errorElement = document.createElement('div');

  errorElement.classList.add('data-error');

  errorElement.textContent =
    'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.append(errorElement);
};

// Получение фотографий с сервера
getData()
  .then((pictures) => {
    renderThumbnails(pictures);
    initFilters(pictures);
  })
  .catch(showLoadError);

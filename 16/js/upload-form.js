
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';

const uploadForm = document.querySelector('#upload-select-image');

const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const hashtagInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

const defaultPreviewSrc = previewImage.src;
let previewObjectUrl = null;

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'text-help'
});

// Получение массива хеш-тегов
const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

// Проверка формата хеш-тегов
const isHashtagsFormatValid = (value) => {
  const hashtags = getHashtags(value);
  const pattern = /^#[a-zа-яё0-9]{1,19}$/i;

  return hashtags.every((hashtag) => pattern.test(hashtag));
};

// Проверка количества хеш-тегов
const isHashtagsCountValid = (value) => getHashtags(value).length <= 5;

// Проверка повторяющихся хеш-тегов
const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) =>
    hashtag.toLowerCase()
  );

  return new Set(hashtags).size === hashtags.length;
};

// Проверка длины комментария
const isDescriptionValid = (value) => value.length <= 140;

// Подключение валидаторов
pristine.addValidator(
  hashtagInput,
  isHashtagsFormatValid,
  'Неправильный формат хеш-тега.'
);

pristine.addValidator(
  hashtagInput,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хеш-тегов.'
);

pristine.addValidator(
  hashtagInput,
  isHashtagsUnique,
  'Хеш-теги не должны повторяться.'
);

pristine.addValidator(
  descriptionInput,
  isDescriptionValid,
  'Комментарий не должен превышать 140 символов.'
);

// Сброс предварительного просмотра фотографии
const resetPreview = () => {
  previewImage.src = defaultPreviewSrc;

  if (previewObjectUrl !== null) {
    URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = null;
  }
};

// Загрузка выбранной фотографии
const loadPreview = () => {
  const file = fileInput.files[0];

  if (!file) {
    return;
  }

  if (previewObjectUrl !== null) {
    URL.revokeObjectURL(previewObjectUrl);
  }

  previewObjectUrl = URL.createObjectURL(file);
  previewImage.src = previewObjectUrl;
};

// Активное сообщение
let activeMessage = null;

// Закрытие сообщения
const closeMessage = () => {
  if (activeMessage) {
    activeMessage.remove();
    activeMessage = null;
  }
};

// Показ сообщения об успехе или ошибке
const showMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const messageElement = template.content.firstElementChild.cloneNode(true);
  const messageButton = messageElement.querySelector(`.${type}__button`);

  messageButton.addEventListener('click', closeMessage);

  messageElement.addEventListener('click', (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  });

  activeMessage = messageElement;
  document.body.append(messageElement);
};

// Открытие формы
const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  pristine.reset();
  resetScale();
  resetEffects();
};

// Закрытие формы
const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  fileInput.value = '';

  resetPreview();
  pristine.reset();
  resetScale();
  resetEffects();
};

// Обработка клавиши Escape
const onDocumentKeydown = (evt) => {
  if (evt.key !== 'Escape') {
    return;
  }

  if (activeMessage) {
    closeMessage();
    return;
  }

  if (
    evt.target === hashtagInput ||
    evt.target === descriptionInput
  ) {
    return;
  }

  if (!uploadOverlay.classList.contains('hidden')) {
    closeUploadForm();
  }
};

// Выбор фотографии и открытие редактора
fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    loadPreview();
    openUploadForm();
  }
});

// Закрытие кнопкой
cancelButton.addEventListener('click', closeUploadForm);

// Обработка Escape
document.addEventListener('keydown', onDocumentKeydown);

// Отправка формы
uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  sendData(new FormData(uploadForm))
    .then(() => {
      closeUploadForm();
      showMessage('success');
    })
    .catch(() => {
      showMessage('error');
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});

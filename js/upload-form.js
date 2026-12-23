
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';

const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const uploadForm = document.querySelector('#upload-select-image');

const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const hashtagInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

const effectPreviews = document.querySelectorAll('.effects__preview');

const defaultPreviewSrc = previewImage.src;

const defaultEffectBackgrounds = Array.from(
  effectPreviews,
  (preview) => preview.style.backgroundImage
);

let previewObjectUrl = null;
let activeMessage = null;
let onDocumentKeydown = null;
let onMessageKeydown = null;

// Адрес отправки фотографии
uploadForm.action = 'https://32.javascript.htmlacademy.pro/kekstagram';

// Убираем ограничение HTML
descriptionInput.removeAttribute('maxlength');

// Настройки Pristine
const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'pristine-error'
});

// Получение массива хеш-тегов
const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

// Проверка формата хеш-тегов
const isHashtagsFormatValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => HASHTAG_PATTERN.test(hashtag));
};

// Проверка количества хеш-тегов
const isHashtagsCountValid = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS;

// Проверка повторяющихся хеш-тегов
const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) =>
    hashtag.toLowerCase()
  );

  return new Set(hashtags).size === hashtags.length;
};

// Проверка длины комментария
const isDescriptionValid = (value) =>
  value.length <= MAX_DESCRIPTION_LENGTH;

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

// Сброс предварительного просмотра
const resetPreview = () => {
  previewImage.src = defaultPreviewSrc;

  effectPreviews.forEach((preview, index) => {
    preview.style.backgroundImage = defaultEffectBackgrounds[index];
  });

  if (previewObjectUrl !== null) {
    URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = null;
  }
};

// Загрузка выбранного изображения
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

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewObjectUrl}")`;
  });
};

// Закрытие сообщения
const closeMessage = () => {
  if (!activeMessage) {
    return;
  }

  activeMessage.remove();
  activeMessage = null;

  if (onMessageKeydown !== null) {
    document.removeEventListener('keydown', onMessageKeydown);
    onMessageKeydown = null;
  }
};

// Показ сообщения об успехе или ошибке
const showMessage = (type) => {
  closeMessage();

  const template = document.querySelector(`#${type}`);
  const messageElement = template.content.firstElementChild.cloneNode(true);

  messageElement.style.zIndex = '3';

  const messageButton = messageElement.querySelector(`.${type}__button`);

  messageButton.addEventListener('click', closeMessage);

  // Закрытие по клику на подложку
  messageElement.addEventListener('click', (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  });

  activeMessage = messageElement;

  document.body.append(messageElement);

  // Обработчик Escape добавляется только при появлении сообщения
  onMessageKeydown = (evt) => {
    if (evt.key === 'Escape') {
      closeMessage();
      evt.stopPropagation();
    }
  };

  document.addEventListener('keydown', onMessageKeydown);
};

// Закрытие формы
const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Удаляем обработчик при закрытии формы
  if (onDocumentKeydown !== null) {
    document.removeEventListener('keydown', onDocumentKeydown);
    onDocumentKeydown = null;
  }

  uploadForm.reset();
  fileInput.value = '';

  submitButton.disabled = false;

  resetPreview();
  pristine.reset();
  resetScale();
  resetEffects();
};

// Открытие формы
const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  submitButton.disabled = false;

  pristine.reset();
  resetScale();
  resetEffects();

  // Защита от повторного добавления обработчика
  if (onDocumentKeydown !== null) {
    document.removeEventListener('keydown', onDocumentKeydown);
  }

  // Обработка Escape для формы
  onDocumentKeydown = (evt) => {
    if (evt.key !== 'Escape' || activeMessage) {
      return;
    }

    // Не закрываем форму при вводе текста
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

  document.addEventListener('keydown', onDocumentKeydown);
};

// Выбор фотографии
fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    loadPreview();
    openUploadForm();
  }
});

// Закрытие кнопкой
cancelButton.addEventListener('click', closeUploadForm);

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

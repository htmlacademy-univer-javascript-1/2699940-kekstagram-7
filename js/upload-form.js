
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('#upload-select-image');

const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');

const hashtagInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'text-help'
});

// Получение массива хеш-тегов
const getHashtags = (value) => {
  return value.trim().split(/\s+/).filter(Boolean);
};

// Проверка формата хеш-тегов
const isHashtagsFormatValid = (value) => {
  const hashtags = getHashtags(value);
  const pattern = /^#[a-zа-яё0-9]{1,19}$/i;

  return hashtags.every((hashtag) => pattern.test(hashtag));
};

// Проверка количества хеш-тегов
const isHashtagsCountValid = (value) => {
  return getHashtags(value).length <= 5;
};

// Проверка повторяющихся хеш-тегов
const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) =>
    hashtag.toLowerCase()
  );

  return new Set(hashtags).size === hashtags.length;
};

// Проверка длины комментария
const isDescriptionValid = (value) => {
  return value.length <= 140;
};

// Подключение проверок Pristine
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

  pristine.reset();
  resetScale();
  resetEffects();
};

// Закрытие формы по Escape
const onDocumentKeydown = (evt) => {
  if (
    evt.key === 'Escape' &&
    !uploadOverlay.classList.contains('hidden')
  ) {
    closeUploadForm();
  }
};

// Не закрываем форму при вводе текста
const onTextFieldKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

// Открытие формы после выбора фотографии
fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    openUploadForm();
  }
});

// Закрытие кнопкой
cancelButton.addEventListener('click', closeUploadForm);

// Обработчик Escape
document.addEventListener('keydown', onDocumentKeydown);

hashtagInput.addEventListener('keydown', onTextFieldKeydown);
descriptionInput.addEventListener('keydown', onTextFieldKeydown);

// Проверка формы перед отправкой
uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});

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

const getHashtags = (value) =>
  value.trim().split(/\s+/).filter(Boolean);

// Проверка правильности написания хештегов
const isHashtagsFormatValid = (value) => {
  const hashtags = getHashtags(value);
  const pattern = /^#[a-zа-яё0-9]{1,19}$/i;

  return hashtags.every((hashtag) => pattern.test(hashtag));
};

// Не больше пяти хештегов
const isHashtagsCountValid = (value) =>
  getHashtags(value).length <= 5;

// Хештеги не должны повторяться
const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) =>
    hashtag.toLowerCase()
  );

  return new Set(hashtags).size === hashtags.length;
};

// Комментарий не длиннее 140 символов
const isDescriptionValid = (value) => value.length <= 140;

pristine.addValidator(
  hashtagInput,
  isHashtagsFormatValid,
  'Неправильный формат хештега.'
);

pristine.addValidator(
  hashtagInput,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хештегов.'
);

pristine.addValidator(
  hashtagInput,
  isHashtagsUnique,
  'Хештеги не должны повторяться.'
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

// Закрытие по Escape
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

// Открываем форму после выбора файла
fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    openUploadForm();
  }
});

// Закрытие кнопкой
cancelButton.addEventListener('click', closeUploadForm);

// Закрытие клавишей Escape
document.addEventListener('keydown', onDocumentKeydown);

hashtagInput.addEventListener('keydown', onTextFieldKeydown);
descriptionInput.addEventListener('keydown', onTextFieldKeydown);

// Проверка перед отправкой
uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});

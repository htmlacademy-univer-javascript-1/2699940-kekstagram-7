
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('#upload-select-image');

const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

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

// Проверка формата хеш-тегов
const isHashtagsFormatValid = (value) => {
  const pattern = /^#[a-zа-яё0-9]{1,19}$/i;
  return getHashtags(value).every((hashtag) => pattern.test(hashtag));
};

// Проверка количества хеш-тегов
const isHashtagsCountValid = (value) =>
  getHashtags(value).length <= 5;

// Проверка повторяющихся хеш-тегов
const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) =>
    hashtag.toLowerCase()
  );

  return new Set(hashtags).size === hashtags.length;
};

// Проверка комментария
const isDescriptionValid = (value) => value.length <= 140;

pristine.addValidator(
  hashtagInput,
  isHashtagsFormatValid,
  'Хеш-тег должен начинаться с # и содержать только буквы и цифры. Максимум 20 символов.'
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

// Закрытие по клавише Escape
const onDocumentKeydown = (evt) => {
  if (
    evt.key === 'Escape' &&
    !uploadOverlay.classList.contains('hidden') &&
    !document.querySelector('.success, .error')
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

// Отображение сообщения
const showMessage = (templateId, buttonSelector) => {
  const template = document.querySelector(`#${templateId}`);
  const messageElement = template.content.firstElementChild.cloneNode(true);

  document.body.append(messageElement);

  const closeMessage = () => {
    messageElement.remove();
    document.removeEventListener('keydown', onMessageKeydown);
  };

  const onMessageKeydown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage();
    }
  };

  const onMessageClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  messageElement
    .querySelector(buttonSelector)
    .addEventListener('click', closeMessage);

  messageElement.addEventListener('click', onMessageClick);

  document.addEventListener('keydown', onMessageKeydown);
};

// Выбор фотографии
fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    openUploadForm();
  }
});

// Закрытие кнопкой
cancelButton.addEventListener('click', closeUploadForm);

// Обработчики Escape
document.addEventListener('keydown', onDocumentKeydown);

hashtagInput.addEventListener('keydown', onTextFieldKeydown);
descriptionInput.addEventListener('keydown', onTextFieldKeydown);

// Отправка формы
uploadForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  try {
    const response = await fetch(uploadForm.action, {
      method: 'POST',
      body: new FormData(uploadForm)
    });

    if (!response.ok) {
      throw new Error('Ошибка отправки формы');
    }

    closeUploadForm();
    showMessage('success', '.success__button');
  } catch (error) {
    showMessage('error', '.error__button');
  } finally {
    submitButton.disabled = false;
  }
});

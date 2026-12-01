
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

// Получаем массив хэш-тегов
const getHashtags = (value) =>
  value.trim().split(/\s+/).filter(Boolean);

// Проверяем хэш-теги
const isHashtagsValid = (value) => {
  const hashtags = getHashtags(value);

  const isCountValid = hashtags.length <= 5;

  const isLengthValid = hashtags.every(
    (hashtag) => hashtag.length <= 20
  );

  const hashtagPattern = /^#(?=.*[a-zа-яё])[a-zа-яё0-9]{1,19}$/i;

  const isFormatValid = hashtags.every(
    (hashtag) => hashtagPattern.test(hashtag)
  );

  const uniqueHashtags = new Set(
    hashtags.map((hashtag) => hashtag.toLowerCase())
  );

  const isUnique = uniqueHashtags.size === hashtags.length;

  return isCountValid && isLengthValid && isFormatValid && isUnique;
};

// Проверяем длину комментария
const isDescriptionValid = (value) => value.length <= 140;

// Подключаем проверки к Pristine
pristine.addValidator(
  hashtagInput,
  isHashtagsValid,
  'Проверьте хэш-теги: максимум 5, до 20 символов каждый, без повторов и спецсимволов.'
);

pristine.addValidator(
  descriptionInput,
  isDescriptionValid,
  'Комментарий не должен превышать 140 символов.'
);

// Открываем форму
const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  pristine.reset();
};

// Закрываем форму и очищаем поля
const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  fileInput.value = '';

  pristine.reset();
};

// Закрываем форму клавишей Escape
const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape' && !uploadOverlay.classList.contains('hidden')) {
    closeUploadForm();
  }
};

// Не закрываем форму при нажатии Escape
// во время ввода хэш-тегов или комментария
const onTextFieldKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

// Открываем форму после выбора фотографии
fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    openUploadForm();
  }
});

// Закрываем форму по кнопке
cancelButton.addEventListener('click', closeUploadForm);

// Закрываем форму по Escape
document.addEventListener('keydown', onDocumentKeydown);

// Обрабатываем Escape в текстовых полях
hashtagInput.addEventListener('keydown', onTextFieldKeydown);
descriptionInput.addEventListener('keydown', onTextFieldKeydown);

// Проверяем форму перед отправкой
uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});

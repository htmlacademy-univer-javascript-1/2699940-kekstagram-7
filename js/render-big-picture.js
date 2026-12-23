
const COMMENTS_PER_STEP = 5;

const bigPicture = document.querySelector('.big-picture');

const bigPictureImage = bigPicture.querySelector(
  '.big-picture__img img'
);
const likesCount = bigPicture.querySelector('.likes-count');
const commentsContainer = bigPicture.querySelector(
  '.social__comments'
);
const description = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector(
  '.social__comment-count'
);
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

// Элементы счётчика комментариев
commentCountBlock.innerHTML = `
  <span class="social__comment-shown-count">0</span>
  из
  <span class="social__comment-total-count">0</span>
  комментариев
`;

const shownCountElement = commentCountBlock.querySelector(
  '.social__comment-shown-count'
);
const totalCountElement = commentCountBlock.querySelector(
  '.social__comment-total-count'
);

let currentComments = [];
let shownCommentsCount = 0;
let onDocumentKeydown = null;

// Создание одного комментария
const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  avatar.width = 35;
  avatar.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;

  commentElement.append(avatar, text);

  return commentElement;
};

// Отрисовка следующих комментариев
const renderNextComments = () => {
  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_STEP
  );

  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.append(createComment(comment));
  });

  commentsContainer.append(fragment);

  shownCommentsCount += nextComments.length;

  shownCountElement.textContent = shownCommentsCount;
  totalCountElement.textContent = currentComments.length;

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

// Закрытие окна
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Удаляем обработчик Escape при закрытии окна
  if (onDocumentKeydown !== null) {
    document.removeEventListener('keydown', onDocumentKeydown);
    onDocumentKeydown = null;
  }
};

// Обработка Escape
const onKeydown = (evt) => {
  if (
    evt.key === 'Escape' &&
    !bigPicture.classList.contains('hidden')
  ) {
    closeBigPicture();
  }
};

// Открытие фотографии
const openBigPicture = (photo) => {
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;

  likesCount.textContent = photo.likes;
  description.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;

  commentsContainer.innerHTML = '';

  shownCountElement.textContent = '0';
  totalCountElement.textContent = currentComments.length;

  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  // Добавляем обработчик Escape только при открытии окна
  onDocumentKeydown = onKeydown;
  document.addEventListener('keydown', onDocumentKeydown);

  renderNextComments();
};

// Обработчики событий
commentsLoader.addEventListener('click', renderNextComments);
closeButton.addEventListener('click', closeBigPicture);

export { openBigPicture };

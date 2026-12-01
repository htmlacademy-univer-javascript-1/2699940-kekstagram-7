
import { openBigPicture } from './render-big-picture.js';

const picturesContainer = document.querySelector('.pictures');

const pictureTemplate = document
  .querySelector('#picture')
  .content
  .querySelector('.picture');

const createPicture = (photo) => {
  const pictureElement = pictureTemplate.cloneNode(true);

  const image = pictureElement.querySelector('.picture__img');

  image.src = photo.url;
  image.alt = photo.description;

  pictureElement.querySelector('.picture__likes').textContent = photo.likes;

  pictureElement.querySelector('.picture__comments').textContent =
    photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const renderThumbnails = (pictures) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach((photo) => {
    fragment.append(createPicture(photo));
  });

  picturesContainer.append(fragment);
};

export { renderThumbnails };

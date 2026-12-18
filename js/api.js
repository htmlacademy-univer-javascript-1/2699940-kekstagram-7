
const GET_DATA_URL = 'https://32.javascript.htmlacademy.pro/kekstagram/data';
const SEND_DATA_URL = 'https://32.javascript.htmlacademy.pro/kekstagram//';

// Получение фотографий с сервера
const getData = async () => {
  const response = await fetch(GET_DATA_URL);

  if (!response.ok) {
    throw new Error('Не удалось загрузить фотографии');
  }

  return response.json();
};

// Отправка фотографии на сервер
const sendData = async (formData) => {
  const response = await fetch(SEND_DATA_URL, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error('Не удалось отправить фотографию');
  }

  return response;
};

export { getData, sendData };

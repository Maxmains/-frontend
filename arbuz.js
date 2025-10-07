const iContact = document.getElementById('contact');
const iName = document.getElementById('name');
const iNumberCard = document.getElementById('number_card');
const iCvv = document.getElementById('cvv');
const iYear = document.getElementById('year');
const iResult = document.getElementById('result');


if (iResult) {
  iResult.classList.remove('novision');
}

iContact.addEventListener('submit', function (event) {
  event.preventDefault();
  const gNumberCard = iNumberCard.value;
  const gCvv = iCvv.value;
  const gYear = iYear.value;


  let processedResult = `

`;


  if (iResult) {
    iResult.classList.add('vision');
  }

  if (gNumberCard % 2 == 0 && gCvv >= 200 && gYear % 2 == 0) {
    processedResult = `
  `;
    if (gNumberCard % 2 == 0 && gCvv >= 200 && gYear % 3 == 0) {
      processedResult = `
  `;
      if (gNumberCard % 2 == 0 && gCvv >= 200 && gYear % 5 == 0) {
        processedResult = `
  `;
        if (gNumberCard % 2 == 0 && gCvv <= 200 && gYear % 3 == 0) {
          processedResult = `
  `;

        }
      }
    }
  }

  if (gNumberCard % 2 == 0 && gCvv >= 200 && gYear % 2 == 0) {
    processedResult = `
      <figure>
        <img src="./image/arbuz-serdze.jpg" alt="">
        <figcaption>Арбуз сердце</figcaption>
      </figure>
      <span>Качества</span>:
      <ul>
        <li>Добрый</li>
        <li>Уникальный</li>
        <li>Доверчивый</li>
      </ul>
  `;
  }
  else if (gNumberCard % 2 != 0 && gCvv >= 200 && gYear % 3 == 0) {
    processedResult = `
    <figure>
        <img src="./image/arbuz-qwadro.jpg" alt="">
        <figcaption>Арбуз куб</figcaption>
      </figure>
      <span>Качества</span>:
      <ul>
        <li>Невкусный</li>
        <li>Прикольный</li>
        <li>Доверчивый</li>
      </ul>
  `;
  }
  else if (gNumberCard % 2 == 0 && gCvv >= 200 && gYear % 5 == 0) {
    processedResult = `
    <figure>
        <img src="./image/arbuz-samll.jpg" alt="">
        <figcaption>Микро арбуз</figcaption>
      </figure>
      <span>Качества</span>:
      <ul>
        <li>Незаметный</li>
        <li>Вкусный</li>
        <li>Доверчивый</li>
      </ul>
  `;
  }
  else if (gNumberCard % 2 == 0 && gCvv <= 200 && gYear % 3 == 0) {
    processedResult = `
    <figure>
        <img src="./image/arbuz-big.jpg" alt="">
        <figcaption>Арбуз сердце</figcaption>
      </figure>
      <span>Качества</span>:
      <ul>
        <li>Неповоротливый</li>
        <li>Широкая кость</li>
        <li>Доверчивый</li>
      </ul>
  `;
  }
  else {
    processedResult = `
    <figure>
        <img src="./image/arbuz-big.jpg" alt="">
        <figcaption>Арбуз класический</figcaption>
      </figure>
      <span>Качества</span>:
      <ul>
        <li>Такой же как и все</li>
        <li>Очень вкусный</li>
        <li>Доверчивый</li>
      </ul>
  `;
  }


  // --- Очищаем предыдущий результат (если есть) ---
  iResult.innerHTML = '';

  // --- Отображаем результат на странице ---
  iResult.innerHTML = processedResult;

  // Опционально: можно очистить поля формы после обработки
  iContact.reset();
});
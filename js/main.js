// ===============================
// Основная логика магазина ВышRead
// - Модальное окно заявки (index.html)
// - Динамическая карточка товара (product.html)
// - Автозаполнение формы заказа (order.html)
// - Заполнение картинок в каталоге (catalog.html)
// - Учебные функции для ПЗ №15 (КР №4)
// ===============================

// -------------------------------
// Вспомогательные функции (ПЗ №15)
// -------------------------------

// Форматирование цены: 1890 -> "1 890 руб."
function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

// Расчёт размера скидки
function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

// Расчёт итоговой цены
function calculateFinalPrice(price, discountPercent) {
  const discountValue = calculateDiscount(price, discountPercent);
  return price - discountValue;
}

// Определение статуса товара
function getProductStatus(product) {
  // Для учебных книг считаем, что они всегда в наличии, если поле не указано явно
  if (product.isAvailable === false) {
    return 'Нет в наличии';
  }
  return 'В наличии';
}

// Создание краткого описания (для вывода в консоль/на страницу)
function createProductSummary(product) {
  // Если скидки нет (discountPercent undefined или 0), показываем обычную цену
  const percent = product.discountPercent || 0;
  const finalPrice = calculateFinalPrice(product.price, percent);
  const status = getProductStatus(product);
  return `${product.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
}

// Поиск книги по id в массиве books
function findBookById(id) {
  if (typeof books === 'undefined' || !Array.isArray(books)) return null;
  return books.find((item) => item.id === id) || null;
}

// -------------------------------
// Проверка подключения JS (ПЗ №15, Этап 7, 12)
// -------------------------------
console.log('Файл main.js подключён');

// Если есть объект product (из data.js по методичке ПЗ15) или массив books
if (typeof books !== 'undefined' && Array.isArray(books) && books.length > 0) {
  console.table(books[0]); // Выводим первую книгу в таблицу
  
  // Демонстрация работы функций в консоли
  const firstBook = books[0];
  console.log('Пример работы функций для первой книги:');
  console.log('Цена:', formatPrice(firstBook.price));
  console.log('Описание:', createProductSummary(firstBook));
}

// Безопасный вывод сообщения на страницу (если есть блок .js-message)
const messageElement = document.querySelector('.js-message');
if (messageElement) {
  messageElement.textContent = 'JavaScript подключён корректно.';
}

// -------------------------------
// Модальное окно заявки (index.html)
// -------------------------------

const orderDialog = document.getElementById('order-dialog');
const orderButtons = document.querySelectorAll('button[data-product]');
const closeDialogButton = document.getElementById('close-order-dialog');
const selectedProductInput = document.getElementById('selected-product');
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

if (orderDialog && orderForm) {
  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const productName = button.dataset.product;
      if (selectedProductInput) {
        selectedProductInput.value = productName;
      }
      orderDialog.showModal();
    });
  });

  if (closeDialogButton) {
    closeDialogButton.addEventListener('click', () => {
      orderDialog.close();
    });
  }

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formElements = Array.from(orderForm.elements);

    formElements.forEach((element) => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid');
      }
    });

    if (!orderForm.checkValidity()) {
      formElements.forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });
      orderForm.reportValidity();
      return;
    }

    if (successMessage) {
      successMessage.hidden = false;
    }

    orderForm.reset();
    orderDialog.close();
  });
}

// -------------------------------
// Карточка книги: подстановка данных по ?id= (product.html)
// -------------------------------

function renderBookCard() {
  const params = new URLSearchParams(window.location.search);
  const bookId = params.get('id');

  // Ищем книгу в массиве; если не нашли — берём первую как запасной вариант
  const book = findBookById(bookId) || (Array.isArray(books) ? books[0] : null);

  if (!book) {
    console.warn(`Книга с id "${bookId}" не найдена`);
    return;
  }

  document.title = `${book.title} — ВышRead`;

  const title = document.querySelector('.product-detail__info .section__title');
  if (title) title.textContent = book.title;

  const description = document.querySelector('.product-detail__info .section__text');
  if (description) description.textContent = book.description;

  // Цена — используем функцию formatPrice
  const price = document.querySelector('.product-detail__price');
  if (price) price.textContent = `Цена: ${formatPrice(book.price)}`;

  const coverImage = document.querySelector('.book-cover-image');
  if (coverImage) {
    coverImage.src = book.image;
    coverImage.alt = `Обложка книги «${book.title}» — ${book.author}`;
    if (book.srcset) coverImage.srcset = book.srcset;
    if (book.sizes) coverImage.sizes = book.sizes;
    // Пропорции для предотвращения скачков верстки
    if (book.imageWidth) coverImage.width = book.imageWidth;
    if (book.imageHeight) coverImage.height = book.imageHeight;
  }

  const rows = document.querySelectorAll('.product-table tbody tr');
  const data = [
    ['Автор', book.author],
    ['Название', book.title],
    ['Раздел', book.section],
    ['Издательство', book.publisher],
    ['Год издания', book.year],
    ['ISBN', book.isbn],
    ['Страниц', book.pages],
    ['Переплёт', 'Твёрдый'],
    ['Уровень', 'Бакалавриат'],
    ['Наличие', 'В наличии']
  ];

  rows.forEach((row, i) => {
    const cells = row.querySelectorAll('td');
    if (cells.length >= 2 && data[i]) {
      cells[1].textContent = data[i][1];
    }
  });

  const orderBtn = document.querySelector('.product-detail__button');
  if (orderBtn) {
    orderBtn.href = `order.html?id=${book.id}`;
  }
  
  // Вывод учебного блока (если есть на странице product.html)
  const productOutputElement = document.querySelector('.product-output');
  if (productOutputElement) {
     productOutputElement.textContent = createProductSummary(book);
  }
}

if (document.querySelector('.product-detail')) {
  renderBookCard();
}

// -------------------------------
// Страница заказа: подстановка книги по ?id= (order.html)
// -------------------------------

function selectBookInOrder() {
  const params = new URLSearchParams(window.location.search);
  const bookId = params.get('id');
  if (!bookId) return;

  const select = document.getElementById('order-page-book');
  if (!select) return;

  select.value = bookId;
}

if (document.querySelector('.order-page')) {
  selectBookInOrder();
}

// -------------------------------
// Заполнение карточек картинками (КР №3, catalog.html)
// -------------------------------

if (typeof books !== 'undefined' && Array.isArray(books)) {
  const cards = document.querySelectorAll('.product-card');

  cards.forEach((card) => {
    const link = card.querySelector('a[href*="product.html?id="]');
    if (!link) return;

    // Берём id прямо из строки href
    const bookId = link.getAttribute('href').split('id=')[1];
    const book = findBookById(bookId);

    if (book && !card.querySelector('img')) {
      const img = document.createElement('img');
      img.className = 'product-card__image';
      img.src = book.image;

      if (book.srcset) img.srcset = book.srcset;
      if (book.sizes) img.sizes = book.sizes;

      img.alt = `Обложка: ${book.title}, ${book.author}`;
      
      // Используем реальные пропорции из базы данных
      img.width = book.imageWidth || 640;
      img.height = book.imageHeight || 997;
      
      img.loading = 'lazy';

      const title = card.querySelector('.product-card__title');
      if (title) {
        card.insertBefore(img, title);
      } else {
        card.prepend(img);
      }
    }
  });
}
// ===============================
// Фильтрация каталога (catalog.html)
// ===============================

function initCatalogFilters() {
  const filterForm = document.querySelector('.filters-form');
  const productCards = document.querySelectorAll('.product-card');

  // Если мы не на странице каталога или нет формы — выходим
  if (!filterForm || !productCards.length) return;

  // Маппинг значений из HTML (value) на названия разделов в books.js
  const sectionMap = {
    'analysis': 'Математический анализ',
    'algebra': 'Линейная алгебра',
    'probability': 'Теория вероятностей',
    'discrete': 'Дискретная математика',
    'numerical': 'Численные методы',
    'ode': 'Дифференциальные уравнения',
    'functional': 'Функциональный анализ', // если добавите позже
    'general': 'Общий курс' // для Смирнова
  };

  filterForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Отменяем перезагрузку страницы

    // 1. Получаем выбранные категории
    const checkedCategories = Array.from(filterForm.querySelectorAll('input[name="category"]:checked'))
      .map(input => sectionMap[input.value]) // Преобразуем 'analysis' -> 'Математический анализ'
      .filter(Boolean); // Убираем undefined, если value не найден в map

    // 2. Получаем диапазон цен
    const priceFromInput = filterForm.querySelector('#price-from');
    const priceToInput = filterForm.querySelector('#price-to');
    
    const minPrice = priceFromInput && priceFromInput.value ? Number(priceFromInput.value) : 0;
    const maxPrice = priceToInput && priceToInput.value ? Number(priceToInput.value) : Infinity;

    // 3. Фильтруем карточки
    productCards.forEach(card => {
      // Находим ID книги из ссылки "Подробнее" внутри карточки
      const link = card.querySelector('a[href*="product.html?id="]');
      if (!link) return;

      const bookId = link.getAttribute('href').split('id=')[1];
      const book = findBookById(bookId); // Используем функцию из вашего main.js

      if (!book) return;

      // Проверка категории
      // Если выбраны какие-то категории, книга должна быть в одной из них.
      // Если ничего не выбрано (пустой массив), показываем все.
      const categoryMatch = checkedCategories.length === 0 || checkedCategories.includes(book.section);

      // Проверка цены
      const priceMatch = book.price >= minPrice && book.price <= maxPrice;

      // Применяем видимость
      if (categoryMatch && priceMatch) {
        card.style.display = ''; // Возвращаем стандартное отображение (flex/grid)
      } else {
        card.style.display = 'none'; // Скрываем
      }
    });
  });

  // Дополнительно: сброс фильтров при очистке формы (если добавите кнопку сброса)
  filterForm.addEventListener('reset', () => {
    setTimeout(() => {
      productCards.forEach(card => card.style.display = '');
    }, 0);
  });
}


// Запускаем инициализацию фильтров
initCatalogFilters();



// Переключатель темы
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Проверяем сохранённую тему или системные настройки
const savedTheme = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'light' || (!savedTheme && !systemDark)) {
  html.setAttribute('data-theme', 'light');
}

themeToggle?.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// Мастер обратной связи
const feedbackBtn = document.getElementById('feedback-btn');
if (feedbackBtn && orderDialog) {
  feedbackBtn.addEventListener('click', () => {
    // Открываем модалку и меняем заголовок
    const title = document.getElementById('order-dialog-title');
    if (title) title.textContent = 'Обратная связь';
    
    // Очищаем поле продукта, так как это общий отзыв
    if (selectedProductInput) selectedProductInput.value = '';
    
    orderDialog.showModal();
  });
}

// Проверка подключения
console.log('Файл main.js подключён');
console.table(product);

// 1. Форматирование цены (строки + числа)
function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

// 2. Расчёт скидки (арифметика)
function calculateDiscount(price, percent) {
  return price * percent / 100;
}

// 3. Итоговая цена (арифметика + вызов другой функции)
function calculateFinalPrice(price, percent) {
  const discount = calculateDiscount(price, percent);
  return price - discount;
}

// 4. Статус товара (логика + boolean)
function getProductStatus(item) {
  if (item.isAvailable && item.price > 0) {
    return 'В наличии';
  }
  return 'Нет в наличии';
}

// 5. Краткое описание (шаблонные строки)
function createProductSummary(item) {
  const finalPrice = calculateFinalPrice(item.price, item.discountPercent);
  const status = getProductStatus(item);
  
  return `${item.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
}

// Вывод результатов в КОНСОЛЬ (требование методички)
console.log('Цена со скидкой:', calculateFinalPrice(product.price, product.discountPercent));
console.log(createProductSummary(product));

// Вывод на СТРАНИЦУ через textContent (требование методички)
const messageEl = document.querySelector('.js-message');
const outputEl = document.querySelector('.product-output');

if (messageEl) {
  messageEl.textContent = 'JavaScript работает корректно!';
}

if (outputEl) {
  outputEl.textContent = createProductSummary(product);
}



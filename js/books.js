// ===============================
// База данных книг магазина «ВышRead»
// Формат: массив объектов (подготовка к КР №4, ПЗ №16)
// Дескрипторы w в srcset соответствуют реальной ширине файлов.
// ===============================

const books = [
  {
    id: 'demidovich',
    title: 'Сборник задач по математическому анализу',
    author: 'Б. П. Демидович',
    description: 'Классический сборник задач по математическому анализу. Используется студентами технических специальностей более 60 лет. Содержит более 4000 задач с ответами.',
    price: 1890,
    section: 'Математический анализ',
    publisher: 'АСТ',
    year: 2023,
    isbn: '978-5-17-135678-9',
    pages: 624,
    image: 'images/books/demidovich.jpg',
    // Оригинал 594px, версии 640 нет
    srcset: 'images/books/demidovich-480.jpg 480w, images/books/demidovich.jpg 594w',
    sizes: '140px',
    imageWidth: 594,
    imageHeight: 824
  },
  {
    id: 'fihtengolts',
    title: 'Курс дифференциального и интегрального исчисления',
    author: 'Г. М. Фихтенгольц',
    description: 'Классический трёхтомный курс математического анализа. Подробное изложение теории пределов, производных, интегралов и рядов.',
    price: 2490,
    section: 'Математический анализ',
    publisher: 'Лань',
    year: 2022,
    isbn: '978-5-8114-1234-5',
    pages: 1800,
    image: 'images/books/fihtengolts.jpg',
    // Оригинал 3200px (квадрат)
    srcset: 'images/books/fihtengolts-480.jpg 480w, images/books/fihtengolts-640.jpg 640w, images/books/fihtengolts.jpg 3200w',
    sizes: '140px',
    imageWidth: 3200,
    imageHeight: 3200
  },
  {
    id: 'smirnov',
    title: 'Курс высшей математики',
    author: 'В. И. Смирнов',
    description: 'Многотомный курс высшей математики, охватывающий все основные разделы.',
    price: 1650,
    section: 'Общий курс',
    publisher: 'БХВ-Петербург',
    year: 2021,
    isbn: '978-5-9775-1234-5',
    pages: 720,
    image: 'images/books/smirnov.jpg',
    // Оригинал 700px (альбомный)
    srcset: 'images/books/smirnov-480.jpg 480w, images/books/smirnov-640.jpg 640w, images/books/smirnov.jpg 700w',
    sizes: '140px',
    imageWidth: 700,
    imageHeight: 517
  },
  {
    id: 'gelfand',
    title: 'Лекции по линейной алгебре',
    author: 'И. М. Гельфанд',
    description: 'Классические лекции по линейной алгебре от одного из крупнейших математиков XX века.',
    price: 990,
    section: 'Линейная алгебра',
    publisher: 'МЦНМО',
    year: 2020,
    isbn: '978-5-4439-1234-5',
    pages: 320,
    image: 'images/books/gelfand.jpg',
    // Оригинал 523px, версии 640 нет
    srcset: 'images/books/gelfand-480.jpg 480w, images/books/gelfand.jpg 523w',
    sizes: '140px',
    imageWidth: 523,
    imageHeight: 800
  },
  {
    id: 'ilin',
    title: 'Курс линейной алгебры и аналитической геометрии',
    author: 'В. А. Ильин, Э. Г. Позняк',
    description: 'Учебник для студентов технических специальностей. Совмещает линейную алгебру и аналитическую геометрию.',
    price: 1250,
    section: 'Линейная алгебра',
    publisher: 'Физматлит',
    year: 2019,
    isbn: '978-5-9221-1234-5',
    pages: 480,
    image: 'images/books/ilin.jpg',
    // Оригинал 2724px
    srcset: 'images/books/ilin-480.jpg 480w, images/books/ilin-640.jpg 640w, images/books/ilin.jpg 2724w',
    sizes: '140px',
    imageWidth: 2724,
    imageHeight: 4064
  },
  {
    id: 'gnedenko',
    title: 'Теория вероятностей',
    author: 'Б. В. Гнеденко',
    description: 'Классический учебник по теории вероятностей. Подробно изложены основы и приложения.',
    price: 1450,
    section: 'Теория вероятностей',
    publisher: 'Либроком',
    year: 2018,
    isbn: '978-5-397-1234-5',
    pages: 560,
    image: 'images/books/gnedenko.png',
    // Оригинал 1200px, формат PNG
    srcset: 'images/books/gnedenko-480.png 480w, images/books/gnedenko-640.png 640w, images/books/gnedenko.png 1200w',
    sizes: '140px',
    imageWidth: 1200,
    imageHeight: 1869
  },
  {
    id: 'novikov',
    title: 'Дискретная математика для программистов',
    author: 'Ф. А. Новиков',
    description: 'Учебник по дискретной математике для студентов IT-специальностей. Множества, графы, логика, комбинаторика.',
    price: 1180,
    section: 'Дискретная математика',
    publisher: 'Питер',
    year: 2021,
    isbn: '978-5-4461-1234-5',
    pages: 400,
    image: 'images/books/novikov.jpg',
    // Оригинал 799px, полный комплект копий
    srcset: 'images/books/novikov-480.jpg 480w, images/books/novikov-640.jpg 640w, images/books/novikov.jpg 799w',
    sizes: '140px',
    imageWidth: 799,
    imageHeight: 1280
  },
  {
    id: 'samarsky',
    title: 'Введение в численные методы',
    author: 'А. А. Самарский',
    description: 'Классический учебник по численным методам. Разностные схемы, методы решения уравнений математической физики.',
    price: 890,
    section: 'Численные методы',
    publisher: 'Наука',
    year: 2017,
    isbn: '978-5-02-1234-5',
    pages: 280,
    image: 'images/books/samarsky.jpg',
    // Оригинал 1200px
    srcset: 'images/books/samarsky-480.jpg 480w, images/books/samarsky-640.jpg 640w, images/books/samarsky.jpg 1200w',
    sizes: '140px',
    imageWidth: 1200,
    imageHeight: 1822
  },
  {
    id: 'arnold',
    title: 'Обыкновенные дифференциальные уравнения',
    author: 'В. И. Арнольд',
    description: 'Классический учебник по дифференциальным уравнениям от выдающегося математика.',
    price: 1320,
    section: 'Дифференциальные уравнения',
    publisher: 'МЦНМО',
    year: 2020,
    isbn: '978-5-4439-5678-9',
    pages: 400,
    image: 'images/books/arnold.jpg',
    // Оригинал 1000px
    srcset: 'images/books/arnold-480.jpg 480w, images/books/arnold-640.jpg 640w, images/books/arnold.jpg 1000w',
    sizes: '140px',
    imageWidth: 1000,
    imageHeight: 1453
  },
  {
    id: 'kolmogorov',
    title: 'Функциональный анализ',
    author: 'А. Н. Колмогоров, С. В. Фомин',
    description: 'Классический учебник по функциональному анализу. Метрические и нормированные пространства, линейные операторы.',
    price: 1590,
    section: 'Функциональный анализ',
    publisher: 'Наука',
    year: 2019,
    isbn: '978-5-02-5678-9',
    pages: 540,
    image: 'images/books/kolmogorov.jpg',
    // Оригинал 842px (почти квадрат)
    srcset: 'images/books/kolmogorov-480.jpg 480w, images/books/kolmogorov-640.jpg 640w, images/books/kolmogorov.jpg 842w',
    sizes: '140px',
    imageWidth: 842,
    imageHeight: 800
  }
];
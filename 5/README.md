1. НАСЛЕДОВАНИЕ И ПЕРЕОПРЕДЕЛЕНИЕ СТИЛЕЙ
📌 Что такое наследование?
Некоторые CSS-свойства передаются от родительских элементов к дочерним.

css
/* Родитель задаёт стили */
body {
    font-family: Arial;    /* ← Наследуется */
    color: #333;           /* ← Наследуется */
    font-size: 16px;       /* ← Наследуется */
    line-height: 1.5;      /* ← Наследуется */
}

/* Дочерние элементы наследуют эти стили */
p {
    /* font-family: Arial (унаследовано) */
    /* color: #333 (унаследовано) */
    /* font-size: 16px (унаследовано) */
}
Наследуемые свойства:

color

font-family, font-size, font-weight

line-height

text-align, text-decoration

letter-spacing, word-spacing

Ненаследуемые свойства:

background

border

margin, padding

width, height

display, position

📌 Механизмы управления наследованием
css
/* 1. inherit - принудительно наследовать */
.child {
    color: inherit;        /* Наследует цвет от родителя */
    font-size: inherit;    /* Наследует размер шрифта */
}

/* 2. initial - вернуть значение по умолчанию */
.child {
    color: initial;        /* Сбрасывает на стандартный цвет */
    display: initial;      /* Сбрасывает на display: inline */
}

/* 3. unset - сброс (если наследуется - наследует, если нет - initial) */
.child {
    color: unset;          /* Наследует, т.к. color наследуется */
    border: unset;         /* initial, т.к. border не наследуется */
}

/* 4. all - сбросить все свойства */
.child {
    all: initial;          /* Сбрасывает ВСЕ свойства */
    all: unset;            /* Сбрасывает ВСЕ свойства */
}
📌 Переопределение стилей
Способы переопределения:

css
/* 1. Каскад (позднее объявление побеждает) */
.selector {
    color: red;
}
.selector {
    color: blue;  /* ← Побеждает (позже) */
}

/* 2. Специфичность (вес селектора) */
/* Вес: ID (100) > Класс (10) > Тег (1) */

#title { color: red; }      /* Вес: 100 → ПОБЕЖДАЕТ */
.title { color: blue; }     /* Вес: 10 */
h1 { color: green; }        /* Вес: 1 */

/* 3. !important (переопределяет всё) */
.button {
    color: red !important;  /* ← Побеждает всё */
}
#button {
    color: blue;            /* ← Будет переопределено */
}

/* 4. Комбинированные селекторы (больший вес) */
.container .title { }       /* Вес: 10+10 = 20 */
.title { }                  /* Вес: 10 */
📌 Примеры переопределения
css
/* Базовые стили (наследуются) */
body {
    font-family: Arial, sans-serif;
    color: #333;
    font-size: 16px;
}

/* Наследуется от body */
.content {
    /* font-family, color, font-size - унаследованы */
}

/* Переопределение для текста */
.content .text {
    color: #666;        /* Переопределяет #333 */
    font-size: 14px;    /* Переопределяет 16px */
}

/* Переопределение для заголовков */
.content h1 {
    color: #000;        /* Переопределяет #333 */
    font-size: 28px;    /* Переопределяет 16px */
    font-weight: bold;  /* Добавляет новое свойство */
}

/* Переопределение через специфичность */
#main-title {
    color: #4CAF50;     /* Переопределяет всё */
}
📌 Схема наследования
text
body (font-family: Arial, color: #333, font-size: 16px)
  │
  ├── .container (наследует всё)
  │     │
  │     ├── h1 (наследует font-family, переопределяет font-size: 28px)
  │     │
  │     ├── p (наследует всё)
  │     │
  │     └── .text (переопределяет color: #666, font-size: 14px)
  │
  └── footer (наследует всё)
        └── span (наследует всё)

2.  КОМАНДА NPM INSTALL
📌 Что происходит при npm install
bash
npm install
Пошаговый процесс:

text
1. Читает package.json
   ↓
2. Находит все зависимости
   ↓
3. Скачивает пакеты из npm registry
   ↓
4. Создаёт папку node_modules
   ↓
5. Устанавливает пакеты
   ↓
6. Создаёт/обновляет package-lock.json
📌 Что создаётся
text
my-project/
├── package.json          # Список зависимостей
├── package-lock.json     # Фиксированные версии
└── node_modules/         # Установленные пакеты
    ├── react/
    ├── react-dom/
    └── ... (все зависимости)
📌 Отличия зависимостей
json
{
  "dependencies": {
    "react": "^18.0.0",
    "axios": "^1.0.0"
  },
  "devDependencies": {
    "webpack": "^5.0.0",
    "eslint": "^8.0.0",
    "jest": "^29.0.0"
  }
}
Характеристика	dependencies	devDependencies
Для чего	Для работы приложения	Для разработки
Когда нужны	Всегда	Только при разработке
Установка	npm install	npm install
В production	✅ Обязательно	❌ Не нужно
Примеры	React, Vue, Axios	Webpack, ESLint, Babel, Jest
📌 Команды для работы
bash
# Установка всех зависимостей
npm install
# или
npm i

# Установка только production зависимостей
npm install --production
# или
npm install --only=prod

# Добавление зависимости
npm install react
# или
npm install react --save

# Добавление dev-зависимости
npm install webpack --save-dev

# Удаление зависимости
npm uninstall react

# Просмотр установленных пакетов
npm list
📌 Версии пакетов
json
{
  "react": "^18.0.0",    // ^ - обновлять минорные версии
  "react": "~18.0.0",    // ~ - обновлять патчи
  "react": "18.0.0",     // Только эта версия
  "react": "*",          // Последняя версия
  "react": ">=18.0.0"    // Минимальная версия
}
📌 Сравнение
dependencies	devDependencies
Кто использует	Пользователи приложения	Разработчики
Нужен ли для запуска	Да	Нет
Можно ли удалить	Нет	Да
Пример	"react": "^18.0.0"	"webpack": "^5.0.0"
📌 Примеры
Для проекта React:

json
{
  "dependencies": {
    "react": "^18.2.0",      // Нужен для работы
    "react-dom": "^18.2.0",  // Нужен для работы
    "axios": "^1.3.0"        // Нужен для API запросов
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^3.0.0",  // Только для сборки
    "eslint": "^8.0.0",                // Только для проверки кода
    "prettier": "^2.8.0"               // Только для форматирования
  }
}
Для Node.js проекта:

json
{
  "dependencies": {
    "express": "^4.18.0",   // Для сервера
    "mongoose": "^7.0.0"    // Для базы данных
  },
  "devDependencies": {
    "nodemon": "^2.0.0",    // Для авто-перезапуска
    "jest": "^29.0.0"       // Для тестов
  }
}
🎯 Шпаргалка
Наследование
Свойство	Наследуется
color	✅ Да
font-family	✅ Да
font-size	✅ Да
background	❌ Нет
border	❌ Нет
margin	❌ Нет
padding	❌ Нет
Переопределение (по важности)
text
1. !important (самый сильный)
2. inline-стили (style="...")
3. ID (#id)
4. Класс (.class)
5. Тег (element)
6. Наследование (слабый)
npm команды
Команда	Что делает
npm install	Устанавливает все зависимости
npm install react	Устанавливает пакет
npm install --save-dev	Устанавливает dev-зависимость
npm uninstall	Удаляет пакет
npm list
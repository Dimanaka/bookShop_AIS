# Інтернет-магазин книг

## Опис проекту

Цей проект є веб-додатком для інтернет-магазину книг, створеним у рамках виконання завдання з дисципліни **Архітектура інформаційних систем**. Додаток включає REST API на Node.js з Express та базу даних MySQL для зберігання інформації про книги, користувачів, замовлення та деталі замовлень. Фронтенд реалізований за допомогою HTML, CSS та JavaScript для взаємодії з користувачем.

## Функціональність

- **Замовлення**: Створення та управління замовленнями з деталями.
- **Кошик**: Додавання книг до кошика та оформлення замовлень.
- **Веб-інтерфейс**: Простий фронтенд для взаємодії з додатком.

## Технології

- **Backend**: Node.js, Express.js
- **База даних**: MySQL
- **Frontend**: HTML, CSS, JavaScript
- **Контейнеризація**: Docker, Docker Compose
- **БД**: mysql2 (прямі запити до БД)

## Вимоги

- Docker та Docker Compose
- Node.js (якщо запускається локально без Docker)
- MySQL (якщо запускається локально без Docker)

## Встановлення та запуск

### За допомогою Docker Compose

1. Переконайтеся, що Docker та Docker Compose встановлені на вашій системі.

2. Клонуйте або завантажте проект до вашого локального середовища.

3. Перейдіть до кореневої папки проекту:
   ```
   cd /шлях/до/проекту
   ```

4. Запустіть додаток за допомогою Docker Compose:
   ```
   docker compose up --build
   ```

5. Відкрийте браузер та перейдіть за адресою: `http://localhost:3000`


## Структура проекту

```
/
├── docker-compose.yml          # Конфігурація Docker Compose
├── dump.sql                    # SQL-скрипт для ініціалізації бази даних
├── docker/
│   └── Dockerfile              # Dockerfile для побудови образу Node.js
├── app/
│   ├── package.json            # Залежності Node.js
│   ├── server.js               # Головний файл сервера
│   ├── config/
│   │   └── db.js               # Конфігурація підключення до БД
│   ├── controllers/            # Контролери для обробки запитів
│   │   ├── bookController.js
│   │   ├── userController.js
│   │   ├── orderController.js
│   │   └── orderDetailController.js
│   ├── models/                 # Моделі для взаємодії з БД
│   │   ├── bookModel.js
│   │   ├── userModel.js
│   │   ├── orderModel.js
│   │   └── orderDetailModel.js
│   ├── routes/                 # Маршрути API
│   │   ├── bookRoutes.js
│   │   ├── userRoutes.js
│   │   ├── orderRoutes.js
│   │   └── orderDetailRoutes.js
│   └── public/                 # Статичні файли фронтенду
│       ├── index.html
│       ├── styles.css
│       └── script.js
└── README.md                   # Цей файл
```

## API ендпоінти

### Книги
- `GET /api/books` - Отримати всі книги
- `GET /api/books/:id` - Отримати книгу за ID
- `POST /api/books` - Додати нову книгу
- `PUT /api/books/:id` - Оновити книгу
- `DELETE /api/books/:id` - Видалити книгу

### Користувачі
- `GET /api/users` - Отримати всіх користувачів
- `GET /api/users/:id` - Отримати користувача за ID
- `POST /api/users` - Додати нового користувача
- `PUT /api/users/:id` - Оновити користувача
- `DELETE /api/users/:id` - Видалити користувача

### Замовлення
- `GET /api/orders` - Отримати всі замовлення
- `GET /api/orders/:id` - Отримати замовлення за ID
- `POST /api/orders` - Додати нове замовлення
- `PUT /api/orders/:id` - Оновити замовлення
- `DELETE /api/orders/:id` - Видалити замовлення

### Деталі замовлень
- `GET /api/orderdetail` - Отримати всі деталі замовлень
- `GET /api/orderdetail/:id` - Отримати деталі замовлення за ID
- `POST /api/orderdetail` - Додати нові деталі замовлення
- `PUT /api/orderdetail/:id` - Оновити деталі замовлення
- `DELETE /api/orderdetail/:id` - Видалити деталі замовлення

Проект створений у рамках курсового завдання з дисципліни **Архітектура інформаційних систем**.

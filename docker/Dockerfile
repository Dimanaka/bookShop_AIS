# Використовуємо офіційний образ Node.js
FROM node:18

# Створюємо директорію для вашого додатку в контейнері
WORKDIR /usr/src/app

# Копіюємо package.json та package-lock.json в контейнер
COPY app/package*.json ./

# Встановлюємо залежності
RUN npm install

# Копіюємо весь код проекту в контейнер
COPY app/ .

# Відкриваємо порт, на якому додаток буде слухати
EXPOSE 3000

# Команда для запуску додатку
CMD ["node", "server.js"]

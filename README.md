# Final Blog

Fullstack-приложение блог-платформы с системой ролей, авторизацией и возможностью публикации статей. Пользователи могут читать посты и оставлять комментарии, администраторы — управлять контентом и пользователями.

---

## Стек технологий

**Frontend**
- React
- Redux (actions / reducers / selectors)
- React Router
- Styled Components
- Vite

**Backend**
- Node.js
- Express
- MongoDB + Mongoose
- JWT-аутентификация (cookie-based)
- Multer (загрузка изображений)

---

## Функциональность

- Регистрация и авторизация пользователей
- Система ролей: гость / пользователь / модератор / администратор
- Создание, редактирование и удаление постов
- Загрузка обложек для статей
- Комментарии к постам
- Поиск по постам с debounce
- Пагинация списка статей
- Управление пользователями и их ролями (для администратора)

---

## Структура проекта

```
Final-Blog/
├── Backend/
│   ├── controllers/   # Логика постов, комментариев, пользователей
│   ├── models/        # Mongoose-схемы (Post, Comment, User)
│   ├── routes/        # API-маршруты
│   ├── middlewares/   # Аутентификация, роли, загрузка файлов
│   ├── helpers/       # Маппинг данных, токены
│   └── constants/     # Роли пользователей
└── Frontend/
    └── src/
        ├── actions/   # Redux actions
        ├── components/ # UI-компоненты
        ├── pages/     # Страницы (главная, пост, авторизация, пользователи)
        ├── reducers/  # Redux reducers
        ├── selectors/ # Redux selectors
        └── utils/     # Вспомогательные функции
```

---

## Запуск проекта

### Требования
- Node.js v18+
- MongoDB (локально или MongoDB Atlas)

### Backend

```bash
cd Backend
npm install
```

Создать файл `.env` в папке `Backend`:

```env
DB_CONNECTION_STRING=mongodb://localhost:27017/final-blog
JWT_SECRET=your_secret_key
```

```bash
npm run dev
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`

---

## Автор

Дарья Лобанова — [GitHub](https://github.com/Sawd1edd9013)

> Учебный проект курса Frontend-разработки, Result University, 2025

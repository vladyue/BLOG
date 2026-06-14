# Blog — Full-Stack приложение

Полнофункциональная платформа для публикации статей с авторизацией, Markdown-редактором, тегами, комментариями и загрузкой медиафайлов.

Проект разделён на два независимых модуля: **React-клиент** (`Blog-frontend`) и **REST API** (`Blog-backend`), связанные через HTTP.

---

## Стек технологий

| Слой | Технологии |
|------|------------|
| **Frontend** | React 18, Redux Toolkit, React Router v6, Material UI, Axios, SCSS |
| **Backend** | Node.js, Express 5, MongoDB, Mongoose |
| **Auth** | JWT, bcrypt |
| **Валидация** | express-validator, react-hook-form |
| **Контент** | Markdown (react-markdown, SimpleMDE) |
| **Файлы** | Multer |

---

## Функциональность

- Регистрация и вход пользователей (JWT хранится в `localStorage`)
- CRUD операции со статьями (создание, редактирование, удаление)
- Markdown-редактор для написания постов
- Загрузка обложки поста и аватара пользователя
- Система тегов и фильтрация постов по тегам
- Комментарии к статьям
- Счётчик просмотров и вкладка «Популярные посты»
- Защищённые маршруты и middleware авторизации на сервере

---

## Структура проекта

```
.
├── Blog-frontend/          # React SPA (Create React App)
│   ├── public/
│   ├── src/
│   │   ├── components/     # UI-компоненты (Header, Post, Comments и др.)
│   │   ├── pages/          # Страницы приложения
│   │   ├── redux/          # Store и slices (auth, posts)
│   │   ├── axios.js        # HTTP-клиент с JWT interceptor
│   │   └── consts.js       # Базовый URL API
│   └── package.json
│
└── Blog-backend/           # Express REST API
    ├── controllers/        # Бизнес-логика
    ├── models/             # Mongoose-схемы (User, Post, Comment)
    ├── utils/              # Auth middleware, обработка ошибок валидации
    ├── uploads/            # Статические файлы (avatar, post)
    ├── validations.js      # Правила express-validator
    ├── index.js            # Точка входа сервера
    └── package.json
```

---

## Быстрый старт

### Требования

- **Node.js** ≥ 18
- **npm** ≥ 9
- **MongoDB** (локально или MongoDB Atlas)

### 1. Клонирование и установка зависимостей

```bash
# Backend
cd Blog-backend
npm install

# Frontend (в отдельном терминале)
cd Blog-frontend
npm install
```

### 2. Настройка базы данных

В `Blog-backend/index.js` укажите строку подключения к MongoDB.  

Убедитесь, что директории для загрузок существуют:

```
Blog-backend/uploads/avatar/
Blog-backend/uploads/post/
```

### 3. Запуск в режиме разработки

Запускайте backend и frontend **в двух терминалах**:

```bash
# Terminal 1 — API-сервер (порт 4444)
cd Blog-backend
npm run dev

# Terminal 2 — React dev server (порт 3000)
cd Blog-frontend
npm start
```

| Сервис | URL |
|--------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:4444 |

Базовый URL API задаётся в `Blog-frontend/src/consts.js`:

```js
export const SERVER_URL = 'http://localhost:4444';
```

---

## Скрипты

### Frontend (`Blog-frontend`)

| Команда | Описание |
|---------|----------|
| `npm start` | Dev-сервер с hot reload на порту 3000 |
| `npm run build` | Production-сборка в папку `build/` |
| `npm test` | Запуск тестов (Jest + React Testing Library) |
| `npm run eject` | Извлечение конфигурации CRA *(необратимо)* |

**Production build:**

```bash
cd Blog-frontend
npm run build
```

Статические файлы из `build/` можно развернуть на Vercel, Netlify, Nginx или любом static hosting. API при этом должен быть доступен по настроенному `SERVER_URL`.

### Backend (`Blog-backend`)

| Команда | Описание |
|---------|----------|
| `npm run dev` | Запуск с nodemon (автоперезагрузка при изменениях) |
| `npm start` | Запуск в production-режиме |

---

## API Endpoints

### Auth

| Метод | Endpoint | Auth | Описание |
|-------|----------|------|----------|
| `POST` | `/auth/register` | — | Регистрация |
| `POST` | `/auth/login` | — | Вход, возвращает JWT |
| `GET` | `/auth/authorization` | ✓ | Текущий пользователь, проверка прав |
| `PATCH` | `/auth` | ✓ | Обновление аватара |

### Posts

| Метод | Endpoint | Auth | Описание |
|-------|----------|------|----------|
| `GET` | `/posts` | — | Список всех постов |
| `GET` | `/posts/:id` | — | Пост по ID (+ increment views) |
| `GET` | `/posts/:id/edit` | — | Данные поста для редактирования |
| `POST` | `/posts` | ✓ | Создание поста |
| `PATCH` | `/posts/:id` | ✓ | Обновление поста |
| `DELETE` | `/posts/:id` | ✓ | Удаление поста |
| `GET` | `/tags` | — | Список всех тегов |

### Comments & Upload

| Метод | Endpoint | Auth | Описание |
|-------|----------|------|----------|
| `POST` | `/addComment` | ✓ | Добавить комментарий |
| `POST` | `/upload/post` | ✓ | Загрузка обложки поста |
| `POST` | `/upload/avatar` | — | Загрузка аватара |
| `GET` | `/uploads/*` | — | Статическая раздача файлов |

JWT передаётся в заголовке `Authorization` (см. `Blog-frontend/src/axios.js`).

---

## Архитектура

```mermaid
flowchart LR
    subgraph Client
        UI[React + MUI]
        Redux[Redux Toolkit]
        Router[React Router]
    end

    subgraph Server
        API[Express 5]
        Auth[JWT Middleware]
        Val[express-validator]
        Multer[Multer Upload]
    end

    DB[(MongoDB)]

    UI --> Redux
    Redux -->|Axios| API
    API --> Auth
    API --> Val
    API --> Multer
    API --> DB
```

**Frontend:** компонентная архитектура, глобальное состояние через Redux slices (`auth`, `posts`), маршрутизация через React Router v6.

**Backend:** классический MVC-подход — routes в `index.js`, controllers для бизнес-логики, Mongoose models для работы с данными, middleware для auth и валидации.

---

## Зависимости

### Frontend

| Пакет | Версия | Назначение |
|-------|--------|------------|
| `react` | ^18.1.0 | UI-библиотека |
| `react-dom` | ^18.1.0 | React DOM renderer |
| `react-scripts` | 5.0.1 | Create React App toolchain |
| `@reduxjs/toolkit` | ^1.8.2 | State management |
| `react-redux` | ^8.0.2 | React bindings для Redux |
| `react-router-dom` | ^6.3.0 | Клиентская маршрутизация |
| `@mui/material` | ^5.8.0 | UI-компоненты |
| `@mui/icons-material` | ^5.8.0 | Material Icons |
| `@emotion/react` | ^11.9.0 | CSS-in-JS (peer для MUI) |
| `@emotion/styled` | ^11.8.1 | Styled components (peer для MUI) |
| `axios` | ^0.27.2 | HTTP-клиент |
| `react-hook-form` | ^7.32.0 | Управление формами |
| `react-markdown` | ^8.0.3 | Рендер Markdown |
| `react-simplemde-editor` | ^5.0.2 | Markdown-редактор |
| `easymde` | ^2.16.1 | SimpleMDE core |
| `sass` | ^1.52.1 | SCSS-препроцессор |
| `clsx` | ^1.1.1 | Условные CSS-классы |
| `prettier` | ^2.6.2 | Форматирование кода |
| `web-vitals` | ^2.1.4 | Web performance metrics |
| `@testing-library/react` | ^13.2.0 | Unit/integration тесты |
| `@testing-library/jest-dom` | ^5.16.4 | DOM matchers для Jest |
| `@testing-library/user-event` | ^13.5.0 | Симуляция user events |

### Backend

| Пакет | Версия | Назначение |
|-------|--------|------------|
| `express` | ^5.2.1 | HTTP-фреймворк |
| `mongoose` | ^9.5.0 | ODM для MongoDB |
| `jsonwebtoken` | ^9.0.3 | JWT-аутентификация |
| `bcrypt` | ^6.0.0 | Хеширование паролей |
| `express-validator` | ^7.3.2 | Валидация request body |
| `cors` | ^2.8.6 | Cross-Origin Resource Sharing |
| `multer` | ^2.1.1 | Загрузка файлов |
| `date-fns` | ^4.4.0 | Форматирование дат |
| `nodemon` | ^3.1.14 | Hot reload в dev-режиме |

---

## Маршруты приложения

| Путь | Страница |
|------|----------|
| `/` | Главная (лента + популярные посты) |
| `/posts/:id` | Полная статья с комментариями |
| `/add-post` | Создание нового поста |
| `/posts/:id/edit` | Редактирование поста |
| `/tags/:tag` | Посты по тегу |
| `/login` | Вход |
| `/register` | Регистрация |

---

## Тестирование

```bash
cd Blog-frontend
npm test
```

Запускает Jest в интерактивном watch-режиме. Стек: React Testing Library + Jest DOM matchers.

---

## Деплой

**Frontend:** `npm run build` → статика из `build/`.

**Backend:** `npm start` на Node.js-хостинге (Railway, Render, VPS). Не забудьте:

- настроить `MONGODB_URI` и JWT secret через env-переменные;
- обновить `SERVER_URL` на фронтенде под production URL API;
- обеспечить персистентное хранилище для `uploads/` (или S3/Cloud Storage).

---

## Лицензия

ISC (backend) · Private (frontend)

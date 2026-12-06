# Реестр контактов

Тестовое задание для Assistance Group. Веб-приложение для просмотра, поиска, создания и редактирования контактов.

## Стек

- Frontend: React, TypeScript, Vite, TanStack Query, React Hook Form, Zod, CSS.
- Backend: Node.js, Express, Zod.
- Тесты: Vitest и Node.js Test Runner.

## Запуск

Необходимы Node.js 24.12 или новее и npm.

В первом терминале из корня проекта запустите backend:

```bash
cd backend
npm ci
npm run dev
```

Во втором терминале из корня проекта запустите frontend:

```bash
cd frontend
npm ci
npm run dev
```

Приложение доступно по адресу http://localhost:5173, API — http://localhost:3001/api/contacts.

## Функционал

- Таблица контактов с поиском, фильтрацией по статусу и сортировкой.
- Создание и редактирование контактов с валидацией.
- Собственный выпадающий список статусов с поиском.
- Восстановление черновиков форм из localStorage.
- Открытие карточки контакта через параметр URL.

Данные контактов хранятся в памяти сервера и сбрасываются при его перезапуске.

## Тесты и сборка

Из корня проекта:

```bash
npm --prefix frontend test
npm --prefix backend test
npm --prefix frontend run lint
npm --prefix frontend run build
```

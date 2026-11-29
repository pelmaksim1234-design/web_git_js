# Лабораторна робота №11 — Study Planner, Router та Auth

React 19-застосунок із інтеграцією DummyJSON. HTTP-запити винесені в API layer,
а доступ до Task прихований за repository.

## Запуск

```sh
npm install
npm run dev
```

Щоб відкрити лабораторну подвійним клацанням з `Typescript/index.html`, зберіть її
один раз командою `npm run build`. Застосунок збирається в один HTML-файл
`dist/index.html` і працює без локального сервера.

## Перевірки

```sh
npm run lint
npm run build
```

## Реалізовано

- React 19.2.7 та React Router 8 — **Declarative Mode**;
- маршрути `/tasks`, `/tasks/:taskId`, `/login`, `/profile`;
- спільний layout із header та навігацією;
- route param `taskId` та query params для пошуку, статусу й пріоритету;
- protected route для `/profile`;
- Auth Context із login, logout, поточним користувачем і відновленням сесії;
- Login через React Hook Form + Zod;
- спільний `TaskFormDialog` для create/edit;
- create/edit/delete лише для авторизованого користувача;
- централізований `Authorization: Bearer <token>` у HTTP-клієнті;
- повернення на попередній маршрут після login;
- NotFound сторінка для 404;
- SCSS-класи за блоковою BEM-схемою.
- React StrictMode підтримує скасування першого запиту деталей без помилкового error state.

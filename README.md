# Начало работы с созданием приложения на основе Фасада 1.0

## Описание

Этот проект является шаблоном для старта, который включает в себя генерацию API и Mock сервера для разработки и тестирования веб-приложений. Он использует современные инструменты и практики для обеспечения эффективной работы команды разработчиков.

## Ссылки на ресурсы

JIRA: https://jira.bpm.lanit/secure/RapidBoard.jspa?rapidView=420&projectKey=ALBA2&view=planning&issueLimit=100

## Технологии

- React
- Redux-toolkit
- Vite
- React Hook Form
- MUI
- React router
- Yup
- MSW (Mock Service Worker)
- Plop

## Установка

### Перед установкой

- Пакетный менеджер, который используется на проекте - [pnpm](https://pnpm.io/)
- Зависимости в `package.json` сгруппированы в `dependencies` и `devDependencies`, соответственно, установка должна производиться в режиме `NODE_ENV=development`. [Режимы установки nodejs](https://nodejs.org/en/learn/getting-started/nodejs-the-difference-between-development-and-production)

### Шаги установки

1. **Установка зависимостей**

- `pnpm install --frozen-lockfile`

2. **Инициализация MSW**

- `npx msw init ./public`

3. **Запуск проекта**

- `pnpm run dev:mock` - для запуска фронта с локальными заглушками
- `pnpm run dev` - для запуска фронта интеграционно с сервером

4. **Генерация Api и Mock**

- `pnpm run plop`
- Далее выбрать `api` или `mock`
- Написать `name` и `url``

### Начало работы

Для того, чтобы протестировать `LeftToolbar`, можно перейти по роуту `/first` или `/second`.

Этот проект был запущен с [Фасад 1.0](https://bitbucket.bpm.lanit/projects/ALBA/repos/alba-front-template/browse).

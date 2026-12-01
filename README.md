# Портфолио — Юрий Юрьев

Одностраничный сайт-портфолио инженера-программиста Юрия Юрьева: сайты, Telegram/MAX-боты, CRM, веб-приложения, Windows/Android-утилиты и инженерное ПО (ЦОС, ПЛИС, Engee).

Новая версия собрана на React + TypeScript + Vite + Tailwind CSS. Исходники лежат в репозитории, production-сборка собирается в `dist/`.

## Быстрый старт

```powershell
npm install
npm run dev
```

Сайт откроется на `http://localhost:3000`.

Production-сборка и локальный предпросмотр:

```powershell
npm run build
npm run preview
```

Проверка типов:

```powershell
npm run lint
```

## Что и где

- `index.html` — HTML-оболочка, метатеги, SEO, JSON-LD, шрифты.
- `src/main.tsx` — точка входа React.
- `src/App.tsx` — состояние приложения, тема, модалки, тосты, горячие клавиши.
- `src/index.css` — Tailwind и глобальные стили, дизайн-токены, анимации.
- `src/data/portfolio.ts` — весь контент: профиль, проекты, услуги, стек, таймлайн. Основной файл для правок текста.
- `src/components/` — секции и UI:
  - `Navbar.tsx`, `Hero.tsx`, `AboutAndStack.tsx`, `ProjectsShowcase.tsx`;
  - `ProjectModal.tsx`, `ServicesSection.tsx`, `ContactSection.tsx`, `Footer.tsx`;
  - `BusinessCard.tsx`, `QrModal.tsx`, `CommandPalette.tsx`;
  - `AmbientBackground.tsx`, `TiltCard.tsx`.
- `src/utils/` — буфер обмена и vCard.
- `public/assets/projects/` — обложки и скриншоты проектов.
- `vite.config.ts` — конфиг Vite, алиас `@`, копирование `src/assets` в сборку.
- `package.json` — зависимости и команды.
- `.github/workflows/checks.yml` — CI: установка зависимостей, `npm run lint`, `npm run build`.
- `deploy/`, `scripts/`, `config/` — старое окружение публикации на телефон через Termux/nginx. Оно рассчитано на статическую версию и требует перевода на `dist/`.

## Как добавить или изменить проект

Откройте `src/data/portfolio.ts` и отредактируйте массив `PROJECTS`. У проекта есть поля:

- `id`, `title`, `subtitle`, `category`, `categoryLabel`, `year`;
- `tags`, `cover`, `gallery`, `link`;
- `featured`, `description`, `details`, `highlights`.

Обложку положите в `public/assets/projects/` и укажите путь вида `/assets/projects/имя.jpg`.

## Контакты

- Telegram: `@Uran523523`
- Email: `psihologgg@mail.ru`
- Телефон: `+7 (996) 443-75-52`
- GitHub: `https://github.com/523uran523`
- HH: `https://hh.ru/resume/ddf5a90dff096b59e70039ed1f5448564d4c44`

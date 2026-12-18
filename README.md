# my-first-next-app

Практическая работа **«Введение в Next.js — первый проект и базовые концепции»**.
Приложение создано через `create-next-app` (Next.js **16.5.2**, React 19, TypeScript, ESLint,
App Router, без Tailwind и без `src/`).

![Главная страница](docs/next-home.png)

## Запуск

```bash
npm install        # или pnpm install
npm run dev        # http://localhost:3000
npm run build      # production-сборка
npm run start      # запуск собранного приложения
npm run lint       # проверка ESLint
```

Проект установлен через `pnpm`, но все скрипты совместимы и с `npm`.

## Структура

```
my-first-next-app/
├── app/
│   ├── layout.tsx              общий каркас всех страниц (<html lang="ru">)
│   ├── globals.css             глобальные стили
│   ├── page.tsx                /                главная со ссылками на статьи
│   ├── about/
│   │   ├── page.tsx            /about           Server Component (async/await)
│   │   └── Counter.tsx         Client Component ('use client', useState)
│   ├── blog/
│   │   └── [slug]/
│   │       └── page.tsx        /blog/[slug]     динамический маршрут + generateStaticParams
│   ├── api/
│   │   └── hello/
│   │       └── route.ts        /api/hello       API-маршрут (GET, NextResponse.json)
│   └── favicon.ico
├── public/                     статические файлы
├── docs/                       скриншоты страниц
├── next.config.ts
├── package.json
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

## Что сделано по заданиям

| Задание | Где | Результат |
|---|---|---|
| 1. Создание проекта | `create-next-app`: TypeScript ✔, ESLint ✔, Tailwind ✘, `src/` ✘, App Router ✔, alias `@/*` | Next.js 16.5.2, проект запускается |
| 2. Запуск `npm run dev` | `package.json` → `next dev` | `Ready`, `http://localhost:3000` |
| 4. Страница `/about` | `app/about/page.tsx` | заголовок «О проекте» и текст |
| 5. Server Component с `getInfo()` | `app/about/page.tsx` — `async`-компонент, `await getInfo()` без `useEffect` | «Данные получены на сервере без useEffect.» |
| 6. Client Component со счётчиком | `app/about/Counter.tsx`, `'use client'`, `useState` | кнопка «Кликов: N» увеличивает счётчик |
| 7. Подключение `Counter` | `app/about/page.tsx` — `<Counter />` | клики работают (проверено: 0 → 1 → 2) |
| 8. Динамический маршрут `/blog/[slug]` | `app/blog/[slug]/page.tsx` | `/blog/nextjs-vvedenie`, `/blog/react-osnovy` — статические страницы; `params` — `Promise` |
| 9. API-маршрут `/api/hello` | `app/api/hello/route.ts` | `{"message":"Hello from Next.js!"}` |
| Кейс: ссылки на главной | `app/page.tsx` (`next/link`) | переход по статьям без полной перезагрузки |

### Пример кода

`app/about/page.tsx` — Server Component (по умолчанию), поэтому можно `async/await`:

```tsx
import Counter from "./Counter";

async function getInfo() {
  return {
    title: "О проекте",
    description: "Данные получены на сервере без useEffect.",
  };
}

export default async function AboutPage() {
  const info = await getInfo();

  return (
    <main>
      <h1>{info.title}</h1>
      <p>{info.description}</p>
      <Counter />
    </main>
  );
}
```

`app/about/Counter.tsx` — Client Component, нужен для хуков и `onClick`:

```tsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      Кликов: {count}
    </button>
  );
}
```

`app/blog/[slug]/page.tsx` — динамический маршрут:

```tsx
export async function generateStaticParams() {
  return [{ slug: "nextjs-vvedenie" }, { slug: "react-osnovy" }];
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <article>
      <h1>Статья: {slug}</h1>
    </article>
  );
}
```

`app/api/hello/route.ts` — API-маршрут:

```ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello from Next.js!" });
}
```

## Проверка результата

| URL | Ответ |
|---|---|
| `/` | «Главная», ссылки «Введение в Next.js», «Основы React», «О проекте», API |
| `/about` | «О проекте», описание, кнопка «Кликов: 0» → по клику 1, 2, … |
| `/blog/nextjs-vvedenie` | «Статья: nextjs-vvedenie» |
| `/blog/react-osnovy` | «Статья: react-osnovy» |
| `/api/hello` | `{"message":"Hello from Next.js!"}` |

Вывод `npm run build` (маршруты и способ генерации):

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /api/hello
└   /blog/[slug]
  ├ ◐ /blog/[slug]
  ├ ○ /blog/nextjs-vvedenie
  └ ○ /blog/react-osnovy

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content
```

Обе статьи (`nextjs-vvedenie`, `react-osnovy`) сгенерированы статически на этапе сборки
благодаря `generateStaticParams`.

Скриншоты: [главная](docs/next-home.png), [О проекте](docs/next-about.png),
[статья блога](docs/next-blog.png).

## Server Components и Client Components

| Характеристика | Server Component | Client Component |
|---|---|---|
| Директива | не требуется (по умолчанию) | `'use client'` |
| Где выполняется | на сервере | в браузере (после гидратации) |
| `async/await` | да, напрямую | нет, только через `useEffect` |
| Хуки (`useState`, `useEffect`) | недоступны | доступны |
| Обработчики событий (`onClick`) | недоступны | доступны |
| Доступ к БД, секретам | да | нет (код уходит в браузер) |

## Вопросы для самопроверки

1. **Чем Next.js отличается от «чистого» React и какие задачи он решает?**
   React — библиотека для описания интерфейса; Next.js — фреймворк поверх React, который
   добавляет файловую маршрутизацию, серверный рендеринг (SSR) и статическую генерацию
   (SSG), Server Components, API-маршруты, оптимизацию изображений и шрифтов, кеширование,
   разделение кода и готовую сборку. Это позволяет делать full-stack приложения в одном
   проекте.

2. **Как работает файловая маршрутизация в App Router? Приведите пример динамического маршрута.**
   Каталоги внутри `app/` задают сегменты URL, а файл `page.tsx` делает сегмент страницей:
   `app/page.tsx` → `/`, `app/about/page.tsx` → `/about`. Динамический сегмент — папка в
   квадратных скобках: `app/blog/[slug]/page.tsx` → `/blog/:slug`; значение доступно в
   `params` (в Next.js 15+ это `Promise`, поэтому `const { slug } = await params`).

3. **В чём разница между Server Components и Client Components? Когда нужно использовать директиву `'use client'`?**
   Server Components рендерятся на сервере, их JavaScript не отправляется в браузер; можно
   `async/await`, обращаться к БД и секретам, но нельзя использовать хуки и обработчики
   событий. Client Components помечаются `'use client'` в начале файла, гидратируются в
   браузере и дают интерактивность. Директива нужна, когда используются `useState`,
   `useEffect`, обработчики `onClick`, `onChange`, браузерные API.

4. **Что такое `generateStaticParams` и зачем она используется?**
   Это функция, которую Next.js вызывает на этапе сборки для динамического сегмента,
   чтобы получить список значений параметра и заранее сгенерировать статические страницы
   (SSG). В примере она возвращает `nextjs-vvedenie` и `react-osnovy` — после сборки
   получаются готовые HTML-страницы.

5. **Почему в Server Components можно использовать `async/await` напрямую, а в Client Components — нет?**
   Server Component выполняется на сервере: React умеет дождаться `await` и отправить в
   браузер уже готовый результат. Client Component исполняется в браузере и должен
   синхронно отрендериться при гидратации (возвращать JSX), поэтому асинхронная загрузка
   делается через `useEffect` и состояние.

6. **Как создать API-маршрут в App Router? Приведите минимальный пример.**
   Создать файл `route.ts` (например `app/api/hello/route.ts`) и экспортировать функцию с
   именем HTTP-метода (`GET`, `POST` и т. д.), возвращающую `Response` или
   `NextResponse`:

   ```ts
   import { NextResponse } from "next/server";

   export async function GET() {
     return NextResponse.json({ message: "Hello from Next.js!" });
   }
   ```

7. **Какие файлы в директории `app/` становятся страницами, а какие выполняют служебную роль?**
   Страницей становится только `page.tsx` (или `page.js`/`page.jsx`). Служебные файлы:
   `layout.tsx` — общий каркас, `loading.tsx` — состояние загрузки, `error.tsx` — граница
   ошибок, `not-found.tsx` — страница 404, `route.ts` — API-маршрут, `template.tsx`,
   `default.tsx`, `global-error.tsx`. Маршрут создаёт наличие `page.tsx` в папке.

## Типичные ошибки и как их не допустить

| Ошибка | Причина / решение |
|---|---|
| Хуки в Server Component | `useState`/`useEffect` требуют `'use client'` в начале файла |
| `onClick` без `'use client'` | «Event handlers cannot be passed to Client Component props» — добавить директиву |
| `getStaticProps` в App Router | это Pages Router; в App Router — `async`-компоненты и `generateStaticParams` |
| Папка динамического маршрута `slug` вместо `[slug]` | динамический сегмент обязательно в квадратных скобках |
| Ожидание, что любой файл в `app/` — страница | страница только `page.tsx`, остальные файлы служебные |

## Источники

- Next.js Documentation — https://nextjs.org/docs
- Next.js App Router (Server & Client Components) — https://nextjs.org/docs/app/building-your-application/rendering
- Routing: Dynamic Routes и `generateStaticParams` — https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes
- Route Handlers — https://nextjs.org/docs/app/building-your-application/routing/route-handlers
- React Documentation — https://react.dev/learn

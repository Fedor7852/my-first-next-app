import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Главная</h1>
      <p>Практическая работа: первое приложение на Next.js (App Router).</p>

      <h2>Статьи блога</h2>
      <ul>
        <li>
          <Link href="/blog/nextjs-vvedenie">Введение в Next.js</Link>
        </li>
        <li>
          <Link href="/blog/react-osnovy">Основы React</Link>
        </li>
      </ul>

      <h2>Другие страницы</h2>
      <ul>
        <li>
          <Link href="/about">О проекте</Link>
        </li>
        <li>
          <a href="/api/hello">API-маршрут /api/hello</a>
        </li>
      </ul>
    </main>
  );
}

// app/blog/[slug]/page.tsx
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
      <p>
        Эта страница сгенерирована статически во время сборки (SSG) с помощью{" "}
        <code>generateStaticParams</code>.
      </p>
    </article>
  );
}

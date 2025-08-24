import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function WikiPage() {
  const router = useRouter();
  const { id } = router.query;
  const [data, setData] = useState(null);
  const [notfound, setNotfound] = useState(false);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const res = await fetch(`/api/wiki/get?id=${id}`);
      if (!res.ok) return setNotfound(true);
      const doc = await res.json();
      setData(doc);
    })();
  }, [id]);

  if (notfound) return <main className="p-6">Wiki não encontrada</main>;
  if (!data) return <main className="p-6">Carregando...</main>;

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
      <p className="text-gray-500 mb-4">{data.category} • {new Date(data.createdAt).toLocaleString()}</p>
      {data.author && <p className="mb-4"><b>Autor:</b> {data.author}</p>}
      <article className="prose prose-sm md:prose lg:prose-lg">
        {data.content}
      </article>
    </main>
  );
}

import { useEffect, useState } from "react";
import Link from "next/link";

const TAGS = ["", "DJs", "BDFD", "AOI", "HTML"];

export default function Home() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");

  async function fetchData() {
    const url = new URL("/api/wiki/list", window.location.origin);
    if (q) url.searchParams.set("q", q);
    if (tag) url.searchParams.set("tag", tag);
    const res = await fetch(url);
    const data = await res.json();
    if (data.ok) setItems(data.items);
  }

  useEffect(() => { fetchData(); }, [q, tag]);

  return (
    <main className="max-w-4xl mx-auto p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Wiki Moderno</h1>
        <nav className="flex gap-4">
          <Link href="/submit" className="text-blue-600 hover:underline">Enviar Wiki</Link>
          <Link href="/admin" className="text-blue-600 hover:underline">Admin</Link>
        </nav>
      </header>

      <div className="flex gap-4 mb-6">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Buscar título ou conteúdo"
          className="flex-1 border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={tag}
          onChange={e => setTag(e.target.value)}
          className="border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {TAGS.map(t => <option key={t || 'todas'} value={t}>{t || 'Todas'}</option>)}
        </select>
      </div>

      <ul className="grid gap-4">
        {items.length === 0 && <p>Nenhuma wiki encontrada.</p>}
        {items.map(item => (
          <li key={item._id} className="bg-white shadow p-4 rounded hover:shadow-md transition">
            <Link href={`/wiki/${item._id}`} className="text-xl font-semibold hover:text-blue-600">
              {item.title}
            </Link>
            <p className="text-gray-500 text-sm mt-1">{item.category} • {new Date(item.createdAt).toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

import { useState } from "react";
const CATS = ["DJs", "BDFD", "AOI", "HTML"];

export default function Submit() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATS[0]);
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("Enviando...");

    const res = await fetch("/api/wiki/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, category, content, author })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setStatus(`Enviado com sucesso! ID: ${data.id}`);
      setTitle(""); setContent(""); setAuthor("");
    } else {
      setStatus(data.error || "Erro ao enviar");
    }
  }

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Enviar Wiki</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Título"
          required
          className="w-full border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="w-full border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Conteúdo"
          rows={8}
          required
          className="w-full border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          value={author}
          onChange={e => setAuthor(e.target.value)}
          placeholder="Autor (opcional)"
          className="w-full border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Enviar
        </button>
      </form>
      {status && <p className="mt-2 text-gray-700">{status}</p>}
    </main>
  );
}

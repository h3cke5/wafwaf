import { useEffect, useState } from "react";

export default function Admin() {
  const [token, setToken] = useState("");
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const t = localStorage.getItem("ADMIN_TOKEN");
    if (t) setToken(t);
  }, []);
  useEffect(() => {
    if (token) localStorage.setItem("ADMIN_TOKEN", token);
  }, [token]);

  async function load() {
    if (!token) return;
    setStatus("Carregando pendentes...");
    const res = await fetch("/api/wiki/pending", { headers: { "x-admin-token": token } });
    const data = await res.json();
    if (res.ok && data.ok) {
      setItems(data.items);
      setStatus("");
    } else {
      setStatus(data.error || "Erro ao carregar");
    }
  }

  useEffect(() => { load(); }, [token]);

  async function act(action, id) {
    const res = await fetch("/api/wiki/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ action, id })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setStatus(`${action === "approve" ? "Aprovada" : "Rejeitada"}!`);
      setSelected(null);
      await load();
    } else {
      setStatus(data.error || "Falha na ação");
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Admin • Revisão de Wikis</h1>

      <div className="flex gap-4 mb-4">
        <input
          value={token}
          onChange={e => setToken(e.target.value)}
          placeholder="Cole seu ADMIN_TOKEN"
          className="flex-1 border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={load}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Atualizar
        </button>
      </div>
      <p className="text-gray-600 mb-4">{status}</p>

      <ul className="grid gap-4">
        {items.length === 0 && <p>Nada pendente.</p>}
        {items.map(w => (
          <li key={w._id} className="bg-white shadow p-4 rounded flex justify-between items-center">
            <div>
              <strong className="text-lg">{w.title}</strong>
              <span className="text-gray-500 ml-2">({w.category})</span>
              <small className="block text-gray-400 mt-1">ID: {w._id}</small>
            </div>
            <div className="flex gap-2">
              <button
                className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                onClick={() => setSelected(w)}
              >
                Ver / Aprovar
              </button>
              <button
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                onClick={() => act("reject", w._id)}
              >
                Reprovar
              </button>
            </div>
          </li>
        ))}
      </ul>

      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-50 grid place-items-center p-4 z-50">
          <div className="bg-white w-full max-w-3xl rounded p-6">
            <h3 className="text-2xl font-bold mb-2">{selected.title}</h3>
            <p className="mb-2"><b>Categoria:</b> {selected.category}</p>
            {selected.author && <p className="mb-2"><b>Autor:</b> {selected.author}</p>}
            <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">{selected.content}</pre>
            <div className="flex justify-end gap-2 mt-4">
              <button className="px-4 py-2 border rounded" onClick={() => setSelected(null)}>Fechar</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                      onClick={() => act("approve", selected._id)}>Aprovar</button>
              <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                      onClick={() => act("reject", selected._id)}>Reprovar</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

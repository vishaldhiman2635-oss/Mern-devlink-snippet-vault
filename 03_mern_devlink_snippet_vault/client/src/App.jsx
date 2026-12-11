import React, { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5002/api" });

export default function App() {
  const [snippets, setSnippets] = useState([]);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [form, setForm] = useState({ title: "", language: "javascript", code: "", tags: "", isPublic: true });

  const fetchPublic = async () => {
    const { data } = await api.get("/snippets/public", { params: { q: query || undefined, language: language || undefined } });
    setSnippets(data);
  };

  useEffect(() => {
    fetchPublic();
  }, [language]);

  const copyCode = (text) => navigator.clipboard.writeText(text);

  return (
    <div className="vault">
      <header>
        <h1>DevLink Snippet Vault</h1>
        <div className="controls">
          <input placeholder="Search snippets..." value={query} onChange={(e) => setQuery(e.target.value)} />
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="">All Languages</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="typescript">TypeScript</option>
            <option value="sql">SQL</option>
          </select>
          <button onClick={fetchPublic}>Search</button>
        </div>
      </header>

      <div className="cards">
        {snippets.map((s) => (
          <article key={s._id} className="snippet-card">
            <div className="card-head">
              <h3>{s.title}</h3>
              <span className="badge">{s.language}</span>
            </div>
            <pre><code>{s.code}</code></pre>
            <div className="card-foot">
              <div className="tags">{s.tags.map((t) => <span key={t}>#{t}</span>)}</div>
              <button onClick={() => copyCode(s.code)}>Copy</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

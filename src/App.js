import { useEffect, useState, useCallback } from "react";

const API = process.env.REACT_APP_API;

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token"));

  // 🔐 LOGIN
  const login = async () => {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "test", password: "123" }),
    });

    const data = await res.json();

    localStorage.setItem("token", data.access_token);
    setToken(data.access_token);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setItems([]);
  };

  // 📥 LOAD ITEMS (fixed with useCallback)
  const load = useCallback(async () => {
    if (!token) return;

    const res = await fetch(`${API}/items`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setItems(data);
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  // ➕ ADD ITEM
  const addItem = async () => {
    await fetch(`${API}/items`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name }),
    });

    setName("");
    load();
  };

  // 🔒 nếu chưa login
  if (!token) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Login required</h2>
        <button onClick={login}>Login</button>
      </div>
    );
  }

  // ✅ dashboard
  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={logout}>Logout</button>
      </div>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="enter item"
      />

      <button onClick={addItem}>Add</button>

      <ul>
        {items.map((i) => (
          <li key={i.id}>{i.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
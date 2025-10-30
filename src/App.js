import React, { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  async function searchUsers() {
    const response = await fetch(`https://api.github.com/search/users?q=${query}`);
    const data = await response.json();
    setUsers(data.items || []);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>👤 GitHub User Search</h1>

      <input
        type="text"
        placeholder="Enter username..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />
      <button onClick={searchUsers}>Search</button>

      <ul style={{ paddingTop: "20px", listStyle: "none" }}>
        {users.map((user) => (
          <li key={user.id} style={{ margin: "10px" }}>
            <img src={user.avatar_url} width="50" style={{ borderRadius: "50%" }} />
            <p>{user.login}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

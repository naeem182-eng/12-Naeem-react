import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./views/Home";
import User from "./views/User";
import Admin from "./views/Admin";
import Owner from "./views/Owner";

const API_URL = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch employees on first load
  useEffect(() => {
    fetch(API_URL)
      .then((r) => r.json())
      .then((data) => setEmployees(data))
      .finally(() => setLoading(false));
  }, []);

  // CREATE
  const addEmployee = async (emp) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(emp),
    });
    const created = await res.json();
    setEmployees((prev) => [...prev, created]);
  };

  // DELETE
const deleteEmployee = async (id) => {
  id = String(id);
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  setEmployees((prev) => prev.filter((e) => String(e.id) !== id));
};

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="user"
          element={<User employees={employees} loading={loading} />}
        />
        <Route
          path="admin"
          element={
            <Admin
              employees={employees}
              loading={loading}
              addEmployee={addEmployee}
              deleteEmployee={deleteEmployee}
            />
          }
        />
        <Route path="owner" element={<Owner />} />
      </Route>
    </Routes>
  );
}

import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Active from "./pages/Active";
import ApiPage from "./pages/ApiPage";
import initialTodos from "./data/initialTodos";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : initialTodos;
  });
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [filter, setFilter] = useState("ALL");

  const inputRef = useRef(null);

  useEffect(() => {
    console.log("todos 변경됨 → localStorage 저장", todos);
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: trimmed,
        priority,
        createdAt: new Date().toISOString().slice(0, 10),
        done: false,
      },
    ]);
    setInput("");
  };

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));
  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <BrowserRouter>
      <div className="app">
        <div className="card">
          {/* Navigation */}
          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
              🏠 홈
            </NavLink>
            <NavLink to="/active" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
              📋 미완료
            </NavLink>
            <NavLink to="/api" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
              🌐 API
            </NavLink>
          </nav>

          {/* Routes */}
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  todos={todos}
                  onDelete={deleteTodo}
                  onToggle={toggleTodo}
                  input={input}
                  setInput={setInput}
                  priority={priority}
                  setPriority={setPriority}
                  addTodo={addTodo}
                  filter={filter}
                  setFilter={setFilter}
                  inputRef={inputRef}
                />
              }
            />
            <Route
              path="/active"
              element={
                <Active todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
              }
            />
            <Route path="/api" element={<ApiPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

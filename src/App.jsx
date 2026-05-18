import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import todoApi from "./api/todoApi";
import Home from "./pages/Home";
import Active from "./pages/Active";
import ApiPage from "./pages/ApiPage";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [filter, setFilter] = useState("ALL");
  const inputRef = useRef(null);

  const fetchTodos = async () => {
    try {
      const data = await todoApi.getTodos();
      setTodos(data);
    } catch (error) {
      console.error("투두 조회 실패:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
    inputRef.current?.focus();
  }, []);

  const addTodo = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    try {
      const newTodo = await todoApi.createTodo(trimmed);
      setTodos([...todos, newTodo]);
      setInput("");
    } catch (error) {
      console.error("투두 추가 실패:", error);
    }
  };

  // completed 현재값을 같이 넘겨줌
  const toggleTodo = async (id, completed) => {
    try {
      const updated = await todoApi.toggleTodo(id, completed);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error("완료 상태 변경 실패:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await todoApi.deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (error) {
      console.error("투두 삭제 실패:", error);
    }
  };

  return (
    <BrowserRouter>
      <div className="app">
        <div className="card">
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

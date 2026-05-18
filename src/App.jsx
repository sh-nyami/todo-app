import { useState, useEffect, useRef } from "react";
import TodoItem from "./components/TodoItem";
import initialTodos from "./data/initialTodos";
import "./App.css";

const PRIORITY_CONFIG = {
  HIGH: { color: "#ff4d6d", bg: "#fff0f3" },
  MEDIUM: { color: "#f77f00", bg: "#fff8f0" },
  LOW: { color: "#2a9d8f", bg: "#f0faf9" },
};

function App() {
  // localStorage에 저장된 데이터가 있으면 불러오고, 없으면 initialTodos 사용
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : initialTodos;
  });
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [filter, setFilter] = useState("ALL");

  // input 자동 focus (선택 구현)
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // todos가 변경될 때만 localStorage에 저장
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

  const filtered = todos.filter((t) => {
    if (filter === "ACTIVE") return !t.done;
    if (filter === "DONE") return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;
  const progressPct = todos.length ? Math.round((doneCount / todos.length) * 100) : 0;
  const circumference = 94;

  return (
    <div className="app">
      <div className="card">
        {/* Header */}
        <div className="header">
          <div className="header-top">
            <h1 className="title">할 일 목록</h1>
            <div className="progress-ring-wrap">
              <svg viewBox="0 0 36 36" className="progress-ring">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#f0f0f0" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="#6c63ff"
                  strokeWidth="3"
                  strokeDasharray={`${(doneCount / (todos.length || 1)) * circumference} ${circumference}`}
                  strokeLinecap="round"
                  transform="rotate(-90 18 18)"
                  style={{ transition: "stroke-dasharray 0.4s ease" }}
                />
              </svg>
              <span className="progress-text">{progressPct}%</span>
            </div>
          </div>
          <p className="subtitle">
            {doneCount}/{todos.length} 완료
          </p>
        </div>

        {/* Input */}
        <div className="input-area">
          <input
            ref={inputRef}
            className="text-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="새로운 할 일을 입력하세요..."
          />
          <div className="input-row">
            <div className="priority-select">
              {["HIGH", "MEDIUM", "LOW"].map((p) => (
                <button
                  key={p}
                  className={`prio-btn ${priority === p ? "active" : ""}`}
                  style={{
                    "--c": PRIORITY_CONFIG[p].color,
                    "--bg": PRIORITY_CONFIG[p].bg,
                  }}
                  onClick={() => setPriority(p)}
                >
                  {p === "MEDIUM" ? "MED" : p}
                </button>
              ))}
            </div>
            <button className="add-btn" onClick={addTodo}>
              추가
            </button>
          </div>
        </div>

        {/* Filter */}
        <div className="filter-row">
          {["ALL", "ACTIVE", "DONE"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "ALL" ? "전체" : f === "ACTIVE" ? "진행중" : "완료"}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="list">
          {filtered.length === 0 ? (
            <div className="empty">할 일이 없어요 🎉</div>
          ) : (
            filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={deleteTodo}
                onToggle={toggleTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

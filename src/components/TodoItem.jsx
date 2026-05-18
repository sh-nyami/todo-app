import "./TodoItem.css";

const PRIORITY_CONFIG = {
  HIGH: { label: "HIGH", color: "#ff4d6d", bg: "#fff0f3", dot: "#ff4d6d" },
  MEDIUM: { label: "MED", color: "#f77f00", bg: "#fff8f0", dot: "#f77f00" },
  LOW: { label: "LOW", color: "#2a9d8f", bg: "#f0faf9", dot: "#2a9d8f" },
};

function formatDate(date) {
  const d = new Date(date);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function TodoItem({ todo, onDelete, onToggle }) {
  // API 서버는 priority가 없으므로 기본값 MEDIUM 사용
  const priority = todo.priority || "MEDIUM";
  const p = PRIORITY_CONFIG[priority];

  return (
    <div
      className={`todo-item ${todo.completed ? "done" : ""}`}
      style={{ "--accent": p.color, "--accent-bg": p.bg }}
    >
      <button className="checkbox" onClick={() => onToggle(todo.id)}>
        {todo.completed && (
          <svg viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M1 5L4.5 8.5L11 1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <div className="todo-body">
        <span className="todo-text">{todo.content}</span>
        <div className="todo-meta">
          <span className="priority-badge" style={{ color: p.color, background: p.bg }}>
            <span className="priority-dot" style={{ background: p.dot }} />
            {p.label}
          </span>
          <span className="todo-date">{formatDate(todo.createdAt)}</span>
        </div>
      </div>

      <button className="delete-btn" onClick={() => onDelete(todo.id)} aria-label="삭제">
        <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2 2L12 12M12 2L2 12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}

export default TodoItem;

import TodoItem from "../components/TodoItem";

function Active({ todos, onDelete, onToggle }) {
  const activeTodos = todos.filter((todo) => !todo.done);

  return (
    <>
      <div className="header">
        <div className="header-top">
          <h1 className="title">미완료 목록</h1>
          <span className="active-count">{activeTodos.length}개</span>
        </div>
        <p className="subtitle">아직 완료되지 않은 할 일이에요</p>
      </div>

      <div className="list">
        {activeTodos.length === 0 ? (
          <div className="empty">미완료 할 일이 없어요 🎉</div>
        ) : (
          activeTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggle={onToggle} />
          ))
        )}
      </div>
    </>
  );
}

export default Active;

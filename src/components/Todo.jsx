
import {Trash2} from "lucide-react";
const Todo = ({ todo, theme, id, handleCheck, handleRemove }) => {
  return (
    <div
      className="todos_wrapper"
      style={{ background: theme.bgCard, color: theme.button }}
    >
      <input
        type="checkbox"
        name={`todo-${id}`}
        id={`todo-${id}`}
        checked={todo.status}
        onChange={(e) => handleCheck(todo.id, e.target.checked)}
      />
      <label
        htmlFor={`todo-${id}`}
        style={{
          textDecoration: todo.status ? "line-through" : "none",
          color: todo.status ? "grey" : "inherit",
        }}
      >
        {todo.name}
      </label>
      <span
        style={{
          background: theme.bgCard,
          color: theme.foreground,
          boxShadow: theme.boxShadow,
        }}
        className={`on-trash ${todo.status === true ? "active" : ""}`}
        onClick={() => handleRemove(todo)}
      >
        <Trash2 />
      </span>
    </div>
  );
};

export default Todo;

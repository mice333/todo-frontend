import "./Task.css";

export default function Task({ children, completed }) {
  return (
    <div className="box task">
      <div className="task-name">{children}</div>
      <div className="task-status">{completed ? "☑️" : "❌"}</div>
    </div>
  );
}

import { Link, NavLink } from "react-router";

export default function Header() {
  return (
    <header>
      <h1>TaskDo</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/tasks">Tasks</Link>
      </nav>
    </header>
  );
}

import { useEffect, useState } from "react";
import { fetchAllTodos } from "../api";
import Task from "./Task";

import "./TodoList.css";
import Button from "./Button";

export default function TodoList() {
  const [todosList, setTodosList] = useState([{}]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function preload() {
      const { todos } = await fetchAllTodos();
      setTodosList(todos);
    }

    const timeout = setTimeout(() => {
      preload();
    }, 1);
    // preload();
    setLoading(false);
    return () => {
      clearTimeout(timeout);
    };
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <>
      <div className="list">
        {todosList.map((todo, index) => (
          <Task key={index} completed={todo.completed}>
            {todo.todo}
          </Task>
        ))}
      </div>
      <div>
        <Button>Добавить задачу</Button>
      </div>
    </>
  );
}

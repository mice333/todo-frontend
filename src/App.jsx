import { useState } from "react";
import "./App.css";
import TodoList from "./components/TodoList";
import Header from "./components/Header";
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import TasksPage from "./pages/TasksPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

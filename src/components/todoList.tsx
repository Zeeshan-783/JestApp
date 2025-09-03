// src/components/TodoList.tsx
import React, { useState } from "react";

interface Todo {
  text: string;
  done: boolean;
  createdAt: Date;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (task.trim()) {
      setTodos([
        ...todos,
        { text: task, done: false, createdAt: new Date() },
      ]);
      setTask("");
    }
  };

  const toggleTodo = (index: number) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    setTodos(newTodos);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Todo List 📝</h2>

      <div className="flex mb-4 gap-2">
        <input
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-indigo-600 text-white font-bold rounded hover:bg-indigo-700 transition"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {todos.map((todo, index) => (
          <li
            key={index}
            className="flex justify-between items-center p-2 border rounded hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(index)}
                className="w-4 h-4"
              />
              <span
                className={`${
                  todo.done ? "line-through text-gray-400" : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {todo.createdAt.toLocaleTimeString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

import React, { useState } from "react";
import Detective from "../assets/img/Detective.png";

const initialTodos = [];

const Header = () => {
  const [todos, setTodos] = useState(initialTodos);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: input,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    setInput("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEditStart = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const handleEditSave = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: editText, updatedAt: new Date() }
          : todo
      )
    );
    setEditId(null);
    setEditText("");
  };

  const filteredTodos = todos
    .filter((todo) =>
      filter === "all"
        ? true
        : filter === "edited"
        ? todo.createdAt.getTime() !== todo.updatedAt.getTime()
        : true
    )
    .filter((todo) => todo.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="w-full min-h-screen bg-white font-sans box-border px-4 py-12">
      {" "}
      <h2 className="text-center mt-6 font-bold text-2xl">TODO LIST</h2>
      <div className="flex justify-center items-center gap-3 mt-6 flex-wrap">
        <div className="relative w-[350px]">
          <input
            type="text"
            placeholder="Search note..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3.5 py-2.5 pr-10 border-2 border-indigo-300 rounded-lg text-indigo-600 placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-base"
          />
          <i className="fa fa-search absolute right-3 top-2.5 text-indigo-600" />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-6 py-2 rounded-lg bg-indigo-500 text-white font-semibold text-base cursor-pointer hover:bg-indigo-600 transition-all"
        >
          <option value="all">ALL</option>
          <option value="edited">EDITED</option>
        </select>

        <button
          className="bg-indigo-500 rounded-lg p-2 hover:bg-indigo-600 transition-all"
          title="Dark mode (ko‘rinish uchun)"
        >
          <i className="fa fa-moon text-white text-lg" />
        </button>
      </div>
      <div className="flex flex-col items-center mt-8 gap-4">
        {filteredTodos.length === 0 ? (
          <div className="text-center text-indigo-600">
            <img src={Detective} alt="Empty" className="w-44 mb-3 mx-auto" />
            <div className="text-lg font-medium">Empty...</div>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="relative bg-indigo-50 rounded-xl shadow-md p-5 min-w-[350px] max-w-[400px] flex flex-col gap-2"
            >
              {editId === todo.id ? (
                <>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="px-3 py-2 border border-indigo-300 rounded-lg text-base"
                  />
                  <button
                    onClick={() => handleEditSave(todo.id)}
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-600 transition-all"
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <div className="text-gray-900 text-base break-words">
                    {todo.text}
                  </div>
                  <div className="text-indigo-500 text-sm flex gap-4">
                    <span>
                      <i className="fa fa-calendar-plus mr-1" /> Added:{" "}
                      {todo.createdAt.toLocaleString()}
                    </span>
                    <span>
                      <i className="fa fa-edit mr-1" /> Edited:{" "}
                      {todo.updatedAt.toLocaleString()}
                    </span>
                  </div>
                  <div className="absolute right-3 top-3 flex gap-2">
                    <button
                      onClick={() => handleEditStart(todo)}
                      className="text-indigo-500 text-lg hover:text-indigo-700 transition-all"
                      title="Edit"
                    >
                      <i className="fa fa-pen" />
                    </button>
                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="text-red-500 text-lg hover:text-red-600 transition-all"
                      title="Delete"
                    >
                      <i className="fa fa-trash" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        <input
          type="text"
          placeholder="Add note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          className="px-4 py-2 rounded-full border-2 border-indigo-300 outline-none text-indigo-600 min-w-[220px]"
        />
        <button
          onClick={handleAdd}
          className="bg-indigo-500 w-11 h-11 flex items-center justify-center rounded-full text-white text-2xl shadow-md hover:bg-indigo-600 transition-all"
          title="Add"
        >
          <i className="fa fa-plus" />
        </button>
      </div>
    </div>
  );
};

export default Header;

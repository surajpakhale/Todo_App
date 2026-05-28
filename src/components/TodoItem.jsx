function TodoItem({ todo, deleteTodo, toggleComplete }) {

  return (
    <div
      className="bg-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 shadow-lg hover:scale-[1.01] transition-all"
    >

      <div className="flex items-center gap-3 w-full">

        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          className="w-5 h-5 accent-cyan-500"
        />

        <h2
          className={`text-lg break-all ${
            todo.completed
              ? "line-through text-slate-500"
              : "text-white"
          }`}
        >
          {todo.text}
        </h2>

      </div>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition-all"
      >
        Delete
      </button>

    </div>
  );
}

export default TodoItem;
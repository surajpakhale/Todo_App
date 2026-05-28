import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleComplete }) {

  return (
    <div className="mt-8 space-y-4">

      {todos.length === 0 ? (
        <div className="text-center text-slate-400 text-lg">
          No Tasks Available
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))
      )}

    </div>
  );
}

export default TodoList;
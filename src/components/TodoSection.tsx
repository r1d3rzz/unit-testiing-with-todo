import { useState } from "react";
import { useTodoContext, type TodoType } from "../context/TodoContext";
import TodoItem from "./TodoItem";

const TodoSection = () => {
  const [value, setValue] = useState<string>("");

  const { todos, addTodo } = useTodoContext();

  const [filter, setFilter] = useState<"all" | "complete" | "pending">("all");
  const [search, setSearch] = useState<string>("");

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const formHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    addTodo(value);
    setValue("");
  };

  const filterTodos = todos
    .filter((todo: TodoType) => {
      if (filter === "pending") return !todo.isDone;
      if (filter === "complete") return todo.isDone;
      return true;
    })
    .filter((todo: TodoType) => todo.text.includes(search));

  return (
    <div className="p-5">
      <div className="mb-3">
        <form className="flex" onSubmit={formHandler}>
          <input
            type="text"
            className="border p-2 w-full"
            placeholder="e.g. hello world"
            onChange={inputChangeHandler}
            value={value}
            data-testid="input"
          />
          <button data-testid="submitBtn" type="submit" className="border px-2">
            Submit
          </button>
        </form>
      </div>

      <div className="mb-3 flex gap-2">
        <select
          data-testid="filter"
          className="border p-2"
          onChange={(e) => setFilter(e.target.value as any)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="complete">Complete</option>
        </select>

        <input
          data-testid="search"
          type="text"
          className="border p-2 w-full"
          placeholder="search todo"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div>
        {filterTodos.length === 0 && (
          <div className="text-center text-slate-600">Empty Todo</div>
        )}
        {filterTodos.map((todo: TodoType) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
};

export default TodoSection;

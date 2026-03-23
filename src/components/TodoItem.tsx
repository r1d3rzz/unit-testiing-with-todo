import { useTodoContext, type TodoType } from "../context/TodoContext";

const TodoItem = ({ todo }: { todo: TodoType }) => {
  const { toggleTodo } = useTodoContext();

  return (
    <div
      className={`mb-2 last:mb-0 border p-2 ${todo.isDone && "border-slate-300 text-slate-400 line-through"}`}
      onClick={() => toggleTodo(todo.id)}
    >
      {todo.text}
    </div>
  );
};

export default TodoItem;

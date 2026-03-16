import type { Todo } from "./FormFeed";

export default function TodoList({ todos , onDelete, onEdit}: { todos: Todo[], onDelete: (id:number)=> void, onEdit:(todo:Todo)=>void }) {
  return (
    <div>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <div className="flex gap-4 items-center justify-between">
            <li className="py-2 px-3 rounded-xl bg-emerald-600/45" key={todo.id}>
              {todo.desc} - {todo.completed ? "Done" : "Upcoming"}
            </li>

            <div className="flex gap-2">

            <button
              className="bg-violet-600 text-white font-medium py-2 px-3 rounded-xl hover:bg-violet-500 active:bg-violet-200 active:text-violet-700"
              // onClick={}
            >
              Mark as Done
            </button>
            <button
              className="bg-blue-600 text-white font-medium py-2 px-3 rounded-xl hover:bg-blue-500 active:bg-blue-200 active:text-blue-700"
              onClick={()=>onEdit(todo)}
            >
              Edit
            </button>
            <button
              className="bg-orange-600 text-white font-medium py-2 px-3 rounded-xl hover:bg-orange-500 active:bg-orange-200 active:text-orange-700"
              onClick={()=>onDelete(todo.id)}
              >
              Delete
            </button>
              </div>
          </div>
        ))}
      </ul>
    </div>
  );
}

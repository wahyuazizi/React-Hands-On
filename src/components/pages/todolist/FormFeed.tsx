import { useState } from "react";
import TodoList from "./TodoList";
import TodoForm from "./TodoForm"

export interface Todo {
  id: number;
  desc: string;
  completed: boolean;
}

export default function FormFeed() {
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Todo | null>(null);

  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, desc: "Beli sikat gigi", completed: false },
    { id: 2, desc: "Beli Takjil", completed: true },
  ]);

  function handleCancel() {
    setEditTarget(null);
    setShowForm(false);
  }

  function handleAddTodo(desc: string) {
    if (desc === "") return;
    setTodos([
      ...todos,
      { id: todos.length + 1, desc, completed: false },
    ]);
    setEditTarget(null)
    setShowForm(false);
  }

  function handleDelete(id:number){
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function handleClickEdit(todo: Todo){
    setEditTarget(todo);
    setShowForm(true)
  }

  function handleEdit(desc: string){
    if(!editTarget) return;
    setTodos(todos.map(t=> t.id === editTarget.id ? {...t, desc} : t));
    setEditTarget(null)
    setShowForm(false)
  }

  return (
    <>
      {showForm && (
        <TodoForm
        editTarget={editTarget}
        onAdd={handleAddTodo}
        onEdit={handleEdit}
        onCancel={handleCancel}
        />
      )}

      {!showForm && (
        <>
          <button
            className="bg-blue-600 text-white font-medium p-4 rounded-2xl hover:bg-blue-500 mb-4"
            onClick={() => {setEditTarget(null); setShowForm(true)}}
          >
            Add Todo
          </button>
          <TodoList 
          todos={todos} 
          onDelete={handleDelete}
          onEdit={handleClickEdit}
          />
        </>
      )}
    </>
  );
}

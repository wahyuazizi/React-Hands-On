
import { useState } from 'react';
import TodoList from './TodoList';


export interface Todo {
  id: number,
  desc: string,
  completed: boolean
}

export default function TodoForm(){
  const [value, setValue] = useState("");
  const [showItem, setShowItem] = useState(true)

  const [todos, setTodos] = useState<Todo[]>([
    {id: 1, desc: "Beli sikat gigi", completed: false},
    {id: 2, desc: "Beli Takjil", completed: true}
  ]);

  function handleCancel() {
    setValue("")
    setShowItem(false)
  }

    function handleAddTodo(){
    if (value==="") return;
    setTodos([
      ...todos, {id:todos.length+1, desc:value, completed: false}
    ]);
    setValue("");
    setShowItem(false);
  }

  return(
    <>
    {
      showItem && (
        <>

        <h3 className="text-2xl font-bold mb-4">Todo List</h3>
        <div className="flex gap-2 mb-4">
          <input 
          className="border-2 rounded-2xl py-2 px-4"
          type="text" 
          placeholder="Tambah Todo" 
          value={value}
          onChange={(e)=> setValue(e.target.value)}
          />
  
          <button 
          className="bg-blue-600 text-white font-medium p-4 rounded-2xl hover:bg-blue-500 active:bg-blue-200 active:text-blue-700"
          onClick={handleAddTodo}
          >
            Add
          </button>
          <button 
          className="bg-orange-600 text-white font-medium p-4 rounded-2xl hover:bg-orange-500 active:bg-blue-200 active:text-orange-700"
          onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
          </>
      )
    }

    {
      !showItem && (
        <>
        <button
            className="bg-blue-600 text-white font-medium p-4 rounded-2xl hover:bg-blue-500 mb-4"
            onClick={() => setShowItem(true)}
            >Add Todo</button>
        <TodoList todos={todos}/>
            </>
      )
    }
    </>
  )
}


import type { Todo } from './TodoForm';

export default function TodoList({todos}:{todos:Todo[]}){

  
  return(
    <div>
      
      <ul className="space-y-2">
        {todos.map((todo)=>(
          <li key={todo.id} >{todo.desc} - {todo.completed? "Done" : "Upcoming"}</li>
        ))}
      </ul>
    </div>
  )
}
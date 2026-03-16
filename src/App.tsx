import "./App.css";
// import LifeCycle from "./components/pages/LifeCycle";
// import { useState } from 'react';
import TodoForm from "./components/pages/todolist/TodoForm"

function App() {

  // const [showChild, setShowChild] = useState(true);
  return (
    <>
      {/* <button
        onClick={() => setShowChild(!showChild)}
        className="p-4 bg-violet-600 text-white rounded-2xl hover:bg-violet-800"
      >{showChild ? "Hide Child (Unmount)" : "Show Child (Mount)" }
      </button>

      {showChild && <LifeCycle />} */}

      <TodoForm/>
      
    </>
  );
}

export default App;

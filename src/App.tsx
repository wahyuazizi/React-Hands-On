
import './App.css'
import Child from './components/pages/Child';
import ParentCounter from './components/pages/event-callback/ParentCounter';


function App() {

  function handleClick(nama:string) {
    alert(`Button diclick ${nama}`)
  }

  return (
    <>
      <Child onButtonClick={handleClick}/>
      <h1 className="text-2xl font-bold">Counter</h1>
      <ParentCounter/>
    </>
  )
}

export default App

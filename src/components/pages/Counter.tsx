import {useState} from "react"
import ChildCount from './ChildCount';

export default function Counter(){

  const zeroVal = 0;
  const [count, setCount] = useState(zeroVal);

  function handleIncrement(){
    if (count<20) {
      
      setCount(count+1)
    }
  }

  function handleDecrement(){
    if(count>0){
      
      setCount(count-1)
    }
  }

  return (
    <>
      <div className="text-2xl font-bold mb-4">Counter</div>
      {/* <p className="text-4xl font-semibold mb-6">{count}</p> */}
      <ChildCount count={count} />
      <div className="flex flex-row gap-4">

        <button 
        // onClick={()=>setCount(count -1)}
        onClick={handleDecrement}
        className="p-4 bg-violet-600 text-white rounded-2xl hover:bg-violet-800">-</button>
        
        <button 
        onClick={()=>setCount(zeroVal)}
        className="p-4 bg-violet-300 text-white rounded-2xl hover:bg-violet-400">reset</button>

        <button 
        onClick={handleIncrement} 
        // onClick={()=>setCount(count+1)}
        className="p-4 bg-violet-600 text-white rounded-2xl hover:bg-violet-800">+</button>

      </div>
    </>
  )
}
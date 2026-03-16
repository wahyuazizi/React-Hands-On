import { useEffect, useRef, useState } from "react";
import MemoExample from './MemoExample';

export default function LifeCycle(){

  const [renderCount, setRenderCount] = useState(0)
  const renderCountRef = useRef(0)

  useEffect(()=>{
    console.log("UseEffect Called");
    console.log("Rendered Component");
    renderCountRef.current = renderCount;
    console.log(`ComponenRendered ref: ${renderCountRef.current}`);
  })

  useEffect(()=>{
    console.log("Mounted Component");
    return () => {
      console.log("Unmounting Component");
    }
  }, [])

  useEffect(()=>{
    if (renderCountRef.current > 10) {
      console.log(`Updated count ${renderCount}`);
    }
    console.log(`Update Count: ${renderCount}`);
  }, [renderCount])

  return(
    <>
      <div className="text-2xl font-bold mb-4">Counter</div>
      <p className="text-4xl font-semibold mb-6">{renderCount}</p>
      <button 
        onClick={()=>setRenderCount(renderCount + 1)} 
        className="p-4 bg-violet-600 text-white rounded-2xl hover:bg-violet-800">+</button>
    
      <MemoExample/>
    </>
  )
}
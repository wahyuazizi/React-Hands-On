
import { useState } from 'react';
import ChildCounter from './ChildCounter';

export default function ParentCounter(){

  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count+1);
  }
  return(
    <>
      <p className="text-4xl font-semibold mb-6">{count}</p>
      <ChildCounter label="Plus ultra 1" onClick={handleIncrement}/>
    </>
  )
}
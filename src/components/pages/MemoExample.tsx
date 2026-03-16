
import { useMemo, useState } from 'react';

function ComplexCal(num:number) {
  let total = 0;

  for (let i = 0; i < 2500000; i++) {
    total += i*num
    
  }

  console.log("Total complex cal " + total)
  return total
}

export default function MemoExample(){

  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState(false);

  console.log("component re render")

  const calculation = useMemo(() => ComplexCal(count), [count]);
  return (
    <>
    <div style={{background: theme? "#333" : "#fff", color: theme? "#fff" : "#000"}}>

      <h2>Hasil Perhitungan complex calculation</h2>
      <p>Result: {calculation}</p>
      <br />
      <h3>Count</h3>
      <p>{count}</p>
      <button 
        onClick={()=> setTheme(!theme)} 
        className="p-4 bg-violet-600 text-white rounded-2xl hover:bg-violet-800">Ganti Teme</button>
      
      <button 
        onClick={()=> setCount(count+1)} 
        className="p-4 bg-violet-600 text-white rounded-2xl hover:bg-violet-800">Tambah</button>
      
      </div>

    </>
  )
}
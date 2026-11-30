import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleCount = ()=>{
    setCount(prev=>prev+1)
  }
  const handleMinus = ()=>{
    setCount(prev=>prev-1)
  }

  return (
    <>
    <h1>Counter</h1>
    
    <div> 
    <button onClick={handleMinus}>-</button>
    <span>  {count} </span>
    <button onClick={handleCount}> +</button>
    </div>
   

    </>
  )
}

export default App

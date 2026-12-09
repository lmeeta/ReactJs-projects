import { useState } from 'react'

import './App.css'

function App() {
  const [value, setValue] = useState('')

  const handleInput = (e) => {
    setValue(prev =>prev + e.target.value)
  }

  return (
    <div className='main'>
      <div className='display'>
        <input name='calculations' className='displayInput' value={value} placeholder='0' />
      </div>
      <div className='calBtn'>
        <div className='row'>
          <button value='C' onClick={() => setValue('')}>C</button>
          <button value='DEL' onClick={() => setValue(value.slice(0, -1))}>DEL</button>
          <button value='%' onClick={handleInput}>%</button>
          <button value='/' onClick={handleInput}>/</button>
        </div>
        <div className='row'>
          <button value='7' onClick={handleInput}>7</button>
          <button value='8' onClick={handleInput}>8</button>
          <button value='9' onClick={handleInput}>9</button>
          <button value='*' onClick={handleInput}>*</button>
        </div>
        <div className='row'>
          <button value='4' onClick={handleInput}>4</button>
          <button value='5' onClick={handleInput}>5</button>
          <button value='6' onClick={handleInput}>6</button>
          <button value='-' onClick={handleInput}>-</button>
        </div>
        <div className='row'>
          <button value='1' onClick={handleInput}>1</button>
          <button value='2' onClick={handleInput}>2</button>
          <button value='3' onClick={handleInput}>3</button>
          <button value='+' onClick={handleInput}>+</button>
        </div>
        <div className='row'>
          <button value='0' onClick={handleInput}>0</button>
          <button value='.' onClick={handleInput}>.</button>
          <button className='equal' value='=' onClick={() => setValue(eval(value))}>=</button>
        </div>
      </div>
    </div>
  )
}

export default App

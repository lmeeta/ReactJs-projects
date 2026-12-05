import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='main'>
      <div className='display'>
         <p>23432</p>
      </div>
      <div className='calBtn'>
        <div className='row'>
          <button>C</button>
          <button>DEL</button>
          <button>%</button>
          <button>/</button>
        </div>
         <div className='row'>
          <button>7</button>
          <button>8</button>
          <button>9</button>
          <button>*</button>
        </div>
         <div className='row'>
          <button>4</button>
          <button>5</button>
          <button>6</button>
          <button>-</button>
        </div>
          <div className='row'>
          <button>1</button>
          <button>2</button>
          <button>3</button>
          <button>+</button>
        </div>
        <div className='row'>
          <button className='zero'>0</button>
          
          <button>.</button>
          <button>=</button>
        </div>
      </div>
    </div>
  )
}

export default App

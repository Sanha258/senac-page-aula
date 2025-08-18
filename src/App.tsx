import { useState } from 'react'
import './App.css'
import homem from './assets/img/homem.png'  

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
        </a>
      </div>
      <h1>Vite + React</h1>
      <h2>my first page in github pages - William Sanha</h2>
      <h3>texto legal</h3>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <img 
          src={homem}   
          alt="Black Panther" 
          width="300" 
        />

        <p>
          Edit <code>src/App.tsx</code> 
        </p>
      </div>
      <p className="read-the-docs">
        
      </p>
    </>
  )
}

export default App


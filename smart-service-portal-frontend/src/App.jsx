import './App.css'
import Footer from './components/common/Footer'
import Navbar from './components/common/Navbar'
import React from 'react'
import { useState } from 'react'

function App() {

  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }
  function decrement() {
    setCount(count - 1)
  }
  function reset() {
    setCount(0)
  }

  return (
    <>
      <Navbar />
      <div>
        <h1>Counter App</h1>
        <h2>Count: {count}</h2>
        
      </div>
      <div>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
      <Footer />  
    </>
  )
}

export default App

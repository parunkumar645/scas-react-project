import React from 'react'

const Counter = () => {
    const [count , setCount] = React.useState(0)
    const increment = () =>{
        setCount(count + 1)
    }
    const decrement = () =>{
        setCount(count - 1)
    }
    const reset = () =>{
        setCount(0)
    }

  return (
    <>
    <h1>Counter App</h1>
    <h2>Count : {count}</h2>
    <button onClick={increment}>Count</button>
    <button onClick={decrement}>Decrement</button>
    <button onClick={reset}>Reset</button>
    </>
  )
}

export default Counter
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function add10() {
    setCount(count + 10);
  }

  function minus10() {
    setCount(count - 10);
  }

  function add100() {
    setCount(count + 100);
  }

  function minus100() {
    setCount(count - 100);
  }

  function multiply10() {
    setCount(count * 10);
  }

  function divide10() {
    setCount(count / 10);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="app">
      <h1>My Counter</h1>

      <h2>{count}</h2>

      <div className="buttons">
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>

        <button onClick={add10}>+10</button>
        <button onClick={minus10}>-10</button>

        <button onClick={add100}>+100</button>
        <button onClick={minus100}>-100</button>

        <button onClick={multiply10}>×10</button>
        <button onClick={divide10}>÷10</button>

        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react"

const UseState = () => {
    // let count = 0;
    let [count,setCount] = useState(0);

    function incre() {
        // setCount(++count)
        setCount(p => p + 1)
    }

    function decre() {
        // setCount(--count)
        setCount(p => p - 1)
    }

    function reset() {
        setCount(0)
    }

    return <div className="counter-app">
        <h3>{count}</h3>
        <button onClick={incre}>Increment</button>
        <button onClick={reset}>Reset</button>
        <button onClick={decre}>Decrement</button>
    </div>;
}

export default UseState
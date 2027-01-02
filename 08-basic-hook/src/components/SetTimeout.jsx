import { useState } from "react"

const SetTimeout = () => {

    const [count, setCount] = useState(0);

    function handleClick() {
        // setCount(p => p + 1);
        setTimeout(() => {
            setCount(p => p + 1);
        }, 3000);
    }

    return (
        <>
            <h3>{count}</h3>
            <button onClick={handleClick}>Increment</button>
        </>
    )
}

export default SetTimeout
import { use, useState } from "react";


function Counter() {
    const [count, setCount] = useState(0)
    // const returnValues = useState(0);
    
    return (
        <div>
            <h2>Counter</h2>
            <h3>Count: {count}</h3>

            <div>
                <button onClick={() => setCount(count +1)}>Increment</button>
                <button onClick={() => setCount(count -1)}>Decrement</button>
            </div>
        </div>
    )
}

export default Counter;
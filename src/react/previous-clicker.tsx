import React, { useState } from 'react'
import usePrevious from "./hooks/use-previous";

const PreviousClicker = () => {
    const [count, setCount] = useState(0)
    const onClick = () => {
            setCount(count => count + 5)
    }
    const prevCount = usePrevious(count)
    return (
        <div>
            <h1>{count}</h1>
            <h1>{prevCount}</h1>
            <button onClick={onClick}>Click</button>
        </div>
    )
}
export default PreviousClicker

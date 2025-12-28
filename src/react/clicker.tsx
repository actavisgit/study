import React, { useCallback, useState } from "react";

const Clicker = () => {
    const [count, setCount] = useState(0);

    const onClick = useCallback(() => {
        setTimeout(() => {
            setCount((count) => count + 1);
        }, 2000);
    }, []);

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={onClick}>Click</button>
        </div>
    );
};
export default Clicker;

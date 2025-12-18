import {useEffect, useRef, useState} from "react";

const InputFocus = () => {
    const [isVisible, setIsVisible] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)
    const onClick = () => {
        setIsVisible(!isVisible)
    }
    useEffect(() => {
        if (isVisible && inputRef.current) {
            inputRef.current?.focus()
        }
    }, [isVisible])

    return (
        <div>
            <button onClick={onClick}>Show and Focus</button>
            {isVisible && <input ref={inputRef} type="text"/>}
        </div>
    );
};

export default InputFocus;
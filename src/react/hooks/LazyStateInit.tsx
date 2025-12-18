import {FC, useState} from "react";

const LazyStateInit = () => {
    const [count, setCount] = useState(1)
    const onClick = () => {
        setCount(count + 1)
    }
    return (
        <div>
            <button onClick={onClick}>Parent Count</button>
            <LazyStateInitChild count={count}/>
        </div>
    );
};

export default LazyStateInit;

type LazyStateInitChildProps = {
    count: number
}
const LazyStateInitChild: FC<LazyStateInitChildProps> = ({count}) => {
    const calculate = (value: number) => {
        console.log('calculate')
        return value * 3
    }
    const [innerCount, setInnerCount] = useState(calculate(count));
    // const [innerCount, setInnerCount] = useState(() => calculate(count)); //Lazy state init

    const onClick = () => {
        setInnerCount(innerCount + 1)
    }
    return (
        <div>
            Parent Count {count}
            Child Count { innerCount }
            <button onClick={onClick}>Child Count</button>
        </div>
    )

}
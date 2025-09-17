import { useState } from "react"

export default function ClickCount() {
    const [count, setCount] = useState(0)
    const handelClick = () => {
        setCount(count => count + 1)
    }
    return (
        <div>
            <h3> Count: {count}</h3>
            <button onClick={handelClick}> Add Count </button>
        </div>
    )
}
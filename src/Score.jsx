import { useState } from "react"

export default function Score() {
    const [run, setRun] = useState(0);
    const [countSix, setCountSix] = useState(0)

    // single button click
    const clickSingle = () => {
        setRun(run => run + 1)
    }
    // four button click 
    const clickFour = () => {
        setRun(run => run + 4)
    }
    // six button click 
    const clickSix = () => {
        setRun(run => run + 6)
        setCountSix(countSix => countSix + 1)
    }
    return (
        <div>
            {
                run == 50 && <p> congratulation You Got 50</p>
            }
            
            <h3>Total Score: {run}</h3>
            <p> Total Six: {countSix}</p>
            <button onClick={clickSingle}> Single</button>
            <button onClick={clickFour}> Four</button>
            <button onClick={clickSix}> Six</button>
        </div>
    )
}
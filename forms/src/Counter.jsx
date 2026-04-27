import { useState, useEffect } from "react"

export default function Counter() {
    let [countx, setCountx] = useState(0);
    let [county, setCounty] = useState(0);

    let increaseCountx = () => {
        setCountx(currentValue => currentValue+1)
    }
    let increaseCounty = () => {
        setCounty(currentValue => currentValue+1)
    }

    useEffect(function printSomething (){           // whenever page renders or re-renders this function is executed.
        console.log("side-effect");
    }, 
        [countx]                                    // dependency 
    )

    return(
        <div>
            <h3>Count = {countx}</h3>
            <button onClick={increaseCountx}>+1</button>
            <br /><br />
            <h3>Count = {county}</h3>
            <button onClick={increaseCounty}>+1</button>
        </div>
    )
}
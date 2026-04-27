import { useState } from "react";

export default function LudoBoard() {
    let [moves, setMoves] = useState({blue: 0, yellow: 0, red: 0, green: 0})
    let [history, setHistory] = useState([]);

    let updateBlue = () => {                // updateBlue is a function that gets called when the blue button is clicked.
        setMoves((previousMove) => {        // setMoves is called with a callback function that receives the current state (previousMove) as its argument.
            return {...previousMove, blue: previousMove.blue +1}            // spread operator (...)to copy all existing key-value pairs from previousMove
        })                                                                  // Then overwrites the blue value by increasing it by 1.
    
        setHistory((prevHistory) => {
            return [...prevHistory, "Blue moved"];
        });
    }

    let updateYellow = () => {
        setMoves((previousMove) => {
            return {...previousMove, yellow: previousMove.yellow +1}
        })

        setHistory((prevHistory) => {
            return [...prevHistory, "Yellow moved"];
        });
    }
    let updateRed = () => {
        setMoves((previousMove) => {
            return {...previousMove, red: previousMove.red +1}
        })

        setHistory((prevHistory) => {
            return [...prevHistory, "Red moved"];
        });
    }
    let updateGreen = () => {
        setMoves((previousMove) => {
            return {...previousMove, green: previousMove.green +1}
        })

        setHistory((prevHistory) => {
            return [...prevHistory, "Green moved"];
        });
    }
   
    return(
        <div className="Board">
            <div>
                <h1>Game Begins!</h1>
                <div>
                    <h2>Move History:</h2>
                        {history.map((move, index) => (
                            <p key={index}>{move}</p> 
                        ))}
                </div>
            </div>

            <p>Blue moves = {moves.blue}</p>
            <button style={{backgroundColor: "blue"}} onClick={updateBlue}>+1</button>
            
            <p>Yellow moves = {moves.yellow}</p>
            <button style={{backgroundColor: "yellow", color: "black"}} onClick={updateYellow}>+1</button>
            
            <p>Red moves = {moves.red}</p>
            <button style={{backgroundColor: "red"}} onClick={updateRed}>+1</button>
            
            <p>Green moves = {moves.green}</p>
            <button style={{backgroundColor: "green"}} onClick={updateGreen}>+1</button>
        
        </div>
    )
}
import { useState } from "react"
import {generateTicket,sum} from "./helper";
import Ticket from "./ticket";


    export default function Lottery({n=3, winCondition}) {          // passing prop as function from App.jsx
        let [ticket, setTicket] = useState(generateTicket(n));
        let isWinning = winCondition(ticket);                       // passing elements of ticke[] in it.

    let buyTicket=() => {
        setTicket(generateTicket(n));
    }

    return(
        <div>
            <h1>Lottry Game!</h1>
            <Ticket ticket={ticket}/>
            <br />
            <button onClick={buyTicket}>Bye New Ticket</button>
            <h3>{isWinning && "congratulations you win!"}</h3>
        </div>
    )
}
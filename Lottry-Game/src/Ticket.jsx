import TicketNum from "./TicketNum"
import "./Ticket.css";

export default function Ticket({ticket}) {          // prop used here is ticket[] of size n
    return(
        <div className="Ticket">
            <p>Ticket</p>
            {ticket.map((num, idx) => (             // applying .map() on array ..i.e. ticket
                <TicketNum num={num} key={idx}/>    // this num is coming in array from App.jsx where in ticket[] we passed values as 0,1,2
            ))}
        </div>
    )
}



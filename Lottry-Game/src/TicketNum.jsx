import "./TicketNum.css"

export default function TicketNum({num}) {          // porp used is     -> num
    return (
        <span className="TicketNum"> 
            {num}
        </span>
    )
}
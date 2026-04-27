import Lottery from './lottery'
import './App.css'
import { sum } from './helper';

function App() {
  
  let winCondition = (ticket) => {
    // return sum(ticket) === 15;
    // return ticket.every((num) => num === ticket[0]);      // every element must be equal to 1st number of the array. e.g. 0 0 0
    return ticket[0] === 0;
  }

  return (
    <>
    <Lottery n={3} winCondition= {winCondition}/>     {/* passing function in prop, which we can execute in lottery.jsx*/}
    </>
  )
}

export default App

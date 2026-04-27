function printHello() {
    console.log("Hello!");
}

function printBye() {
    console.log("Bye!");
}

function handleDblClick() {
    console.log("you clicked double");
}

export default function Button() {
  return (
    <div>
      <button onClick={printHello}>Click me!</button>
      <p onClick={printBye}>Plz click me!</p>
      <p onMouseOver={printBye}>Hover me please to see the effect!</p>
      <button onDoubleClick={handleDblClick}>Double click me!</button>
    </div>
  );
}

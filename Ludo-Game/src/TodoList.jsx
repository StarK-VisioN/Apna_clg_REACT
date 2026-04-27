import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function TodoList() {
    let [todos, setNewTodos] = useState([{task: "sample task", id: uuidv4(), isDone: false}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTodo = () => {
        setNewTodos((previousTodos) => {
            return [...previousTodos,  { task: newTodo, id: uuidv4(), isDone:false }]                //for entered Todo we 1st break the array, & then add new Todo into it
        });
        setNewTodo("");
    };

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);             // target means input element       & this value will go into useState("")
    };

    let deleteTodo = (id) => {
        setNewTodos((previousTodos) => todos.filter((previousTodos) => previousTodos.id != id));
    };

    let markAllDone = () => {
        setNewTodos((previousTodos) => 
            previousTodos.map((todo) => {
            return {
                ...todo,
                isDone: true,
            };
        })
        );
    };

    let markAsDone = (id) => {
        setNewTodos((previousTodos) => 
            previousTodos.map((todo) => {
                if(todo.id == id) {
                    return {
                        ...todo,
                        isDone: true,
                    };
                } else {
                    return todo;
                }  
            })
           );
    }


    return (
        <div>
            <input type="text" placeholder="enter your todo" value={newTodo} onChange={updateTodoValue}/>          {/*newTodo value will get store in new State i.e. useState("")*/}
            <button onClick={addNewTodo}>Add</button>
            
            <hr />

            <p>Todo List</p>
            <ul>
                {
                    todos.map((todo) => {               // rendering array to access each element from the array
                        return <li key={todo.id}>
                                <span style={todo.isDone ? {textDecorationLine: "line-through"} : {} }>{todo.task}</span>  &nbsp;&nbsp;&nbsp;&nbsp;
                                <button onClick={() => deleteTodo(todo.id)}>Delete</button>   &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <button onClick={() => markAsDone(todo.id)}>Mark As Done</button> 
                            </li>
                    })
                }
            </ul>
            <br />
            <button onClick={markAllDone}>Mark All As Done</button>
        </div>
    )
}
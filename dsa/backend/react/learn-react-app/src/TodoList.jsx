

//** create a to-do list

import {useState} from "react";

export default function TodoList() {
    let [todos, setTodos] = useState(["sample task"]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        console.log("we have to add new task in todo");
        setTodos([...todos, newTodo]); //jaise hi input element ko submit karuga toh woh add ho jayega task to do mein
        setNewTodo(""); //jaise hi input element ko submit karuga tho input reset ho jaye
    };

    let updateTodoValue = (event) => {
        //console.log(event.target.value);
        setNewTodo(event.target.value);
    }
    
    return(
        <>
        <br></br>  <br></br>  <br></br>

        <input placeholder="add a task?" value={newTodo} onChange={updateTodoValue}></input>
        <button onClick={addNewTask}>ADD TASK</button>
       
        <br></br>  <br></br>  <br></br>
        
        <h4>Task to do</h4>
        <ul>
            {todos.map((todo) => (
                <li>{todo}</li>
            ))}
        </ul>
        </>
    );
}
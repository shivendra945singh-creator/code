

//** create a to-do list

// import {useState} from "react";

// export default function TodoList() {
//     let [todos, setTodos] = useState(["sample task"]);
//     let [newTodo, setNewTodo] = useState("");

//     let addNewTask = () => {
//         console.log("we have to add new task in todo");
//         setTodos([...todos, newTodo]); //jaise hi input element ko submit karuga toh woh add ho jayega task to do mein
//         setNewTodo(""); //jaise hi input element ko submit karuga tho input reset ho jaye
//     };

//     let updateTodoValue = (event) => {
//         //console.log(event.target.value);
//         setNewTodo(event.target.value);
//     }
    
//     return(
//         <>
//         <br></br>  <br></br>  <br></br>

//         <input placeholder="add a task?" value={newTodo} onChange={updateTodoValue}></input>
//         <button onClick={addNewTask}>ADD TASK</button>
       
//         <br></br>  <br></br>  <br></br>
        
//         <h4>Task to do</h4>
//         <ul>
//             {todos.map((todo) => (  //each todo print ho jayega  // jab bhi list ke item create hote hai toh harek individual item ko  track karne ke liye har ek ke pass unique key attribute hona chaiye
//                 <li>{todo}</li>
//             ))}
//         </ul>
//         </>
//     );
// }

//dry run

// Step 1: Initial Render (Jab Page Pehli Baar Load Hoga)

// • todos state mein initially ["sample task"] hai.
// • newTodo state abhi khaali ("") hai.
// • Screen par ek khaali input box, ek "ADD TASK" button, aur list mein ek item (sample task) dikhega.

// Step 2: Input Box Mein Type Karna (onChange)

// • Maan lijiye aapne input mein "Buy milk" type kiya.
// • Jaise hi aap ek-ek letter type karte hain (B, u, y...), har baar onChange event trigger hota hai aur updateTodoValue function chalta hai.
// • event.target.value se current text milta hai aur setNewTodo usko newTodo state mein save kar deta hai.
// • Kyunki <input value={newTodo} /> state se juda hai (ise Controlled Component kehte hain), screen par input box mein "Buy milk" dikhne lagta hai.

// Step 3: "ADD TASK" Button Click Karna (onClick)

// • Button dabate hi addNewTask function call hota hai:
// 	1. Spread Operator (...todos): setTodos([...todos, newTodo]) pehle purane array ke saare items ("sample task") ko ek naye array mein copy karta hai, aur aakhir mein newTodo ("Buy milk") ko jod deta hai.
// 		• Why new array? React mein state ko directly mutate (jaise todos.push()) nahi karte. Naya array reference banne se hi React ko pata chalta hai ki state badli hai aur woh UI ko re-render karta hai.
// 	2. Input Reset: setNewTodo("") chalne se newTodo wapas khaali ho jata hai, jisse input box automatically clear ho jata hai.

// Step 4: Re-Render (Updated List Dikhegi)

// • Ab todos array ban gaya hai: ["sample task", "Buy milk"].
// • Component dobara render hota hai, .map() chalta hai, aur screen par dono tasks bullet points mein dikhne lagte hain.

// Aapka sawaal bilkul sahi aur logical hai! Agar aap value={newTodo} hata bhi dein, tab bhi browser apne aap input box mein "Buy milk" dikhayega.
// Lekin value={newTodo} (Controlled Component) lagane ka sabse bada fayda tab dikhta hai jab aapko input box ko React ke through control ya reset karna ho.

// value={newTodo} Lagane Ke 3 Asli Reasons:

// 1. Input Box Ko Reset Karne Ke Liye (Sabse Important):
// 	• Jab aap "ADD TASK" button dabate hain, toh aap chahte hain ki task list mein add hone ke baad input box khaali (clear) ho jaye.
// 	• Code mein aapne likha hai: setNewTodo("");.
// 	• Agar <input> par value={newTodo} nahi laga hoga, toh newTodo state toh khaali ho jayegi, lekin screen par input box ke andar "Buy milk" likha hi reh jayega! Browser ko pata hi nahi chalega ki state empty ho chuki hai.
// 	• value={newTodo} lagane se input box ki screen value aur React state ka Two-Way Connection ban jata hai—state badlegi toh input box bhi badlega.
// 2. Single Source of Truth (React Ka Control):
// 	• Bina value={newTodo} ke, input ka data browser ke DOM ke paas hota hai aur React ke paas bas uski ek copy hoti hai (ise Uncontrolled Component kehte hain).
// 	• value={newTodo} lagane se poora control React state ke haath mein aa jata hai.


//** unique key for list item (console mein warning: each child in a list should hava a unique "key" prop ha rhi thi )
//we use uuid package for install npm install uuid

// import {useState} from "react";
// import { v4 as uuidv4 } from "uuid";

// export default function TodoList() {
//     let [todos, setTodos] = useState([{task: "sample task", id: uuidv4()}]); //array of object
//     let [newTodo, setNewTodo] = useState("");

//     let addNewTask = () => {
//         //setTodos([...todos, {task: newTodo, id: uuidv4()}]); 
//         //or as callback
//       setTodos((prevTodos) => {
//         return [...prevTodos, {task: newTodo, id: uuidv4() }]
//       });
//       setNewTodo(""); 
//     };
    

//     let updateTodoValue = (event) => {
//         setNewTodo(event.target.value);
//     }
    
//     return(
//         <>
//         <br></br>  <br></br>  <br></br>

//         <input placeholder="add a task?" value={newTodo} onChange={updateTodoValue}></input>
//         <button onClick={addNewTask}>ADD TASK</button>
       
//         <br></br>  <br></br>  <br></br>
        
//         <h4>Task to do</h4>
//         <ul>
//             {todos.map((todo) => ( //here todos is object
//                 <li key={todo.id}>{todo.task}</li>  //to access task of todos we can write like this todo.task
//             ))}
//         </ul>
//         </>
//     );
// }

//dry run

// 1. Initial Setup (Jab component pehli baar load hota hai)

// • todos state: React memory mein ek array banata hai jisme ek default object hota hai: [{ task: "sample task", id: "123-abc" }].
// • newTodo state: Ek empty string "" store hoti hai jo input box ki value ko control karegi.
// • First Render: Screen par ek input box (khali), ek ADD TASK button, aur list mein "sample task" dikhai deta hai. Har <li> ko key={todo.id} milta hai taaki React har item ko uniquely pehchan sake.

// 2. Jab aap Input Box mein kuch type karte hain

// Maan lijiye aapne input box mein "Buy milk" type kiya:
// 1. Har letter type karne par input ka onChange={updateTodoValue} event trigger hota hai.
// 2. updateTodoValue function event.target.value se latest text ("Buy milk") nikalta hai aur setNewTodo("Buy milk") call karta hai.
// 3. React component ko re-render karta hai aur <input value={newTodo} /> mein "Buy milk" dikhne lagta hai.

// 3. Jab aap "ADD TASK" button click karte hain

// Click karte hi addNewTask function chalta hai:
// 1. setTodos (Updater Callback):jsx
// setTodos((prevTodos) => {
//   return [...prevTodos, { task: newTodo, id: uuidv4() }];
// });

// 	• prevTodos mein purani list aati hai: [{ task: "sample task", id: "123-abc" }].
// 	• Spread operator (...prevTodos) purane saare objects ko copy karke ek naye array mein daalta hai.
// 	• Array ke end mein ek naya object { task: "Buy milk", id: "456-def" } add ho jata hai.
// 	• Kyunki ek naya array reference return hua hai, React samajh jata hai ki state badal gayi hai aur UI update karna hai.
// 2. setNewTodo(""):
// 	• Input box ko wapas khali karne ke liye newTodo ko empty string "" set kar diya jata hai.
// 3. Re-render: React updated todos array par .map() chalata hai aur screen par dono tasks ("sample task" aur "Buy milk") render ho jate hain.


//** deleting from arrays 


import {useState} from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
    let [todos, setTodos] = useState([{task: "sample task", id: uuidv4()}]); //array of object
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
      setTodos((prevTodos) => {
        return [...prevTodos, {task: newTodo, id: uuidv4() }]
      });
      setNewTodo(""); 
    };
    

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    let deleteTodo = (id) => { //id pass as argument
        //console.log(id);
        // let copy = todos.filter((todo) => todo.id != id); //filter method return new copy // filter generate new array   //jo mein task delete kar duga woh new array mein nhi dekega console mein
        // console.log(copy);
        setTodos(todos.filter((todo) => todo.id != id));  //update show on ui
    }; 
    
    return(
        <>
        <br></br>  <br></br>  <br></br>

        <input placeholder="add a task?" value={newTodo} onChange={updateTodoValue}></input>
        <button onClick={addNewTask}>ADD TASK</button>
       
        <br></br>  <br></br>  <br></br>
        
        <h4>Task to do</h4>
        <ul>
            {todos.map((todo) => ( 
                <li key={todo.id}>
                  <span>{todo.task}</span> 
                  &nbsp;&nbsp;&nbsp;
                 <button onClick={deleteTodo(todo.id)}>delete</button>    {/* // ye method execute ho jayega pir on click karne se kuch nhi hoga. automatically  woh kud hi execute ho jayega delete button par click karne se kuch nhi hoga // mein  key pass karna chata hu par iss function ko abi execute nhi karna chata hu */}
                {/* //or to solve above problem write as arrow function */}
                <button onClick={() => deleteTodo(todo.id)}>delete</button>   {/*  method ko execute nhi karega bus uski copy create kardega with some argument  // ab delete par click karuga toh uski aaygi console mein*/}
                </li>  
            ))}
        </ul>
        </>
    );
}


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

// Line <li key={todo.id}>{todo.task}</li> browser mein ek bullet point banata hai jo task ka text dikhata hai, aur peeche se React ko har item ki ek unique pehchan (key) deta hai.

// • {todo.task}: Curly braces {} ka matlab hai ki hum JSX ke andar JavaScript likh rahe hain. Kyunki todo ek object hai (jaise { task: "sample task", id: "123..." }), toh todo.task uske andar ka text nikal kar screen par print kar deta hai.
// • key={todo.id}: Yeh React ka ek special attribute hai jo sirf React ke internal use ke liye hota hai (browser ke HTML mein nahi dikhta). Jab todos.map() loop chalakar ek saath kai <li> banata hai, toh React ko har item ko alag se pehchanne ke liye ek unique key chahiye hoti hai—taaki baad mein kisi item ko update ya delete karte waqt React confuse na ho. uuidv4() se bani todo.id har task ko ek bilkul alag ID deti hai.

// Maan lijiye aapke todos array mein 2 tasks hain, jinko uuidv4() ne unique IDs di hain.

// 1. Data (JavaScript Array jo todos state mein hai):

// javascript
// todos = [
//   { task: "Read React docs", id: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d" },
//   { task: "Buy groceries",   id: "1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed" }
// ];

// 2. Jab .map() chalta hai (React ke andar):

// todos.map((todo) => <li key={todo.id}>{todo.task}</li>) har object ke liye ek <li> banata hai:
// jsx
// // Pehla item (todo 1)
// <li key="9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d">
//   Read React docs
// </li>

// // Doosra item (todo 2)
// <li key="1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed">
//   Buy groceries
// </li>
// Use code with caution.

// 3. Screen par kya dikhta hai (Browser Output):

// Browser key ko chhupa deta hai (use sirf React apni memory mein rakhta hai) aur screen par sirf todo.task dikhata hai:
// • Read React docs
// • Buy groceries


//** deleting from arrays 

// import {useState} from "react";
// import { v4 as uuidv4 } from "uuid";

// export default function TodoList() {
//     let [todos, setTodos] = useState([{task: "sample task", id: uuidv4()}]); //array of object
//     let [newTodo, setNewTodo] = useState("");

//     let addNewTask = () => {
//       setTodos((prevTodos) => {
//         return [...prevTodos, {task: newTodo, id: uuidv4() }]
//       });
//       setNewTodo(""); 
//     };
    

//     let updateTodoValue = (event) => {
//         setNewTodo(event.target.value);
//     };

//     let deleteTodo = (id) => { //id pass as argument
//         // console.log(id);
//         // let copy = todos.filter((todo) => todo.id != id); //filter method return new copy array // filter generate new array   //jo mein task delete kar duga woh new array mein nhi dekega console mein
//         // console.log(copy);
//         // or(to solve above problem)
//         // setTodos(todos.filter((todo) => todo.id != id));    //update show on ui
//         // or as callback
//         setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id)); 
//     }; 
    
//     return(
//         <>
//         <br></br>  <br></br>  <br></br>

//         <input placeholder="add a task?" value={newTodo} onChange={updateTodoValue}></input>
//         <button onClick={addNewTask}>ADD TASK</button>
       
//         <br></br>  <br></br>  <br></br>
        
//         <h4>Task to do</h4>
//         <ul>
//             {todos.map((todo) => ( 
//                 <li key={todo.id}>
//                   <span>{todo.task}</span> 
//                   &nbsp;&nbsp;&nbsp;
//                 {/* <button onClick={deleteTodo(todo.id)}>delete</button> */}   {/* // ye method execute ho jayega pir on click karne se kuch nhi hoga. automatically  woh kud hi execute ho jayega delete button par click karne se kuch nhi hoga // mein  key pass karna chata hu par iss function ko abi execute nhi karna chata hu */}
//                 {/* //or to solve above problem write as arrow function */}
//                 <button onClick={() => deleteTodo(todo.id)}>delete</button>      {/*  method ko execute nhi karega bus uski copy create kardega with some argument  // ab delete par click karuga toh uski aaygi console mein*/}
//                 </li>  
//             ))}
//         </ul>
//         </>
//     );
// }

//dry run

// onClick={() => deleteTodo(todo.id)}: Yahan arrow function () => lagana zaroori hai taaki deleteTodo turant render hote hi na chal jaye, balki sirf tabhi chale jab user delete button par click kare.
// todos.map() kya kya print kara rha hai show me all values with example

// todos.map() har task object ke liye ek <li> block return karta hai, jisme task ka text (<span>), thoda space (&nbsp;), aur ek delete button hota hai.
// Maan lijiye aapke todos array mein yeh 2 objects hain:
// javascript
// todos = [
//   { task: "Study React", id: "101-abc" },
//   { task: "Buy Milk",    id: "202-xyz" }
// ];

// 1. todos.map() jo JSX return karega (Behind the scenes):

// Jab .map() loop chalega, toh yeh 2 <li> elements taiyar karega:
// jsx
// // Iteration 1 (todo = { task: "Study React", id: "101-abc" })
// <li key="101-abc">
//   <span>Study React</span>
//   &nbsp;&nbsp;&nbsp;
//   <button onClick={() => deleteTodo("101-abc")}>delete</button>
// </li>

// // Iteration 2 (todo = { task: "Buy Milk", id: "202-xyz" })
// <li key="202-xyz">
//   <span>Buy Milk</span>
//   &nbsp;&nbsp;&nbsp;
//   <button onClick={() => deleteTodo("202-xyz")}>delete</button>
// </li>

// 2. Screen par kya print/render hoga (Browser Output):

// Browser key aur onClick ko chhupa leta hai (internal use ke liye) aur screen par sirf yeh dikhata hai:
// • Study React     [delete]
// • Buy Milk     [delete]

// Har value ka breakdown:

// • key={todo.id}: Screen par nahi dikhta; React ko batata hai ki pehle <li> ki ID "101-abc" hai aur doosre ki "202-xyz".
// • <span>{todo.task}</span>: Screen par task ka naam print karta hai (Study React, Buy Milk).
// • &nbsp;&nbsp;&nbsp;: Task ke naam aur button ke beech 3 spaces ki jagah chhodta hai.
// • <button onClick={() => deleteTodo(todo.id)}>: Screen par delete button banata hai, aur har button ke saath uski apni ID ("101-abc" ya "202-xyz") judi rehti hai taaki click karne par sahi task delete ho.



// Maan lijiye aapke todos array mein abhi 2 tasks hain:
// javascript
// todos = [
//   { task: "Code React", id: "101" },
//   { task: "Drink Water", id: "202" }
// ];

// Part 1: Jab Screen Render Hoti Hai (todos.map aur onClick)

// Jab React is component ko screen par dikhata hai, toh todos.map() loop chalta hai aur har task ke liye ek <li> aur <button> banata hai:

// Iteration 1 (todo = { task: "Code React", id: "101" })

// jsx
// <li key="101">
//   <span>Code React</span>
//   <button onClick={() => deleteTodo("101")}>delete</button>
// </li>

// • Yahan kya hua? Arrow function () => deleteTodo("101") ki wajah se deleteTodo abhi execute nahi hua. React ne bas button #1 ke onClick par ek chhota sa function bandh (bind) kar diya hai jisme "101" yaad rakha gaya hai.

// Iteration 2 (todo = { task: "Drink Water", id: "202" })

// jsx
// <li key="202">
//   <span>Drink Water</span>
//   <button onClick={() => deleteTodo("202")}>delete</button>
// </li>

// • Yahan kya hua? Button #2 ke onClick par ek doosra arrow function bandh gaya hai jisme "202" yaad rakha gaya hai.
// (Note: Agar aapne onClick={deleteTodo(todo.id)} bina arrow function ke likha hota, toh isi render ke waqt dono functions turant chal jaate aur list banne se pehle hi sab delete ho jata!)

// Part 2: Jab User Button Par Click Karta Hai

// Ab maan lijiye user ne "Code React" ke saamne wale delete button (Button #1) par click kiya.

// Step 1: Arrow Function Trigger Hota Hai

// Button #1 par click hote hi uska arrow function () => deleteTodo("101") chalta hai, aur woh deleteTodo("101") ko call karta hai.

// Step 2: deleteTodo ke andar id aati hai

// javascript
// let deleteTodo = (id) => { // yahan id = "101" aaya
//   setTodos(todos.filter((todo) => todo.id != id));
// };

// Step 3: todos.filter(...) chalta hai (Naya array banne ka process)

// .filter() purane todos array ke har ek item par jaata hai aur condition check karta hai: todo.id != "101" (Kya is item ki ID "101" ke barabar nahi hai?)
// 1. Pehla item check (todo = { task: "Code React", id: "101" }):
// 	• Condition: "101" != "101"
// 	• Jawab: false (Kyunki dono barabar hain!)
// 	• Action: .filter() ise reject kar deta hai (naye array mein nahi daalega).
// 2. Doosra item check (todo = { task: "Drink Water", id: "202" }):
// 	• Condition: "202" != "101"
// 	• Jawab: true (Dono alag hain!)
// 	• Action: .filter() ise select kar leta hai (naye array mein daal dega).

// Step 4: .filter() ka Result aur setTodos()

// .filter() ek bilkul naya array return karta hai jisme sirf bacha hua item hai:
// javascript
// [
//   { task: "Drink Water", id: "202" }
// ]

// Ab setTodos(...) is naye array ko todos state mein save kar deta hai.

// Part 3: Re-Render (Screen Update)

// Jaise hi setTodos naya array set karta hai, React ko pata chalta hai ki state badal gayi hai. React poora return(...) dobara chalata hai—is baar todos mein sirf "Drink Water" hai, isliye screen se "Code React" gayab ho jata hai aur sirf "Drink Water" dikhta hai.


// onClick ko ek function ki definition chahiye hoti hai (jo baad mein chale), na ki function ka result (jo turant chal jaye).
// JavaScript aur React mein parentheses () ka matlab hota hai "is function ko abhi isi waqt chala do".
// Ise ek real-life example aur dry run se samajhte hain:

// 1. Bina Arrow Function ke kya hota hai? (onClick={deleteTodo(todo.id)})

// Jab React aapke JSX ko padhta hai aur screen par <button> bana raha hota hai (render phase):
// 1. React dekhta hai {deleteTodo("101")}.
// 2. Kyunki deleteTodo ke aage () laga hai, JavaScript kehta hai: "Is function ko abhi run karo aur jo return value aaye, use onClick ko de do!"
// 3. deleteTodo("101") bina button dabaye turant chal jata hai aur task delete kar deta hai.
// 4. Kyunki deleteTodo kuch return nahi karta, uska result undefined aata hai, toh button ban jata hai: <button onClick={undefined}>.
// 5. Ab jab user asli mein button par click karta hai, toh onClick ke paas kuch bacha hi nahi hota chalane ke liye!

// 2. Arrow Function lagane se kya hota hai? (onClick={() => deleteTodo(todo.id)})

// Jab aap aage () => laga dete hain, toh aap ek naya wrapper function bana dete hain:
// 1. Render ke waqt: React dekhta hai () => deleteTodo("101"). Is baar bahar wale function ke aage () nahi laga hai.
// 2. React is poore function ko bina chalaye ek parcel ki tarah pack karke button ke onClick ko de deta hai: "Jab koi tujh par click kare, tab is parcel ko kholna."
// 3. Click ke waqt: Jab user button dabata hai, tab React us arrow function ko run karta hai, aur andar likha deleteTodo("101") tab execute hota hai.

// Ek Simple Analogy:

// • onClick={deleteTodo(todo.id)} = Kisi ko khana bana kar turant khila dena (chahe use abhi bhookh na ho).
// • onClick={() => deleteTodo(todo.id)} = Khane ka tiffin pack karke de dena, taaki woh tabhi khaye jab use bhookh lage (yaani jab click ho).






// Kyunki JavaScript mein har function kuch na kuch return zaroor karta hai—aur agar aap return keyword nahi likhte, toh JavaScript khud se undefined return kar deta hai.
// Aapke deleteTodo function ko dekhiye, woh kuch aisa hoga:
// jsx
// let deleteTodo = (id) => {
//   setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
//   // Yahan koi 'return ...' nahi likha hai!
// };

// Jab JavaScript deleteTodo(todo.id) ko chalata hai:
// 1. Woh andar jaakar setTodos(...) chalata hai (jisse state update hoti hai).
// 2. Function ke aakhir mein pahunchta hai aur dekhta hai ki koi return statement nahi hai.
// 3. Isliye JavaScript is poore function call ka result undefined maan leta hai.
// Toh JSX mein:
// jsx
// <button onClick={deleteTodo(todo.id)}>Delete</button>

// Run hone ke baad React ko aisa dikhta hai:
// jsx
// <button onClick={undefined}>Delete</button>
// Ab button ke onClick ke paas koi function bacha hi nahi, sirf undefined (khaali value) set ho gayi hai. Isliye baad mein button par click karne par bhi kuch nahi hota!




// Bina () ke (Function Reference)

// javascript
// function sayHello() {
//   console.log("Namaste!");
// }

// let buttonAction = sayHello;
// console.log(buttonAction); 
// // Output: ƒ sayHello() { console.log("Namaste!"); }  <-- Poora function store hua hai!

// // Ab jab aap buttonAction ke aage () lagayenge, tab chalega:
// buttonAction(); 
// // Output: "Namaste!"
// Use code with caution.

// 2. () ke saath (Function Call)

// javascript
// function sayHello() {
//   console.log("Namaste!");
// }

// let buttonAction = sayHello(); // Yahan turant "Namaste!" print ho gaya
// console.log(buttonAction);     // Output: undefined  <-- Kyunki sayHello ne kuch return nahi kiya!
// Use code with caution.
// Fark dekha aapne?
// • let buttonAction = sayHello; mein buttonAction ke paas asli function hai (isliye undefined nahi aaya).
// • let buttonAction = sayHello(); mein buttonAction ke paas undefined aaya, kyunki function pehle hi chal chuka hai.

// Kya aapko function reference (bina () ke) aur function call (() ke saath) ka farq ab poori tarah clear hai?

// Koi baat nahi! Isko bilkul normal zindagi aur ek chhote JavaScript example se samajhte hain.
// Maan lijiye aapne ek function banaya:
// javascript
// function sayHello() {
//   console.log("Namaste!");
// }
// Ab JavaScript mein is function ko use karne ke do tarike hain:

// 1. Function Reference: sayHello (Bina brackets () ke)

// • Matlab: Aap sirf us function ka naam / pata (address) bata rahe hain. Aapne use chalaya nahi hai.
// • Real-life example: Jaise kisi ko TV ka remote dena. Abhi TV chalu nahi hua hai, bas remote saamne wale ke haath mein hai. Jab woh button dabayega, tab TV chalega.
// • Code mein:javascript
// let buttonAction = sayHello; // Abhi "Namaste!" print NAHI hoga.

// 2. Function Call: sayHello() (Brackets () ke saath)

// • Matlab: Brackets () lagate hi aap JavaScript ko order dete hain: "Abhi ke abhi is function ko chalao!"
// • Real-life example: Jaise khud hi remote ka button abhi daba dena.
// • Code mein:javascript
// let buttonAction = sayHello(); // Turant "Namaste!" print ho jayega!
// Aur kyunki sayHello ne koi value return nahi ki, toh buttonAction ke andar undefined (khaali) chala jayega.

// Ab isko React ke onClick se jodiye:

// React ka onClick aapse kehta hai: "Mujhe remote (function reference) do, taaki jab user click kare toh main button daba sakoon."
// • Jab aap onClick={deleteTodo(todo.id)} likhte hain, toh brackets () ki wajah se aap khud hi button daba dete hain render ke waqt, aur onClick ko khaali haath (undefined) de dete hain.
// • Jab aap onClick={() => deleteTodo(todo.id)} likhte hain, toh () => ... ek naya remote banata hai (jiske aage () nahi laga hai), aur woh remote onClick ko mil jata hai.


//**update all in array 

// import {useState} from "react";
// import { v4 as uuidv4 } from "uuid";

// export default function TodoList() {
//     let [todos, setTodos] = useState([{task: "sample task", id: uuidv4()}]); //array of object
//     let [newTodo, setNewTodo] = useState("");

//     let addNewTask = () => {
//       setTodos((prevTodos) => {
//         return [...prevTodos, {task: newTodo, id: uuidv4() }]
//       });
//       setNewTodo(""); 
//     };

//     let updateTodoValue = (event) => {
//         setNewTodo(event.target.value);
//     };

//     let deleteTodo = (id) => { 
//        //setTodos(todos.filter((todo) => todo.id != id));  
//        //or as callback
//        setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));  
//     }; 

//     // let upperCaseAll = () => {
//         // setTodos(
//         //     todos.map((todo) => {
//         //         return {
//         //             ...todo, task: todo.task.toUpperCase(),
//         //         };
//         //     })
//         // );
//     // };
//     //or as callback
//     let upperCaseAll = () => {
//         setTodos((prevTodos) => 
//             prevTodos.map((todo) => {
//                 return {
//                     ...todo, task: todo.task.toUpperCase(),
//                 };
//             })
//         );
//     };
    
//     return(
//         <>
//         <br></br>  <br></br>  <br></br>

//         <input placeholder="add a task?" value={newTodo} onChange={updateTodoValue}></input>
//         <button onClick={addNewTask}>ADD TASK</button>
       
//         <br></br>  <br></br>  <br></br>
        
//         <h4>Task to do</h4>
//         <ul>
//             {todos.map((todo) => ( 
//                 <li key={todo.id}>
//                   <span>{todo.task}</span> 
//                   &nbsp;&nbsp;&nbsp;
//                 <button onClick={() => deleteTodo(todo.id)}>delete</button>    
//                 </li>  
//             ))}
//         </ul>
//         <button onClick={upperCaseAll} > UpperCaseAll</button>
//         </>
//     );
// }


//**update one in array 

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

    let deleteTodo = (id) => { 
       setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));  
    }; 

    
    let upperCaseAll = () => {
        setTodos((prevTodos) => 
            prevTodos.map((todo) => {
                return {
                    ...todo, task: todo.task.toUpperCase(),
                };
            })
        );
    };

    //  let upperCaseOne = (id) => {
    //     setTodos((todos) => 
    //         todos.map((todo) => {
    //           if(todo.id == id) {
    //             return {
    //                 ...todo, task: todo.task.toUpperCase(),
    //             };
    //           }else{
    //             return todo;
    //           }
    //         })
    //     )
    // };
    //or as callback
    let upperCaseOne = (id) => {
        setTodos((prevTodos) => 
            prevTodos.map((todo) => {
              if(todo.id == id) {
                return {
                    ...todo, task: todo.task.toUpperCase(),
                };
              }else{
                return todo;
              }
            })
        )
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
                <button onClick={() => deleteTodo(todo.id)}>delete</button>    
                <button onClick={() => upperCaseOne(todo.id)}>UpperCase One</button>   
                </li>  
            ))}
        </ul>
        <button onClick={upperCaseAll} > UpperCaseAll</button>
        </>
    );
}
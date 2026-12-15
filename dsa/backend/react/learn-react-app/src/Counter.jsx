
// ** state in react 

// export default function Counter() {
//     let count  = 0;

//     function insCount() {
//         count += 1;
//         console.log(count); //show in console  //increase count par click kar rha hu toh count increase ho rhe hai console mein, ui update nhi ho rha
//     }
//     return (
//         <>
//         <h3>count = {count}</h3>    {/* increase count par click kar rha hu par  {count} increase nhi ho rha */} {/* DoM update nhi ho rha */}
//         <button onClick={insCount}> Increase count</button>
//         </>
//     )
// }



//** useState()

// import {useState} from "react"; // import useState

// export default function Counter() {
//     let arr = useState(0); //initial value pass 0  // useState(10) => initial value 10 //useState() return an array with exactly 2 values first is initial value we passed and second is function 
//     console.log(arr);
//     return (
//         <>
//         <h3>count = {}</h3>    {/* increase count par click kar rha hu par  {count} increase nhi ho rha */} {/* DoM update nhi ho rha */}
//         <button > Increase count</button>
//         </>
//     )
// }

//or

import {useState} from "react"; 

export default function Counter() {
    let [count, setCount] = useState(0);  // write name like [stateVariable, setstateVarible]
    
    let insCount = () => {
        setCount(count+1);  //show in ui //setCount updata hoga // button par click karuga toh ui update hoga
       // console.log(count); //show in console
    }
    
    return (
        <>
        <h3>count = {count}</h3>   
        <button onClick={insCount}> Increase count</button>
        </>
    )
}
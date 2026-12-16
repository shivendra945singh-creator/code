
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

// import {useState} from "react"; 

// export default function Counter() {
//     let [count, setCount] = useState(0);  // write name like [stateVariable, setstateVarible]
    
//     let insCount = () => {
//         setCount(count+1);  //show in ui //setCount updata hoga // button par click karuga toh ui update hoga
//        // console.log(count); //show in console
//     }
    
//     return (
//         <>
//         <h3>count = {count}</h3>   
//         <button onClick={insCount}> Increase count</button>
//         </>
//     );
// }


//**Re-render(reexecute) :  how it does work?

// import {useState} from "react"; 

// export default function Counter() {
//     let [count, setCount] = useState(0);  //initilize for once  // when we click on button then not  only count value rerender/update , whole lines rerender/execute again except this line execute only once time 
//     console.log("component is rendered");  // from this to below reinitilize again & again //show in console   //component rerender mein ye lines again & again execute hotti hai
//     console.log(`count ${count}`);

//     let insCount = () => {
//         setCount(count+1);  //jab ye method call hua tab below wala count print hua hai
//         console.log(`inside inscount count =  ${count}`); //ye conut ki value update nhi hogi ye component rerender ke baad update hogi
//     }
    
//     return (
//         <>
//         <h3>count = {count}</h3>      {/* ye value rerender wali state mein update  hui hai  */}
//         <button onClick={insCount}> Increase count</button>
//         </>
//     );
// }


//** callback in updater function 

// import {useState} from "react"; 

// export default function Counter() {
//     let [count, setCount] = useState(0);  
//     console.log("component is rendered"); 
//     console.log(`count ${count}`);

//     let insCount = () => {
//         setCount(count+1);  //count ek hi baar update ho rha 4 na ki 6 //setCount is a asynchronous method
//         setCount(count+1);  
//         setCount(count+4);  
//         console.log(`inside inscount count =  ${count}`); 
//     }
    
//     return (
//         <>
//         <h3>count = {count}</h3>     
//         <button onClick={insCount}> Increase count</button>
//         </>
//     );
// }

//or to solve above problem

// import {useState} from "react"; 

// export default function Counter() {
//     let [count, setCount] = useState(0);  
//     console.log("component is rendered"); 
//     console.log(`count ${count}`);

//     let insCount = () => {
//         setCount(( currCount) => { //callback // ye asynchronous  run karega then uske baad hi dusra asychronous run karega
//             return currCount + 1;
//         });  
//         setCount(( currCount) => { //callback  //jab bhi new value(currcount+1 ) purani value (currCount) pe depend karti hai toh hum uss case mein callback use karte hai
//             return currCount + 3;
//         });   
//         console.log(`inside inscount count =  ${count}`); 
//     }
    
//     return (
//         <>
//         <h3>count = {count}</h3>     
//         <button onClick={insCount}> Increase count</button>
//         </>
//     );
// }

//**more about state

// import {useState} from "react"; 

// export default function Counter() {
//     let [count, setCount] = useState(0);  
//     console.log("component was re-rendered"); 

//     let insCount = () => {   
//         setCount(24);// jaise hi increase count par click karuga toh count = 24 ho jayega and agar pir se click karuga tab bhi 24 hi rahega and component was re-render ka count increase nhi hoga //component rerender tabhi hota hai jab state mein change aata hai
//     }
    
//     return (
//         <>
//         <h3>count = {count}</h3>     
//         <button onClick={insCount}> Increase count</button>
//         </>
//     );
// }

//or

import {useState} from "react"; 

function init() {
    console.log("init was executed");
    return Math.random();
}

export default function Counter() {
    let [count, setCount] = useState(init); //here we pass init function as refrence // useState(init()) likta toh init function again and again execute hota hai means init was executed again and again print hota //initilization ke time par function ko execute nhi karna hai usko  as a reference pass karna hai
    console.log("component was rendered"); 
   

    let insCount = () => {
        setCount(( currCount) => { 
            return currCount + 1;
        });      
    }
    
    return (
        <>
        <h3>count = {count}</h3>     
        <button onClick={insCount}> Increase count</button>
        </>
    );
}
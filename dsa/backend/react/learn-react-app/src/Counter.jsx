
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
//        console.log(count); //show in console
//     }
    
//     return (
//         <>
//         <h3>count = {count}</h3>   
//         <button onClick={insCount}> Increase count</button>
//         </>
//     );
// }

//dry run

// 1. setCount(count + 1) chalta hai:
// 	• Abhi count ki value 0 hai, isliye setCount(0 + 1) React ko ek request bhejta hai (queue karta hai) ki count ko update karke 1 kar do.
// 	• Note: React turant count ki value change nahi karta; woh pehle insCount function ko poora chalne deta hai aur uske baad component ko re-render karne ke liye schedule karta hai.

// 2. console.log(count) chalta hai:
// 	• Kyunki abhi tak component re-render nahi hua hai, is render mein count ki value abhi bhi 0 hi hai. Isliye console mein 0 print hota hai.

// 3. Re-render Trigger hota hai (UI Update):
// 	• Jab insCount function poora khatam ho jata hai, tab React dekhta hai ki state update pending hai, aur woh Counter() function ko dubara run (re-render) karta hai.
// 	• Is baar useState(0) starting wale 0 ko ignore karta hai (kyunki 0 sirf pehli baar page load hone par use hota hai) aur updated state return karta hai, jo ki 1 hai.
// 	• Screen par dikhega: count = 1
// 	• Console mein dikhega: 0



//**Re-render(reexecute or dubara run) :  how it does work?

// import {useState} from "react"; 

// export default function Counter() {
//     let [count, setCount] = useState(0);  //initilize for once  // when we click on button then not  only count value rerender/update , whole lines rerender/execute again except this line execute only once time 
//     console.log("component is rerendered");  // from this to below reinitilize again & again //show in console   //component rerender mein ye lines again & again execute hotti hai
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

//dry run

// Is code mein button click karne par count ki value 6 ki jagah sirf 4 hogi kyunki React ek hi click ke andar saare setCount calls ko batch (group) karke last wale update ko apply karta hai.

// 1. Order 1: setCount(count + 1)
// 	• Kagaz par abhi bhi 0 likha hai.
// 	• Order gaya: "Agli baar screen par 0 + 1 = 1 dikhana."
// 2. Order 2: setCount(count + 1)
// 	• Kagaz par abhi bhi 0 hi likha hai (kagaz badla nahi hai!).
// 	• Order gaya: "Agli baar screen par 0 + 1 = 1 dikhana."
// 3. Order 3: setCount(count + 4)
// 	• Kagaz par abhi bhi 0 hi likha hai!
// 	• Order gaya: "Agli baar screen par 0 + 4 = 4 dikhana."
// Nateeja (Result): React ke paas teen orders aaye (1, 1, aur 4). React bolta hai ki mujhe screen ko baar-baar update karne ki zaroorat nahi hai—main seedha aakhiri order (4) maankar ek hi baar screen update karunga.


//or to solve above problem

// import {useState} from "react"; 

// export default function Counter() {
//     let [count, setCount] = useState(0);  
//     console.log("component is rerendered"); 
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

//dry run


// Step 2: Pehla Button Click (insCount chalta hai)

// 1. Pehla setCount: React apne update queue mein pehla callback add karta hai: currCount => currCount + 1.
// 2. Doosra setCount: React usi queue mein doosra callback add karta hai: currCount => currCount + 3.
// 3. console.log chalta hai: Abhi queue process nahi hui hai aur is render ka count abhi bhi 0 hi hai, isliye console mein print hota hai:
// 	• inside inscount count =  0

// Step 3: Queue Processing aur Re-render

// insCount function khatam hone ke baad React queue mein rakhe dono callbacks ko sequence mein chalata hai:
// 1. Callback 1: currCount mein initial state 0 jata hai → 0 + 1 = 1 return hota hai.
// 2. Callback 2: currCount mein pichhle callback ka result 1 jata hai → 1 + 3 = 4 return hota hai.
// 3. Ab React Counter() ko final value 4 ke saath sirf ek hi baar re-render karta hai:
// 	• component is rendered
// 	• count 4
// 4. Screen update hokar dikhayegi: count = 4

// Nahi, React by default 0 pass nahi karta—woh wahi initial value pass karta hai jo aapne useState(...) ke andar likhi hoti hai.
// Aapke code mein kyunki aapne useState(0) likha hai, isliye pehli baar currCount mein 0 aata hai.
// • Agar aapne useState(0) likha hai: Toh Callback 1 ko 0 milega (0 + 1 = 1).
// • Agar aapne useState(10) likha hota: Toh Callback 1 ko 10 milta (10 + 1 = 11).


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
    let [count, setCount] = useState(init); //here we pass init function as refrence // useState(init()) likta toh init function again and again execute hota hai means "init was executed" again and again print hota //initilization ke time par function ko execute nhi karna hai usko  as a reference pass karna hai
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
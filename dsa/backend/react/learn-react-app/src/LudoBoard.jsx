

//** objects & state (state variable ke form mein hum apne objects ko pass kar sakte hai and agar un objects mein changes ha rhe hai toh un changes ke according component ko rerender kara sakte hai )

// import {useState} from "react";

// export default function LudoBoard() {
//     let [moves, setMoves] = useState({blue: 0, yellow: 0, green: 0, red: 0,}); // for initize we pass object values to  moves

//     let updateBlue = () => {
//        // moves.blue += 1;
//         console.log(`moves.blue = ${moves.blue} ` );
//        //setMoves({...moves}); //spread karke bej rha hu(new value bej rha hu) //now changes show on ui  //setMoves(moves) se console mein changes dik rhe the par ui update nhi ho rha tha
//         //or
//        setMoves({...moves, blue: moves.blue += 1 }); //blue wali key ki value moves.blue += 1 ho jaye //moves pura copy ho jaye and uske andar blue key hai woh update ho jaye     
//     };

//     //or ( we know jab bhi purani value pe new value depend karti ho tab hum callback ko use karte hai so hum updator function mein callback ko use karege)

//     // let updateBlue = () => {
//     //     setMoves((preMoves) => {
//     //        return { ...preMoves, blue: preMoves.blue + 1 }; 
//     //     });
//     // };

//     let updateYellow = () => {
//         setMoves((preMoves) => {
//            return { ...preMoves, yellow: preMoves.yellow + 1 }; 
//         });
//     };

//    let updateGreen = () => { 
//         setMoves((preMoves) => {
//            return { ...preMoves, green: preMoves.green + 1 }; 
//         });
//     };

//    let updateRed = () => {  
//         setMoves((preMoves) => {
//            return { ...preMoves, red: preMoves.red + 1 }; 
//         });
//     };

//     return(
//       <>
//         <p>Game Begins!</p>

//         < div className="board">
//         <p>Blue moves = {moves.blue}</p>
//         <button style={{ backgroundColor: "blue" }} onClick={updateBlue} >+1</button>
//         <p>Yellow moves = {moves.yellow} </p>
//         <button style={{ backgroundColor: "yellow", color: "black" }}onClick={updateYellow} >+1</button>
//         <p>Green moves = {moves.green} </p>
//         <button style={{ backgroundColor: "green" }} onClick={updateGreen} >+1</button>
//         <p>Red moves = {moves.red} </p>
//         <button style={{ backgroundColor: "red"  }}onClick={updateRed} >+1</button>
//         </div>
//       </>
        
//     );
// }

//dry run

//  Why setMoves(moves) didn't update the UI

// In JavaScript, objects and array  are stored by reference (memory address), not by value.
// • When you wrote moves.blue += 1 and passed setMoves(moves), you sent the exact same memory reference back to React.
// • React compared the old reference with the new reference, saw they were identical (Object.is(oldMoves, newMoves) === true), and skipped re-rendering the UI.
// • By using the spread operator { ...moves }, you created a brand-new object in memory, forcing React to recognize the change and update the screen.

// Step 1: Initial Render (Jab component pehli baar load hota hai)

// 1. React LudoBoard() function ko pehli baar run karta hai.
// 2. useState memory mein ek object banata hai (maan lo iska address #101 hai):
// 	• moves (Address #101) = { blue: 0, yellow: 0, green: 0, red: 0 }
// 3. Screen (UI) par render hota hai:
// 	• Blue moves = 0

// Step 2: User Blue ke +1 button par click karta hai

// 1. onClick trigger hota hai aur updateBlue() call hota hai.
// 2. updateBlue() ke andar setMoves ko ek callback function milta hai
// (preMoves) => {
//    return { ...preMoves, blue: preMoves.blue + 1 }; 
// }
// Use code with caution.
// 3. React is callback ko apni queue mein daalta hai aur execute karte waqt preMoves mein current state ka object (Address #101) pass karta hai.

// Step 3: Callback ke andar kya hota hai? (Memory Magic)

// 1. ...preMoves (Spread Operator):
// 	• React memory mein ek bilkul naya object banata hai (maan lo iska naya address #202 hai).
// 	• #101 ki saari keys (blue: 0, yellow: 0, green: 0, red: 0) is naye object #202 mein copy ho jaati hain.
// 	• Important: Purana object (#101) bilkul touch nahi hota (no mutation).
// 2. blue: preMoves.blue + 1:
// 	• preMoves.blue ki value 0 hai. 0 + 1 calculate hokar 1 banta hai.
// 	• Naye object (#202) ke andar blue ki value overwrite hokar 1 ho jaati hai.
// 3. return:
// 	• Callback naya object (Address #202) return karta hai: { blue: 1, yellow: 0, green: 0, red: 0 }.

// Step 4: React ka Reference Check aur Re-render

// 1. React purane state ke address (#101) aur naye returned object ke address (#202) ko compare karta hai:
// 	• Kya #101 === #202 hai? False! (Dono alag-alag objects hain).
// 2. React ko pata chal jaata hai ki state change hui hai, isliye woh LudoBoard() component ko re-render karta hai.
// 3. Ab moves variable naye address (#202) ko point karta hai.
// 4. Screen (UI) update ho jaati hai:
// 	• Blue moves = 1

// • (preMoves) => ... (Updater Callback): Jab bhi nayi value purani value par depend karti hai, hum callback use karte hain. Isse React humein hamesha latest state deta hai, chahe button kitni bhi tezi se click ho.
// • ...preMoves (Spread Operator): Yeh purane object ki saari keys (yellow, green, red) ko copy karke memory mein ek bilkul naya object banata hai. Naya reference milte hi React UI ko re-render kar deta hai.
// • blue: preMoves.blue + 1 (Key Override): Yeh naye object mein sirf blue ki value update karta hai. Dhyan dein ki yahan + 1 likha hai (+= 1 nahi), isliye purana object bilkul modify (mutate) nahi hota.

// • let updateYellow = () => {: Yeh ek event handler function hai jo Yellow button ke onClick par chalta hai.
// • setMoves((preMoves) => {: React ko ek callback function milta hai aur React preMoves mein current state object (e.g., { blue: 1, yellow: 0, green: 0, red: 0 }) pass karta hai.
// • return { ...preMoves, yellow: preMoves.yellow + 1 };:
// 	• ...preMoves: Purane object ki saari values (blue: 1, yellow: 0, green: 0, red: 0) ek naye object mein copy hoti hain.
// 	• yellow: preMoves.yellow + 1: Naye object mein sirf yellow ki value overwrite hokar 0 + 1 = 1 ban jaati hai, aur baaki saare colors (blue, green, red) waise ke waise safe rehte hain.


//**arrays & state

// import {useState} from "react";

// export default function LudoBoard() {
//     let [moves, setMoves] = useState({blue: 0, yellow: 0, green: 0, red: 0,}); // for initize we pass object values to  moves
//     let [arr, setArr] = useState(["no moves"]);  // for initize we pass array values to  arr

//    let updateBlue = () => {

//       arr.push("blue moves");
//         setArr(arr);//call //array mein changes console mein dek rhe hai na ki ui par // setArr(arr) array mein changes nhi detect kar pa rha
//         console.log(arr);
//       };

//    let updateYellow = () => {
//       setMoves((preMoves) => {
//       return { ...preMoves, yellow: preMoves.yellow + 1 }; 
//       });
//    };

//    let updateGreen = () => { 
//       setMoves((preMoves) => {
//       return { ...preMoves, green: preMoves.green + 1 }; 
//       });
//    };

//    let updateRed = () => {  
//       setMoves((preMoves) => {
//       return { ...preMoves, red: preMoves.red + 1 }; 
//       });
//    };

//     return(
//       <>
//         <p>Game Begins!</p>
//         <p>{arr}</p>

//         < div className="board">
//         <p>Blue moves = {moves.blue}</p>
//         <button style={{ backgroundColor: "blue" }} onClick={updateBlue} >+1</button>
//         <p>Yellow moves = {moves.yellow} </p>
//         <button style={{ backgroundColor: "yellow", color: "black" }}onClick={updateYellow} >+1</button>
//         <p>Green moves = {moves.green} </p>
//         <button style={{ backgroundColor: "green" }} onClick={updateGreen} >+1</button>
//         <p>Red moves = {moves.red} </p>
//         <button style={{ backgroundColor: "red"  }}onClick={updateRed} >+1</button>
//         </div>
//       </>
        
//     );
// }

//or(to solve above problem)

import {useState} from "react";

export default function LudoBoard() {
    let [moves, setMoves] = useState({blue: 0, yellow: 0, green: 0, red: 0,}); // for initize we pass object values to  moves
    let [arr, setArr] = useState(["no moves"]);

    let updateBlue = () => {

      // setArr([...arr, "blue moves"]); //changes show on ui 
      // console.log(arr);
      //or(callback use )
      setArr((prevArr) => {
         return [...prevArr, "blue moves"]
         });
      console.log(arr);
      };

    let updateYellow = () => {
       setArr((prevArr) => {
            return [...prevArr, "yellow moves"]
        });
        console.log(arr);
    };

   let updateGreen = () => { 
       setArr((prevArr) => {
            return [...prevArr, "green moves"]
        });
        console.log(arr);
    };

   let updateRed = () => {  
       setArr((prevArr) => {
            return [...prevArr, "red moves"]
        });
        console.log(arr);
    };

    return(
      <>
        <p>Game Begins!</p>
        <p>{arr}</p>

        < div className="board">
        <p>Blue moves = {moves.blue}</p>
        <button style={{ backgroundColor: "blue" }} onClick={updateBlue} >+1</button>
        <p>Yellow moves = {moves.yellow} </p>
        <button style={{ backgroundColor: "yellow", color: "black" }}onClick={updateYellow} >+1</button>
        <p>Green moves = {moves.green} </p>
        <button style={{ backgroundColor: "green" }} onClick={updateGreen} >+1</button>
        <p>Red moves = {moves.red} </p>
        <button style={{ backgroundColor: "red"  }}onClick={updateRed} >+1</button>
        </div>
      </>
        
    );
}

//dry run

// In JavaScript, objects and array  are stored by reference (memory address), not by value.
// • By using the spread operator { ...arr }, you created a brand-new array in memory, forcing React to recognize the change and update the screen.

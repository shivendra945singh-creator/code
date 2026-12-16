
//** objects & state (state variable ke form mein hum apne objects ko pass kar sakte hai and agar un objects mein changes ha rhe hai toh un changes ke according component ko rerender kara sakte hai )

// import {useState} from "react";

// export default function LudoBoard() {
//     let [moves, setMoves] = useState({blue: 0, yellow: 0, green: 0, red: 0,}); // for initize we pass object values to  moves

//     // let updateBlue = () => {
//     //     //moves.blue += 1;
//     //     console.log(`moves.blue = ${moves.blue} ` );
//     //     //setMoves({...moves}); //spread karke bej rha hu(new value bej rha hu) //now changes show on ui  //setMoves(moves) se console mein changes dik rhe the par ui update nhi ho rha tha
//     //     //or
//     //     setMoves({...moves, blue: moves.blue += 1 }); //blue wali key ki value moves.blue += 1 ho jaye //moves pura copy ho jaye and uske andar blue key hai woh update ho jaye     
//     // };

//     //or ( we know jab bhi purani value pe new value depend karti ho tab hum callback ko use karte hai so hum updator function mein callback ko use karege)

//     let updateBlue = () => {
//         setMoves((preMoves) => {
//            return { ...preMoves, blue: preMoves.blue + 1 }; 
//         });
//     };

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


//**arrays & state

// import {useState} from "react";

// export default function LudoBoard() {
//     let [moves, setMoves] = useState({blue: 0, yellow: 0, green: 0, red: 0,}); // for initize we pass object values to  moves
//     let [arr, setArr] = useState(["no moves"]);

//     let updateBlue = () => {
//         // setMoves((preMoves) => {
//         //    return { ...preMoves, blue: preMoves.blue + 1 }; 
//         // });

//         arr.push("blue moves");
//         setArr(arr);//call
//         console.log(arr);
//     };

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

        // setArr([...arr, "blue moves"]);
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



//** click event 

// function handleClick() {
//     console.log("hello ji"); //this print in console when we click on button
// }

// function printBye() {
//     console.log("na ji");  //this print in console when we click on button
// }

// function handleMouseOver() {
//     console.log("bye");
// }

// function handleDbClick() {
//     console.log("why");
// }

// export default function Button() {
//     return(
//         <>
//         <button onClick={handleClick}>Click me </button>      {/* if we write as {handleClick()} then automatically click and we further not click */}
//         <p onClick={printBye}>Curve hai</p>
//         <p onMouseOver={handleMouseOver}> 
//             Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur tempora, ullam dignissimos nam nostrum, consectetur fugit minima minus reiciendis et deleniti veritatis odit. Ratione qui tenetur velit fugit, repellendus debitis? 
//         </p>
//         <button onDoubleClick={handleDbClick}> double click me</button>    {/* if we write as {handleDbClick()} then automatically click and we further not click */}
//         </>
//     );
// }

//** event object 

function handleClick(event) {
    console.log("hello ji"); 
    console.log(event); //event object show hogi console mein 
}

export default function Button() {
    return(
        <>
        <button onClick={handleClick}>Click me </button>   
        </>
    );
}
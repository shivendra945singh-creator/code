
//** event object 


function handleFormSubmit() {    //  jaise hi  form mein content lik ke submit karuga toh form was submit nhi dikega console mein, actually woh print toh ho rhi hai lekin bobhot kam time ke liye  show ho rha h isliye woh hume dik nhi pa rhi 
    console.log("form was submitted"); // ye form ka default behaviour hai 
}

export default function Form() {
    return (
        <form>
            <input placeholder="write something" />
            <button onClick={handleFormSubmit}> submit</button>
        </form>
    )
}

//or ( to solve above problem)

function handleFormSubmit(event) { 
    event.preventDefault();  //now form was submited show in console   
    console.log("form was submitted");
}

export default function Form() {
    return (
        <form>
            <input placeholder="write something" />
            <button onClick={handleFormSubmit}> submit</button>
        </form>
    )
}
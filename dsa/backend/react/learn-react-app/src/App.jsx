
//App.jsx file  name according to  the component name

//** first component 

// import './App.css';//importing App.css file for styling

// function App() { //App is a component //component name should start with capital letter
//   return <p> hello ji </p>;
//    //<p> hello  </p>; // return only one element at a time or have only one parent element  //if we want to return multiple elements then we have to wrap them in a div or React.Fragment
// }

// export default App;

//or

// import './App.css';

// function App() { 
//   return (
//   <p> hello ji </p>
//   ); 
// }

// export default App;

//or

// import './App.css';

// function App() { 
//   return (
//     <div>
//        <p> hello ji </p>
//       <h1> bye bye</h1>
//     </div>
//   ); 
// }

// export default App;


//** render or call Title component 

// import './App.css';

// function Title() {
//   return <h1> I am a Title</h1>
// }

// function App() { 
//   return (
//   <div>
//     <p> hello ji </p>
//     <h1> hello ji</h1>
//     <Title />  {/* or  <Title></Title> // render or calling Title component  */}
//     <Title />
//     </div>
//   );
// }

// export default App;

//or

// import './App.css';

// function Title() {
//   return <h1> I am a Title</h1>
// }

// function Description() {
//   return <h1> I am a Description</h1>
// }

// function App() { 
//   return (
//   <div>
//     <p> hello ji </p>
//     <h1> hello ji</h1>
//     <Title />  {/* or  <Title></Title> // render or calling Title component  */}
//     <h1> no worry</h1>
//     <Description />
//     <h1> little worry</h1>
//     </div>
//   );
// }

// export default App;


//**for every component we have to create a separate file on component name and import it in App.jsx file and then render it in App.jsx file
//defeault export


// import './App.css';
// import Title1 from './Title.jsx'; //importing Title component from Title.jsx file // or "./Title"


// function Description() {
//   return <h1> I am a Description</h1>
// }

// function App() { 
//   return (
//   <div>
//     <p> hello ji </p>
//     <Title1 />   {/* Title1 name always same as import ke badd jo likha hai */}
//     <Title1 /> 
//     <h1> no worry</h1>
//     <Description />
//     <h1> little worry</h1>
//     </div>
//   );
// }

// export default App;

//or(named export)

// import './App.css';
// import {Title,sum} from './Title.jsx'; //importing Title component from Title.jsx file // or "./Title"


// function Description() {
//   return <h1> I am a Description</h1>
// }

// function App() { 
//   return (
//   <div>
//     <p> hello ji </p>
//     <sum />
//     <Title />   
//     <Title /> 
//     <sum />
//     <h1> no worry</h1>
//     <Description />
//     <h1> hello ji</h1>
//     <h1> little worry</h1>
//     </div>
//   );
// }

// export default App;

//** jsx with curly braces

// function Title(){
//   let name = "shiv";
//   return (
//     <div>
//       <p> 2 * 2 = { 2 * 2 } </p>
//       <p> hi, {name}</p>
//       <p> hi, {name.toUpperCase()}</p>
//       </div>
//   );
// }

// export default Title;

//**Structuring component

// import './App.css';
// import ProductTab from "./ProductTab";


// function App() { 
//   return <ProductTab />;
// }

// export default App;


//** activity 

// import './App.css';
// import ProductTab from "./ProductTab";
// import Activity from './activity.jsx';


// function App() { 
//   return (
//     <>
//      <ProductTab />
//      <Activity userName={"shiv"} textColor={"yellow"} />
//       <Activity userName={"shiv"} textColor={"blue"} />
//     </>

//   )
// }

// export default App;


//** click event 

// import './App.css';
// import ProductTab from "./ProductTab";
// import Activity from './activity.jsx';
// import Button from './button.jsx';


// function App() { 
//   return (
//   <>
//   <Button />    
//   </>
//   );
// }

// export default App;


// ** click object 

// import './App.css';
// import ProductTab from "./ProductTab";
// import Activity from './activity.jsx';
// import Form from './Form.jsx';

// function App() { 
//   return (
//   <>
//   <Form />   
//   </>
//   );
// }

// export default App;


//** states in react 

// import './App.css';
// import Counter from './Counter.jsx';

// function App() { 
//   return (
//   <>
//   <h1> States in react</h1>
//   <Counter />   
//   </>
//   );
// }

// export default App;


//**useState() 

// import './App.css';
// import Counter from './Counter.jsx';


// function App() { 
//   return (
//   <>
//   <h1> States in react</h1>
//   <Counter />   
//   </>
//   );
// }

// export default App;


//**Re-render : how it does work?

// import './App.css';
// import Counter from './Counter.jsx';


// function App() { 
//   return (
//   <>
//   <h1> States in react</h1>
//   <Counter />   
//   </>
//   );
// }

// export default App;


//** objects & state 

// import './App.css';
// import LudoBoard from './LudoBoard';


// function App() { 
//   return (
//   <>
//   <LudoBoard />   
//   </>
//   );
// }

// export default App;


//** create a to-do list

import './App.css';
import TodoList from './TodoList';


function App() { 
  return (
  <>
  <TodoList  />   
  </>
  );
}

export default App;
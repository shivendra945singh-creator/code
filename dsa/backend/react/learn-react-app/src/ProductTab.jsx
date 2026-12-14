

import Product from "./Product";

// function ProductTab() {
//   return (
//     <>
//     <Product />
//     <Product />
//     <Product />
//     </>
//    );
// }

// export default ProductTab;

//**react props(functional arguments)

// function ProductTab() {
//   return (
//     <>
//     <Product title="phone " price="30000" />   {/** argument pass */} {/**here we pass data in string format if we pass number then syntax like {3000} */}
//     <Product title="laptop" price={54} />    {/** now 54 is treated as number and we can perform operation like divide/2 */}
//     <Product title="pen"  />
//     </>
//    );
// }

// export default ProductTab;


// **passing arrays to props

// function ProductTab() {
//   let option1 = ["app", "sam", "noth"];
//   return (
//     <>
//     <Product title="phone " price={30000} features={option1} />    {/** argument pass */}
//     <Product title="laptop" price={54} />   
//     <Product title="pen" price={2} />
//     </>
//    );
// }

// export default ProductTab;

//or(directly pass)

// function ProductTab() {
//   return (
//     <>
//     <Product title="phone " price={30000} features={["app", "sam", "noth"]} />    {/** argument pass */}
//     <Product title="laptop" price={54} />   
//     <Product title="pen" price={2} />
//     </>
//    );
// }

// export default ProductTab;



//**passing objects to props

// function ProductTab() {
//   let option1 = ["app", "sam", "noth"];  //arr
//   let option2 = { a: "hello", b: "ji", c: "bye" }; //obj
//   return (
//     <>
//     <Product title="phone " price={30000} features={option1} features2={option2}  />    {/** argument pass */}
//      <Product title="phone "  features2={option2}  />  
//      <Product title="pen" price={1} features2={option2}  />
//     </>
//    );
// }

// export default ProductTab;

//or(directly pass)

// function ProductTab() {
//   let option1 = ["app", "sam", "noth"];  
//   return (
//     <>
//     <Product title="phone " price={30000} features={option1} features2={{ a: "hello", b: "ji", c: "bye" }}  />    {/** argument pass */}
//      <Product title="phone "  features2={{ a: "hello", b: "ji", c: "bye" }}  />  
//      <Product title="pen" price={1} features2={{ a: "hello", b: "ji", c: "bye" }}  />
//     </>
//    );
// }

// export default ProductTab;


//**rendering arrays (values of array print in list format)

// function ProductTab() {
//   let option1 = [<li>"app"</li>,<li>"noth"</li>,<li>"sam"</li> ];
//   return (
//     <>
//     <Product title="phone " price={30000} features={option1} />    
//     <Product title="laptop" price={54} />   
//     <Product title="pen" price={2} />
//     </>
//    );
// }

// export default ProductTab;

//or

// function ProductTab() {
//   let option1 = ["app","noth","sam" ];
//   return (
//     <>
//     <Product title="phone " price={30000} features={option1} />    
//     <Product title="laptop" price={54}  features={option1}/>   
//     <Product title="pen" price={2}  features={option1} />
//     </>
//    );
// }

// export default ProductTab;


//**condition

function ProductTab() {
  return (
    <>
    <Product title="phone " price={30000}  />    
    <Product title="laptop" price={54}  />   
    <Product title="pen" price={2}   />
    </>
   );
}

export default ProductTab;
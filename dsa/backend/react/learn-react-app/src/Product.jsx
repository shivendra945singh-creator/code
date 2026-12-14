
import "./Product.css";

// function Product() {
//     return (
//         <div className="Product">
//             <h3>Product Title</h3>
//             <h3>Description Title</h3>
//         </div>
//     );
// }

// export default Product;


//** react props (functional arguments)

// function Product({title, price =1 }) {      // if price argument kuch nhi aaya toh bydefault price = 1 ho jaye
//     return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>
//         </div>
//     );
// }

// export default Product;


//**passing arrays to props

// function Product({title, price , features }) {      // arguments
//     return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>
//             <p>{features}</p>   {/* //without space array index ki values return hogi */}
//         </div>
//     );
// }

// export default Product;


// //**passing object to props

// function Product({title, price , features , features2 }) {      // arguments
//     return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>
//             <p>{features}</p>   
//             {/* <p>{features2}</p>    give error bcz directly object  ko render nhi kar sakte ,but individual  object ki key ko render karsakte hai */}
//             <p> hi {features2.b}</p>
//         </div>
//     );
// }

// export default Product;


//**rendering arrays (values of array print in list format)

// function Product({title, price , features  }) {   
//     return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>
//             <p>{features}</p>    
//         </div>
//     );
// }

// export default Product;

//or

// function Product({title, price , features  }) {   
//     const list = features.map((feature) => <li>{feature}</li>);
//     return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>
//             <p>{list}</p>    
//         </div>
//     );
// }

// export default Product;

//or

// function Product({title, price , features  }) {   
//     return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>
//             <p>{features.map((feature) => <li>{feature}</li>)}</p>    
//         </div>
//     );
// }

// export default Product;


//** condition 

// function Product({title, price  }) {  
//     if(price>3000) {
//    return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>  
//             <p>Discount of 5%</p>
//         </div>
//     );
//     } else{
//            return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>  
//         </div>
//     );
//     }
// }

// export default Product;

//or

// function Product({title, price  }) {  
//     let isDiscount = price > 3000 ? " Discount of 5%" : "" ;
//    return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>  
//             <p>{isDiscount}</p>
//         </div>
//     );
// }

// export default Product;

//or

// function Product({title, price  }) {  
//    return (
//         <div className="Product">
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>  
//         {/* <p>{price > 3000 ? " Discount of 5%" : "" }</p>  */}   {/* in this extra dom element(p) create which have not price > 3000 */}
//         {/* or*/}
//         {/*{price > 3000 ? <p>Discount of 5%</p> : null }  */}    {/* in this  no extra dom element(p) create which have not price > 3000 */}
//         {/* or*/}
//         {price > 3000 && <p>Discount of 5%</p>  }
//         </div>
//     );
// }

// export default Product;


//**dynamic component styling (we directly sytling here)

// function Product({title, price  }) { 
//  let styles = { backgroundColor: "pink" } //in jsx camelCase format
//    return (
//         <div className="Product" style={styles}>     {/* here this styling apply on all */}
//             <h3>{title}</h3>
//             <h3>Price : {price}</h3>  
//         {price > 3000 && <p>Discount of 5%</p>  }
//         </div>
//     );
// }

// export default Product;

//or

// function Product({title, price  }) { 
//  let styles = { backgroundColor: "pink" }; //in jsx camelCase format
//    return (
//         <div className="Product" >     
//             <h3 style={styles}>{title}</h3>  {/* here this styling apply on h3 only */}
//             <h3>Price : {price}</h3>  
//         {price > 3000 && <p>Discount of 5%</p>  }
//         </div>
//     );
// }

// export default Product;

//or(stlying on the basis of condition)

// function Product({title, price  }) { 
//  let styles = { backgroundColor: price > 3000 ? "pink" : "" };
//    return (
//         <div className="Product" style={styles} >     
//             <h3>{title}</h3>  {/* here this styling apply on h3 only */}
//             <h3>Price : {price}</h3>  
//         {price > 3000 && <p>Discount of 5%</p>  }
//         </div>
//     );
// }

// export default Product;

//or

function Product({title, price  }) { 
    let isDiscount = price > 3000;
 let styles = { backgroundColor: isDiscount ? "pink" : "" };
   return (
        <div className="Product" style={styles} >     
            <h3>{title}</h3>  {/* here this styling apply on h3 only */}
            <h3>Price : {price}</h3>  
        {isDiscount && <p>Discount of 5%</p>  }
        </div>
    );
}

export default Product;


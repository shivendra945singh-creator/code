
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


//**passing object to props

function Product({title, price , features , features2 }) {      // arguments
    return (
        <div className="Product">
            <h3>{title}</h3>
            <h3>Price : {price}</h3>
            <p> hello {features2.a}</p>
            <p>{features}</p>   {/* //without space array index ki values return hogi */}
            {/* <p>{features2}</p>    give error bcz directly object  ko render nhi kar sakte ,but individual  object ki key ko render karsakte hai */}
            
        </div>
    );
}

export default Product;
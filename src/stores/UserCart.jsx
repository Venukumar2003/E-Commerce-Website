// import React, { useState } from "react"
// import { useCart } from "../context/CartContext"
// import Navbar from "./components/Navbar"
// const UserCart = () => {

//     const { cartItems, addToCart,removeFromCart } = useCart()

//     console.log(cartItems);
//     return (
//         <>

//         <Navbar />

//         <div>
//             <h2 className="y-cart">Your Cart</h2>
//             {cartItems.length ===0 ?
//             (<p className="empty">Your Cart is Empty</p>):

//             <div>
//                 {cartItems.map((item) => (

//                     <div className="cart-section" key={item.id}>
//                         <div className="cart-img">
//                             <img src={item.image} alt="" />


//                         </div>
//                         <div className="cart-details">
//                             <h3>{item.product}</h3>

//                             <h2>{item.price}</h2>

//                             <h3>{item.company}</h3>
//                             <h3>{item.brand}</h3>

//                             <h3>{item.model}</h3>

//                         </div>
//                         <button className="removeBtn" onClick={()=>removeFromCart(item.id)}>Remove</button>


//                     </div>

//                 ))}


//             </div>



            
//             }
//         </div>

        
//         </>
//     )
// }


// export default UserCart;




import React from "react"
import { useCart } from "../context/CartContext"
import Navbar from "./components/Navbar"

const UserCart = () => {

  const { cartItems, removeFromCart } = useCart()

  return (
    <>
      <Navbar />

      <div>
        <h2 className="y-cart">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="empty">Your Cart is Empty</p>
        ) : (

          cartItems.map((item, index) => (

            <div className="cart-section" key={index}>

              <div className="cart-img">
                <img src={item.image} alt={item.model} />
              </div>

              <div className="cart-details">
                <h3>{item.product}</h3>
                <h2>{item.price}</h2>
                <h3>{item.brand}</h3>
                <h3>{item.model}</h3>
              </div>

              <button
                className="removeBtn"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </button>

            </div>

          ))

        )}

      </div>
    </>
  )
}

export default UserCart
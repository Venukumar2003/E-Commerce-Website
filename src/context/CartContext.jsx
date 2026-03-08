// import { useState, createContext,useContext } from "react"

// const CartContext = createContext()


// export const CartProvider = ({ children }) => {
//     const [cartItems, setCartItems] = useState([])


//     const addToCart = (item) => {
//         setCartItems([...cartItems, item])
//     }


//     const removeFromCart = (id) => {
//         // const updatedCart = [...cartItems]
//         // updatedCart.splice(id,1)
//         setCartItems(cartItems.filter((item) => item.id !== id))
//         // setCartItems(updatedCart)
//     }


//     return (
//         <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
//             {children}

//         </CartContext.Provider>
//     )
// }


// export const useCart = ()=>{
//     return useContext(CartContext)
// }



import { useState, createContext, useContext } from "react"

const CartContext = createContext()

export const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState([])

  const addToCart = (item) => {
    setCartItems([...cartItems, item])
  }

  const removeFromCart = (index) => {
    const updatedCart = [...cartItems]
    updatedCart.splice(index, 1)
    setCartItems(updatedCart)
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  return useContext(CartContext)
}
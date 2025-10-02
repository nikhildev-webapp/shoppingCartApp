import { createContext, useState } from "react";

//create context
export const CartContext = createContext();

//provider
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    //add item-functionality
    const addToCart = (product) => {
        setCart((prev)=>[...prev,product])
    }

    //remove item-functionality
    const removeCartItem = (id) => {
        setCart((prev)=>prev.filter(item=>item.id!==id))
    }

    //clear all items-functionality
    const clearCart = () => {
        setCart([])
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeCartItem, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}
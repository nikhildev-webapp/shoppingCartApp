import React, { useContext } from 'react'
import { CartContext } from '../CartContext'
import CartItem from './CartItem';

const Cart = () => {
    const { cart, clearCart } = useContext(CartContext);
    return (
        <>
            <h2>ShoppingCart</h2>
            {cart.length === 0 ? (
                <p>No Item in cart</p>
            ) : (
                    <>
                        {cart.map((item) => (
                            <CartItem key={item.id} item={item}/>
                        ))}
                        <button onClick={clearCart} style={{marginTop:'10px'}}>ClearCart</button>
                    </>
            )}
      </>
  )
}

export default Cart
import React, { useContext } from 'react'
import { CartContext } from '../CartContext'

const CartItem = ({item}) => {
    const { removeCartItem } = useContext(CartContext);
    return (
      <>
            <div style={{marginBottom:'10px'}}>
                {item.name}-${item.price}
                <button onClick={()=>removeCartItem(item.id)}>Remove</button>
          </div>
      </>
  )
}

export default CartItem
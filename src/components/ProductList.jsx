import React, { useContext } from 'react'
import { CartContext } from '../CartContext'

const products = [
    { id: 1, name: 'laptop', price:70000},
    { id: 2, name: 'phone', price: 5000 },
    {id:3,name:'Headphones',price:40000}
]

const ProductList = () => {
    const { addToCart } = useContext(CartContext);

    return (
    <> 
            <h2>Products</h2>
            {products.map((p) => (
                <div key={p.id} style={{ marginBottom: '10px' }}>
                    {p.name}-${p.price}
                    <button onClick={()=>addToCart(p)} style={{margin:"10px"}}>AddToCart</button>
                </div>
            ))}
      </>
  )
}

export default ProductList
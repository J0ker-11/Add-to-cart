import React, { useEffect, useState } from 'react'

const CartPages = () => {
  const [cart, setCart] = useState([])

    useEffect(() => {
        const saveData = localStorage.getItem('carCart') 
        if (saveData) {
            setCart(JSON.parse(saveData))
        }
    }, [])

    const removeCart = (id) => {
      const newList = cart.filter(item => item.id !== id)
          setCart(newList)
          localStorage.setItem('carCart', JSON.stringify(newList))
      
  }

  return (
    <section>
              {/* THE CART SECTION */}
          {/* THE CART SECTION */}
          <div className="mt-10 bg-white p-5 rounded-lg border-2 border-blue-500">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">My Selected Cars ({cart.length})</h2>
        {cart.length === 0 ? <p>Your list is empty</p> : (
          cart.map(item => (
            <div key={item.id} className="flex justify-between border-b py-2">
              <span>{item.name}</span>
              <button 
                onClick={() => removeCart(item.id)}
                className="text-red-500 font-bold"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default CartPages
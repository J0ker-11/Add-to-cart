import React, { useEffect, useState } from 'react'

const CarShop = () => {
    const cars = [
        {id: 1, name: 'Toyota', price: 10000},
        {id: 2, name: 'Honda', price: 20000},
        {id: 3, name: 'Ford', price: 30000},
        {id: 4, name: 'Chevrolet', price: 40000},
        {id: 5, name: 'Nissan', price: 50000},
        {id: 6, name: 'BMW', price: 60000},
        {id: 7, name: 'Mercedes', price: 70000},
        {id: 8, name: 'Audi', price: 80000},
        {id: 9, name: 'Volkswagen', price: 90000},
        {id: 10, name: 'Peugeot', price: 100000},
        {id: 12, name: 'Audi A3', price: 150000},
    ]

    const [cart, setCart] = useState([])

    useEffect(() => {
        const saveData = localStorage.getItem('carCart') 
        if (saveData) {
            setCart(JSON.parse(saveData))
        }
    }, [])

    const addCart = (car) => {
        if (!cart.find(item => item.id === car.id)) {
            setCart([...cart, car])
            localStorage.setItem('carCart', JSON.stringify([...cart, car]))
        }
    }

    const removeCart = (id) => {
        const newList = cart.filter(item => item.id !== id)
            setCart(newList)
            localStorage.setItem('carCart', JSON.stringify(newList))
        
    }


  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-5">Automobile Showroom</h1>

      {/* SHOW THE CARS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cars.map(car => (
          <div key={car.id} className="bg-white p-5 rounded shadow">
            <h2 className="text-xl font-bold">{car.name}</h2>
            <p className="text-blue-600">₦{car.price.toLocaleString()}</p>
            <button 
              onClick={() => addCart(car)}
              className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full"
            >
              Add to Interest List
            </button>
          </div>
        ))}
      </div>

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
    </div>

  )
}

export default CarShop
import { useState } from 'react'
import './App.css'


function Card({ name, price, image, description, country }) {

  const [showInfo, setShowInfo] = useState(false)
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="card">

        <img src={image} alt={name} />

        <h2>{name}</h2>

        <p className="price">₹{price}</p>

        <p className="country">
          country: {country}
        </p>

        <button onClick={() => setShowInfo(true)}>
          view product
        </button>


        <div className="cart">

          <button
            onClick={() => {
              if (count > 0) {
                setCount(count - 1)
              }
            }}
          >
            -
          </button>

          <p>{count}</p>

          <button onClick={() => setCount(count + 1)}>
            +
          </button>

        </div>


        <p>
          cart quantity: {count}
        </p>

      </div>
    </>
  )
}


function App() {

  // Light/Dark mode state
  const [darkMode, setDarkMode] = useState(false)

  // Toggle function
  function handleTheme() {
    setDarkMode(prev => !prev)
  }


  const products = [

    {
      name: "Headphones",
      price: 1200,
      image: "",
      description: "Good headphone for listening music.",
    },

    {
      name: "Smart Watch",
      price: 2500,
      image: "",
      description: "A smart watch with different features.",
    },

    {
      name: "Shoes",
      price: 1800,
      image: "",
      description: "Comfortable shoes for everyday use.",
    },

    {
      name: "Socks",
      price: 300,
      image: "",
      description: "Simple and comfortable socks.",
    },

    {
      name: "Pen",
      price: 100,
      image: "",
      description: "A normal writing pen.",
    },

    {
      name: "Phone",
      price: 18000,
      image: "",
      description: "A smartphone for daily use.",
    },

    {
      name: "Charger",
      price: 800,
      image: "",
      description: "Fast charging adapter.",
    },

    {
      name: "Laptop",
      price: 55000,
      image: "",
      description: "Laptop for study and work.",
    }

  ]


  return (

    <div className={darkMode ? "app dark" : "app light"}>

      <h1>Flopkart</h1>

      <button className="theme-btn" onClick={handleTheme}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <p className="subtitle">
        .....................
      </p>


      <div className="products">

        {products.map((product) => (

          <Card
            key={product.name}
            name={product.name}
            price={product.price}
            image={product.image}
            description={product.description}
            country={product.country}
          />

        ))}

      </div>

    </div>

  )
}


export default App
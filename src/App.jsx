import Footer from "./components/Footer" 
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { db } from "./data/guitarras"
import { useState } from "react"

function App() {

  const [guitars, setGuitars] = useState(db)
  const [cart, setCart] = useState([])

  const addGuitar = guitar => {
    console.log('Recibe Guitar', guitar.nombre)
    const idExist = cart.findIndex(g => g.id === guitar.id)
    if (idExist === -1) {
      const newCart = [...cart, {
        ...guitar,
        cantidad: 1
      }]
      setCart(newCart)
    } else {
      const newCart = [...cart]
      newCart[idExist].cantidad++
      setCart(newCart)
    }
  }

  return (
    
    <>
      <Header
        cart={cart}
      />
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {
            guitars.map(guitar => <Guitar
              key={ guitar.id }
              addGuitar={ addGuitar }
              guitar={ guitar } />)
          }
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
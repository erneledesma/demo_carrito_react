import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Producto from './components/Producto'
import Carrito from './components/Carrito'

function App() {

  //crear un listado de productos
  const [productos, guardarProductos] = useState([
    { id: 1, nombre: 'Camara Sony', precio: 100 },
    { id: 2, nombre: 'Notebook Asus', precio: 200 },
    { id: 3, nombre: 'Producto 3', precio: 300 },
    { id: 4, nombre: 'Producto 4', precio: 400 },
    { id: 5, nombre: 'Producto 5', precio: 500 },
    { id: 6, nombre: 'Producto 6', precio: 600 },
    { id: 7, nombre: 'Producto 7', precio: 700 },
    { id: 8, nombre: 'Producto 8', precio: 800 },
    { id: 9, nombre: 'Producto 9', precio: 900 },
    { id: 10, nombre: 'Producto 10', precio: 1000 },
  ])

  //state para el carrito de compras
  const [carrito, agregarProducto] = useState([]);

  //obtener la fecha actual
  const fecha = new Date().toLocaleDateString()

  return (
     <> 
      <h1>Inicio de React - demo01</h1>
      <Header 
        titulo='Tienda virtual'
        numero={20}
      />
      

      {productos.map(producto => (
        <Producto
          key={producto.id}
          producto={producto}
          carrito={carrito} //pasar el state del carrito de compras
          productos={productos} //pasar el state de los productos
          agregarProducto={agregarProducto} //pasar la función para agregar el producto al carrito
         />
                
      ))}

      <Carrito
        carrito={carrito}
        />

      <Footer
      fecha={fecha}
      />
     </>
  )
}

export default App

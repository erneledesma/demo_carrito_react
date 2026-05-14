import './carrito.css'
import Producto from './Producto'
const Carrito = ({carrito}) => {
  return (
    <div className="carrito">
      <h2 className="text_carrito"> Tu Carrito de compras</h2>

      {
        carrito.map(producto => (
            <Producto
                key={producto.id}
                producto={producto}
            />
        ))
      }
    </div>
  )
}

export default Carrito

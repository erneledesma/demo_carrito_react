

const Producto = ({producto, carrito, productos, agregarProducto}) => {

  const {nombre, precio, id} = producto;

  //función para Agregar al carrito el producto
  const seleccionarProducto = id => {
    const producto = productos.filter(producto => producto.id === id)[0];
    agregarProducto([...carrito, producto]); // agregar el producto al carrito desde el state
    // ...carrito es el spread operator para agregar el producto al carrito desde el state
  }

  return (
    <div>
      <h2>desde el componente Producto</h2>
      <p>Nombre: {nombre}</p>
      <p>Precio: {precio}</p>
      <button
        type="button"
        onClick={() => seleccionarProducto(id)}
      >Agregar al carrito</button>
    </div>
  )
}

export default Producto



const Header = ({titulo, numero}) => {
 // Desestructuración de props u objetos
 
    return (
    <div>
      <h2 class="encabezado">{titulo}</h2>
      <p>Número: {numero}</p>
    </div>
  )
}

export default Header


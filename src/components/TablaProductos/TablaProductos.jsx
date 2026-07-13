import Producto from '../Producto/Producto'

function TablaProductos({ productos, onEditar, onEliminar }) {
  return (
    <section className="section-card">
      <h2 className="section-title">Tabla de Productos</h2>

      <div className="table-wrapper">
        <table className="table-products">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Editar</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <Producto
                key={producto.id}
                producto={producto}
                onEditar={onEditar}
                onEliminar={onEliminar}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default TablaProductos

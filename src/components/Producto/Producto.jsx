function Producto({ producto, onEditar, onEliminar }) {
  return (
    <tr>
      <td>{producto.id}</td>
      <td>{producto.nombre}</td>
      <td>{producto.categoria}</td>
      <td>${producto.precio.toLocaleString('es-CL')}</td>
      <td>{producto.stock}</td>
      <td>
        <div className="table-actions">
          <button type="button" className="btn btn-edit" onClick={() => onEditar(producto)}>
            Editar
          </button>
        </div>
      </td>
      <td>
        <div className="table-actions">
          <button type="button" className="btn btn-delete" onClick={() => onEliminar(producto.id)}>
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  )
}

export default Producto

function FormularioProducto({
  formData,
  errores = {},
  onChangeCampo,
  onGuardar,
  onActualizar,
  onCancelar,
  productoEditar,
}) {
  return (
    <section className="section-card">
      <h2 className="section-title">Formulario de Producto</h2>

      <form className="product-form" noValidate>
        <div className="form-grid">
          <label className="field">
            <span>Nombre</span>
            <input
              className={errores.nombre ? 'input input-error' : 'input'}
              type="text"
              placeholder="Ingrese el nombre"
              value={formData.nombre}
              onChange={(event) => onChangeCampo('nombre', event.target.value)}
            />
            <span className="form-error">{errores.nombre || ''}</span>
          </label>

          <label className="field">
            <span>Categoría</span>
            <select
              className={errores.categoria ? 'select input-error' : 'select'}
              value={formData.categoria}
              onChange={(event) => onChangeCampo('categoria', event.target.value)}
            >
              <option value="" disabled>
                Seleccione una categoría
              </option>
              <option value="Laptops">Laptops</option>
              <option value="Hardware">Hardware</option>
              <option value="Periféricos">Periféricos</option>
              <option value="Accesorios">Accesorios</option>
            </select>
            <span className="form-error">{errores.categoria || ''}</span>
          </label>

          <label className="field">
            <span>Precio</span>
            <input
              className={errores.precio ? 'input input-error' : 'input'}
              type="number"
              min="0"
              placeholder="0.00"
              value={formData.precio}
              onChange={(event) => onChangeCampo('precio', event.target.value)}
            />
            <span className="form-error">{errores.precio || ''}</span>
          </label>

          <label className="field">
            <span>Stock</span>
            <input
              className={errores.stock ? 'input input-error' : 'input'}
              type="number"
              min="0"
              placeholder="0"
              value={formData.stock}
              onChange={(event) => onChangeCampo('stock', event.target.value)}
            />
            <span className="form-error">{errores.stock || ''}</span>
          </label>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-save" onClick={onGuardar}>
            Guardar
          </button>
          <button
            type="button"
            className="btn btn-update"
            onClick={onActualizar}
            disabled={!productoEditar}
          >
            Actualizar
          </button>
          <button type="button" className="btn btn-cancel" onClick={onCancelar}>
            Cancelar
          </button>
        </div>
      </form>
    </section>
  )
}

export default FormularioProducto

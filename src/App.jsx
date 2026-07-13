import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import FormularioProducto from './components/FormularioProducto/FormularioProducto'
import TablaProductos from './components/TablaProductos/TablaProductos'
import Footer from './components/Footer/Footer'

const formularioInicial = {
  nombre: '',
  categoria: '',
  precio: '',
  stock: '',
}

const validarFormulario = (datos) => {
  const errores = {}
  const nombre = String(datos.nombre ?? '').trim()
  const categoria = String(datos.categoria ?? '').trim()
  const precio = Number(datos.precio)
  const stock = Number(datos.stock)

  if (!nombre) {
    errores.nombre = 'El nombre es obligatorio.'
  }

  if (!categoria) {
    errores.categoria = 'La categoría es obligatoria.'
  }

  if (datos.precio === '' || !Number.isFinite(precio) || precio <= 0) {
    errores.precio = 'El precio debe ser mayor que cero.'
  }

  if (datos.stock === '' || !Number.isFinite(stock) || stock < 0) {
    errores.stock = 'El stock debe ser mayor o igual a cero.'
  }

  return errores
}

function App() {
  const [productos, setProductos] = useState([])
  const [productoEditar, setProductoEditar] = useState(null)
  const [formulario, setFormulario] = useState(formularioInicial)
  const [errores, setErrores] = useState({})

  const cargarProductos = async () => {
    const respuesta = await fetch('/api/productos')

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener el listado de productos.')
    }

    const datos = await respuesta.json()
    return Array.isArray(datos.productos) ? datos.productos : []
  }

  useEffect(() => {
    let cancelado = false

    const cargarProductosIniciales = async () => {
      try {
        const productosCargados = await cargarProductos()

        if (!cancelado) {
          setProductos(productosCargados)
        }
      } catch (error) {
        if (!cancelado) {
          console.error('Error al cargar productos:', error)
          setProductos([])
        }
      }
    }

    void cargarProductosIniciales()

    return () => {
      cancelado = true
    }
  }, [])

  const manejarCambioFormulario = (campo, valor) => {
    setFormulario((actual) => ({
      ...actual,
      [campo]: valor,
    }))

    setErrores((actual) => {
      if (!actual[campo]) {
        return actual
      }

      const siguiente = { ...actual }
      delete siguiente[campo]
      return siguiente
    })
  }

  const limpiarFormulario = () => {
    setFormulario({ ...formularioInicial })
    setProductoEditar(null)
    setErrores({})
  }

  const guardarProducto = async () => {
    const validacion = validarFormulario(formulario)
    setErrores(validacion)

    if (Object.keys(validacion).length > 0) {
      return
    }

    try {
      const respuesta = await fetch('/api/productos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formulario.nombre,
          categoria: formulario.categoria,
          precio: Number(formulario.precio),
          stock: Number(formulario.stock),
        }),
      })

      if (!respuesta.ok) {
        const datos = await respuesta.json()
        throw new Error(datos.message || 'No se pudo crear el producto.')
      }

      const productosActualizados = await cargarProductos()
      setProductos(productosActualizados)
      limpiarFormulario()
    } catch (error) {
      console.error('Error al guardar producto:', error)
    }
  }

  const actualizarProducto = async () => {
    if (!productoEditar) {
      return
    }

    const validacion = validarFormulario(formulario)
    setErrores(validacion)

    if (Object.keys(validacion).length > 0) {
      return
    }

    try {
      const respuesta = await fetch(`/api/productos/${productoEditar.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formulario.nombre,
          categoria: formulario.categoria,
          precio: Number(formulario.precio),
          stock: Number(formulario.stock),
        }),
      })

      if (!respuesta.ok) {
        const datos = await respuesta.json()
        throw new Error(datos.message || 'No se pudo actualizar el producto.')
      }

      const productosActualizados = await cargarProductos()
      setProductos(productosActualizados)
      limpiarFormulario()
    } catch (error) {
      console.error('Error al actualizar producto:', error)
    }
  }

  const editarProducto = (producto) => {
    setProductoEditar(producto)
    setErrores({})
    setFormulario({
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: String(producto.precio),
      stock: String(producto.stock),
    })
  }

  const eliminarProducto = async (id) => {
    try {
      const respuesta = await fetch(`/api/productos/${id}`, {
        method: 'DELETE',
      })

      if (!respuesta.ok) {
        const datos = await respuesta.json()
        throw new Error(datos.message || 'No se pudo eliminar el producto.')
      }

      const productosActualizados = await cargarProductos()
      setProductos(productosActualizados)

      if (productoEditar?.id === id) {
        limpiarFormulario()
      }
    } catch (error) {
      console.error('Error al eliminar producto:', error)
    }
  }

  return (
    <main className="app-shell">
      <div className="app-frame">
        <Navbar />
        <FormularioProducto
          formData={formulario}
          errores={errores}
          onChangeCampo={manejarCambioFormulario}
          onGuardar={guardarProducto}
          onActualizar={actualizarProducto}
          onCancelar={limpiarFormulario}
          productoEditar={productoEditar}
        />
        <TablaProductos
          productos={productos}
          onEditar={editarProducto}
          onEliminar={eliminarProducto}
        />
        <Footer />
      </div>
    </main>
  )
}

export default App

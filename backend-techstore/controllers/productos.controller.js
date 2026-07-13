import { productos } from '../data/productos.js';

const validarProducto = (producto) => {
  const errores = {};
  const precioNumerico = Number(producto.precio);
  const stockNumerico = Number(producto.stock);

  if (typeof producto.nombre !== 'string' || producto.nombre.trim() === '') {
    errores.nombre = 'El nombre es obligatorio.';
  }

  if (typeof producto.categoria !== 'string' || producto.categoria.trim() === '') {
    errores.categoria = 'La categoría es obligatoria.';
  }

  if (!Number.isFinite(precioNumerico) || precioNumerico <= 0) {
    errores.precio = 'El precio debe ser mayor que cero.';
  }

  if (!Number.isFinite(stockNumerico) || stockNumerico < 0) {
    errores.stock = 'El stock debe ser mayor o igual a cero.';
  }

  return errores;
};

export const listarProductos = (req, res) => {
  res.status(200).json({
    message: 'Listado de productos obtenido correctamente.',
    productos,
  });
};

export const obtenerProductoPorId = (req, res) => {
  const { id } = req.params;
  const producto = productos.find((item) => item.id === Number(id));

  if (!producto) {
    return res.status(404).json({
      message: 'Producto no encontrado.',
    });
  }

  return res.status(200).json(producto);
};

export const crearProducto = (req, res) => {
  const errores = validarProducto(req.body);

  if (Object.keys(errores).length > 0) {
    return res.status(400).json({
      message: 'Datos inválidos para crear el producto.',
      errors: errores,
    });
  }

  const { nombre, categoria, precio, stock } = req.body;
  const ultimoId = productos.length > 0 ? productos[productos.length - 1].id : 0;
  const nuevoProducto = {
    id: ultimoId + 1,
    nombre: nombre.trim(),
    categoria: categoria.trim(),
    precio: Number(precio),
    stock: Number(stock),
  };

  productos.push(nuevoProducto);

  return res.status(201).json({
    message: 'Producto creado correctamente.',
    producto: nuevoProducto,
  });
};

export const actualizarProducto = (req, res) => {
  const { id } = req.params;
  const productoIndex = productos.findIndex((item) => item.id === Number(id));

  if (productoIndex === -1) {
    return res.status(404).json({
      message: 'Producto no encontrado.',
    });
  }

  const productoActualizado = {
    ...productos[productoIndex],
    ...req.body,
    id: Number(id),
  };

  const errores = validarProducto(productoActualizado);

  if (Object.keys(errores).length > 0) {
    return res.status(400).json({
      message: 'Datos inválidos para actualizar el producto.',
      errors: errores,
    });
  }

  productos[productoIndex] = {
    ...productoActualizado,
    nombre: productoActualizado.nombre.trim(),
    categoria: productoActualizado.categoria.trim(),
    precio: Number(productoActualizado.precio),
    stock: Number(productoActualizado.stock),
  };

  return res.status(200).json({
    message: 'Producto actualizado correctamente.',
    producto: productos[productoIndex],
  });
};

export const eliminarProducto = (req, res) => {
  const { id } = req.params;
  const productoIndex = productos.findIndex((item) => item.id === Number(id));

  if (productoIndex === -1) {
    return res.status(404).json({
      message: 'Producto no encontrado.',
    });
  }

  const [productoEliminado] = productos.splice(productoIndex, 1);

  return res.status(200).json({
    message: 'Producto eliminado correctamente.',
    producto: productoEliminado,
  });
};

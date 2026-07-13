import express from 'express';
import logger from './middlewares/logger.js';
import productosRoutes from './routes/productos.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.use('/api/productos', productosRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'TechStore Manager backend activo',
  });
});

app.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`);
});

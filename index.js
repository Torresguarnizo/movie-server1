const express = require('express')
const connectDB = require('./utils/db')
const movieRoutes = require('./routers/movie.routes') // Importar rutas

const app = express()
const PORT = 3000

// Conectar a MongoDB
connectDB()

// Middleware JSON
app.use(express.json())

// Usar las rutas de películas
app.use('/movies', movieRoutes)

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

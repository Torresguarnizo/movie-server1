const express = require('express')
const connectDB = require('./utils/db')
const Movie = require('./models/movie')

const app = express()
const PORT = 3000

// Conectar a MongoDB
connectDB()

// Middleware JSON
app.use(express.json())

// Endpoints

// Obtener todas las películas
app.get('/movies', async (req, res) => {
  const movies = await Movie.find()
  res.json(movies)
})

// Obtener película por _id
app.get('/movies/id/:id', async (req, res) => {
  const movie = await Movie.findById(req.params.id)
  res.json(movie)
})

// Obtener película por título
app.get('/movies/title/:title', async (req, res) => {
  const movie = await Movie.findOne({ title: req.params.title })
  res.json(movie)
})

// Obtener películas por género
app.get('/movies/genre/:genre', async (req, res) => {
  const movies = await Movie.find({ genre: req.params.genre })
  res.json(movies)
})

// Obtener películas estrenadas desde 2010
app.get('/movies/from2010', async (req, res) => {
  const movies = await Movie.find({ year: { $gte: 2010 } })
  res.json(movies)
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

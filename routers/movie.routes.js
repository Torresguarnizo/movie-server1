const express = require('express')
const router = express.Router()
const Movie = require('../models/movie')

// GET todas las películas
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find()
    res.json(movies)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET película por ID
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
    if (!movie) return res.status(404).json({ error: 'Película no encontrada' })
    res.json(movie)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET película por título
router.get('/title/:title', async (req, res) => {
  try {
    const movie = await Movie.findOne({ title: req.params.title })
    if (!movie) return res.status(404).json({ error: 'Película no encontrada' })
    res.json(movie)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET películas por género
router.get('/genre/:genre', async (req, res) => {
  try {
    const movies = await Movie.find({ genre: req.params.genre })
    res.json(movies)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET películas estrenadas a partir de 2010
router.get('/year/after/2010', async (req, res) => {
  try {
    const movies = await Movie.find({ year: { $gte: 2010 } })
    res.json(movies)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

// POST crear nueva película
router.post('/', async (req, res) => {
  try {
    const newMovie = new Movie(req.body)
    await newMovie.save()
    res.status(201).json(newMovie)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// PUT modificar película
router.put('/:id', async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!updatedMovie)
      return res.status(404).json({ error: 'Película no encontrada' })
    res.json(updatedMovie)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE eliminar película
router.delete('/:id', async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id)
    if (!deletedMovie)
      return res.status(404).json({ error: 'Película no encontrada' })
    res.json({ message: 'Película eliminada correctamente' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

const express = require('express');
const router = express.Router();
const placesController = require('../controllers/placesController.js')

// index
router.get('/', placesController.index)

// show
router.get('/:id', placesController.show)

// store
router.post('/', placesController.store)

// update
router.post('/:id', placesController.update)

// modify
router.post('/:id', placesController.modify)

// detsroy
router.delete('/:id', placesController.destroy)

module.exports = router;
const express = require('express');
const router = express.Router();
const momentsController = require('../controllers/momentsController.js')

// index
router.get('/', momentsController.index)

// show
router.get('/:id', momentsController.show)

// store
router.post('/', momentsController.store)

// update
router.post('/:id', momentsController.update)

// modify
router.post('/:id', momentsController.modify)

// detsroy
router.delete('/:id', momentsController.destroy)

module.exports = router;
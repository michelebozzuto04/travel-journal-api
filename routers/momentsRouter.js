const express = require('express');
const router = express.Router();
const momentsController = require('../controllers/momentsController.js')
const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, media, callback) {
        return callback(null, "./public/media")
    },
    filename: function (req, media, callback) {
        return callback(null, `${Date.now()}_${media.originalname}`)
    }
})

const upload = multer({ storage })

// index
router.get('/', momentsController.index)

// show
router.get('/:id', momentsController.show)

// store
router.post('/', upload.single('media'), momentsController.store)

// update
router.post('/:id', momentsController.update)

// modify
router.post('/:id', momentsController.modify)

// detsroy
router.delete('/:id', momentsController.destroy)

module.exports = router;
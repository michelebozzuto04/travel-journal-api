const express = require('express');
const app = express();
const PORT = process.env.PORT;
const MomentsRouter = require('./routers/momentsRouter.js');
const PlacesRouter = require('./routers/placesRouter.js');
const cors = require('cors');

app.use(express.json());
app.use(cors())

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send("My server");
})

app.use('/api/moments', MomentsRouter);
app.use('/api/places', PlacesRouter);

app.listen(PORT, () => {
    console.log(`Server live on http://localhost:${PORT}`);
});
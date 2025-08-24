const connection = require('../data/db_connection.js');

// index
function index(req, res) {
    const sql = 'SELECT * FROM moments';
    // eseguiamo la query!
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: true, message: err.message });
        console.log(results);
        res.json(results);
    });
}

// show
function show(req, res) {
    const id = parseInt(req.params.id);

    const sql = "SELECT * FROM moments WHERE id = ?";

    connection.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        if (results.length === 0) return res.status(404).json({ error: 'Post not found' });
        res.json(results[0]);
    })
}

// store
function store(req, res) {
    const { title, description, positive_feedback, negative_feedback, physical_effort, budget_effort, cost } = req.body;
    const media = req.file ? req.file.filename : null;

    const sql = `
        INSERT INTO moments (title, description, positive_feedback, negative_feedback, physical_effort, budget_effort, cost, media)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    connection.query(sql, [title, description, positive_feedback, negative_feedback, physical_effort, budget_effort, cost, media], (err, results) => {
        if (err) return res.status(500).json({ error: true, message: err.message });
        res.status(201).json({ id: results.insertId, media });
    });
}

// update
function update(req, res) {
    const id = parseInt(req.params.id);
    const { title, description, media, country, city, address } = req.body;

    const sql = "UPDATE moments SET title = ?, description = ?, media = ?, country = ?, city = ?, address = ? WHERE id = ?;";

    connection.query(sql, [title, description, media, country, city, address, id], (err, results) => {
        if (err) return res.status(500).json({ error: true, message: err.message })
        console.log(results);
        if (results.affectedRows === 0) {
            return res.status(404).json({
                error: true,
                message: 'Not Found'
            })
        }
        res.json({ message: "Post updated successfully" })
    })
}

// modify
function modify(req, res) {
    const id = parseInt(req.params.id);

    const moment = moments.find(moment => moment.id === id);

    if (!moment) {
        res.status(404);
        return res.json({
            error: "Not Found",
            message: "Post not found"
        })
    }

    moment.title = req.body.title;
    moment.description = req.body.description;
    moment.media = req.body.media;
    moment.country = req.body.country;
    moment.city = req.body.city;
    moment.address = req.body.address;

    console.log(posts);

    res.json(post);
}

// destroy
function destroy(req, res) {
    const id = parseInt(req.params.id);

    const sql = "DELETE FROM travel_journal.moments WHERE id = ?;";

    connection.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Failed to delete post' });
        res.sendStatus(204)
    })
}

module.exports = { index, show, store, update, modify, destroy };
const express = require('express');
const app = express();

app.use(express.json());


let movies = [];

app.post('/movies', (req, res) => {
    const { id, title, genre, rating } = req.body;
    if (!id || !title || !genre || !rating) {
        return res.status(400).json({
            success: false,
            error: "id, title, genre and rating are required!"
        });
    }

    const newMovie = { id, title, genre, rating };
    movies.push(newMovie);

    res.json({
        success: true,
        message: "Movie created successfully!",
        movie: newMovie
    });
});

app.get('/movies', (req, res) => {
    res.json(movies);
})

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

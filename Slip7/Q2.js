const express = require('express');
const app = express();

app.use(express.json());

let users = [];

app.post('/users', (req, res) => {
    const { id, name, email } = req.body;

    if (!id || !name || !email) {
        return res.status(400).json({
            error: "All fields are required (id, name, email)"
        });
    }

    users.push({ id, name, email });

    res.json({
        message: "User created successfully!",
        user: { id, name, email }
    });
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

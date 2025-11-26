const express = require('express');
const app = express();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

function validateUser(req, res, next) {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).json({
            error: "Name and Age are required!"
        });
    }

    if (age < 0) {
        return res.status(400).json({
            error: "Age must be a positive number!"
        });
    }

    next(); 
}

app.post('/register', validateUser, (req, res) => {
    res.json({
        message: "User registered successfully!",
        data: req.body
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

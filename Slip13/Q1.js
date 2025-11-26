const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


function validateUser(req, res, next) {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            error: "Both name and email are required!"
        });
    }

    if (!email.includes('@')) {
        return res.status(400).json({
            success: false,
            error: "Invalid email address!"
        });
    }

    next(); 
}

app.post('/register', validateUser, (req, res) => {
    const { name, email } = req.body;

    res.json({
        success: true,
        message: "User registered successfully!",
        data: { name, email }
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

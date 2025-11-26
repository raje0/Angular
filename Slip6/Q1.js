const express = require('express');
const app = express();
app.use(express.json());
let products = [];

app.post('/products', (req, res) => {
    const { id, name, price } = req.body;

    if (!id || !name || !price) {
        return res.status(400).json({ error: "All fields are required (id, name, price)" });
    }

    products.push({ id, name, price });

    res.json({
        message: "Product created successfully!",
        product: { id, name, price }
    });
});
app.get('/products', (req, res) => {
    res.json(products);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

const express = require('express');
const app = express();

app.use(express.json());  

let employees = [];

app.post('/employees', (req, res) => {
    const { id, name, salary } = req.body;

    if (!id || !name || !salary) {
        return res.status(400).json({ error: "id, name and salary are required" });
    }

    employees.push({ id, name, salary });

    res.json({
        message: "Employee created successfully!",
        employee: { id, name, salary }
    });
});

app.get('/employees', (req, res) => {
    res.json(employees);
});

app.put('/employees/:id', (req, res) => {
    const empId = req.params.id;
    const { name, salary } = req.body;

    const employee = employees.find(e => e.id === empId);

    if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
    }

    if (name) employee.name = name;
    if (salary) employee.salary = salary;

    res.json({
        message: "Employee updated successfully!",
        updatedEmployee: employee
    });
});


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

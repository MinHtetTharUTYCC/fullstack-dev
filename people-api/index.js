const express = require('express');
const { validateCreatePerson, validateUpdatePerson } = require('./validation');

const app = express();
const people = [];
let nextId = 1;

// Parse JSON request bodies before running/reaching their own route handlers__(req,res)=>{...}
// without this middleware, req.body will be undefined for POST and PATCH requests with JSON bodies.
app.use(express.json());

// This runs for routes containing :id, before their route handlers.
app.param('id', (req, res, next, value) => {
    const id = Number(value);
    if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(id)) {
        return res.status(400).json({ error: 'ID must be a positive integer.' });
    }
    const person = people.find((person) => person.id === id);
    if (!person) {
        return res.status(404).json({ error: 'Person not found.' });
    }
    req.person = person;
    next();
});

app.get('/api', (req, res) => {
    res.json({ message: 'Welcome to the Awesome People API!' });
});

app.get('/api/people', (req, res) => {
    res.json(people);
});

app.get('/api/people/:id', (req, res) => {
    res.json(req.person);
});

app.post('/api/people', (req, res) => {
    const error = validateCreatePerson(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const person = {
        // id: people.length === 0 ? 1 : people[people.length - 1].id + 1,
        id: nextId++,
        name: req.body.name.trim(),
        age: req.body.age,
        email: req.body.email.trim(),
    };
    people.push(person);
    res.status(201).json(person);
});

app.patch('/api/people/:id', (req, res) => {
    const error = validateUpdatePerson(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    // Change the record only after every supplied field passes validation.
    if (req.body.name !== undefined) {
        req.person.name = req.body.name.trim(); // "mht one"
    }
    if (req.body.age !== undefined) {
        req.person.age = req.body.age;
    }
    if (req.body.email !== undefined) {
        req.person.email = req.body.email.trim();
    }
    res.json(req.person);
});

app.delete('/api/people/:id', (req, res) => {
    people.splice(people.indexOf(req.person), 1); //
    res.status(204).end();
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found.' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Awesome People API is running at http://localhost:${PORT}`);
});

const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/about', (req, res) => {
    // __dirname is the absolute path of the folder containing this file.
    console.log('Current directory: ' + __dirname);
    res.sendFile(__dirname + '/about.html');
});

app.get('/contact', (req, res) => {
    res.json({
        email: 'john@example.com',
        phone: '123-456-7890',
    });
});

app.get('/movies/100', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Movie not found',
        description: 'The movie with ID 100 does not exist in our database.',
    });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
    console.log(process.platform);
});

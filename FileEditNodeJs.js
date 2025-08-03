const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 5678;

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Define a POST route for /file
app.post('/file', (req, res) => {
	// Extract data from the request body
	const fileData = req.body;
	console.log('Received file data:', fileData);

	// Here, you would typically process the file data, save it, etc.
	// For demonstration, we're just sending a response back

	res.send({ message: 'File received and processed', fileData });
});

// Start the server
app.listen(port, () => {
	console.log(`Example app listening at http://localhost:${port}`);
});
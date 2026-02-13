// Set up a simple Express.js server in JavaScript that listens on port 8000, uses JSON middleware, has a root GET route that returns a short message, and logs URL when the server starts.
import express from 'express';

const app = express();
const PORT = 8000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the Express.js server!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
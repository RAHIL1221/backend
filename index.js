require('dotenv').config();
const connectToMongo = require('./db');
const express = require('express');
const cors = require('cors');

connectToMongo();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "https://frontend-pi-two-61.vercel.app"
}));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Available Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.listen(port, () => {
    console.log(`Notebook backend listening at http://localhost:${port}`);
});

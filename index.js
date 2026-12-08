const express = require('express');
const { connectToMongoDB } = require('./connect');
const urlRoutes = require('./routes/url');

const app = express();
const PORT = process.env.PORT || 8000;

connectToMongoDB(process.env.MONGODB_URL);

app.use(express.json());
app.use("/url", urlRoutes);

app.listen(PORT, () => console.log('Server is running on port: ${PORT}'));
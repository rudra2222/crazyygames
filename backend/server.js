require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const gameRoutes = require('./routes/gameRoutes');
const userRoutes = require('./routes/userRoutes');
const blogRoutes = require('./routes/blogRoutes');

const app = express();
const port = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use('/games', gameRoutes);
app.use('/users', userRoutes);
app.use('/blogs', blogRoutes);

app.get('/', (req, res) => {
    res.send('Server is running and listening!');
});

app.listen(port, () => {
    if (process.env.NODE_ENV === 'production') {
        console.log(`🚀 Production Server is live on port ${port}`);
    } else {
        console.log(`🛠️  Development Server running at http://localhost:${port}`);
    }
});
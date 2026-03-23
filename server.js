require('dotenv').config()
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('database connected'))
  .catch((err) => console.log(err));
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
});
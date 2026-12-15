require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req,res) => res.json({message:'O!Save Inventory API is running'}));
app.use('/api/products', require('./routes/productRoutes'));
app.use((req,res) => res.status(404).json({message:'Route not found'}));
app.use((err,req,res,next) => {
  const bad = ['ValidationError','CastError'].includes(err.name) || err.status === 400;
  res.status(bad ? 400 : 500).json({message:bad ? err.message : 'Server error'});
  if (!bad) console.error(err);
});
connectDB().then(() => app.listen(process.env.PORT || 5000, '127.0.0.1', () => console.log('O!Save API running at http://localhost:'+(process.env.PORT || 5000)))).catch(err => {console.error('Database connection failed:',err.message);process.exit(1);});

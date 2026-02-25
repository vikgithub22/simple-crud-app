import express from 'express';
import router from './routes/userRoutes.js';

const app = express();

app.use(express.json()); 
app.use('/api/users', router);


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

export default app;
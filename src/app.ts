import express from 'express';
import cookieParser from 'cookie-parser';


const app = express();
app.use(express.json());
app.use(cookieParser());

app.get('/health', (req, res) => {
  res.send('Server is healthy');
  res.json({ status: 'ok' });
});

export default app;
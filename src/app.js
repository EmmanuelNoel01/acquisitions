import express from 'express';
const app = express();

app.get('/', (req, res) => {
  res.status(200).send('You have hit the Acquisitions API');
});

export default app;
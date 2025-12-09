 const express = require('express');
const app = express();
const port = 3000;

const voteRoutes = require('./routes/voteRoutes');
const requestLogger = require('./middlewares/logger');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static('public'));


app.use(requestLogger);


app.use('/api', voteRoutes);

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});
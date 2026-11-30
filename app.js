const { port, host } = require('./config');

const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');

const userRouter = require('./src/router/userRouter');

app.use(cors());
app.use(bodyParser.json({ "limit": "100mb" }));
app.use(morgan('dev'));

app.all('/{*splat}', function(req, res, next){
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});

app.get('/', async (req, res) => {
    res.json("Mongo API - NodeJS");
});

app.use("/users", userRouter);

app.use((req, res, next) => {
    res.status(404).json({
        "title": "Error 404"
    });
});

app.listen(port, () => {
    console.log(`App funcionando en ${host} en el puerto ${port}`);
});
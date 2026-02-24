const express = require('express');
const app = express();
const cors = require('cors');

// const mongoose = require('mongoose');
const mongoDB=require('./db');
 
const port=5000;
mongoDB();

app.use(cors()); 
app.get('/', (req, res) => {
    res.send('Hello World----!');
});

app.use(express.json());
app.use('/api', require('./Routes/OrderData'))
app.use('/api',require("./Routes/CreateUser")); 
app.use('/api',require("./Routes/DisplayData")); 
app.use('/api',require("./Routes/OrderData")); 



app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});
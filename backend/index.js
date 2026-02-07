const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
 require('dotenv').config();
const express= require('express');
const mongoose = require('mongoose');
const ticketRoute= require('./routes/ticketRoute');
const cookieParser= require('cookie-parser');
const app = express();

const port= process.env.PORT || 5000;

const userRoute =require('./routes/userRoute');
app.use(cookieParser());
app.use(express.json());

app.use('/api/users',userRoute);
app.use('/api/tickets',ticketRoute);


app.get('/',(req,res)=>{
    res.send("hello world")
})

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("database connected successfully");
    app.listen(port, () => {
      console.log(`App is listening on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
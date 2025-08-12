const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const routes = require('./routes/userRoutes');

dotenv.config();

const app=express();
app.use(express.json())
app.use('/api/users',routes);
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("MongoDB Connected");
    app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
    })

}).catch((error)=>{
    console.log(error);
})
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

import dotenv from 'dotenv';
dotenv.config();
import express from "express"
import mongoose from "mongoose"
import userRouters from './routes/user.route.js'

const app = express();
const mongourl = process.env.MONGOURL;

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', userRouters)

app.get("/api/health", (req,res) => {
    res.send("app is working")
})



const start = async() => {
    await mongoose.connect(mongourl)
    app.listen(9090, () => {
        console.log("server listion on port 9090")
    })
}

start();
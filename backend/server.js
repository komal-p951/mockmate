import express from "express"

const app = express();

app.get("/", (req,res) => {
    res.send("app is working")
})


const start = () => {
    app.listen(9090, () => {
        console.log("server listion on port 9090")
    })
}

start();
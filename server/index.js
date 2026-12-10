import express from "express"
import dotenv from "dotenv"
dotenv.config()


const app = express()
const PORT = process.env.PORT

app.get("/",(req,res) => {
    res.send("only hii cicd")
})
app.get("/healthy",(req,res) => {
    res.send("healthy hiii")
})

app.listen(PORT,() => {
    console.log(`server running at ${PORT}`)
})
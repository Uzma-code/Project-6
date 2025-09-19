import express from 'express';
const app = express();

app.get("/",(req,res)=>{
    res.json("Server is running")
})

app.listen(5057,()=>{
    console.log("Services are running on port 5057");
})
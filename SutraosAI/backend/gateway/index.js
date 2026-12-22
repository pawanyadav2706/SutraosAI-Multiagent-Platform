import express from "express";
import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT
const  app = express();

app.get("/", (req, res)=> {
    res.json({ message: "gateway server is running" });
});

app.listen(port, ()=> {
    console.log(`gateway server is running on port ${port}`);
});
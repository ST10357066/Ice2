import express from "express";
import dotenv from "dotenv";
import fs from "fs";
import https from "https";


const app = express();
dotenv.config();
const port = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World");
});

const sslOptions = {
    key: fs.readFileSync('cert/localhost-key.pem'),
    cert: fs.readFileSync('cert/localhost.pem'),
};

https.createServer(sslOptions, app).listen(port, () => {
    console.log(`Server is running on port ${port} , at https://localhost:${port}`);
});


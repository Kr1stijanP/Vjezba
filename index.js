import express from 'express';
import brodovi from './routes/brodovi.js'
import rentals from './routes/rentals.js'
import path from 'path';

const app = express();
app.use(express.json());
app.use("/brodovi", brodovi);
app.use("/rentals", rentals);
const PORT = 3000;

app.listen(PORT, (error) => {
    if(error){
        console.error("ERROR!!");
    }
    console.log(`Listening on port ${PORT}`);
});

app.get("/", (req, res) => {
    let test = path.join("public", "index.html");
    let aps = path.resolve(test);
    return res.status(200).sendFile(aps);
});


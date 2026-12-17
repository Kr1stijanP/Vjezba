import express from 'express';

const app = express();
app.use(express.json());
const PORT = 3000;

app.listen(PORT, (error) => {
    if(error){
        console.error("ERROR!!");
    }
    console.log(`Listening on port ${PORT}`);
});


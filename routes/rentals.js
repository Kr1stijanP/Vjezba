import express from 'express';
import { rentals } from '../data/rentals.js'
const router = express.Router();

router.post("/", (req, res) => {
    let novi_rental = req.body;
    let noviid = rentals.at(-1)["id"]+1;
})

export default router;
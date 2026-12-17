import express from 'express';
import { brodovi } from '../data/brodovi.js'
const router = express.Router();

router.get("/", (req, res)=>{

    if(brodovi == 0 || !brodovi){
        return res.status(500).json({poruka:"greška"})
    }
    return res.status(200).json(brodovi);
})

router.get("/:naziv", (req, res)=>{
    let tbrod = req.params.naziv;
    let norm = tbrod.toLowerCase();
    let nađen = brodovi.find(brod => brod.naziv.toLowerCase() == norm);

    if(nađen){
        return res.status(200).json({poruka: "Ok"});
    }
    return res.status(404).json({poruka: "Ne"})
})

router.post("/", (req,res)=>{
    let novi_brod = req.body;
    let noviid = brodovi.at(-1)["id"]+1;
    
    let nađeno = brodovi.find(brod => brod.naziv == novi_brod.naziv);

    if(nađeno){
        return res.status(400).json({poruka: "Greška"})
    }

    let novo = {
        id: noviid, 
        ... novi_brod
    };
    brodovi.push(novo);
    return res.status(200).json(brodovi);
});

export default router;
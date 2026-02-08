import { Router } from "express";
import { getallofficers, creatingofficer, updatingofficer, deleteingofficer, getoneofficer, removingoffcer, restoringofficer, trash } from "../controller/officercontroller";
import { verifytoken } from "../helper/jwt";
const router = Router();

router.get('/get', getallofficers);
router.post('/create', verifytoken, creatingofficer)
router.put('/update/:id', updatingofficer)
router.delete('/delete/:id', deleteingofficer)
router.get('/one/:id', getoneofficer)
router.put('/remove/:id' , removingoffcer)
router.put('/restore/:id', restoringofficer)
router.get('/trash', trash)

export default router
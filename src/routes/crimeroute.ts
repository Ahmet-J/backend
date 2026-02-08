import { Router } from "express";
import { getallcrimes, creatingcrime, updatingcrime, deleteingcrime, getoneocrime, removingcrime, restoringcrime, trash } from "../controller/crimecontroller";
const router = Router();

router.get('/get', getallcrimes);
router.post('/create', creatingcrime)
router.put('/update/:id', updatingcrime)
router.delete('/delete/:id', deleteingcrime)
router.get('/one/:id', getallcrimes)
router.put('/remove/:id' , removingcrime)
router.put('/restore/:id', restoringcrime)
router.get('/trash', trash)

export default router
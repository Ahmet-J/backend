import { Router } from "express";
import { getallreporting , creatingreporting , updatingreporting , deleteingreporting , getonereporting , removingreporting , restoringreporting ,trash} from "../controller/reportingcontroller";
const router = Router();

router.get('/get', getallreporting);
router.post('/create', creatingreporting)
router.put('/update/:id', updatingreporting)
router.delete('/delete/:id', deleteingreporting)
router.get('/one/:id', getonereporting)
router.put('/remove/:id' , removingreporting)
router.put('/restore/:id', restoringreporting)
router.get('/trash', trash)

export default router
import { Router } from "express";
import {getalldetention , creatingdetention, updatingprisoner, deleteingprisoner , getoneprisoner,removingprisoner , restoringprisoner, trash} from '../controller/detentioncontroller';
const router = Router();

router.get('/get',  getalldetention);
router.post('/create', creatingdetention)
router.post('/update/:id', updatingprisoner)
router.post('/delete/:id', deleteingprisoner)
router.post('/one/:id', getoneprisoner)
router.post('/remove/:id', removingprisoner)
router.post('/restore/:id', restoringprisoner)
router.post('/trash', trash)

export default router
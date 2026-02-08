import { Router } from "express";
import {getallcases , creatingcase, updatingcase, deleteingcase, getonecase, removingcase, restoringcase , trash } from '../controller/casecontroller';
const router = Router();

router.get('/get', getallcases);
router.post('/create', creatingcase);
router.put('/update/:id', updatingcase)
router.delete('/delete/:id', deleteingcase)
router.get('/one/:id', getallcases)
router.put('/remove/:id' , removingcase)
router.put('/restore/:id', removingcase)
router.get('/trash', trash)

export default router
import { Router } from "express";
import { allgetdepartment, creatingdepartment, updatingdepartment , deleteingdepartment, getonedepartment, removingdepartment, restoringdepartment, trash } from "../controller/departmentcontroller";
import { verifytoken } from "../helper/jwt";
const router = Router();
  
router.get('/get', allgetdepartment);
router.post('/create', verifytoken,creatingdepartment);
router.put('/update/:id', updatingdepartment)
router.delete('/delete/:id', deleteingdepartment)
router.get('/one/:id', getonedepartment)
router.put('/remove/:id', removingdepartment)
router.put('/restore/:id', restoringdepartment)
router.get('/trash', trash)
export default router
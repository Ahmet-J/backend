import { Router } from 'express'
import { getallusers, creatinguser, loginUser} from '../controller/usercontroller';
import { verifytoken } from '../helper/jwt';
const router = Router();

router.get('/get',  getallusers)
router.post('/create' , creatinguser)
router.post('/login', loginUser)
// router.put('/update/:id', updatinguser)
// router.delete('/delete/:id', deletinguser)
// router.get('/one/:id', getoneuser)
// router.post('/login', loginuser)




export default router
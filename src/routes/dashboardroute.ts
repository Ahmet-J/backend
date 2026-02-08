import { Router } from "express";
import { 
    superAdminDashboard, 
    adminDashboard, 
    officerDashboard, 
    getDashboard 
} from "../controller/dashboardcontroller";
import { verifytoken } from "../helper/jwt";
import { requireSuperAdmin, requireAdmin, requireOfficer } from "../middleware/authorization";

const router = Router();

// Unified dashboard endpoint (auto-detects role)
router.get('/', verifytoken, getDashboard);

// Role-specific endpoints
router.get('/super-admin', verifytoken, requireSuperAdmin, superAdminDashboard);
router.get('/admin', verifytoken, requireAdmin, adminDashboard);
router.get('/officer', verifytoken, requireOfficer, officerDashboard);

export default router;
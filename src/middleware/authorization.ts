import { Response , NextFunction } from "express";
import { customUserRequest } from "../helper/jwt";

export const authorize = (roles : string[])=> {
    return (req: customUserRequest, res: Response, next: NextFunction)=> {
        if(!req.users) {
            return res.status(400).json({message : "Unauthorized"})
        }

        if(roles.includes(req.users.role)){
            next();
        } else{
            return res.status(400).json({message : `Access rejected. it is required roles: ${roles.join(', ')}`})
 
        }
    }
}


// Special middleware for role-based access
export const requireSuperAdmin = authorize(['SUPER_ADMIN']);
export const requireAdmin = authorize(['ADMIN', 'SUPER_ADMIN']);
export const requireOfficer = authorize(['OFFICER', 'ADMIN', 'SUPER_ADMIN']);
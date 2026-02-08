import { NextFunction, Request , Response } from "express";
import jwt from 'jsonwebtoken'


interface userdata {
    id : number,
    name : string,
    email : string,
    password : string,
    role : string
   
}

export const generatetoken = (users : userdata)=> {
    const payload = users
    return jwt.sign(payload , "asdf_ghjkl123456", {
        expiresIn : '5d'
    })
}

export interface customUserRequest extends Request {
    users? : userdata
}

export const verifytoken = (req: customUserRequest, res: Response, next: NextFunction) => {
   try {
    const token = req.headers.authorization?.startsWith('Bearer') && req.headers.authorization?.split (' ')[1];

    if(!token){
        return res.json({message : "You can't Login."})
    }

    const decode : userdata | any = jwt.verify(token, "asdf_ghjkl123456");
    req.users = {...decode};
    next();
   } catch (error) {
    console.log(error);
    return res.json({message : "I don't know this Token."})
    
   }
}
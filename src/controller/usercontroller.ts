import { PrismaClient, ROLE } from "@prisma/client";
import { Request , Response } from "express";
import { generatetoken } from "../helper/jwt";
import bcrypt, { compareSync } from 'bcrypt'

const prisma = new PrismaClient();

// Get all users
export const getallusers = async (req: Request , res: Response)=> {
    try {
        const all = await prisma.user.findMany();
        if(!all){
            return res.status(400).json({message: "There is no user"})
        }
        res.status(200).json({message: " all users displayed successfully", data : all})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

//  create user
export const creatinguser = async(req: Request , res: Response)=> {
    try {
        const {name , email , password} = req.body
        if(!name || !email || !password){
            return res.status(400).json({message : " some crediential is missing"})
        }


        const checkuser = await prisma.user.findFirst({
            where : {
              name,
              email
            }
        })
        if(checkuser){
            return res.status(400).json({message : "This user is registered already"})
        }
        const hashedPassword = bcrypt.hashSync(password , 10)
        const newuser = await prisma.user.create({
            data : {
                name,
                email,
                password : hashedPassword,
                role : email === "axmed10@gmail.com" ? `SUPER_ADMIN` : `OFFICER`
            }
        })
        res.status(200).json({message : "new user is registered successfully", data : newuser})
    } catch (error) {
        res.status(200).json({message : "internal server error"})
    }
}




// Login User
export const loginUser = async ( req : Request , res : Response) => {
    try {
        const { email , password} = req.body
        if(!email || !password) {
            res.status(400).json({
                message : ' Provide Valid Login Credentials'
            })
            return 
        }

        const check = await prisma.user.findFirst({
            where : {
                email
            },
            select : {
                id : true,
                name : true,
                email : true,
                password : true,
                role : true
               
                
            }
        })
        if(!check){
            res.status(400).json({
                message : ' This email is not found'
            })
            return
        }

        const checkPassword = compareSync(password , check.password)
        if(!checkPassword){
            res.status(400).json({
                message : 'Invalid Password'
            })
            return 
        }

        const result = generatetoken({
            id: check.id,
            name: check.name,
            email: check.email,
            password: check.password,
            role: check.role
            
        })

        res.status(201).json({
            message : ' User Logged Successfully',
            token : result
        })
    } catch (error) {
        res.status(500).json({
            message : 'Internal Server error '
        })
    }
}

import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";
import { customUserRequest } from "../helper/jwt";

const prisma = new PrismaClient();


// get all officers
export const getallofficers = async (req: customUserRequest , res: Response)=> {
    try {
        const all = await prisma.officer.findMany({
            where : {
                is_deleted : false
            }
        }
        );
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no officers here"})
        }
        res.status(200).json({message : "All officers displayed successfully" , result: all})
    } catch (error) {
        res.status(500).json({message : "intyernal server error"})
    }
}

// create officer
export const creatingofficer = async (req: customUserRequest , res: Response)=> {
    if(req.users?.role === "OFFICER"){
        return res.status(400).json({message : "You can not create OFFICER only ADMINS can!"})
    }
    try {
        const {full_name, email , password, address, rank, department_id,  station_id , badgeNumber   ,   isActive } = req.body;
        if(!full_name || !email || !password || !address ||  !rank || !department_id || ! station_id || !badgeNumber || !isActive ){
            return res.status(400).json({message : " You provide invalid officer crendentials"})
        }
           console.log("Officer Create Body:", req.body);
        const checkofficer = await prisma.officer.findFirst({
            where : {
                email
            }
        })
        if(checkofficer){
            return res.status(400).json({message : "This officer is already registered "})
        }

        const newofficer = await prisma.officer.create({
            data : {
                full_name,
                email,
                password,
                address,
                rank,
                department_id,
                station_id,
                 badgeNumber   ,   
                 isActive 
            }
        })
        res.status(200).json({message : "new Officer is registered successsfully", data: newofficer})
    } catch (error) {
  
    res.status(500).json({message : "internal server error........"})
    }
}

// updating OFFICER
export const updatingofficer = async (req: Request , res: Response) => {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please provide valid OFFICER ID to update it"})
        }
       
        const {full_name, email , password, address, rank, department_id,  station_id ,  badgeNumber   ,   isActive } = req.body;
        if(!full_name || !email || !password || !address ||  !rank || !department_id || ! station_id || !badgeNumber || !isActive ){
            return res.status(400).json({message : "Please provide valid OFFICER crendentials"})
        }

        const check = await prisma.officer.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : "This OFFICER is not found"})
        }

        const updateofficer = await prisma.officer.update({
            where : {
                id : +id
            },
            data : {
                full_name,
                email,
                password,
                address,
                rank,
                department_id,
                station_id,
                badgeNumber   ,   
                isActive 
            }
        })
        res.status(200).json({message : "OFFICER is updated successfully", data : updateofficer})
    } catch (error) {
        console.log("Officer Create Error:", error);
        res.status(500).json({message : "internal server error..."})
    }
}

// deleteing officer

export const deleteingofficer = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : " please provide valid officer id"})
        }

        const check =await prisma.officer.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : " this OFFICER is not found"})
        }

        const deleteing = await prisma.officer.delete({
            where : {
                id : +id
            }
        })
        res.status(200).json({messsage : "OFFICER is deleted successfully", deleteing})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}
// get one officer id params
export const getoneofficer = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "Please provide valid OFFICER ID"})
        }

        const check = await prisma.officer.findFirst({
            where : {
                id : +id
            }
        })

        if(!check){
             return res.status(400).json({message : "This OFFICER is not found"})
        }

        res.status(200).json({message : "One OFFICER is displayed successfully"})

       
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}


// removing officer
export const removingoffcer = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        const check = await prisma.officer.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === true){
            return res.status(400).json({message : "THis OFFICER is removed successfully"})
        }

        if(!check){
            return res.status(400).json({message : "This OFFICER is not found"})
        }


        const officerremoving = await prisma.officer.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : true
            }
        })

        res.status(200).json({message : "OFFICER is removing successfully", data : officerremoving})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}


// restoring officer
export const restoringofficer = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        const check = await prisma.officer.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message : "This OFFICER is already restored"})
        }

        if(!check){
            return res.status(400).json({message : "this OFFICER is not found"})
        }

        const officerrestoring = await prisma.officer.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : false
            }
        })
        res.status(200).json({message : "OFFICER is restoring successfully", data : officerrestoring})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.officer.findMany({
            where : {
               is_deleted : true
            }

        })
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no trash OFFICER at this moment"})
        }
        res.status(200).json({message : "All trash OFFICER is displayed successfully", result: all})
    } catch (error) {
        res.status(500).json({message : " internal server error"})
    }
}


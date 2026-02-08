import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

// get all case
export const getallcases = async (req: Request , res : Response)=> {
    try {
        const all = await prisma.case.findMany({
            where : {
                is_deleted : false
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no CASE here"})
        }
        res.status(200).json({message : "All CASES is displayed successfully", data: all})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// create case
export const creatingcase = async(req: Request , res: Response)=> {
    try {
        const {full_name ,case_number, title, description, crime_type, age, status, reporter_type, opened_at, eyewitness, officer_id , address ,closed_at  ,evidence  ,gender ,location  ,notes ,phone } = req.body;
        if(!full_name || !case_number || !title || !description || !crime_type || !age || !status || !reporter_type || !opened_at || !eyewitness || !officer_id  || !address || !closed_at || !evidence || !gender || !location || !notes ||!phone ){
            return res.status(400).json({message : "Please provide valid crendentials"})
        }

        const checkcase = await prisma.case.findFirst({
            where : {
                case_number
            }
        })
        if(checkcase){
            return res.status(400).json({message : "This case_number is already registered"})
        }

        const newcasse = await prisma.case.create({
            data : {
                full_name,
                case_number, 
                title, 
                description, 
                crime_type, 
                age, 
                status, 
                reporter_type, 
                opened_at,
                eyewitness,
                officer_id ,
                address ,closed_at  ,evidence  ,gender ,location  ,notes ,phone 
            }
        })
        res.status(200).json({message : "new case is registered successfully", data: newcasse})
    } catch (error) {
         console.error(error);
        res.status(500).json({message : "internal server error", error})
    }
}

// updating case
export const updatingcase = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "Please provide valid case id"})
        }

        const {case_number, title, description, crime_type, age, status, reporter_type, opened_at, eyewitness, officer_id, address ,closed_at  ,evidence  ,gender ,location  ,notes ,phone  } = req.body
        if(!case_number || !title || !description || !crime_type || !age || !status || !reporter_type || !opened_at || !eyewitness || !officer_id || !address || !closed_at || !evidence || !gender || !location || !notes || !phone) {
            return res.status(400).json({message : "Please provide valid case crendentials"})
        }

        const chechcase = await prisma.case.findFirst({
            where: {
                id : +id
            }
        })
        if(!chechcase){
            return res.status(400).json({message : "this case is not found"})
        }

        const updatecase = await prisma.case.update({
            where : {
                id : +id
            },
            data : {
                case_number, title, description, crime_type, age, status, reporter_type, opened_at, eyewitness, officer_id , address ,closed_at  ,evidence  ,gender ,location  ,notes ,phone 
            }
        }) 
        res.status(200).json({message : "this case is updated successfully", data : updatecase})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// deleting case
export const deleteingcase = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : " please provide valid case id"})
        }

        const check = await prisma.case.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : "this case id is not found"})
        }

        const deleteingcase = await prisma.case.delete({
            where : {
                id : +id
            }
        })
        res.status(200).json({message : "This case is deleted successfully"})
    } catch (error) {
        res.status(500).json({message : "internal server erorr"})
    }
}

// get one officer id params
export const getonecase = async (req: Request , res: Response)=> {
    try {
        const {id}=req.params
        if(!id){
            return res.status(400).json({message : "Please enter valid case id"})
        }

        const checkcase = await prisma.case.findFirst({
            where : {
                id : +id
            }
        })

        if(!checkcase){
            return res.status(400).json({message : "This case id is not found"})
        }

        res.status(200).json({message : "One case is displayed successfully"})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// removing case
export const removingcase = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        const check = await prisma.case.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === true){
            return res.status(400).json({message : "THis case is removed successfully"})
        }

        if(!check){
            return res.status(400).json({message : "This case is not found"})
        }


        const caseremoving = await prisma.case.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : true
            }
        })

        res.status(200).json({message : "case is removing successfully", data : caseremoving})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}


// restoring case
export const restoringcase = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        const check = await prisma.case.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message : "This case is already restored"})
        }

        if(!check){
            return res.status(400).json({message : "this case is not found"})
        }

        const caserestoring = await prisma.case.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : false
            }
        })
        res.status(200).json({message : "case is restoring successfully", data :caserestoring })
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.case.findMany({
            where : {
               is_deleted : true
            }

        })
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no trash cases at this moment"})
        }
        res.status(200).json({message : "All trash cases is displayed successfully", result: all})
    } catch (error) {
        res.status(500).json({message : " internal server error"})
    }
}


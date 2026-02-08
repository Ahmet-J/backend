import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

// get all reporting
export const getallreporting = async (req: Request , res : Response)=> {
    try {
        const all = await prisma.report.findMany({
            where : {
                is_deleted : false
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no reporting here"})
        }
        res.status(200).json({message : "All reporting is displayed successfully", data: all})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// create reporting
export const creatingreporting = async(req: Request , res: Response)=> {
    try {
        const {full_name, title , details ,   case_id, report_number, report_type, reporter_type}  = req.body;
        if( !full_name || !title || !details || case_id || !report_number || !report_type || !reporter_type ){
            return res.status(400).json({message : "Please provide valid crendentials"})
        }

        const checkcase = await prisma.report.findFirst({
            where : {
                full_name 
            }
        })
        if(checkcase){
            return res.status(400).json({message : "This case_number is already registered"})
        }

        const newcasse = await prisma.report.create({
            data : {
               full_name,  title , details,  case_id , report_number, report_type, reporter_type
            }
        })
        res.status(200).json({message : "new case is registered successfully", data: newcasse})
    } catch (error) {
         console.error(error);
        res.status(500).json({message : "internal server error", error})
    }
}

// updating reporting
export const updatingreporting = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "Please provide valid case id"})
        }

        const {full_name, title , details ,   case_id  , report_number, report_type, reporter_type} = req.body
        if(!full_name || !title || !details || !case_id || !report_number || !report_type || !reporter_type)  {
            return res.status(400).json({message : "Please provide valid case crendentials"})
        }

        const chechcase = await prisma.report.findFirst({
            where: {
                id : +id
            }
        })
        if(!chechcase){
            return res.status(400).json({message : "this case is not found"})
        }

        const updatecase = await prisma.report.update({
            where : {
                id : +id
            },
            data : {
                 full_name, title , details ,   case_id , report_number, report_type, reporter_type
            }
        }) 
        res.status(200).json({message : "this case is updated successfully", data : updatecase})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// deleting reporting
export const deleteingreporting = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : " please provide valid case id"})
        }

        const check = await prisma.report.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : "this case id is not found"})
        }

        const deleteingcase = await prisma.report.delete({
            where : {
                id : +id
            }
        })
        res.status(200).json({message : "This case is deleted successfully", data : deleteingcase})
    } catch (error) {
        res.status(500).json({message : "internal server erorr"})
    }
}

// get one reporting id params
export const getonereporting = async (req: Request , res: Response)=> {
    try {
        const {id}=req.params
        if(!id){
            return res.status(400).json({message : "Please enter valid case id"})
        }

        const checkcase = await prisma.report.findFirst({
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

// removing reporting
export const removingreporting = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        const check = await prisma.report.findFirst({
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


        const caseremoving = await prisma.report.update({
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


// restoring reporting
export const restoringreporting = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        const check = await prisma.report.findFirst({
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

        const caserestoring = await prisma.report.update({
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
        const all = await prisma.report.findMany({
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


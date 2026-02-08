import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";
const prisma = new PrismaClient();

// get all detentions
export const getalldetention = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.detention.findMany({
            where : {
                is_deleted : false
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no detention person"})
        }
        res.status(200).json({message : "All detentions displayed successfully"})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// create prisoner
export const creatingdetention =  async (req: Request , res : Response)=> {
    try {
        const { detention_number, full_name ,  mothers_name ,arrested_day ,release_day ,detention_reason ,detention_location, description, age, gender, address, cell_number , medical_condition ,  lawyer_name,  lawyer_contact  ,case_id} = req.body;
        if(!detention_number || !full_name || !mothers_name || ! arrested_day || !release_day || !detention_location || !detention_reason || !description || !age || !case_id || !gender || !address || !cell_number || !medical_condition || !lawyer_contact || !lawyer_name)  {
            return res.status(400).json({message : "Please provide valid detention  crendentials"})
        }

        const checkdetention = await prisma.detention.findFirst({
            where : {
            
               full_name : full_name,
               mothers_name: mothers_name
            }
        })

        if(checkdetention){
            return res.status(400).json({message : "THis prisoner is already registered"})
        }

        const newdetention = await prisma.detention.create({
            data : {
                full_name ,  mothers_name ,arrested_day ,release_day ,detention_reason ,detention_location, description ,case_id, age , detention_number , lawyer_contact, lawyer_name, medical_condition, address, gender

            }
        })
        res.status(200).json({message : "new prisoner is registered successfully", data : newdetention})
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "internal server error", error})
    }
}

//  updating prisoner
export const updatingprisoner = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "please provide valid id"})
        }

        const {full_name ,  mothers_name ,arrested_day ,release_day ,detention_reason ,detention_location, description ,case_id, age , detention_number , lawyer_contact, lawyer_name, medical_condition, address, gender}= req.body
        if(!full_name || !mothers_name || ! arrested_day || !release_day || !detention_location || !detention_reason || !description || !case_id || !detention_number || !age || !lawyer_contact || !lawyer_name || !medical_condition || !address || !gender) {
            return res.status(400).json({message : "please provide valid detention crendentials"})
        }

        const checkdetention = await prisma.detention.findFirst({
            where : {
                id : +id
            }
        })
        if(!checkdetention){
            return res.status(400).json({message : "This detention id is not found!"})
        }

        const updatedetention = await prisma.detention.update({
            where : {
                id : +id
            },
            data : {
                full_name ,  mothers_name ,arrested_day ,release_day ,detention_reason ,detention_location, description ,case_id
            }
        })
        res.status(200).json({message : "This prisoner is updated successfully", data : updatedetention})
        } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// deleting prisoner
export const deleteingprisoner = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message:"pLease provide valid prisoner ID"})
        }
        const check = await prisma.detention.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : "This prisoner ID is not found"})
        }
        const deleteingprisoner = await prisma.detention.delete({
            where : {
                id : +id
            }
        })
        res.status(200).json({message : "This prisoner is deleted successfully", data : deleteingprisoner})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// get one prisoner
export const getoneprisoner = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "Please provide valid prisoner ID"})
        }

        const check = await prisma.detention.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : "This prisoner is not found"})
        }
        res.status(200).json({message : "all prisoners is displayed successfullly"})
    } catch (error) {
        res.status(500).json({message : "internals erver error"})
    }
}


// removing prisoner
export const removingprisoner = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        const check = await prisma.detention.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === true){
            return res.status(400).json({message : "THis prisoner is removed successfully"})
        }

        if(!check){
            return res.status(400).json({message : "This prisoner is not found"})
        }


        const priosnerremoving = await prisma.detention.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : true
            }
        })

        res.status(200).json({message : "prisoner is removing successfully", data : priosnerremoving})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}


// restoring prisoner
export const restoringprisoner = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        const check = await prisma.detention.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message : "This prisoner is already restored"})
        }

        if(!check){
            return res.status(400).json({message : "this prisoner is not found"})
        }

        const prisonerrestoring = await prisma.detention.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : false
            }
        })
        res.status(200).json({message : "prisoner is restoring successfully", data : prisonerrestoring})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.detention.findMany({
            where : {
               is_deleted : true
            }

        })
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no trash prisoner at this moment"})
        }
        res.status(200).json({message : "All trash prisoner is displayed successfully", result: all})
    } catch (error) {
        res.status(500).json({message : " internal server error"})
    }
}

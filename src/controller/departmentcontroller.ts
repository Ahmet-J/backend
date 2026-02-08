import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";
const prisma = new PrismaClient();


// get all departments
export const allgetdepartment = async (req: Request , res : Response)=> {
    try {
        const all = await prisma.department.findMany({
            where : {
                is_deleted : false
            }
        })
        if(!all || all.length === 0){
            return res.status(400).json({message : ""})
        }
        res.status(200).json({message : "All departments displayed successfully", data : all})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// create department
export const creatingdepartment = async(req: Request , res: Response)=> {
    try {
        const {name , location}= req.body
        if(!name || !location){
            return res.status(400).json({message : "Please provide valid crendentials"})
        }

        const checkdepartment = await prisma.department.findFirst({
            where : {
                name, location
            }
        })
        if(checkdepartment){
            return res.status(400).json({message : "This department is already registered successfully"})
        }

        const newdepartment = await prisma.department.create({
            data : {
                name,
                location
            }
        })
        res.status(200).json({message : "New department  registered successfully", data : newdepartment})
    } catch (error) {
        res.status(500).json({message :"internal server error"})
    }
}

// updating department
export const updatingdepartment = async (req: Request , res: Response) => {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please provide valid department ID to update it"})
        }
       
        const {name , location } = req.body;
        if(!name || !location ){
            return res.status(400).json({message : "Please provide valid department crendentials"})
        }

        const check = await prisma.department.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : "This department is not found"})
        }

        const updatingdeparement = await prisma.department.update({
            where : {
                id : +id
            },
            data : {
                name, location
            }
        })
        res.status(200).json({message : "department is updated successfully", data : updatingdeparement})
    } catch (error) {
        console.log("Officer Create Error:", error);
        res.status(500).json({message : "internal server error..."})
    }
}


// deleteing officer

export const deleteingdepartment = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : " please provide valid department id"})
        }

        const check =await prisma.department.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : " this department is not found"})
        }

        const deleteing = await prisma.department.delete({
            where : {
                id : +id
            }
        })
        res.status(200).json({messsage : "department is deleted successfully", deleteing})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// get one officer id params
export const getonedepartment = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "Please provide valid department ID"})
        }

        const check = await prisma.department.findFirst({
            where : {
                id : +id
            }
        })

        if(!check){
             return res.status(400).json({message : "This department is not found"})
        }

        res.status(200).json({message : "One department is displayed successfully"})

       
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}



// removing officer
export const removingdepartment = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        const check = await prisma.department.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === true){
            return res.status(400).json({message : "THis department is removed successfully"})
        }

        if(!check){
            return res.status(400).json({message : "This deparment is not found"})
        }


        const departmentremoving = await prisma.department.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : true
            }
        })

        res.status(200).json({message : "deparment is removing successfully", data : departmentremoving})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}


// restoring officer
export const restoringdepartment = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        const check = await prisma.department.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message : "This department is already restored"})
        }

        if(!check){
            return res.status(400).json({message : "this department is not found"})
        }

        const departmentrestoring = await prisma.department.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : false
            }
        })
        res.status(200).json({message : "department is restoring successfully", data : departmentrestoring})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.department.findMany({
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

import { PrismaClient } from "@prisma/client";
import { Request , Response } from "express";

const prisma = new PrismaClient();


// get all crimes
export const getallcrimes = async(req: Request , res: Response) => {
    try {
        const all = await prisma.crime.findMany({
            where : {
                is_deleted : false
            }
        })
        if(!all || all.length === 0){
              return res.status(400).json({message : "There is no crime here"})
        }
        res.status(200).json({message : "All crimes displayed successfully"})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}



// create officer
export const creatingcrime = async (req: Request , res: Response)=> {
   
    try {
        const { full_name, crime_type ,  description ,  crime_date , reported_at , age, case_id , officer_id ,gender } = req.body;
        if(!full_name || !crime_type || ! description || !crime_date || !reported_at ||!case_id  || !officer_id || !age ||!gender ){
            return res.status(400).json({message : " You provide invalid crime crendentials"})
        }
         
        const checkcrime = await prisma.crime.findFirst({
            where : {
               crime_type : crime_type
            }
        })
        if(checkcrime){
            return res.status(400).json({message : "This crime is already registered "})
        }

        const newcrime= await prisma.crime.create({
            data : {
              full_name, crime_type ,  description ,  crime_date , reported_at  , case_id  , officer_id,   gender , age
            }
        })
        res.status(200).json({message : "new crime is registered successsfully", data: newcrime})
    } catch (error) {
  
    res.status(500).json({message : "internal server error........"})
    }
}

// updating crime
export const updatingcrime = async (req: Request , res: Response) => {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Please provide valid crime ID to update it"})
        }
       
        const {full_name, crime_type ,  description ,  crime_date , reported_at  , case_id ,  officer_id,gender, age  } = req.body;
        if(!full_name || !crime_type || ! description || !crime_date || !reported_at ||!case_id || !officer_id || !age || !gender){
            return res.status(400).json({message : "Please provide valid crime crendentials"})
        }

        const check = await prisma.crime.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : "This crimeis not found"})
        }

        const updatingcrime = await prisma.crime.update({
            where : {
                id : +id
            },
            data : {
             full_name,   crime_type ,  description ,  crime_date , reported_at  , case_id , officer_id ,age , gender
            }
        })
        res.status(200).json({message : "crime is updated successfully", data : updatingcrime})
    } catch (error) {
        console.log("Officer Create Error:", error);
        res.status(500).json({message : "internal server error..."})
    }
}


// deleteing crime

export const deleteingcrime = async(req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : " please provide valid crime id"})
        }

        const check =await prisma.crime.findFirst({
            where : {
                id : +id
            }
        })
        if(!check){
            return res.status(400).json({message : " this crime is not found"})
        }

        const deleteingcrime = await prisma.crime.delete({
            where : {
                id : +id
            }
        })
        res.status(200).json({messsage : "crime is deleted successfully", deleteingcrime})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// get one crime id params
export const getoneocrime = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : "Please provide valid crime ID"})
        }

        const check = await prisma.crime.findFirst({
            where : {
                id : +id
            }
        })

        if(!check){
             return res.status(400).json({message : "This crime is not found"})
        }

        res.status(200).json({message : "One crime is displayed successfully"})

       
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}


// removing crime
export const removingcrime = async (req: Request , res: Response)=> {
    try {
        const {id} = req.params
        const check = await prisma.crime.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === true){
            return res.status(400).json({message : "THis crime is removed successfully"})
        }

        if(!check){
            return res.status(400).json({message : "This crime is not found"})
        }


        const crimeremoving = await prisma.crime.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : true
            }
        })

        res.status(200).json({message : "crime is removing successfully", data : crimeremoving})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}


// restoring crime
export const restoringcrime = async (req: Request , res: Response)=> {
    try {
        const {id}= req.params
        const check = await prisma.crime.findFirst({
            where : {
                id : +id!
            }
        })
        if(check?.is_deleted === false){
            return res.status(400).json({message : "This crime is already restored"})
        }

        if(!check){
            return res.status(400).json({message : "this crime is not found"})
        }

        const restorerestoring = await prisma.crime.update({
            where : {
                id : +id!
            },
            data : {
                is_deleted : false
            }
        })
        res.status(200).json({message : "crime is restoring successfully", data : restorerestoring})
    } catch (error) {
        res.status(500).json({message : "internal server error"})
    }
}

// trash
export const trash = async(req: Request , res: Response)=> {
    try {
        const all = await prisma.crime.findMany({
            where : {
               is_deleted : true
            }

        })
        if(!all || all.length === 0){
            return res.status(400).json({message : "There is no trash crime at this moment"})
        }
        res.status(200).json({message : "All trash crime is displayed successfully", result: all})
    } catch (error) {
        res.status(500).json({message : " internal server error"})
    }
}
import {AnyZodObject, Schema} from "zod";
import { Request, Response, NextFunction } from "express";
const validate =(schema: AnyZodObject) =>(req: Request,res :Response,next: NextFunction)=>{
    try{
    req.body=schema.parse(req.body);
    next();
    }catch(error){
            next(error);//globle handle takes care 
    }
}
export default validate;
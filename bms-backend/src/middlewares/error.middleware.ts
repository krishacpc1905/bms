import { Request,Response,NextFunction } from "express";
import { ZodError } from "zod";

export const globalErrorHandler=(err: unknown, req: Request, res: Response, next: NextFunction)=>{
    //default Response
    let StatusCode=500;
    let message="something went wrong";
    let error:{
        field?: string;
        message?: string;
    }[]=[];
    //zod error handling
    if(err instanceof ZodError){
        StatusCode=400;
        message="Validation error";
        error=err.issues.map((e)=>({
            field: e.path.join("."),
            message: e.message
        }));
    }else if(err instanceof Error){
        message= err.message;

    }

    res.status(StatusCode).json({
        success:false,
        message,
        errors: error
    })




};
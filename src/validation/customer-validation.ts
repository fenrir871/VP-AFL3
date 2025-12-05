import {z,ZodType} from "zod";

export class Customervalidation{
    static readonly CREATE: ZodType = z.object({    

        name: z.string().min(3,{message:"Name must be filled"}).max(100),
        phoneNumber: z.string().min(10,{message:"Phone number must be filled"}).max(100),


            });


            static readonly UPDATE: ZodType = z.object({
                name: z.string().min(1).max(100).optional(),
                phoneNumber: z.string().min(1).max(20).optional(),
            });





    }
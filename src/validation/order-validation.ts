import {custom, z, ZodType} from "zod";

export class Ordervalidation{
    static readonly CREATE: ZodType = z.object({

        customerId: z.number().positive({ message: "Customer ID must be a positive number" }),
        restaurantId: z.number().positive({ message: "Restaurant ID must be a positive number" }),
        totalAmount: z.number().min(1, { message: "Total amount must be at least 1" }),


        }); 

    }

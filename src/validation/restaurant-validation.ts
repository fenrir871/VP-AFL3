import {z,ZodType} from "zod";
import { de } from "zod/v4/locales";

export class Customervalidation{
    static readonly CREATE: ZodType = z.object({
        name: z.string().min(1,{message:"Name must be filled"}).max(200),
        description: z.string().min(1).max(500).optional(),
        isOpen: z.boolean().optional(),


    });

    static readonly UPDATE: ZodType = z.object({
        name: z.string().min(1).max(200).optional(),
        description: z.string().min(1).max(500).optional(),
        isOpen: z.boolean().optional(),

    });

}


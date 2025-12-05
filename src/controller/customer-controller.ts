import { Request, Response, NextFunction } from "express";
import { CustomerRequest, CustomerUpdateRequest } from "../models/customer-model";
import { CustomerService } from "../service/customer-service";

export class CustomerController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request: CustomerRequest = req.body as CustomerRequest;
            
            const response = await CustomerService.create(request);
            res.status(200).json({ data: response });
        } catch (error) {
            next(error);
        }
    }

    static async getCustomerlist(req: Request, res: Response, next: NextFunction) {
        try {
            const response = await CustomerService.list();
            res.status(200).json({ data: response });
        } catch (error) {
            next(error);
        }
    }

    static async get(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const response = await CustomerService.get(id);
            res.status(200).json({ data: response });
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const request: CustomerUpdateRequest = req.body as CustomerUpdateRequest;
            const response = await CustomerService.update(id, request);
            res.status(200).json({ data: response });
        } catch (error) {
            next(error);
        }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const response = await CustomerService.delete(id);
            res.status(200).json({ data: response });
        } catch (error) {
            next(error);
        }
    }
}
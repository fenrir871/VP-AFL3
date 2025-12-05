import { prismaClient } from "../utils/database-utils";
import { ResponseError } from "../error/response-error";

import {
    CustomerRequest,
    CustomerUpdateRequest,
    CustomerResponse,
    toCustomerResponse,
} from "../models/customer-model";

import { Customervalidation } from "../validation/customer-validation";
import { Validation } from "../validation/validation";

export class CustomerService {
    static async create(request: CustomerRequest): Promise<CustomerResponse> {
        const validated = Validation.validate(Customervalidation.CREATE, request);

        const exists = await prismaClient.customer.count({
            where: { phone: validated.phoneNumber as unknown as string },
        });
        if (exists > 0) {
            throw new ResponseError(400, "Phone number already exists!");
        }

        const customer = await prismaClient.customer.create({
            data: {
                name: validated.name as unknown as string,
                phone: validated.phoneNumber as unknown as string,
            },
        });

        return toCustomerResponse(customer);
    }

    static async list(): Promise<CustomerResponse[]> {
        const customers = await prismaClient.customer.findMany({
            orderBy: { id: "desc" },
        });
        return customers.map(toCustomerResponse);
    }

    static async get(id: number): Promise<CustomerResponse> {
        const customer = await prismaClient.customer.findUnique({ where: { id } });
        if (!customer) {
            throw new ResponseError(404, "Customer not found!");
        }
        return toCustomerResponse(customer);
    }

    static async update(
        id: number,
        request: CustomerUpdateRequest
    ): Promise<CustomerResponse> {
        // Add a check for empty request body
        if (!request || Object.keys(request).length === 0) {
            throw new ResponseError(400, "Request body cannot be empty!");
        }

        const validated = Validation.validate(Customervalidation.UPDATE, request);

        const count = await prismaClient.customer.count({ where: { id } });
        if (count === 0) {
            throw new ResponseError(404, "Customer not found!");
        }

        const customer = await prismaClient.customer.update({
            where: { id },
            data: {
                name: validated.name as unknown as string | undefined,
                phone: validated.phoneNumber as unknown as string | undefined,
            },
        });

        return toCustomerResponse(customer);
    }

    static async delete(id: number): Promise<string> {
        const count = await prismaClient.customer.count({ where: { id } });
        if (count === 0) {
            throw new ResponseError(404, "Customer not found!");
        }

        await prismaClient.customer.delete({ where: { id } });
        return "Customer data has been deleted successfully!";
    }
}
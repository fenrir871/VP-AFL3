import { prismaClient } from "../utils/database-utils";
import { ResponseError } from "../error/response-error";

import {
    RestaurantRequest,
    RestaurantUpdateRequest,
    RestaurantResponse,
    toRestaurantResponse,
} from "../models/restaurant-model";

import { Customervalidation } from "../validation/restaurant-validation";
import { Validation } from "../validation/validation";

export class RestaurantService {
    static async create(request: RestaurantRequest): Promise<RestaurantResponse> {
        const validated = Validation.validate(Customervalidation.CREATE, request);

        const restaurant = await prismaClient.restaurant.create({
            data: {
                name: validated.name as unknown as string,
                description: validated.description as unknown as string,
                isOpen: (validated.isOpen as unknown as boolean) ?? true,
            },
        });

        return toRestaurantResponse(restaurant);
    }

    static async list(status?: string): Promise<RestaurantResponse[]> {
        const where: { isOpen?: boolean } = {};

        if (status === "opened") where.isOpen = true;
        else if (status === "closed") where.isOpen = false;

        const restaurants = await prismaClient.restaurant.findMany({
            where,
            orderBy: { id: "desc" },
        });

        return restaurants.map(toRestaurantResponse);
    }

    static async get(id: number): Promise<RestaurantResponse> {
        const restaurant = await prismaClient.restaurant.findUnique({ where: { id } });
        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found!");
        }
        return toRestaurantResponse(restaurant);
    }

    static async update(
        id: number,
        request: RestaurantUpdateRequest
    ): Promise<RestaurantResponse> {
        // Add a check for empty request body
        if (!request || Object.keys(request).length === 0) {
            throw new ResponseError(400, "Request body cannot be empty!");
        }

        const validated = Validation.validate(Customervalidation.UPDATE, request);

        const count = await prismaClient.restaurant.count({ where: { id } });
        if (count === 0) {
            throw new ResponseError(404, "Restaurant not found!");
        }

        const dataToUpdate: Partial<{
            name: string;
            description: string;
            isOpen: boolean;
        }> = {};

        if (validated.name) dataToUpdate.name = validated.name as unknown as string;
        if (validated.description) dataToUpdate.description = validated.description as unknown as string;
        if (validated.isOpen !== undefined) dataToUpdate.isOpen = validated.isOpen as unknown as boolean;

        const restaurant = await prismaClient.restaurant.update({
            where: { id },
            data: {
                name: validated.name as unknown as string | undefined,
                description: validated.description as unknown as string | undefined,
                isOpen: validated.isOpen as unknown as boolean | undefined,
            },
        });

        return toRestaurantResponse(restaurant);
    }

        static async delete(id: number): Promise<string> {
        const count = await prismaClient.restaurant.count({ where: { id } });
        if (count === 0) {
            throw new ResponseError(404, "Restaurant not found!");
        }

        await prismaClient.restaurant.delete({ where: { id } });
        return "Restaurant data has been deleted successfully!";
    }
}
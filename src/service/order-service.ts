import { prismaClient } from "../utils/database-utils";
import { ResponseError } from "../error/response-error";

import { orderFromRelations, toOrderResponse, OrderRequest, OrderResponse } from "../models/order-model";

import { Ordervalidation } from "../validation/order-validation";
import { Validation } from "../validation/validation";

export class OrderService {
  static async create(request: OrderRequest): Promise<OrderResponse> {
    const validated = Validation.validate(Ordervalidation.CREATE, request);

    const customerExists = await prismaClient.customer.count({
      where: { id: validated.customerId },
    });
    if (customerExists === 0) {
      throw new ResponseError(404, "Customer not found!");
    }

    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id: validated.restaurantId },
    });
    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found!");
    }
    if (!restaurant.isOpen) {
      throw new ResponseError(400, "Restaurant is currently closed!");
    }

    // minutesToReady: simple estimation based on totalAmount
    const minutesToReady = validated.totalAmount * 10 + 10;

    const order = await prismaClient.order.create({
      data: {
        customerId: validated.customerId,
        restaurantId: validated.restaurantId,
        items: validated.totalAmount,
        minutesToReady,
      },
      include: {
        customer: true,
        restaurant: true,
      },
    });

    return toOrderResponse(
      order,
      order.customer.name,
      order.restaurant.name
    );
  }

  static async list(
    customerId?: number,
    restaurantId?: number
  ): Promise<OrderResponse[]> {
    const where: { customerId?: number; restaurantId?: number } = {};
    if (customerId) where.customerId = customerId;
    if (restaurantId) where.restaurantId = restaurantId;

    const orders = await prismaClient.order.findMany({
      where,
      include: {
        customer: true,
        restaurant: true,
      },
      orderBy: {
        orderedAt: "desc",
      },
    });

    return orders.map((o: orderFromRelations) =>
      toOrderResponse(o, o.customer.name, o.restaurant.name)
    );
  }
}

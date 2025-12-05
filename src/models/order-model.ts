import {order, restaurant, customer} from "../../generated/prisma/client";



export interface OrderResponse {
id: number;
customername: string;
restaurantname: string;
totalAmount: number;
orderDate: string;
minutesToReady: number;
}

export interface OrderRequest {
customerId: number;
restaurantId: number;
totalAmount: number;
}

function etacalculation(totalAmount: number, orderDate: Date): string {
const minutestotal = totalAmount * 10 + 10;
const estimatedDate = new Date(orderDate);
estimatedDate.setMinutes(estimatedDate.getMinutes() + minutestotal);
return estimatedDate.toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
}

export function toOrderResponse(o: order, customerName: string, restaurantName: string): OrderResponse {
const formatteddate = o.orderedAt.toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
});

return {
    id: o.id,
    customername: customerName,
    restaurantname: restaurantName,
    totalAmount: o.items,
    orderDate: formatteddate,
    minutesToReady: o.minutesToReady,
};
}

export type orderFromRelations = order & {
restaurant: restaurant;
customer: customer;
};

import { customer } from "../../generated/prisma/client";

export interface CustomerResponse {

    id: Number;
    phoneNumber: String;
    name: String;

}


export interface CustomerRequest {

    phoneNumber: String;
    name: String;
}


export interface CustomerUpdateRequest {

    phoneNumber?: String;
    name?: String;
}


export function toCustomerResponse(customer: customer): CustomerResponse {
    return {
        id: customer.id,
        phoneNumber: customer.phone,
        name: customer.name,
    };
}
import  { restaurant } from "../../generated/prisma/client";

export interface RestaurantResponse {

    id: Number;
    name: String;
    description: String;
    isOpen: Boolean;

}



export interface RestaurantRequest {

    name: String;
    description: String;
    isOpen?: Boolean;

}

export interface RestaurantUpdateRequest {

    name?: String;
    description?: String;
    isOpen?: Boolean;
}



export function toRestaurantResponse(restaurant: restaurant): RestaurantResponse {

    return {
        id: restaurant.id,
        name: restaurant.name,
        description: restaurant.description,
        isOpen: restaurant.isOpen,
    };

}



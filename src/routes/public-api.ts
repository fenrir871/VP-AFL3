import express from "express"
import { CustomerController } from "../controller/customer-controller"
import { RestaurantController } from "../controller/restaurant-controller"
import { OrderController } from "../controller/order-controller"

export const publicrouter = express.Router()

// --- CUSTOMER API ---
publicrouter.post("/customers", CustomerController.create)
publicrouter.get("/customers", CustomerController.getCustomerlist)
publicrouter.get("/customers/:id", CustomerController.get) 
publicrouter.patch("/customers/:id", CustomerController.update) 
publicrouter.delete("/customers/:id", CustomerController.delete)

// --- RESTAURANT API ---
publicrouter.post("/restaurants", RestaurantController.create)
publicrouter.get("/restaurants", RestaurantController.getRestaurantlist)
publicrouter.get("/restaurants/:id", RestaurantController.get)
publicrouter.patch("/restaurants/:id", RestaurantController.update)
publicrouter.delete("/restaurants/:id", RestaurantController.delete)

// --- ORDER API ---
publicrouter.post("/orders", OrderController.create)
publicrouter.get("/orders", OrderController.getorderlist)
import { Request, Response, NextFunction } from "express";
import { RestaurantRequest, RestaurantUpdateRequest } from "../models/restaurant-model";
import { RestaurantService } from "../service/restaurant-service";

export class RestaurantController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request: RestaurantRequest = req.body as RestaurantRequest;
      const response = await RestaurantService.create(request);
      res.status(200).json({ data: response });
    } catch (error) {
      next(error);
    }
  }

  static async getRestaurantlist(req: Request, res: Response, next: NextFunction) {
    try {
      const status = req.query.status as string | undefined;
      const response = await RestaurantService.list(status);
      res.status(200).json({ data: response });
    } catch (error) {
      next(error);
    }
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const response = await RestaurantService.get(id);
      res.status(200).json({ data: response });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const request: RestaurantUpdateRequest = req.body as RestaurantUpdateRequest;
      const response = await RestaurantService.update(id, request);
      res.status(200).json({ data: response });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const response = await RestaurantService.delete(id);
      res.status(200).json({ data: response });
    } catch (error) {
      next(error);
    }
  }
}
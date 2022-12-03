import { Request, Response } from "npm:express";
import Route from "../models/Route.ts";

/**
 * Creates an async handler with error handling
 * @param fn function to be executed
 * @returns an express route handler
 */
export const asyncHandler = (route: Route) => async (req: Request, res: Response) => {
    let logString = `${new Date().toISOString()} ${req.method} ${req.path} from: ${req.ip} code: `;
    try {
        const { function: fn } = route;
        const results = await fn(req, res);
        res.send(results);
        //TODO: Replace with proper logger
        logString += '200';
    }
    catch (err: any) {
        const { statusCode, message } = err;
        console.error(err);
        const status = statusCode || 500;
        res.status(status).send({statusCode, message});
        logString += `${status} ${message}`;
    }
    finally {
        console.log(logString);
    }
}

/**
 * Adds routes from a list of routes so that it wraps the main function in an async handler
 * @param app application to add routes to
 * @param routes a list of routes to add
 */
export const assignRoutesFromList = (app: any, routes: Route[]): void => {
    routes.forEach((route: Route) => {
        app[route.method](route.path, asyncHandler(route));
    });
}
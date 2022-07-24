import { Application, Request, Response } from "express";

/**
 * Creates an async handler with error handling
 * @param fn function to be executed
 * @returns an express route handler
 */
export const asyncHandler = (fn: any) => async (req: Request, res: Response) => {
    try {
        const results = await fn(req, res);
        res.send(results);
    }
    catch (err: any) {
        const { statusCode, message } = err;
        console.error(err);
        const status = statusCode || 500;
        res.status(status).send({statusCode, message});
    }
}

/**
 * Adds routes from a list of routes so that it wraps the main function in an async handler
 * @param app application to add routes to
 * @param routes a list of routes to add
 */
export const assignRoutesFromList = (app: any, routes: {
    path: string;
    method: string;
    function: any;
}[]): void => {
    routes.forEach((route: {
        path: string;
        method: string;
        function: any;
    }) => {
        app[route.method](route.path, asyncHandler(route.function));
    });
}
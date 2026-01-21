import { Request, Response, NextFunction } from 'express';
import colors from 'colors';

export const apiLogger = (req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();
    // Interceptamos el res.json para loguear el output (cuidado con performance en prod, pero ok para test)
    const originalJson = res.json;
    res.json = function (body) {
        const duration = Date.now() - start;
        console.log(colors.blue(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`));
        console.log(colors.gray(`Input: `), req.body, req.query);
        console.log(colors.gray(`Output Status: ${res.statusCode} - ${duration}ms`));
        return originalJson.call(this, body);
    };
    next();
};
import express, { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import cookieParser from "cookie-parser";
import appModule from "./app.module";
const app = express();

/*----middlewares---*/
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1", appModule());

app.use(async (req, res, next) => {
   next(createHttpError.NotFound());
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
   res.status(err.status || 500);
   res.send({ error: { status: err.status || 500, message: err.message } });
});

export default app;

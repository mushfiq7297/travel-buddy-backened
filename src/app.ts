import express, { Request, Response } from "express";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandlers";
import notFound from "./app/middlewares/notFound";
import cors from "cors";
import { router } from "./app/routes";


const app = express()
app.use(cors({}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1", router);
app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        message: "Welcome to Travel Buddy  Backend"
    })
})

app.use(globalErrorHandler);
app.use(notFound);

export default app
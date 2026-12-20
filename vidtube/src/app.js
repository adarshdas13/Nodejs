import express from "express"
import cors from "cors"
import healthCheck from "./routes/healthCheck.routes.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.routes.js"
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express()

app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true
    })
)

//common middle ware
app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

//routes
app.use("/api/v1/healthCheck", healthCheck)
app.use("/api/v1/users", userRouter)
app.use(errorHandler)

export { app }
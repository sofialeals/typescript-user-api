import express from "express"
import type {Application} from "express"

import userRoutes from "./routes/user-routes.js"
import authRoutes from "./routes/auth-routes.js"
import {setupSwagger} from "./shared/config/swagger.js";
import {errorHandler} from "./shared/middlewares/error-middleware.js"


const app: Application = express()

app.use(express.json())

app.use("/auth", authRoutes)
app.use("/users", userRoutes)

setupSwagger(app);

app.use(errorHandler)

export default app
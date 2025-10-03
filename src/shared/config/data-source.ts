import "reflect-metadata"
import {DataSource} from "typeorm"
import dotenv from "dotenv"

dotenv.config();

import {getVariable} from "../utils/env-util.js"

const isDev = getVariable("NODE_ENV") !== "production";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: getVariable("DB_HOST"),
    port: Number(getVariable("DB_PORT")),
    username: getVariable("DB_USERNAME"),
    password: getVariable("DB_PASSWORD"),
    database: getVariable("DB_DATABASE"),
    synchronize: true,
    logging: true,
    entities: [isDev ? "src/shared/models/*.ts" : "dist/shared/models/*.js"],
    migrations: [isDev ? "src/migrations/*.ts" : "dist/migrations/*.js"],
    subscribers: [],
})

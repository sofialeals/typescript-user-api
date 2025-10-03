import "reflect-metadata"
import fs from "fs";
import path from "path";
import dotenv from "dotenv"

import {AppDataSource} from "./shared/config/data-source.js"
import app from "./app.js"
import {getVariable} from "./shared/utils/env-util.js"

dotenv.config()

const PORT = Number(getVariable("PORT"))

AppDataSource.initialize()
  .then(() => console.log("Banco de dados conectado"))
  .catch((error) => console.error("Erro ao conectar banco:", error))

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
  console.log("Swagger disponível em http://localhost:3000/docs");
})

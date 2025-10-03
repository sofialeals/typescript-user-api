import swaggerUi, {type SwaggerUiOptions} from "swagger-ui-express"
import type {Application} from "express"
import swaggerDocument from "../../swagger.json" with { type: "json" }

export const setupSwagger = (app: Application) => {
  const swaggerOptions: SwaggerUiOptions = {
    customCss: `
      .swagger-ui .topbar { background-color: #6cb3ffff }
      .swagger-ui .topbar .topbar-wrapper a span { color: white }
    `,
    customSiteTitle: "Users API Docs",
    swaggerOptions: {
      persistAuthorization: true,
    },
  }

  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerOptions))
}
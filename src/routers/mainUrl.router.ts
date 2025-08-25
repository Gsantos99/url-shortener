import { Router } from "express"
import * as mainUrlController from "../controllers/mainUrl.controller"

const mainUrlRouter = Router()

mainUrlRouter.post("/", mainUrlController.createMainUrl)
mainUrlRouter.get("/:url", mainUrlController.redirectUrl)

export default mainUrlRouter

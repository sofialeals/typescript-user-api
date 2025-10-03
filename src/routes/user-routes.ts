import {Router} from "express"

import {UserController} from "../controllers/user-controller.js"
import {authMiddleware} from "../shared/middlewares/auth-middleware.js"

const router = Router()
const userController = new UserController()

router.post("/", userController.createUser)

router.use(authMiddleware)

router.get("/", userController.getAllUsers)
router.get("/:id", userController.getUserById)
router.put("/:id", userController.updateUser)
router.patch("/:id/password", userController.updatePassword)
router.delete("/:id", userController.deleteUser)

export default router
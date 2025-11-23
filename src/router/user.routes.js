import { Router } from "express";
import user from "../controller/users.controller.js";

const router = Router();

router
    .post("/", user.create)
    .get("/", user.findAll)
    .get("/:id", user.findById)
    .put("/:id", user.update)
    .delete("/:id", user.delete)

export default router
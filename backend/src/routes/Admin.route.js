import express from "express";
import { HandleCreateAdmin } from "../controllers/Admin.controller.js";

const router = express.Router();

router.post("/", HandleCreateAdmin);

export default router;

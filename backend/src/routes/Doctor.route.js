import express from "express";
import { HandleCreateDoctor } from "../controllers/Doctor.controller.js";

const router = express.Router();

router.post("/", HandleCreateDoctor);

export default router;

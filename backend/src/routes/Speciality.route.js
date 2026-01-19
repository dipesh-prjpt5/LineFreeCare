import express from "express";
import {
  HandleAllSpeciality,
  HandleCreateSpeciality,
} from "../controllers/Speciality.controller.js";

const router = express.Router();

router.post("/", HandleCreateSpeciality);
router.get("/", HandleAllSpeciality);

export default router;

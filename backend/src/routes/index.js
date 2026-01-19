import express from "express";
import SpecialityRoutes from "./Speciality.route.js";
import DoctorRoutes from "./Doctor.route.js";
import AdminRoutes from "./Admin.route.js";

const router = express.Router();

router.use("/speciality", SpecialityRoutes);
router.use("/doctor", DoctorRoutes);
router.use("/admin", AdminRoutes);

export default router;

import express from "express";
import {registrarBus} from "./bus.controller";

const router = express.Router();

router.post("/buses", registrarBus) // registrar bus RF-001

export default router;

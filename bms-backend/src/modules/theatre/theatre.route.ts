import express from "express";
import TheatreController from "./theatre.controller";
import validate from "../../middlewares/validate";
import { TheatreSchema } from "./theatre.validation";

const router = express.Router();

router.post("/", validate(TheatreSchema), TheatreController.createTheatre);
router.get("/", TheatreController.getAllTheatres);
router.get("/cities", TheatreController.getAllCities);
router.get("/city/:city", TheatreController.getTheatresByCity);
router.get("/state/:state", TheatreController.getTheatreByState);
router.get("/:id", TheatreController.getTheatreById);
router.delete("/:id", TheatreController.deleteTheatre);

export default router;

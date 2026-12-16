import express from "express";
import * as ShowController from "./show.controller";
import validate from "../../middlewares/validate";
import { ShowSchema } from "./show.validation";

const router = express.Router();

router.post("/", validate(ShowSchema), ShowController.createShow);

router.get("/", ShowController.getShowsByMovieDateLocation);

router.get("/:id", ShowController.getShowById);
router.get("/:showId", ShowController.updateSeatStatus);


export default router;

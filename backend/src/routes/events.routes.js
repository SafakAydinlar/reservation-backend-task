const express = require("express");
const router = express.Router();
const EventController = require("../controllers/events.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.use(authMiddleware);


router.get("/my", EventController.getMyEvents);


router.post("/", EventController.createEvent);


router.get("/:id", EventController.getEventById);


router.put("/:id", EventController.updateEvent);


router.delete("/:id", EventController.deleteEvent);

module.exports = router;

const EventService = require("../services/events.service");

const EventController = {

  createEvent: async (req, res) => {
    try {
      const userId = req.user.id; 
      const { title, description, capacity, start_date, end_date } = req.body;

      const result = await EventService.createEvent(
        userId,
        title,
        description,
        capacity,
        start_date,
        end_date
      );

      res.status(201).json({
        message: "Etkinlik oluşturuldu",
        eventId: result.eventId
      });

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },


  getMyEvents: async (req, res) => {
    try {
      const userId = req.user.id;

      const events = await EventService.getUserEvents(userId);

      res.status(200).json(events);

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },


  
  getEventById: async (req, res) => {
    try {
      const eventId = req.params.id;

      const event = await EventService.getEventById(eventId);

      res.status(200).json(event);

    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },


  
  updateEvent: async (req, res) => {
    try {
      const userId = req.user.id;
      const eventId = req.params.id;
      const updates = req.body;

      const result = await EventService.updateEvent(eventId, userId, updates);

      res.status(200).json(result);

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },


 
  deleteEvent: async (req, res) => {
    try {
      const eventId = req.params.id;

      const result = await EventService.deleteEvent(eventId);

      res.status(200).json(result);

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

};

module.exports = EventController;

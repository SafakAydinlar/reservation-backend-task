const EventRepository = require("../repositories/event.repository");

const EventService = {

  createEvent: async (userId, title, description, capacity, start_date, end_date) => {

    const eventData = {
      user_id: userId,                 
      title,
      description,
      capacity,
      remaining_capacity: capacity,   
      start_date,
      end_date,
      is_active: 1                     
    };

    const eventId = await EventRepository.createEvent(eventData);

    return { eventId };
  },


  getUserEvents: async (userId) => {
    return await EventRepository.findEventsByUserId(userId);
  },


  getEventById: async (eventId) => {
    const event = await EventRepository.findById(eventId);
    if (!event) throw new Error("Event bulunamadı");
    return event;
  },

  
  updateEvent: async (eventId, userId, updates) => {

    
    if (updates.capacity !== undefined) {
      updates.remaining_capacity = updates.capacity;
    }

    const affected = await EventRepository.updateEvent(eventId, updates);

    if (!affected) throw new Error("Event güncellenemedi");

    return { message: "Event güncellendi" };
  },

  
  deleteEvent: async (eventId) => {
    const affected = await EventRepository.deleteEvent(eventId);

    if (!affected) throw new Error("Event silinemedi");

    return { message: "Event silindi" };
  }
};

module.exports = EventService;

